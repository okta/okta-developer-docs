---
title: Secure a Workday AI agent
excerpt: Learn how to add Okta authentication to an external AI agent that calls Workday on behalf of a signed-in user
layout: Guides
---
<ApiLifecycle access="ie" />

This guide shows you how to build a FastAPI wrapper. The wrapper authenticates users with Okta, performs Okta's two-step token exchange internally, and then calls Workday Self-Service Agent on behalf of the same user. Your app owns the full flow. It exchanges the user's identity for a scoped access token that authorizes the call. It then signs the user in to Workday as a delegate of your external AI agent. Finally, it reads the answer that Workday Self-Service Agent returns from that user's own Workday record.

The Okta authentication is a two-step token exchange that's the same for any AI agent, regardless of the platform it runs on. This guide first introduces what the integration needs to do and provides sample code functions that implement the authentication. It then shows the Workday-specific code and configuration that consume it.

> **Note**: To enable AI agent token exchange, you must first subscribe to Okta for AI Agents. Contact your Okta account team to enable the feature.

---

#### Learning outcomes

* Understand what a registered AI agent must do to authenticate as a signed-in user with Okta.
* Add a token exchange module to your AI agent.
* Register an external AI agent in the Workday Agent System of Record (ASOR) with a delegate skill.
* Sign a user in to Workday as a delegate and call Workday Self-Service Agent over the Agent2Agent (A2A) protocol.
* Verify and test the end-to-end flow with a real Okta ID token.

#### What you need

