---
title: Secure a LangSmith AI agent
excerpt: Learn how to add Okta authentication to an existing LangSmith AI agent
layout: Guides
---
<ApiLifecycle access="ie" />

This guide shows you how to secure a LangSmith AI agent, which is a LangGraph graph that runs on a LangSmith Agent Server. Your caller performs Okta's two-step token exchange internally and sends the resulting Okta access token to the Agent Server as the bearer token. A custom authentication handler on the Agent Server validates the token with Okta, and the graph reads the verified user from it. The AI agent runs only for a caller that holds a valid Okta access token, and the user's identity comes from that token instead of from the prompt.

The Okta authentication is a two-step token exchange that's the same for any AI agent, regardless of the platform it runs on. This guide first introduces what the integration needs to do and provides sample code functions that implement the authentication. It then shows the LangSmith-specific code and configuration that consume it.

> **Note**: To enable AI agent token exchange, you must first subscribe to Okta for AI Agents. Contact your Okta account team to enable the feature.

---

#### Learning outcomes

* Understand what a registered AI agent must do to authenticate as a signed-in user with Okta.
* Add a token exchange module to your caller.
* Add a custom authentication handler to a LangSmith Agent Server that validates Okta access tokens.
* Call the Agent Server with the Okta access token and read the verified user in your graph.
* Verify and test the end-to-end flow with a real Okta ID token.

#### What you need