* An [Identity Engine](/docs/concepts/oie-intro/) org with the Okta for AI Agents feature enabled
* A Workday tenant with Agent Management Hub and Workday Self-Service Agent available. Your Workday account needs the **Setup: Agents**, **Manage: Agents**, and **Agent Management Hub** domains in the Agent System of Record functional area.
* A Workday AI agent identity registered in Okta. See [Register your AI agent in Okta](#register-your-ai-agent-in-okta).
* [Python](https://www.python.org/) 3.10 or later

---

## Overview

An AI agent has no inherent knowledge of an Okta user. To let it act for a specific user without sharing long-lived credentials, the AI agent exchanges the user's identity for a short-lived, narrowly scoped access token. It then uses that token to call protected resources.

Workday manages every AI agent in its Agent System of Record (ASOR), which you administer in Agent Management Hub. You register an external AI agent in ASOR with the skills that it can use. Each skill runs in one of two modes:

* **Delegate**: The AI agent acts on behalf of a signed-in user, with that user's Workday permissions. The user signs in and consents once, and Workday issues the AI agent a token for that user.
* **Ambient**: The AI agent acts as itself, as its own Agent System User, through a JWT bearer grant.

This guide uses a delegate skill, so Workday answers as the signed-in user, applies that user's permissions, and audits the AI agent.

The integration has two parts:

* Okta authentication. The AI agent performs a two-step token exchange:
  1. Exchange the user's `id_token` for an identity assertion JWT authorization grant (ID-JAG) at the org authorization server.
  1. Exchange the ID-JAG for a scoped `access_token` at a custom authorization server.

  This logic is identical for any AI agent. You add it once as a reusable module. See [Add Okta authentication to your AI agent](#add-okta-authentication-to-your-ai-agent).

* Platform integration (Workday-specific). Workday can't read Okta tokens on its agent gateway, so your wrapper uses the Okta access token only to authorize the call. It then signs the user in to Workday as a delegate with the Authorization Code grant and Proof Key for Code Exchange (PKCE). Finally, it sends a message to Workday Self-Service Agent over A2A with the resulting Workday token. See [Integrate the token exchange with Workday](#integrate-the-token-exchange-with-workday).

<!-- TODO: Replace this text-based diagram with an image.

```text
User
  { "prompt": "...", "id_token": "<okta_id_token>" }
    |
    v
Okta authentication (token_exchange.py)
  Step 1: id_token  ->  ID-JAG        (Org AS:    /oauth2/v1/token)
  Step 2: ID-JAG    ->  access_token  (Custom AS: /oauth2/{custom-as-id}/v1/token)
          The access token authorizes the call. It's never sent to Workday.
    |
    v
Platform integration (Workday: main_workday.py)
  Step 3: delegate sign-in  ->  Workday token  (Gateway: /auth/authorize/{tenant}, /auth/oauth2/{tenant}/token, with PKCE)
  Step 4: get the Self-Service Agent card
          (Gateway: /v1/a2a/{tenant}/{ssa-id}/.well-known/agent-card.json)
  Step 5: send the prompt over A2A, message/send
          (Gateway: /v1/a2a/{tenant}/{ssa-id})
    |
    v
Self-Service Agent answer, from the signed-in user's own Workday record
```-->

> **Note:** The Okta `access_token` from steps 1 and 2 authorizes the call. If either step fails, your wrapper doesn't call Workday. The token isn't forwarded to Workday. The Workday token from step 3 is a separate credential that Workday issues for the same user.

For the conceptual background on AI agent token exchange, see [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/).

### Token types

Several tokens are in play. Don't confuse them.

| Token | Where it travels | Issued by | Used for |
| --- | --- | --- | --- |
| Okta `id_token` | Your app's sign-in session | Okta | The input to the token exchange |
| ID-JAG | Your wrapper to Okta only | Okta org authorization server | An intermediate token that expires after 300 seconds |
| Okta `access_token` | Held by your wrapper, never forwarded | Okta custom authorization server | Proof that Okta authorized this AI agent to act for this user |
| Workday delegate token | Your wrapper to the Workday agent gateway | Workday | The user's Workday identity and permissions. It's valid for 4 hours. A refresh token that's valid for 24 hours comes with it. |

> **Important:** Workday doesn't document a way to accept an Okta-issued token on its agent gateway. Don't present the Okta `id_token`, ID-JAG, or `access_token` to Workday. For the same person to be the Okta user and the Workday user, configure Workday to sign users in through Okta (Single Sign-On). Then the Workday sign-in in this guide lands on Okta, and Workday answers for the person that Okta authorized.

## Before you begin

The token exchange depends on Okta objects that you configure once per org. Confirm that the following are in place before you add any integration code. For detailed steps, see [Set up imported AI agent token exchange](/docs/guides/ai-agent-third-party-token-exchange/).

* An OIDC web app integration that signs users in and issues the `id_token` that your AI agent exchanges. Use the Authorization Code grant type and the `openid profile email` scopes. The `id_token` must have an `aud` claim equal to this app's client ID.
* A custom authorization server. Use the built-in `default` server or create one.
* A custom scope on the custom authorization server, such as `xaa:read`.
* A Workday AI agent identity registered in Okta that uses `private_key_jwt` client authentication, with its public key (JWK) registered. Link the OIDC web app, set the custom authorization server, include your custom scope, and activate the AI agent. See [Register your AI agent in Okta](#register-your-ai-agent-in-okta).

  > **Note:** Okta doesn't retain the AI agent's private key. Store it in a secrets manager when you generate it, because Okta shows it only once.

* An access policy rule on the custom authorization server that enables the JWT bearer grant type (`urn:ietf:params:oauth:grant-type:jwt-bearer`) and adds the AI agent as an allowed client. The rule also includes the audience, the custom scope, and a user or group condition.

### Register your AI agent in Okta

Register an AI agent identity in Okta for your Workday integration. The identity has its own client ID and key pair, and your wrapper uses them to perform the token exchange. You can register the AI agent manually or import it from Workday. The following steps use manual registration. To import instead, see [Import your AI agent from Workday](#import-your-ai-agent-from-workday).

1. In the Admin Console, go to **Directory** > **AI Agents**, click **Register AI agent**, and then select **Register manually**.
1. On the **Profile** page, enter a **Name** and, optionally, a **Description**, for example, `workday-xaa-poc`. Under **Identifier**, select the **Platform** and enter the **External ID**. <span style="color: #c0392b;">**TODO:** Confirm the exact Workday entry in the **Platform** list and the recommended **External ID**. The Workday import uses the ASOR AI agent ID (`agent.id`) as the external ID. Engineering hasn't run a manual registration for Workday in the Admin Console.</span> Click **Next**.
1. On the **User access** page, link the OIDC web app that signs users in. Either create an OIDC app linked to this AI agent, or select your existing OIDC app. You can also complete this step later on the **User access** tab.

   > **Important:** This action permanently links the AI agent to the app. To change the link, delete the AI agent and recreate it. Each app links to one AI agent, and each AI agent links to one app.

1. Click the **Client registration** tab, and then click **Configure** next to the **Public/private key**.
1. Click **Add public key**, and then click **Generate new key**.
1. Click **Copy to clipboard** and store the private key in a secrets manager. Okta shows the private key only once. Click **Done**.
1. Copy the **Client ID**. It starts with `wlp`. Click **Activate**, and then click **Enable**.
1. Click the **Resource connections** tab, and then click **Add resource connection**.
1. For **Resource type**, select **Authorization server**, and then select your custom authorization server.
1. Under **Scopes**, select **Only allow**, and enter your custom scope, for example, `xaa:read`. Click **Add**.
1. Click **Actions** > **Activate**, and then click **Confirm**.

> **Note:** If you create the OIDC app from the AI agent's **User access** page, the app shares the AI agent's client ID. In that case, the OIDC client ID and `AGENT_CLIENT_ID` are the same `wlp` value. If you select an existing OIDC app, the two values differ, and the `id_token` `aud` claim holds the OIDC app's client ID.

> **Note:** For a production deployment, register one Okta AI agent for each Workday AI agent. Set its **Platform** and **External ID** to identify the Workday AI agent. Give it its own key, and limit its resource connection to the scopes that it needs. Then you can audit and revoke each AI agent on its own.

### Import your AI agent from Workday

Importing a Workday AI agent works differently from registering an AI agent directly with its own key pair. Okta connects to your Workday tenant with an OAuth API client, queries the AI agents that are registered in ASOR, and imports them. You configure this on the Workday app integration in your org.

You need the security administrator role in Workday and the super admin role in Okta. Okta imports only AI agents that are registered in ASOR (`registered = true`).

Create an API client in Workday:

1. Sign in to your Workday tenant as a Security Administrator.
1. Confirm that the **System** and **Agent System of Record** functional areas are enabled. Use the **Maintain Functional Areas** task.
1. Confirm that your security group has access to the **Manage: Agents**, **Setup: Agents**, and **Agent Management Hub** security policies (functional area **Agent System of Record**). Run the **Activate Pending Security Policy Changes** task to apply any changes. <span style="color: #c0392b;">**TODO:** Confirm the access level that the import needs. An earlier draft listed **Get** and **Put** access, but the next steps say that the import doesn't need write permissions.</span>
1. Search for the task **Register API Client for Integrations**, and then click **Create**.
1. Enter a name, for example, `okta-ai-agent-import`.
1. For **Client Grant Type**, select **Authorization Code Grant**, and for **Access Token Type**, select **Bearer**.
1. For **Redirection URI**, enter `{yourOktaDomain}/oauth2/v1/sts/callback`.
1. Select **Non-Expiring Refresh Tokens**.
1. Under **Scope (Functional Areas)**, add **System** and **Agent System of Record**. The import doesn't need write permissions.
1. Copy the **Client ID** and **Client Secret** and store them in a secrets manager. Note your tenant's token endpoint, which has the format `https://{host}/ccx/oauth2/{tenant}/token`, for example, `https://wd2-impl-services1.workday.com/ccx/oauth2/okta_dpt1/token`.

   > **Important:** Workday shows the client secret only once. If you navigate away before copying it, you must generate a new one.

Add the Workday app integration in Okta:

1. In the Admin Console, go to **Applications** > **Applications and Resources**, and then click **Browse App Catalog**.
1. Search for **Workday**, and then click **Add Integration**.
1. On the **General Settings** page, enter an **Application label**, for example, `Workday AI Agents`, and then click **Done**.
1. On the **General** tab, set the **Site URL** to your Workday sign-in URL, for example, `https://impl.workday.com/okta_dpt1/login.flex`. Okta uses this value to detect that the tenant URL changed. Click **Save**.

   > **Note:** Workday's authorization endpoint and token endpoint run on different hosts. <span style="color: #c0392b;">**TODO:** Confirm the purpose of the **Site URL**. An earlier draft said that Okta uses it to reach the authorization host during setup. This section says that Okta uses it to detect that the tenant URL changed.</span>

Configure the import in Okta:

1. Go to **Directory** > **AI Agent Providers**, and then select your Workday app integration.
1. Go to the **AI Agent Import** tab, and select **Enable AI agent imports**.
1. Enter the client ID, client secret, and token endpoint that you collected from Workday. Click **Test API Credentials** to validate them, and then click **Save configuration**.

   > **Note:** If this is the first time you're connecting this Workday tenant, Okta might return an interaction URI. Open that URI, sign in to Workday in the same browser, and complete the consent page before validation can succeed.

   <span style="color: #c0392b;">**TODO:** Confirm whether Okta surfaces an interaction URI for Workday the same way it does for Google Vertex, or whether Workday's OAuth consent happens entirely within the **Test API Credentials** step. Also confirm whether the admin must sign in to Workday in the same browser first, because Workday's authorize endpoint doesn't redirect unauthenticated users to a sign-in page.</span>

1. Choose your import schedule, matching criteria, and preview settings, and then save the configuration again. Okta runs the import immediately and then on the schedule that you chose.

<span style="color: #c0392b;">**TODO:** Confirm the **AI Agent Import** tab labels and the **Test API Credentials** behavior for Workday. These steps come from an earlier draft. The engineering page documents the import through the import-provider API (a client auth settings record of purpose `AGENT_IMPORT`, plus the token endpoint) and not through Admin Console labels. The help center imports overview doesn't mention Workday, and engineering hasn't run a real Okta import for this guide. Also confirm which feature flags customers need. The engineering page lists `SECURE_AI_AGENTS_IMPORTS_V1`, `OKTA_FOR_AI_AGENTS`, and `OKTA_FOR_AI_AGENTS_ENHANCEMENTS`.</span>

Okta derives the Workday Query Language (WQL) endpoint from the token endpoint. It reads AI agents from the `allAgentDefinitions` object in pages of 200. For each AI agent, Okta uses `agent.id` as the external ID and `agent.descriptor` as the name. It skips records that have a blank ID or descriptor. An AI agent that no longer appears in the query result, for example, because its `registered` value changed to `false`, is treated as deleted.

For the schedule, matching, and preview settings, see [Enable AI agent imports](https://help.okta.com/oie/en-us/content/topics/ai-agents/ai-agent-imports-enable.htm).

> **Note:** Importing an AI agent creates an AI agent identity in Okta with its own client ID and key pair. If you also registered an AI agent manually for testing, you now have two unrelated AI agent identities. Make sure that `AGENT_CLIENT_ID` in your wrapper points to the one that you intend to use.

> **Important:** Import and token exchange are independent. Importing a Workday AI agent doesn't configure it for token exchange, and a wrapper doesn't need to import anything to use token exchange. They share no code path.

## Collect your configuration values

Your FastAPI app reads these values as environment variables. The token exchange module uses the first group. The second group is specific to Workday.

<AiAgentOktaConfigValues/>

**Workday values (used by the platform integration):**

| Environment variable | Description | Where to find it |
| --- | --- | --- |
| `WORKDAY_TENANT` | The Workday tenant alias, for example, `okta_dpt1` | Your Workday sign-in URL |
| `WORKDAY_AGENT_GATEWAY` | The base URL of the Workday agent gateway, for example, `https://us.agent.workday.com` | The URLs that Workday shows when you configure the AI agent. See [Configure and activate the AI agent](#configure-and-activate-the-ai-agent). |
| `WORKDAY_AGENT_CLIENT_ID` | The OAuth client ID of your external AI agent | Shown by Workday when you configure the AI agent |
| `WORKDAY_AGENT_CLIENT_SECRET` | The OAuth client secret of your external AI agent | Shown by Workday once when you configure the AI agent |
| `WORKDAY_REDIRECT_URI` | The callback URL of your wrapper, for example, `https://localhost:5000/callback` | It must match the **Redirect URI** that you set in Agent Management Hub exactly |
| `WORKDAY_SSA_ID` | The ID of Workday Self-Service Agent | <span style="color: #c0392b;">**TODO:** Confirm that Self-Service Agent has the same ID, `6bfadd7c014610000dffae8d77c00000`, in every tenant and region, and where customers find it.</span> |

## Set up Workday for the AI agent

Do these tasks in your Workday tenant.

### Create an API client for registration

You register an external AI agent through the ASOR API, so you first need an API client that can call it.

1. Search for the task **Register API Client** (or **Register API Client for Integrations**), and then click **Create**.
1. For **Client Grant Type**, select **Authorization Code Grant**, and for **Access Token Type**, select **Bearer**.
1. For **Redirection URI**, enter your wrapper's callback URL.
1. Under **Scope (Functional Areas)**, add **Agent System of Record**, and select **Include Workday Owned Scope**.
1. Save the client ID and client secret.

### Look up the platform and provider IDs

Run the tasks **View Agent Platforms** and **View Agent Providers**. For a custom AI agent, use the platform `OTHER` and the provider `SELF-BUILT`.

### Register the external AI agent in Workday

Workday has no UI for registering an external AI agent. Sign in with the API client from the previous section (Authorization Code grant), and then register the AI agent with the ASOR API. The following request registers an AI agent with one delegate skill whose tool is Self-Service Agent:

```http
POST https://us.agent.workday.com/asor/v1/agentDefinition
Authorization: Bearer <token from the registration API client>
wd-agent-tenant-alias: <tenant>
Content-Type: application/json

{
  "name": "Okta XAA PoC Agent",
  "description": "Calls Workday Self-Service Agent on behalf of the signed-in user.",
  "url": "https://<your AI agent>",
  "provider": {"id": "Provider=SELF-BUILT"},
  "platform": {"id": "Platform=OTHER"},
  "version": "1.0.0",
  "capabilities": {"streaming": false, "pushNotifications": false, "stateTransitionHistory": false},
  "defaultInputModes": [{"type": "text/plain"}],
  "defaultOutputModes": [{"type": "text/plain"}, {"type": "application/json"}],
  "skills": [{
    "id": "ssa-agent-as-a-tool",
    "name": "Workday Self-Service Agent",
    "description": "Answers the signed-in user's questions with Workday Self-Service Agent",
    "inputModes": [{"type": "text/plain"}],
    "outputModes": [{"type": "text/plain"}, {"type": "application/json"}]
  }],
  "workdayConfig": [{
    "skillId": "ssa-agent-as-a-tool",
    "executionMode": {"id": "Mode=Delegate"},
    "workdayResources": [{
      "tool_name": "Workday Self-Service Agent",
      "description": "SSA tool",
      "agent_resource": {"id": "6bfadd7c014610000dffae8d77c00000"}
    }]
  }]
}
```

The response echoes the definition with the new AI agent `id`. If you post the same name, version, and provider again, Workday updates the definition instead of creating one. A `GET` request to the same URL lists all definitions.

> **Note:** ASOR runs on the agent gateway, not on your tenant's services host. Send the `wd-agent-tenant-alias` header on every ASOR call, because ASOR can't otherwise tell which tenant the call is for.

### Configure and activate the AI agent

1. In Workday, go to **Agent Management Hub** > **Agent Registry**, select your AI agent, and then click **Configure Agent**.
1. Turn on the `ssa-agent-as-a-tool` skill.
1. For **Available To**, select the security groups whose members can use the AI agent, for example, **Employee as Self**. Users also need permission to use the Self-Service Agent itself.
1. For **Redirect URI**, enter your wrapper's callback URL. It must match `WORKDAY_REDIRECT_URI` exactly.
1. Copy the OAuth **client ID** and **client secret** that Workday shows, along with the authorize, token, and endpoint URLs. Workday shows the secret only once, so store it in a secrets manager.
1. Click **Activate Agent**. Workday creates an Agent System User and an Agent Security Group for the AI agent. The **All AI Agent Accounts** report lists them.

If you lose the client secret, open the AI agent's profile, go to **Credentials**, and click **Generate a New Client Secret**.

## Add Okta authentication to your AI agent

The `token_exchange.py` module that you create here has no dependency on Workday.

<AiAgentTokenExchangeModule/>

## Integrate the token exchange with Workday

This section is specific to Workday. Here you sign the user in to Workday as a delegate and call Workday Self-Service Agent over A2A. You then wire the result into your FastAPI app alongside the token exchange from the previous section.

<span style="color: #c0392b;">**TODO:** Confirm that engineering wants customers to follow this pattern, in which the wrapper runs the Okta exchange as a gate, and then calls Self-Service Agent with a Workday delegate token. Engineering verified the Workday calls on 2026-10-26 with a shell probe script and not with Python, so confirm that the Python in this section, including the token refresh request and the `tasks/get` polling call, matches Workday's behavior.</span>

### Add the FastAPI and Workday dependencies

Add these to the same `requirements.txt`, alongside the token exchange dependencies:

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
okta-workday-agent/
├── main_workday.py   # FastAPI entry point: token exchange + Workday call
├── token_exchange.py # Okta token exchange module
├── requirements.txt
└── .env              # Secrets (gitignored)
```

### Create your environment file

Create a `.env` file with both the Okta values and the Workday values that you collected in [Collect your configuration values](#collect-your-configuration-values).

### Sign the user in to Workday as a delegate

Workday issues a delegate token only after the user signs in and consents once. The sign-in uses the Authorization Code grant with PKCE. Without a PKCE code challenge, the token endpoint returns `invalid_request`.

```python
import base64
import hashlib
import os
import secrets
import time
from urllib.parse import urlencode

import httpx

WORKDAY_TENANT = os.environ["WORKDAY_TENANT"]
GATEWAY = os.environ["WORKDAY_AGENT_GATEWAY"]
CLIENT_ID = os.environ["WORKDAY_AGENT_CLIENT_ID"]
CLIENT_SECRET = os.environ["WORKDAY_AGENT_CLIENT_SECRET"]
REDIRECT_URI = os.environ["WORKDAY_REDIRECT_URI"]
TOKEN_URL = f"{GATEWAY}/auth/oauth2/{WORKDAY_TENANT}/token"


def new_pkce_pair() -> tuple[str, str]:
    """Return a PKCE code verifier and its S256 code challenge."""
    verifier = secrets.token_urlsafe(64)
    digest = hashlib.sha256(verifier.encode()).digest()
    challenge = base64.urlsafe_b64encode(digest).rstrip(b"=").decode()
    return verifier, challenge


def build_authorize_url(state: str, challenge: str) -> str:
    params = {
        "response_type": "code",
        "client_id": CLIENT_ID,
        "redirect_uri": REDIRECT_URI,
        "state": state,
        "code_challenge": challenge,
        "code_challenge_method": "S256",
    }
    return f"{GATEWAY}/auth/authorize/{WORKDAY_TENANT}?{urlencode(params)}"


def _token_record(body: dict) -> dict:
    # Workday returns expires_in as a string, such as "14400", and sometimes as an integer.
    return {
        "access_token": body["access_token"],
        "refresh_token": body.get("refresh_token"),
        "expires_at": time.time() + int(body["expires_in"]) - 60,
    }


def exchange_code(code: str, verifier: str) -> dict:
    resp = httpx.post(
        TOKEN_URL,
        data={
            "grant_type": "authorization_code",
            "code": code,
            "code_verifier": verifier,
            "client_id": CLIENT_ID,
            "client_secret": CLIENT_SECRET,
        },
    )
    resp.raise_for_status()
    return _token_record(resp.json())


def refresh_workday_token(refresh_token: str) -> dict:
    resp = httpx.post(
        TOKEN_URL,
        data={
            "grant_type": "refresh_token",
            "refresh_token": refresh_token,
            "client_id": CLIENT_ID,
            "client_secret": CLIENT_SECRET,
        },
    )
    resp.raise_for_status()
    record = _token_record(resp.json())
    # Keep the old refresh token if Workday doesn't return a new one.
    record["refresh_token"] = record["refresh_token"] or refresh_token
    return record
```

The Workday access token is valid for 4 hours and the refresh token for 24 hours. Refresh the token instead of asking the user to sign in again.

> **Important:** Don't present the Okta-issued `id_token`, ID-JAG, or `access_token` to Workday. The Okta tokens authorize the call, and the Workday delegate token is the credential for the call itself.

### Call Self-Service Agent over A2A

Workday publishes an A2A agent card for Self-Service Agent. The card uses A2A protocol version `0.3.0` with the `JSONRPC` transport, and it lists the skills that are available to the signed-in user. To ask a question, send a JSON-RPC `message/send` request to the same endpoint.

```python
import uuid

SSA_ID = os.environ["WORKDAY_SSA_ID"]
A2A_URL = f"{GATEWAY}/v1/a2a/{WORKDAY_TENANT}/{SSA_ID}"


def get_agent_card(workday_token: str) -> dict:
    resp = httpx.get(
        f"{A2A_URL}/.well-known/agent-card.json",
        headers={"Authorization": f"Bearer {workday_token}"},
    )
    resp.raise_for_status()
    return resp.json()


def _a2a_call(workday_token: str, method: str, params: dict) -> dict:
    resp = httpx.post(
        A2A_URL,
        headers={"Authorization": f"Bearer {workday_token}"},
        json={"jsonrpc": "2.0", "id": str(uuid.uuid4()), "method": method, "params": params},
        timeout=60,
    )
    resp.raise_for_status()
    body = resp.json()
    if "error" in body:
        raise RuntimeError(f"Workday A2A error: {body['error']}")
    return body["result"]


def ask_self_service_agent(workday_token: str, prompt: str) -> str:
    result = _a2a_call(
        workday_token,
        "message/send",
        {
            "message": {
                "kind": "message",
                "role": "user",
                "messageId": str(uuid.uuid4()),
                "parts": [{"kind": "text", "text": prompt}],
            }
        },
    )

    # If the task is still running, poll until it finishes.
    deadline = time.monotonic() + 60
    while result.get("status", {}).get("state") in ("submitted", "working"):
        if time.monotonic() > deadline:
            raise TimeoutError("Workday didn't finish in time.")
        time.sleep(2)
        result = _a2a_call(workday_token, "tasks/get", {"id": result["id"]})

    texts = [
        part["text"]
        for artifact in result.get("artifacts", [])
        for part in artifact.get("parts", [])
        if part.get("kind") == "text"
    ]
    return "\n".join(texts)
```

The completed task holds the answer in `result.artifacts[].parts[].text`. The last `agent` message in `result.history` holds it too.

> **Note:** With a delegate token, Self-Service Agent answers from the signed-in user's own Workday record and under that user's Workday permissions. The answer doesn't come from text that your wrapper typed. Workday also records the activity of the AI agent. To review it, run the **View AI Agent User Audit Trail** report.

As an alternative to A2A, you can call Workday's Model Context Protocol (MCP) server at `POST {gateway}/mcp` with the same delegate token. This lets you call Agent-Ready Tools directly instead of Self-Service Agent. See the Workday documentation in [See also](#see-also).

## Wire it into the FastAPI entry point

In your app's entry point, call the two token exchange functions in order, and then call Workday with the signed-in user's delegate token. If the user hasn't signed in to Workday yet, the entry point returns a sign-in URL. The following example `main_workday.py` imports the reusable token exchange module and adds only the Workday-specific wiring:

```python
import secrets
import time

import jwt
from fastapi import FastAPI, HTTPException
from fastapi.responses import RedirectResponse
from pydantic import BaseModel

from token_exchange import get_id_jag, get_access_token
# The Workday functions from the previous steps: new_pkce_pair, build_authorize_url,
# exchange_code, refresh_workday_token, ask_self_service_agent

app = FastAPI()

# In-memory stores for this example. In production, keep each user's Workday
# refresh token in a secrets manager or an encrypted store.
PENDING: dict[str, dict] = {}   # state -> {"sub": ..., "verifier": ...}
WORKDAY_TOKENS: dict[str, dict] = {}  # Okta user sub -> Workday token record


class InvokeRequest(BaseModel):
    id_token: str
    prompt: str


@app.get("/workday/login")
def workday_login(sub: str) -> RedirectResponse:
    state = secrets.token_urlsafe(16)
    verifier, challenge = new_pkce_pair()
    PENDING[state] = {"sub": sub, "verifier": verifier}
    return RedirectResponse(build_authorize_url(state, challenge))


@app.get("/callback")
def workday_callback(code: str, state: str) -> dict:
    pending = PENDING.pop(state, None)
    if pending is None:
        raise HTTPException(status_code=400, detail="Unknown state")
    WORKDAY_TOKENS[pending["sub"]] = exchange_code(code, pending["verifier"])
    return {"ok": True, "message": "Workday sign-in complete. Retry your request."}


def get_workday_token(sub: str) -> str:
    record = WORKDAY_TOKENS.get(sub)
    if record is None:
        raise HTTPException(
            status_code=409,
            detail={"error": "workday_sign_in_required", "login": f"/workday/login?sub={sub}"},
        )
    if time.time() >= record["expires_at"]:
        record = WORKDAY_TOKENS[sub] = refresh_workday_token(record["refresh_token"])
    return record["access_token"]


@app.post("/invoke")
def invoke(request: InvokeRequest) -> dict:
    # Okta authentication. If either step fails, the exception stops the request
    # before your wrapper calls Workday.
    id_jag = get_id_jag(request.id_token)
    get_access_token(id_jag)

    # The org authorization server already validated the id_token in step 1.
    # Decoding it here only reads the user's identity to find their Workday
    # token. It isn't used to make an authorization decision.
    user_claims = jwt.decode(request.id_token, options={"verify_signature": False})

    # Platform integration (Workday)
    workday_token = get_workday_token(user_claims["sub"])
    answer = ask_self_service_agent(workday_token, request.prompt)

    return {
        "ok": True,
        "user": user_claims.get("email"),
        "answer": answer,
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=5000)
```

The `/callback` path must match the **Redirect URI** that you set in Agent Management Hub. The sign-in is a one-time step for each user. After it, `/invoke` runs without interaction until the refresh token expires.

> **Note:** Exchange the token on each request instead of caching it. The access token is valid for 24 hours, but the ID-JAG is valid for only five minutes. A cached user token carries far more risk than the exchange costs. Steps 1 and 2 are also one retryable unit. If step 2 fails, repeat both steps from the `id_token`, because the ID-JAG may have expired.

> **Important:** Before you use this pattern in production, add your own protection against `id_token` replay. This wrapper accepts an `id_token` in the request body. The exchange proves that the token is valid, not that it came from the caller's own sign-in session. A stolen `id_token` can be replayed until it expires. Take the `id_token` from your wrapper's own sign-in session instead of the request body. If you keep the request body parameter, check the following claims. The `aud` equals the OIDC app's client ID, and `iss` is your Okta org. `exp` hasn't passed, and `nonce` matches if your wrapper started the sign-in.

## Verify the configuration

<AiAgentVerifyConfiguration/>

## Obtain a test ID token

<AiAgentObtainTestIdToken/>

## Run an end-to-end invocation

Start the entry point locally:

```bash
python3 main_workday.py
```

Sign the user in to Workday once. Replace `<sub>` with the `sub` claim of your test ID token and open the following URL in a browser. Sign in to Workday and click **Allow**:

```text
http://localhost:5000/workday/login?sub=<sub>
```

In another terminal, send a request with your test ID token. This confirms the full `id_token`, ID-JAG, `access_token`, and Workday round trip:

```bash
curl -s -X POST http://localhost:5000/invoke \
  -H "Content-Type: application/json" \
  -d "{\"id_token\": \"$ID_TOKEN\", \"prompt\": \"Who am I? Tell me my name and job title from Workday, in one sentence.\"}"
```

A successful response includes the answer from the Self-Service Agent. The name and job title come from Workday's own record for the signed-in user:

```json
{
  "ok": true,
  "user": "jessie.smith@example.com",
  "answer": "According to Workday, your name is Jessie Smith and your job title is Chief Human Resources Officer."
}
```

<span style="color: #c0392b;">**TODO:** Replace this sample with a real response from this guide's FastAPI code. Engineering's confirmed output came from a shell probe. Their tenant isn't federated with the Okta org, so the Workday sign-in used a Workday demo user instead of the Okta user. Engineering also didn't capture the **View AI Agent User Audit Trail** report for the run.</span>

To confirm the negative case, send the request without a valid `id_token`. You can also send an `id_token` for a user who isn't assigned to the OIDC app. The Okta exchange fails and your wrapper doesn't call Workday.

## Troubleshoot your integration

The following errors are specific to the Workday integration:

| Error | Root cause | Fix |
| --- | --- | --- |
| `invalid_request` with no description from `/auth/oauth2/{tenant}/token` | The authorization request was sent without PKCE | Send `code_challenge` (S256) on the authorize request and `code_verifier` on the token request |
| `404 Not Available` from `https://{tenant host}/asor/v1/agentDefinition` | ASOR runs on the agent gateway, not on the tenant's services host | Use `https://us.agent.workday.com/asor/v1/...` with the `wd-agent-tenant-alias` header |
| ASOR can't determine the tenant | The `wd-agent-tenant-alias` header is missing | Send the header on every ASOR call |
| You can't find a place to register the external AI agent in the Workday UI | Workday defines external AI agents only through the ASOR API | Register the AI agent with the API. See [Register the external AI agent in Workday](#register-the-external-ai-agent-in-workday) |
| The OAuth client secret is gone after you configure the AI agent | Workday shows the secret only once | Open the AI agent's profile, go to **Credentials**, and click **Generate a New Client Secret** |
| A user can't use the AI agent | The user isn't in a security group on the skill's **Available To** list, or isn't allowed to use Self-Service Agent | Add the group when you configure the AI agent. Check the **View Security for Agent Skill** task |
| A redirect URI mismatch at the authorize or token step | The redirect URI doesn't match the value in Agent Management Hub | Use the same URI in Agent Management Hub, in `WORKDAY_REDIRECT_URI`, and in your callback route |
| The token response parses incorrectly | Workday returns `expires_in` as a string, such as `"14400"`, and sometimes as an integer | Accept both, as `int(body["expires_in"])` does in this guide |
| Workday answers for a different person than the Okta user | The Workday sign-in doesn't go through Okta | Configure Workday SSO with Okta so that the delegate sign-in lands on Okta |
| Import credentials fail validation | The Workday API client's scope doesn't include both **System** and **Agent System of Record** | In Workday, edit the API client's functional area scope to include both |
| Okta can't reach the Workday authorization host during setup | The app integration's **Site URL** field is missing or incorrect | Set the **Site URL** to your Workday sign-in URL on the app integration's **General** tab |
| Okta step 2 returns `access_denied` with "Policy evaluation failed" | The custom authorization server's access policy rule doesn't cover this AI agent or scope | Add or restore a rule for this AI agent with the JWT bearer grant and the scope. Keep one rule for each AI agent |

<span style="color: #c0392b;">**TODO:** Add the import error messages that the Admin Console shows for Workday. For example, for an invalid token endpoint or an API client without the **Agent System of Record** scope. Engineering's notes describe the import flow from provider code and not from the Admin Console.</span>

The following errors come from the Okta token exchange and are covered in [Set up imported AI agent token exchange: Troubleshooting](/docs/guides/ai-agent-third-party-token-exchange/main/#troubleshooting):

* `invalid_scope: openid not allowed`
* `invalid_client: JWKSet not configured`
* `invalid_client: kid is invalid`
* `access_denied: no_matching_policy`
* `Only service apps can use client_credentials`

## Next steps

Your AI agent can now authenticate as a user and call Okta-protected resources on their behalf. To define the resources and scopes that the AI agent can reach, see [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/). The Okta for AI Agents documentation also covers governing access to AI agents.

## See also

* [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/)
* [Set up imported AI agent token exchange](/docs/guides/ai-agent-third-party-token-exchange/)
* [Connect External Agents to Workday Using A2A](https://developer.workday.com/doc/GUID-f07913bb-126c-4284-aad8-753d94802615-enHYPHENus.md)
* [Connect an External Agent with Workday MCP](https://developer.workday.com/doc/GUID-03605c39-71d3-4314-bf71-97f274df457c-enHYPHENus.md)