* An [Identity Engine](/docs/concepts/oie-intro/) org with the Okta for AI Agents feature enabled
* A LangSmith Agent Server that you can edit and deploy. You can run one locally with `langgraph dev`. To deploy to LangSmith Cloud, you need a LangSmith Plus or Enterprise plan. The Developer plan has no Agent Server.
* A LangSmith AI agent identity registered in Okta. See [Register your AI agent in Okta](#register-your-ai-agent-in-okta).
* [Python](https://www.python.org/) 3.10 or later

---

## Overview

An AI agent has no inherent knowledge of an Okta user. To let it act for a specific user without sharing long-lived credentials, the AI agent exchanges the user's identity for a short-lived, narrowly scoped access token, and then uses that token to call protected resources.

On LangSmith, an AI agent is a LangGraph graph that an Agent Server serves. The Agent Server exposes each graph as one or more assistants, and clients start runs against an assistant over the Agent Server's REST API.

The integration has two parts:

* Okta authentication. The caller performs a two-step token exchange:
  1. Exchange the user's `id_token` for an identity assertion JWT authorization grant (ID-JAG) at the org authorization server.
  1. Exchange the ID-JAG for a scoped `access_token` at a custom authorization server.

  This logic is identical for any AI agent. You add it once as a reusable module. See [Add Okta authentication to your AI agent](#add-okta-authentication-to-your-ai-agent).

* Platform integration (LangSmith-specific). The caller sends the Okta access token to the Agent Server in the `Authorization` header. A custom authentication handler on the Agent Server verifies the token's signature, issuer, audience, expiry, and scope against your custom authorization server, and then passes the verified user to every node in the graph. No LangSmith API key is on the request path. See [Add a custom authentication handler to the Agent Server](#add-a-custom-authentication-handler-to-the-agent-server).

<!-- TODO: Replace this text-based diagram with an image.

```text
User
  { "prompt": "...", "id_token": "<okta_id_token>" }
    |
    v
Okta authentication (token_exchange.py, in the caller)
  Step 1: id_token  ->  ID-JAG        (Org AS:    /oauth2/v1/token)
  Step 2: ID-JAG    ->  access_token  (Custom AS: /oauth2/{custom-as-id}/v1/token)
    |
    v
Platform integration (LangSmith: main_langsmith.py)
  POST {agent-server}/runs/wait
  Authorization: Bearer <access_token>
    |
    v
Agent Server custom authentication (auth.py)
  Verifies the signature (Okta JWKS), iss, aud, exp, and scp
  Returns the verified user to the graph
    |
    v
Graph node (graph.py)
  Reads config["configurable"]["langgraph_auth_user"]
```-->

For the conceptual background on AI agent token exchange, see [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/).

### Token types

Several tokens are in play. Don't confuse them.

| Token | Where it travels | Issued by | Used for |
| --- | --- | --- | --- |
| Okta `id_token` | Your app's sign-in session | Okta | The input to the token exchange |
| ID-JAG | Your caller to Okta only | Okta org authorization server | An intermediate token that expires after 300 seconds |
| Okta `access_token` | Your caller to the Agent Server, in the `Authorization` header | Okta custom authorization server | The only credential on the run request. The Agent Server validates it and takes the user from it. |
| LangSmith service API key | Okta to LangSmith, for AI agent imports only | LangSmith | Lets Okta list workspaces, deployments, and assistants. The run request doesn't use it. |

## Before you begin

The token exchange depends on Okta objects that you configure once per org. Confirm that the following are in place before you add any integration code. For detailed steps, see [Set up imported AI agent token exchange](/docs/guides/ai-agent-third-party-token-exchange/).

* An OIDC web app integration that signs users in and issues the `id_token` that your caller exchanges. Use the Authorization Code grant type and the `openid profile email` scopes. The `id_token` must have an `aud` claim equal to this app's client ID.
* A custom authorization server. Use the built-in `default` server or create one.
* A custom scope on the custom authorization server, such as `xaa:read`.
* A LangSmith AI agent identity registered in Okta that uses `private_key_jwt` client authentication, with its public key (JWK) registered. Link the OIDC web app, set the custom authorization server, include your custom scope, and activate the AI agent. See [Register your AI agent in Okta](#register-your-ai-agent-in-okta).

  > **Note:** Okta doesn't retain the AI agent's private key. Store it in a secrets manager when you generate it, because Okta shows it only once.

* An access policy rule on the custom authorization server that enables the JWT bearer grant type (`urn:ietf:params:oauth:grant-type:jwt-bearer`), adds the AI agent as an allowed client, and includes the audience, the custom scope, and a user or group condition.

### Register your AI agent in Okta

Register an AI agent identity in Okta for your LangSmith integration. The identity has its own client ID and key pair, and your caller uses them to perform the token exchange. You can register the AI agent manually or import it from LangSmith. The following steps use manual registration. To import instead, see [Import your AI agent from LangSmith](#import-your-ai-agent-from-langsmith).

1. In the Admin Console, go to **Directory** > **AI Agents**, click **Register AI agent**, and then select **Register manually**.
1. On the **Profile** page, enter a **Name** and, optionally, a **Description**, for example, `langsmith-xaa-poc`. Under **Identifier**, select the **Platform** and enter the **External ID**. <span style="color: #c0392b;">**TODO:** Confirm the exact LangSmith entry in the **Platform** list (the import creates platform `LANGSMITH_AGENTS`) and the recommended **External ID** (the import uses `<deployment id>_<assistant id>`). Engineering hasn't run a real import or a manual registration for LangSmith in the Admin Console.</span> Click **Next**.
1. On the **User access** page, link the OIDC web app that signs users in. Either create a new OIDC app linked to this AI agent, or select your existing OIDC app. You can also complete this step later on the **User access** tab.

   > **Important:** This action permanently links the AI agent to the app. To change the link, delete the AI agent and recreate it. Each app links to one AI agent, and each AI agent links to one app.

1. Click the **Client registration** tab, and then click **Configure** next to **Public/private key**.
1. Click **Add public key**, and then click **Generate new key**.
1. Click **Copy to clipboard** and store the private key in a secrets manager. Okta shows the private key only once. Click **Done**.
1. Copy the **Client ID**. It starts with `wlp`. Click **Activate**, and then click **Enable**.
1. Click the **Resource connections** tab, and then click **Add resource connection**.
1. For **Resource type**, select **Authorization server**, and then select your custom authorization server.
1. Under **Scopes**, select **Only allow**, and enter your custom scope, for example, `xaa:read`. Click **Add**.
1. Click **Actions** > **Activate**, and then click **Confirm**.

> **Note:** If you create the OIDC app from the AI agent's **User access** page, the app shares the AI agent's client ID. In that case, the OIDC client ID and `AGENT_CLIENT_ID` are the same `wlp` value. If you select an existing OIDC app, the two values differ, and the `id_token` `aud` claim holds the OIDC app's client ID.

> **Note:** For a production deployment, register one Okta AI agent for each LangSmith AI agent. Set its **Platform** and **External ID** to identify the LangSmith AI agent, give it its own key, and limit its resource connection to the scopes that it needs. Then you can audit and revoke each AI agent on its own.

### Import your AI agent from LangSmith

Importing a LangSmith AI agent works differently than registering an AI agent directly with its own key pair. Okta connects to LangSmith with a service API key, lists your workspaces and deployments, and registers each assistant as an AI agent. You configure this on the LangSmith app integration in your org.

You need the Organization Admin role in LangSmith and the super admin or AI agent admin role in Okta. Okta imports only deployments that have the status `READY` and a custom URL.

Create a service API key in LangSmith:

1. Sign in to LangSmith and go to **Settings**.
1. Select **Organization** > **Access and Security** > **API Keys**.
1. Click **+ API Key** and enter a description, for example, `okta-ai-agent-import`.
1. For **Key Type**, select **Service Key**.
1. Select the scope. If you select **Specific Workspaces**, add the workspaces that you want to import AI agents from.
1. Set an expiration date that meets your org's security policies. When the key expires, imports fail until you generate a new key and update the configuration in Okta.
1. Click **Create API Key**. Copy the key and store it in a secrets manager. You can't view it again after you close the dialog.

Add the LangSmith host to the app integration in Okta:

1. In the Admin Console, go to **Applications** > **Applications and Resources**, and then select the LangSmith app integration.
1. On the **General** tab, in the **App Settings** section, click **Edit**.
1. For **LangSmithUrl**, enter the base URL of your LangSmith instance without the `https` protocol, for example, `api.smith.langchain.com`. For regional host names, see the LangSmith documentation.
1. Click **Save**.

<span style="color: #c0392b;">**TODO:** Add the **AI agent import** tab steps. The help center topic [Configure LangSmith for AI agent imports](https://help.okta.com/oie/en-us/content/topics/ai-agents/ai-agent-configure-langsmith.htm) stops at the app settings. Engineering hasn't run a real Okta import, so the tab labels, the control plane URL field (`langGraphBaseUrl`), the optional workspace IDs field, and the **Test API Credentials** behavior are unconfirmed.</span>

For the schedule, matching, and preview settings, see [Enable AI agent imports](https://help.okta.com/oie/en-us/content/topics/ai-agents/ai-agent-imports-enable.htm).

> **Note:** Importing an AI agent creates a new AI agent identity in Okta with its own client ID and key pair. If you also registered an AI agent manually for testing, you now have two unrelated AI agent identities. Make sure that `AGENT_CLIENT_ID` in your caller points at the one that you intend to use.

> **Important:** Import and token exchange are independent. Importing an assistant doesn't configure it for token exchange, and a caller doesn't need to import anything to use token exchange. They meet in one place. After you add the custom authentication handler to a deployment, Okta's import can no longer list the deployment's assistants unless you also allow LangSmith API keys. See [Keep AI agent imports working on the same deployment](#keep-ai-agent-imports-working-on-the-same-deployment).

## Collect your configuration values

Your caller reads the Okta values as environment variables. The Agent Server reads a separate group of Okta values, and neither of them is a secret. The first group is consumed by the token exchange module. The second and third groups are specific to LangSmith.

<AiAgentOktaConfigValues/>

**LangSmith values for your caller (used by the platform integration):**

| Environment variable | Description | Where to find it |
| --- | --- | --- |
| `LANGSMITH_AGENT_SERVER_URL` | The base URL of the Agent Server, for example, `http://127.0.0.1:2024` locally or your deployment's API URL | The `langgraph dev` output, or the deployment page in LangSmith |
| `LANGSMITH_ASSISTANT_ID` | The graph name or assistant ID to run, for example, `okta_greeter` | The `graphs` entry in your `langgraph.json` file, or the **Assistants** page in LangSmith |

**Okta values for your Agent Server (set in the `env` block of `langgraph.json`, or as deployment environment variables):**

| Environment variable | Description | Example |
| --- | --- | --- |
| `OKTA_ISSUER` | The issuer of your custom authorization server | `https://{yourOktaDomain}/oauth2/default` |
| `OKTA_AUDIENCE` | The audience of your custom authorization server | `api://default` |
| `OKTA_REQUIRED_SCOPE` | The custom scope that every caller's access token must carry | `xaa:read` |

> **Note:** The Agent Server needs only public values. No Okta private key lives in LangSmith. The AI agent's private key stays with your caller.

## Add Okta authentication to your AI agent

The following example `token_exchange.py` module that you create here has no dependency on LangSmith.

<AiAgentTokenExchangeModule/>

## Integrate the token exchange with LangSmith

This section is specific to LangSmith. The Okta exchange runs in your caller. LangSmith's integration point is the Agent Server's custom authentication handler, which validates the Okta access token on every request. Here you add that handler to your Agent Server, read the verified user in your graph, and then call the Agent Server from your caller.

<span style="color: #c0392b;">**TODO:** Confirm that the Okta access token as the bearer, validated by the Agent Server's custom authentication handler, is the integration pattern that engineering wants customers to follow. Engineering verified it on LangSmith Cloud and on a local Agent Server on 2026-11-12.</span>

### Add the Agent Server dependencies

Your Agent Server project needs the following. Add these to the project's `pyproject.toml` file:

```toml
dependencies = [
  "langgraph>=0.6",
  "langgraph-sdk>=0.2",
  "PyJWT[crypto]>=2.8.0",
]
```

The Agent Server validates the RS256 signature with Okta's JSON Web Key Set (JWKS), so it must reach `https://{yourOktaDomain}/oauth2/default/v1/keys`.

### Add a custom authentication handler to the Agent Server

Register the handler in your `langgraph.json` file. The `auth.path` entry points at an `Auth` object, and the `env` block sets the three public Okta values:

```json
{
  "dependencies": ["."],
  "graphs": { "okta_greeter": "./src/okta_greeter/graph.py:graph" },
  "auth": { "path": "./src/okta_greeter/auth.py:auth" },
  "env": {
    "OKTA_ISSUER": "https://{yourOktaDomain}/oauth2/default",
    "OKTA_AUDIENCE": "api://default",
    "OKTA_REQUIRED_SCOPE": "xaa:read"
  },
  "python_version": "3.12"
}
```

Then create `src/okta_greeter/auth.py`. The `@auth.authenticate` handler receives the `authorization` header, verifies the Okta access token, and returns a dictionary that has at least an `identity` key. The Agent Server passes that dictionary to every node in the graph.

```python
import asyncio
import os

import jwt
from langgraph_sdk import Auth

ISSUER = os.environ["OKTA_ISSUER"]
AUDIENCE = os.environ["OKTA_AUDIENCE"]
REQUIRED_SCOPE = os.environ.get("OKTA_REQUIRED_SCOPE", "xaa:read")

_jwks = jwt.PyJWKClient(f"{ISSUER}/v1/keys", cache_keys=True)
auth = Auth()


def _verify(token: str) -> dict:
    key = _jwks.get_signing_key_from_jwt(token).key
    return jwt.decode(
        token,
        key,
        algorithms=["RS256"],
        audience=AUDIENCE,
        issuer=ISSUER,
        options={"require": ["exp", "iss", "aud", "sub"]},
    )


@auth.authenticate
async def authenticate(authorization: str | None) -> Auth.types.MinimalUserDict:
    scheme, _, token = (authorization or "").partition(" ")
    if scheme.lower() != "bearer" or not token:
        raise Auth.exceptions.HTTPException(
            status_code=401, detail="Okta bearer token required"
        )
    try:
        # PyJWKClient makes a blocking HTTP call, so run it off the event loop.
        claims = await asyncio.to_thread(_verify, token)
    except jwt.PyJWTError as e:
        raise Auth.exceptions.HTTPException(
            status_code=401, detail=f"Okta token rejected: {e}"
        )
    if REQUIRED_SCOPE not in claims.get("scp", []):
        raise Auth.exceptions.HTTPException(
            status_code=403, detail=f"scope {REQUIRED_SCOPE} required"
        )
    # Keep only the claims that your graph needs. Never keep the token itself.
    return {
        "identity": claims["sub"],
        "is_authenticated": True,
        "okta_agent": claims.get("cid"),
        "okta_scopes": claims.get("scp", []),
    }
```

> **Important:** The token arrives in the `Authorization` header, never in the run `input`. LangSmith stores the run input in thread state and traces it, so a token in the input appears in your traces.

### Read the verified user in your graph

A graph node reads the verified user from `config["configurable"]["langgraph_auth_user"]`. The following `src/okta_greeter/graph.py` node greets the user by the identity that the Agent Server verified, not by anything in the prompt:

```python
from langchain_core.runnables import RunnableConfig


def greet(state: State, config: RunnableConfig) -> dict:
    user = config["configurable"].get("langgraph_auth_user") or {}
    text = (
        f"Hello {user.get('identity', 'unknown')}, LangSmith received your request "
        f"through Okta (verified Okta token issued to AI agent "
        f"{user.get('okta_agent', 'unknown')})."
    )
    return {"messages": [{"role": "assistant", "content": text}]}
```

<span style="color: #c0392b;">**TODO:** Replace this sample node with the graph that the guide recommends, or confirm that the greeter is the right minimal example. The `State` definition and graph wiring come from engineering's private reference agent and aren't shown here.</span>

### Keep AI agent imports working on the same deployment

A custom authentication handler replaces LangSmith API key authentication. Okta's import calls `POST {custom_url}/assistants/search` with an `X-Api-Key` header, so after you enable the handler the import fails with a `401` error. If you import from the same deployment that you secure with Okta, allow LangSmith API keys in the `auth` block. This setting requires Agent Server v0.14.0rc2 or later:

```json
"auth": { "path": "./src/okta_greeter/auth.py:auth", "allow_langsmith_api_keys": true }
```

> **Important:** Never enable `allow_langsmith_api_keys` on its own. With the setting enabled and no further handler, any LangSmith API key can run your AI agent with no Okta token. Always add the following handler to `auth.py` with it. LangSmith API key callers arrive as `StudioUser`, so the handler lets them list assistants, which the import needs, but not start runs.

```python
from langgraph_sdk.auth.types import StudioUser


@auth.on.threads.create_run
async def require_okta_for_runs(ctx: Auth.types.AuthContext, value: dict) -> None:
    if isinstance(ctx.user, StudioUser):
        raise Auth.exceptions.HTTPException(
            status_code=403, detail="Okta bearer token required to run"
        )
```

The `threads.create_run` event also covers stateless runs, such as `POST /runs/wait`. With the setting enabled, a run request that has no `Authorization` header gets a `403` response from LangSmith's key authentication instead of a `401` response from your handler. Both responses refuse the run.

### Add the caller dependencies

Your caller needs the following. Add these to the same `requirements.txt`, alongside the token exchange dependencies:

```text
fastapi>=0.110.0
uvicorn>=0.29.0
httpx>=0.27.0
python-dotenv>=1.0.0
```

Install the complete set of dependencies:

```bash
pip install -r requirements.txt
```

### Project structure

```text
okta-langsmith-caller/
├── main_langsmith.py  # FastAPI entry point: token exchange + Agent Server call
├── token_exchange.py  # Okta token exchange module
├── requirements.txt
└── .env               # Secrets (gitignored)
```

Create a `.env` file with the Okta values and the LangSmith values for your caller that you collected in [Collect your configuration values](#collect-your-configuration-values).

### Call the Agent Server with the access token

Send the Okta access token as the bearer token and put only the user's prompt in the run input. The `POST /runs/wait` endpoint starts a stateless run and returns the final state:

```python
import os

import httpx

LANGSMITH_AGENT_SERVER_URL = os.environ["LANGSMITH_AGENT_SERVER_URL"].rstrip("/")
LANGSMITH_ASSISTANT_ID = os.environ["LANGSMITH_ASSISTANT_ID"]


def run_langsmith_agent(prompt: str, access_token: str) -> dict:
    resp = httpx.post(
        f"{LANGSMITH_AGENT_SERVER_URL}/runs/wait",
        headers={"Authorization": f"Bearer {access_token}"},
        json={
            "assistant_id": LANGSMITH_ASSISTANT_ID,
            "input": {"messages": [{"role": "user", "content": prompt}]},
        },
        timeout=60,
    )
    resp.raise_for_status()
    return resp.json()
```

<span style="color: #c0392b;">**TODO:** Confirm the request body for `POST /runs/wait` against a live Agent Server. Engineering's probe script, which isn't published, sent a `Who am I?` prompt and received the response that's shown in [Run an end-to-end invocation](#run-an-end-to-end-invocation). The exact body that the probe sent isn't recorded.</span>

## Wire it into the FastAPI entry point

In your caller's entry point, call the two token exchange functions in order, and then call the Agent Server with the access token. The following example `main_langsmith.py` imports the reusable token exchange module and adds only the LangSmith-specific wiring:

```python
from fastapi import FastAPI
from pydantic import BaseModel

from token_exchange import get_id_jag, get_access_token
# run_langsmith_agent from the previous step

app = FastAPI()


class InvokeRequest(BaseModel):
    id_token: str
    prompt: str


@app.post("/invoke")
def invoke(request: InvokeRequest) -> dict:
    # Okta authentication. If either step fails, the exception stops the request
    # before your caller calls LangSmith.
    id_jag = get_id_jag(request.id_token)
    access_token = get_access_token(id_jag)

    # Platform integration (LangSmith). The Agent Server validates the access
    # token and reads the user from it, so the request carries no identity text.
    result = run_langsmith_agent(request.prompt, access_token)

    return {"ok": True, "result": result}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
```

> **Note:** Exchange the token on each request instead of caching it. The access token is valid for 24 hours while the ID-JAG is valid for only five minutes, so a cached user token carries far more risk than the exchange costs. Steps 1 and 2 are also one retryable unit. If step 2 fails, repeat both steps from the `id_token`, because the ID-JAG may have expired.

> **Important:** Before you use this pattern in production, add your own protection against `id_token` replay. This caller accepts an `id_token` in the request body. The exchange proves that the token is valid, not that it came from the caller's own sign-in session, so a stolen `id_token` can be replayed until it expires. Take the `id_token` from your caller's own sign-in session instead of the request body. If you keep the request body parameter, check that `aud` equals the OIDC app's client ID, `iss` is your Okta org, `exp` hasn't passed, and `nonce` matches if your caller started the sign-in.

> **Important:** Any access token from your custom authorization server that carries the required scope passes the Agent Server's check, whichever AI agent it was issued to. To limit which AI agents can call a deployment, check the `cid` claim in `authenticate` against an allowed list, or give each deployment its own audience and scope. The handler in this guide also authenticates every run but doesn't limit threads or assistants to the signed-in user. For per-user data access, add `@auth.on` handlers that tag resources with the user's identity and filter on it.

## Deploy your Agent Server

The Agent Server needs no secrets, because the issuer, audience, and scope are public values.

To run the Agent Server locally, install the LangGraph CLI and start the development server:

```bash
pip install -e . "langgraph-cli[inmem]"
langgraph dev --no-browser
```

The server listens on `http://127.0.0.1:2024`. Set `LANGSMITH_AGENT_SERVER_URL` to that address.

To deploy to LangSmith Cloud, use the `langgraph deploy` command from the project folder. A LangSmith Plus or Enterprise plan is required. Plus includes one small serverless deployment. See the LangSmith documentation for the current deployment procedure.

<span style="color: #c0392b;">**TODO:** Decide how much of the cloud deployment procedure belongs in this guide. Engineering ran `langgraph deploy --name okta-greeter --deployment-type serverless` and `langgraph deploy --remote --deployment-id <id>` with `LANGSMITH_API_KEY`, `LANGSMITH_ENDPOINT` (for a non-US region), and `LANGSMITH_TENANT_ID` (the workspace ID, not the org ID) set. The `langgraph deploy` command is in beta.</span>

## Verify the configuration

<AiAgentVerifyConfiguration/>

## Obtain a test ID token

<AiAgentObtainTestIdToken/>

## Run an end-to-end invocation

Start your Agent Server, and then start the caller's entry point locally:

```bash
python3 main_langsmith.py
```

In another terminal, send a request with your test ID token. This confirms the full `id_token`, ID-JAG, `access_token`, and Agent Server round trip:

```bash
curl -s -X POST http://localhost:8000/invoke \
  -H "Content-Type: application/json" \
  -d "{\"id_token\": \"$ID_TOKEN\", \"prompt\": \"Who am I?\"}"
```

A successful response includes the graph's answer. The answer names the user and the AI agent from the verified Okta token, and the prompt contains no identity:

```json
{
  "ok": true,
  "result": {
    "messages": [
      {"type": "human", "content": "Who am I?"},
      {
        "type": "ai",
        "content": "Hello jessie.smith@example.com, LangSmith received your request through Okta (verified Okta token issued to AI agent wlpExampleClientId)."
      }
    ]
  }
}
```

To confirm that the Agent Server refuses callers without a valid Okta token, send requests straight to the Agent Server:

| Request | Result |
| --- | --- |
| No `Authorization` header | `401` with `Okta bearer token required` |
| `Authorization: Bearer not.a.jwt` | `401` with `Okta token rejected` |
| An `X-Api-Key` header with a LangSmith API key only | `401`. A LangSmith API key doesn't get in. |

<span style="color: #c0392b;">**TODO:** Capture a sample response from a live run of this guide's caller code and replace the example values. Engineering captured the Agent Server response with a probe script, not with this FastAPI wrapper. Also add where the run appears in LangSmith, for example, under **Deployments**, after you confirm the navigation.</span>

## Troubleshoot your integration

The following errors are specific to the LangSmith integration:

| Error | Root cause | Fix |
| --- | --- | --- |
| Okta import fails with `Unable to fetch assistants from deployment` after you enable custom authentication | The import calls `POST {custom_url}/assistants/search` with an `X-Api-Key` header, and custom authentication replaces API key authentication, so the request gets a `401` response | Set `allow_langsmith_api_keys` to `true` in the `auth` block, and add the `require_okta_for_runs` handler. See [Keep AI agent imports working on the same deployment](#keep-ai-agent-imports-working-on-the-same-deployment) |
| Any LangSmith API key can run the AI agent with no Okta token | `allow_langsmith_api_keys` is enabled without the `threads.create_run` handler | Add the `require_okta_for_runs` handler. Then a LangSmith API key run returns `403` with `Okta bearer token required to run` |
| A run with no credentials returns `403` instead of `401` | With `allow_langsmith_api_keys` enabled, LangSmith key authentication answers a request that has no `Authorization` header | This is expected. Both responses refuse the run |
| `401 Okta token rejected: Signature verification failed` or `Invalid issuer` | `OKTA_ISSUER` is the org authorization server (`https://{yourOktaDomain}`) instead of the custom authorization server | Set `OKTA_ISSUER` to the custom authorization server issuer, for example, `https://{yourOktaDomain}/oauth2/default`. The handler reads the keys from its `/v1/keys` endpoint |
| `401 Okta token rejected: Audience doesn't match` | `OKTA_AUDIENCE` differs from the custom authorization server's audience | Set `OKTA_AUDIENCE` to the audience of the authorization server, for example, `api://default` |
| `403 scope xaa:read required` | The access token has no `scp` claim that includes the required scope | Check the `scp` claim, which is a list. Confirm that the scope is in the AI agent's resource connection and in the access policy rule |
| Requests hang or time out under load | `PyJWKClient` fetches the JWKS with blocking HTTP inside an async handler | Run `_verify` in `asyncio.to_thread`, as in the sample, and keep `cache_keys=True` |
| The user is `unknown` in the graph | The node read `config["configuration"]` instead of `config["configurable"]` | Read `config["configurable"]["langgraph_auth_user"]` |
| The token appears in LangSmith traces | The token was passed in the run `input` | Send the token only in the `Authorization` header, and keep only claims in the user dictionary |
| `langgraph deploy` fails with `GET /v2/deployments failed with status 403` | The API key sees several workspaces, so the control plane needs a workspace ID | Set `LANGSMITH_TENANT_ID` to the workspace ID, not the org ID |
| `langgraph deploy` targets the US control plane for an APAC or EU workspace | The CLI defaults to the US endpoint | Set `LANGSMITH_ENDPOINT` to your region's endpoint, for example, `https://apac.api.smith.langchain.com` |
| `langgraph deploy` fails with `CERTIFICATE_VERIFY_FAILED` and `self-signed certificate in certificate chain` | A TLS-inspecting proxy re-signs traffic, and the CLI's Python trusts only its own certificate bundle | Set `SSL_CERT_FILE` to a bundle that includes the proxy's root CA |
| Image push fails with `503 Service Unavailable` on large layers | Large uploads to the LangSmith registry are cut off on your network | Run `langgraph deploy --remote --deployment-id <id>` to upload only the source and build on LangSmith's side. Add a `.dockerignore` file that excludes `.venv/` |
| No cloud deployment option appears | The LangSmith Developer plan has no Agent Server | Use a Plus or Enterprise plan, self-host, or run `langgraph dev` |

<span style="color: #c0392b;">**TODO:** Confirm the exact LangSmith and Okta import error strings after a real Okta import run. Engineering took the import errors (for example, `Invalid Control Plane URL.` and `LangSmith base URL is required.`) from the provider source, not from the Admin Console.</span>

The following errors come from the Okta token exchange and are covered in [Set up imported AI agent token exchange: Troubleshooting](/docs/guides/ai-agent-third-party-token-exchange/main/#troubleshooting):

* `invalid_scope: openid not allowed`
* `invalid_client: JWKSet not configured`
* `invalid_client: kid is invalid`
* `access_denied: no_matching_policy`
* `Only service apps can use client_credentials`

## Next steps

Your AI agent can now authenticate as a user and call Okta-protected resources on their behalf. To define the resources and scopes that you permit the AI agent to reach, see [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/) and the Okta for AI Agents documentation on governing access to AI agents.

## See also

* [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/)
* [Set up imported AI agent token exchange](/docs/guides/ai-agent-third-party-token-exchange/)
* [LangSmith authentication and access control](https://docs.langchain.com/langsmith/auth)
* [LangSmith custom authentication](https://docs.langchain.com/langsmith/custom-auth)
