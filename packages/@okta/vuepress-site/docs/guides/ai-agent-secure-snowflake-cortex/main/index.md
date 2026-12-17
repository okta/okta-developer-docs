---
title: Secure a Snowflake Cortex AI agent
excerpt: Learn how to add Okta authentication to a Snowflake Cortex AI agent
layout: Guides
---
<ApiLifecycle access="ie" />

This guide shows you how to build a FastAPI wrapper that authenticates users with Okta. The wrapper performs Okta's two-step token exchange, and then runs a Snowflake Cortex AI agent through the Snowflake REST API. Unlike most other platforms, Snowflake validates the Okta access token itself. Snowflake maps the token that your wrapper sends to a user and role, and the Cortex AI agent runs with that user's grants.

The Okta authentication is a two-step token exchange that's the same for any AI agent, regardless of the platform it runs on. This guide first introduces what the integration needs to do and provides sample code functions that implement the authentication. It then shows the Snowflake-specific code and configuration that consumes it.

<span style="color: #c0392b;">**TODO:** Confirm the guide title and slug. Snowflake's product name is Cortex Agents, and the guide currently uses "Snowflake Cortex AI agent" and `ai-agent-secure-snowflake-cortex`. The slug is a permanent URL. Confirm whether the guide should also cover Snowflake Intelligence, which is a separate surface that this guide doesn't address.</span>

> **Note**: To enable AI agent token exchange, you must first subscribe to Okta for AI Agents. Contact your Okta account team to enable the feature.

---

#### Learning outcomes

* Understand what a registered AI agent must do to authenticate as a signed-in user with Okta.
* Add a token exchange module to your AI agent.
* Configure Snowflake to trust Okta access tokens with an External OAuth security integration.
* Run a Snowflake Cortex AI agent as the signed-in user with the Okta access token.
* Verify and test the end-to-end flow with a real Okta ID token.

#### What you need

* An [Identity Engine](/docs/concepts/oie-intro/) org with the Okta for AI Agents feature enabled
* A Snowflake account where you can use the `ACCOUNTADMIN` role, and a Snowflake user whose login name matches the Okta username
* A Snowflake account in a region that supports Cortex Agents. Cortex Agents are available in commercial regions and in some U.S. government regions. In government regions, an account admin must turn on the `CORTEX_ENABLED_CROSS_REGION` account parameter. Some government regions aren't supported. See [Cortex Agents](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents) in the Snowflake documentation.
* A Snowflake Cortex AI agent that you can call. See [Set up Snowflake for the AI agent](#set-up-snowflake-for-the-ai-agent). To create the AI agent, you need the `CREATE AGENT` privilege on the schema. To use `CREATE OR REPLACE`, you also need `OWNERSHIP` of the existing AI agent.
* A Snowflake Cortex AI agent identity registered in Okta. See [Register your AI agent in Okta](#register-your-ai-agent-in-okta).
* [Python](https://www.python.org/) 3.10 or later

---

## Overview

An AI agent has no inherent knowledge of an Okta user. To let it act for a specific user without sharing long-lived credentials, the AI agent exchanges the user's identity for a short-lived, narrowly scoped access token. The AI agent then uses that token to call protected resources.

The integration has two parts:

* Okta authentication. The AI agent performs a two-step token exchange:
  1. Exchange the user's `id_token` for an Identity Assertion JWT authorization grant (ID-JAG) at the org authorization server.
  1. Exchange the ID-JAG for a scoped `access_token` at a custom authorization server.

  This logic is identical for any AI agent. You add it once as a reusable module. See [Add Okta authentication to your AI agent](#add-okta-authentication-to-your-ai-agent).

* Platform integration (Snowflake-specific). Snowflake hosts no customer code for Cortex AI agents, so the token exchange runs in your wrapper. Your wrapper sends the Okta access token to the Snowflake REST API as the credential. Snowflake's External OAuth integration validates the token's issuer, signing keys, and audience, maps its `sub` claim to a Snowflake user, and takes the session role from a `session:role:` scope. See [Integrate the token exchange with Snowflake](#integrate-the-token-exchange-with-snowflake).

<!-- TODO: Replace this text-based diagram with an image.

```text
User
  { "prompt": "..." } + server-side session (id_token, nonce)
    |
    v
Validate the id_token (signature, iss, aud, exp, nonce)
    |
    v
Okta authentication (token_exchange.py)
  Step 1: id_token  ->  ID-JAG        (Org AS:    /oauth2/v1/token)
  Step 2: ID-JAG    ->  access_token  (Custom AS: /oauth2/{custom-as-id}/v1/token)
          scp = xaa:read session:role:XAA_AGENT_ROLE, sub = user, cid = AI agent
    |
    v
Platform integration (Snowflake: main_snowflake.py)
  Step 3: (optional) ask Snowflake who it thinks the caller is
          (SQL API: /api/v2/statements)
  Step 4: run the Cortex AI agent
          (/api/v2/databases/{db}/schemas/{schema}/agents/{name}:run)
          Authorization: Bearer <Okta access_token>
    |
    v
Snowflake External OAuth: validate iss, JWKS, aud, then map sub to a user
    |
    v
Cortex AI agent answer
```-->

> **Note:** The Okta `access_token` is the only credential that Snowflake sees. Your wrapper holds no Snowflake secret. The `sub` claim identifies the user, the `cid` claim identifies the AI agent, and the `session:role:` scope sets the Snowflake role. If either token exchange step fails, your wrapper doesn't call Snowflake.

For the conceptual background on AI agent token exchange, see [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/).

### Token types

Several tokens are in play. Don't confuse them.

| Token | Travels | Issued by | Used for |
| --- | --- | --- | --- |
| Okta `id_token` | Your app's sign-in session | Okta | The input to the token exchange, and the source of the user's display name |
| ID-JAG | Your wrapper to Okta only | Okta org authorization server | An intermediate token that expires after 300 seconds |
| Okta `access_token` | Your wrapper to Snowflake | Okta custom authorization server | The only credential that Snowflake sees. It identifies the user, the AI agent, and the role. |

## Before you begin

The token exchange depends on Okta objects that you configure once per org. Confirm that the following are in place before you add any integration code. For detailed steps, see [Set up imported AI agent token exchange](/docs/guides/ai-agent-third-party-token-exchange/).

* An OIDC web app integration that signs users in and issues the `id_token` that your AI agent exchanges. Use the Authorization Code grant type and the `openid profile email` scopes. The `id_token` must have an `aud` claim equal to this app's client ID.
* A custom authorization server. Use the built-in `default` server or create one.
* A custom scope on the custom authorization server, such as `xaa:read`.
* A Snowflake role scope on the custom authorization server, such as `session:role:XAA_AGENT_ROLE`. See [Add the Snowflake role scope in Okta](#add-the-snowflake-role-scope-in-okta).
* A Snowflake Cortex AI agent identity registered in Okta that uses `private_key_jwt` client authentication, with its public key (JWK) registered. Link the OIDC web app, set the custom authorization server, include both scopes, and activate the AI agent. See [Register your AI agent in Okta](#register-your-ai-agent-in-okta).

  > **Note:** Okta doesn't retain the AI agent's private key. Store it in a secrets manager when you generate it, because Okta shows it only once.

* An access policy rule on the custom authorization server that enables the JWT bearer grant type (`urn:ietf:params:oauth:grant-type:jwt-bearer`), adds the AI agent as an allowed client, and includes the audience, both scopes, and a user or group condition.

### Import your AI agent from Snowflake

Okta discovers Snowflake Cortex AI agents and imports them as AI agent identities. Snowflake AI agent import is generally available to all orgs, and you don't turn on a feature flag. In orgs with unified AI agent identity, imported AI agents land in a staging list for you to review first.

Importing an AI agent doesn't configure it for token exchange. Okta creates the AI agent identity, its workload principal, and an OAuth client whose client ID is the AI agent's ID. The OAuth client allows the token exchange and JWT bearer grant types and uses `private_key_jwt` client authentication, but it has no key pair or JWKS. Okta imports the AI agent as staged, with an inactive principal. Before the AI agent can run a token exchange, you must review it, add a public key, and activate it. See [Register your AI agent in Okta](#register-your-ai-agent-in-okta).

> **Note:** Create the Cortex AI agent in Snowflake before you import it. See [Create the Cortex AI agent](#create-the-cortex-ai-agent).

#### Create the import integration in Snowflake

Okta authorizes the import as the Snowflake user who signs in at consent, and it imports every AI agent that the user's default role can see. Create a dedicated, low-privilege user for the import, and grant its role `USAGE` on only the AI agents that you want to import.

Run the following SQL as `ACCOUNTADMIN`, or as a role with the `CREATE INTEGRATION` privilege. Replace `<okta-org>` with your Okta domain. Use the database, schema, and AI agent names from [Create the Cortex AI agent](#create-the-cortex-ai-agent).

```sql
CREATE ROLE IF NOT EXISTS OKTA_AGENT_IMPORT_ROLE;
GRANT USAGE ON DATABASE XAA_DB TO ROLE OKTA_AGENT_IMPORT_ROLE;
GRANT USAGE ON SCHEMA XAA_DB.AGENTS TO ROLE OKTA_AGENT_IMPORT_ROLE;
GRANT USAGE ON AGENT XAA_DB.AGENTS.GREETER TO ROLE OKTA_AGENT_IMPORT_ROLE;

CREATE USER IF NOT EXISTS OKTA_IMPORT_USER
  DEFAULT_ROLE = OKTA_AGENT_IMPORT_ROLE;
GRANT ROLE OKTA_AGENT_IMPORT_ROLE TO USER OKTA_IMPORT_USER;

CREATE OR REPLACE SECURITY INTEGRATION okta_agent_import
  TYPE = OAUTH
  ENABLED = TRUE
  OAUTH_CLIENT = CUSTOM
  OAUTH_CLIENT_TYPE = 'CONFIDENTIAL'
  OAUTH_REDIRECT_URI = 'https://<okta-org>/oauth2/v1/sts/callback'
  OAUTH_ISSUE_REFRESH_TOKENS = TRUE
  OAUTH_REFRESH_TOKEN_VALIDITY = 7776000
  OAUTH_ANY_ROLE_MODE = 'ENABLE';

SELECT SYSTEM$SHOW_OAUTH_CLIENT_SECRETS('OKTA_AGENT_IMPORT');
```

To import every AI agent in a schema, use `GRANT USAGE ON ALL AGENTS IN SCHEMA` or `GRANT USAGE ON FUTURE AGENTS IN SCHEMA` instead of a grant on a single AI agent. `SYSTEM$SHOW_OAUTH_CLIENT_SECRETS` returns the `OAUTH_CLIENT_ID` and `OAUTH_CLIENT_SECRET` values that you enter in Okta. Store them in a secrets manager.

Keep the following in mind:

* `OAUTH_ANY_ROLE_MODE = 'ENABLE'` is required, because Okta requests the `session:role-any` scope. With the default `DISABLE`, consent fails with `The OAuth integration does not permit session:role-any scope. Contact your administrator to enable OAUTH_ANY_ROLE_MODE on the integration.`
* `OAUTH_REFRESH_TOKEN_VALIDITY = 7776000` is 90 days, which is the maximum. After the refresh token expires, an admin must authorize the import again.
* The import user's default role can't be `ACCOUNTADMIN`, `SECURITYADMIN`, `ORGADMIN`, or `GLOBALORGADMIN`, because Snowflake never allows those roles in an OAuth session.
* If you sign in at consent as an admin instead of the import user, Okta imports every AI agent that the admin's default role can see.

#### Enable the import in Okta

1. In the Admin Console, go to **Applications** > **Applications**, and then select your Snowflake app integration.
1. On the **General** tab, set **Subdomain** to your Snowflake account identifier, so that `https://<Subdomain>.snowflakecomputing.com` is your account URL. Okta builds the account URL from this field. The import form has no account URL field.
1. On the **AI agent import** tab, select **Enable AI agent import**.
1. Under **Credentials**, enter the **Client ID** and **Client secret** from `SYSTEM$SHOW_OAUTH_CLIENT_SECRETS`.
1. Optional. To limit the import, enter the database and schema scopes. Enter one tag for each `DATABASE.SCHEMA` pair, for example, `XAA_DB.AGENTS`. If you leave this field empty, Okta scans every database and schema that the role can see. If a scope doesn't exist, authorization fails with `Some of the specified Snowflake database/schema scopes could not be found.`
1. Click **Test and Save**, and then sign in to Snowflake as the import user.

The import runs, and the AI agents appear in Okta with the external ID `DATABASE.SCHEMA.AGENT_NAME`, for example, `XAA_DB.AGENTS.GREETER`.

<span style="color: #c0392b;">**TODO (Brian):** Confirm the Admin Console labels in this import section on a current org, including **Subdomain**, **AI agent import**, **Credentials**, the database and schema scopes field, and **Test and Save**. Engineering's description uses the internal field name `importScopes` for the scopes field.</span>

### Register your AI agent in Okta

After you import the AI agent, review it and set up its identity:

1. In the Admin Console, go to **Directory** > **AI Agents**, and then select the imported AI agent. In orgs with unified AI agent identity, review it in the staging list first. Okta imports the AI agent as staged and inactive, and it has no key pair, so you add a public key and activate it in the following steps.
1. On the **User access** tab, click **Allow user access**, and then link the OIDC web app that signs users in. Either create an OIDC app linked to this AI agent, or select your existing OIDC app. Click **Save**.

   > **Important:** This action permanently links the AI agent to the app. To change the link, delete the AI agent and recreate it. Each app links to one AI agent, and each AI agent links to one app.

1. On the **Client registration** tab, click **Configure** next to **Public/private key**, select **Okta** to manage your public/private key, click **Add public key**, and then click **Generate new key**. Copy the private key and store it in a secrets manager, because Okta shows it only once. Click **Done**.
1. Copy the **Client ID**, which starts with `wlp`, and the public key's **Key ID**. You need them for `AGENT_CLIENT_ID` and `AGENT_KEY_ID`, respectively.
1. On the **Resource connections** tab, click **Add resource connection**. For **Resource type**, select **Authorization server**, and then select your custom authorization server. Under **Scopes**, select **Only allow**, enter your custom scope, for example, `xaa:read`, and then click **Add**. You add the Snowflake role scope here after you create it in [Add the Snowflake role scope in Okta](#add-the-snowflake-role-scope-in-okta).
1. Click **Actions** > **Activate**, and then click **Confirm**.

> **Note:** If you create the OIDC app from the AI agent's **User access** tab, the app shares the AI agent's client ID. In that case, the OIDC client ID and `AGENT_CLIENT_ID` are the same `wlp` value. If you select an existing OIDC app, the two values differ, and the `id_token` `aud` claim holds the OIDC app's client ID.
>
> Don't use the **Machine access** tab. It wires the AI agent as a resource that other callers invoke, which isn't what this guide does.

### Add the Snowflake role scope in Okta

Snowflake sets the session role from a scope named `session:role:<ROLE>`. Use the Snowflake role that you create in [Create the role and user](#create-the-role-and-user), for example, `XAA_AGENT_ROLE`. Add the scope in three places:

1. In the Admin Console, go to **Security** > **API** > **Authorization Servers**, select your custom authorization server, and then open the **Scopes** tab. Click **Add Scope**, and enter `session:role:XAA_AGENT_ROLE`. Enter it exactly as written, because it's case-sensitive. The scope doesn't need consent, and it isn't a default scope.
1. On the **Access Policies** tab, edit the rule that covers your AI agent, and add the scope next to `xaa:read` under **Scopes requested**.
1. Go to **Directory** > **AI Agents**, select your AI agent, and open the **Resource connections** tab. Edit the **default** connection, and add the scope to **Only allow**, or select **Allow all**.

> **Important:** Don't skip step 3. Without it, step 1 of the token exchange fails with `invalid_scope: The following scopes are not allowed for this request: [session:role:XAA_AGENT_ROLE]`, even though the scope exists on the authorization server.

The issuer stays `https://{yourOktaDomain}/oauth2/default` and the audience stays `api://default`. No other Okta change is needed.

<span style="color: #c0392b;">**TODO (Brian):** Confirm the Admin Console labels in this section on a current org. The engineering page uses the same labels, but they come from the PoC org.</span>

## Collect your configuration values

Your FastAPI app reads these values as environment variables. The token exchange module uses the first group. The second group is specific to Snowflake.

<AiAgentOktaConfigValues/>

Set `OKTA_SCOPE` to both scopes, separated by a space, for example, `xaa:read session:role:XAA_AGENT_ROLE`.

**Snowflake and sign-in values (used by the platform integration):**

| Environment variable | Description | Where to find it |
| --- | --- | --- |
| `OIDC_CLIENT_ID` | The client ID of the OIDC app that signs users in. Your wrapper checks that the `id_token` `aud` claim equals this value. | The OIDC app's **General** tab. It equals `AGENT_CLIENT_ID` if you created the app from the AI agent's **User access** tab. |
| `SNOWFLAKE_ACCOUNT_URL` | The full URL of your Snowflake account, for example, `https://myorg-myaccount.snowflakecomputing.com` | The Snowflake account URL in Snowsight |
| `SNOWFLAKE_ROLE` | The role that the AI agent runs with, for example, `XAA_AGENT_ROLE`. It must match the `session:role:` scope. | See [Create the role and user](#create-the-role-and-user) |
| `SNOWFLAKE_WAREHOUSE` | The warehouse for the SQL API check, for example, `XAA_WH` | See [Create the role and user](#create-the-role-and-user) |
| `CORTEX_AGENT_DATABASE` | The database that holds the Cortex AI agent, for example, `XAA_DB` | See [Create the Cortex AI agent](#create-the-cortex-ai-agent) |
| `CORTEX_AGENT_SCHEMA` | The schema that holds the Cortex AI agent, for example, `AGENTS` | See [Create the Cortex AI agent](#create-the-cortex-ai-agent) |
| `CORTEX_AGENT_NAME` | The name of the Cortex AI agent, for example, `GREETER` | See [Create the Cortex AI agent](#create-the-cortex-ai-agent) |

## Set up Snowflake for the AI agent

Run the following SQL as `ACCOUNTADMIN` in a Snowsight worksheet. The names are examples. The Snowflake user's login name must be the Okta username, because Snowflake matches it to the access token's `sub` claim.

### Create the security integration

An External OAuth security integration tells Snowflake to trust access tokens from your Okta custom authorization server. Replace `<okta-org>` with your Okta domain.

```sql
USE ROLE ACCOUNTADMIN;

CREATE OR REPLACE SECURITY INTEGRATION okta_xaa
  TYPE = EXTERNAL_OAUTH
  ENABLED = TRUE
  EXTERNAL_OAUTH_TYPE = OKTA
  EXTERNAL_OAUTH_ISSUER = 'https://<okta-org>/oauth2/default'
  EXTERNAL_OAUTH_JWS_KEYS_URL = 'https://<okta-org>/oauth2/default/v1/keys'
  EXTERNAL_OAUTH_AUDIENCE_LIST = ('api://default')
  EXTERNAL_OAUTH_TOKEN_USER_MAPPING_CLAIM = 'sub'
  EXTERNAL_OAUTH_SNOWFLAKE_USER_MAPPING_ATTRIBUTE = 'login_name';
```

Snowflake treats these parameters as case-sensitive, so copy the issuer and URLs exactly. Set the audience to the token's `aud` claim, which is `api://default` for the default authorization server. Don't use the account URL that Snowflake's own Okta guide uses.

### Create the role and user

By default, Snowflake blocks `ACCOUNTADMIN`, `SECURITYADMIN`, `ORGADMIN`, and `GLOBALORGADMIN` for External OAuth, so create a dedicated role.

```sql
CREATE ROLE IF NOT EXISTS XAA_AGENT_ROLE;
GRANT DATABASE ROLE SNOWFLAKE.CORTEX_AGENT_USER TO ROLE XAA_AGENT_ROLE;

CREATE USER IF NOT EXISTS XAA_TEST_USER
  LOGIN_NAME = '<Okta username, for example user@example.com>'
  DEFAULT_ROLE = XAA_AGENT_ROLE;
GRANT ROLE XAA_AGENT_ROLE TO USER XAA_TEST_USER;

CREATE WAREHOUSE IF NOT EXISTS XAA_WH
  WAREHOUSE_SIZE = XSMALL AUTO_SUSPEND = 60 AUTO_RESUME = TRUE;
GRANT USAGE ON WAREHOUSE XAA_WH TO ROLE XAA_AGENT_ROLE;
```

The role needs the `SNOWFLAKE.CORTEX_AGENT_USER` database role (or `SNOWFLAKE.CORTEX_USER`), `USAGE` on the warehouse, database, schema, and AI agent, and privileges on whatever objects the AI agent's tools use. These grants are enough for the example AI agent in this guide.

The warehouse is for the optional SQL API check in this guide. Any Cortex AI agent tool that uses a warehouse also needs it.

### Create the Cortex AI agent

Create a database, a schema, and a Cortex AI agent that greets the signed-in user. The AI agent needs no tools for this test.

```sql
CREATE DATABASE IF NOT EXISTS XAA_DB;
CREATE SCHEMA IF NOT EXISTS XAA_DB.AGENTS;
GRANT USAGE ON DATABASE XAA_DB TO ROLE XAA_AGENT_ROLE;
GRANT USAGE ON SCHEMA XAA_DB.AGENTS TO ROLE XAA_AGENT_ROLE;

CREATE OR REPLACE AGENT XAA_DB.AGENTS.GREETER
  COMMENT = 'Okta token exchange test AI agent'
  FROM SPECIFICATION
  $$
  models:
    orchestration: auto
  instructions:
    response: "The message says who the signed-in user is. Reply with exactly one sentence: Hello <name>, Snowflake received your request through Okta."
  $$;
GRANT USAGE ON AGENT XAA_DB.AGENTS.GREETER TO ROLE XAA_AGENT_ROLE;
```

A real Cortex AI agent adds tools such as Cortex Analyst and Cortex Search. The caller's role then needs access to their semantic views, search services, and warehouses. This is where per-user delegation pays off, because the AI agent can reach only what the signed-in user's role can reach.

## Add Okta authentication to your AI agent

The `token_exchange.py` module that you create here has no dependency on Snowflake.

<AiAgentTokenExchangeModule/>

## Integrate the token exchange with Snowflake

This section is specific to Snowflake. Here you send the Okta access token to Snowflake and run the Cortex AI agent. Then you wire the result into your FastAPI app, alongside the token exchange from the previous section.

### Add the FastAPI and Snowflake dependencies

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
okta-snowflake-agent/
├── main_snowflake.py # FastAPI entry point: token exchange + Cortex AI agent call
├── token_exchange.py # Okta token exchange module
├── requirements.txt
└── .env              # Secrets (gitignored)
```

### Create your environment file

Create a `.env` file with both the Okta values and the Snowflake values that you collected in [Collect your configuration values](#collect-your-configuration-values). The entry point loads this file with `python-dotenv` when it starts.

Put `AGENT_PRIVATE_KEY_JWK` on one line and wrap the JSON in single quotes, for example, `AGENT_PRIVATE_KEY_JWK='{"kty":"RSA", ...}'`.

### Send the Okta access token to Snowflake

Every Snowflake REST call uses the same four headers. The `X-Snowflake-Authorization-Token-Type: OAUTH` header tells Snowflake that the bearer value is an External OAuth token.

```python
import os
import httpx

SNOWFLAKE_ACCOUNT_URL = os.environ["SNOWFLAKE_ACCOUNT_URL"]
SNOWFLAKE_ROLE = os.environ["SNOWFLAKE_ROLE"]
SNOWFLAKE_WAREHOUSE = os.environ["SNOWFLAKE_WAREHOUSE"]
CORTEX_AGENT_DATABASE = os.environ["CORTEX_AGENT_DATABASE"]
CORTEX_AGENT_SCHEMA = os.environ["CORTEX_AGENT_SCHEMA"]
CORTEX_AGENT_NAME = os.environ["CORTEX_AGENT_NAME"]


def snowflake_headers(access_token: str) -> dict:
    return {
        "Authorization": f"Bearer {access_token}",
        "X-Snowflake-Authorization-Token-Type": "OAUTH",
        "Content-Type": "application/json",
        "Accept": "application/json",
    }
```

### Confirm the Snowflake user (optional)

Use the SQL API to ask Snowflake who it thinks the caller is. This proves that Snowflake accepted the Okta token and mapped it to a user and role.

```python
def snowflake_whoami(access_token: str) -> list:
    resp = httpx.post(
        f"{SNOWFLAKE_ACCOUNT_URL}/api/v2/statements",
        headers=snowflake_headers(access_token),
        json={
            "statement": "SELECT CURRENT_USER() AS u, CURRENT_ROLE() AS r",
            "warehouse": SNOWFLAKE_WAREHOUSE,
            "role": SNOWFLAKE_ROLE,
            "timeout": 60,
        },
    )
    resp.raise_for_status()
    return resp.json()["data"]  # for example, [["XAA_TEST_USER", "XAA_AGENT_ROLE"]]
```

### Run the Cortex AI agent

The message text carries the signed-in user's verified name and email from the `id_token`. This is a display convenience only. Snowflake's authorization comes from the access token, not from the message.

```python
def run_cortex_agent(access_token: str, prompt: str, user_claims: dict) -> str:
    text = (
        f"The signed-in user is {user_claims.get('name')} ({user_claims.get('email')}), "
        f"verified by Okta. {prompt}"
    )
    headers = snowflake_headers(access_token)
    headers["X-Snowflake-Role"] = SNOWFLAKE_ROLE
    resp = httpx.post(
        f"{SNOWFLAKE_ACCOUNT_URL}/api/v2/databases/{CORTEX_AGENT_DATABASE}"
        f"/schemas/{CORTEX_AGENT_SCHEMA}/agents/{CORTEX_AGENT_NAME}:run",
        headers=headers,
        json={
            "messages": [{"role": "user", "content": [{"type": "text", "text": text}]}],
            "stream": False,
        },
        timeout=120,
    )
    resp.raise_for_status()
    content = resp.json().get("content", [])
    return " ".join(item["text"] for item in content if item.get("type") == "text")
```

With `"stream": False` and `Accept: application/json`, the response is one JSON object, and the answer is in the `content` items with `type` set to `text`. The `content` array holds a `thinking` item before the `text` item, so filter on `type` instead of reading the first item. If you omit `stream`, the default is `true` and Snowflake returns server-sent events instead.

## Wire it into the FastAPI entry point

In your app's entry point, read the user's `id_token` from a server-side session, validate it, call the two token exchange functions in order, and then call Snowflake with the access token. The following example `main_snowflake.py` imports the reusable token exchange module and adds the `id_token` validation and the Snowflake-specific wiring:

```python
import os

import jwt
from dotenv import load_dotenv
from fastapi import Cookie, FastAPI, HTTPException
from jwt import PyJWKClient
from pydantic import BaseModel

load_dotenv()  # Load the .env file before token_exchange reads the environment

from token_exchange import get_id_jag, get_access_token
# snowflake_whoami and run_cortex_agent from the previous steps

OKTA_ISSUER = f"https://{os.environ['OKTA_DOMAIN']}"
OIDC_CLIENT_ID = os.environ["OIDC_CLIENT_ID"]
jwks_client = PyJWKClient(f"{OKTA_ISSUER}/oauth2/v1/keys")

# Replace this dictionary with your app's server-side session store. Your sign-in
# callback saves the user's id_token and the nonce that it sent in the sign-in request.
SESSIONS: dict[str, dict] = {}

app = FastAPI()


class InvokeRequest(BaseModel):
    prompt: str


def validate_id_token(id_token: str, expected_nonce: str | None) -> dict:
    # Verify the signature against the org's JWKS, and check iss, aud, and exp
    signing_key = jwks_client.get_signing_key_from_jwt(id_token)
    claims = jwt.decode(
        id_token,
        signing_key.key,
        algorithms=["RS256"],
        audience=OIDC_CLIENT_ID,
        issuer=OKTA_ISSUER,
        options={"require": ["exp", "iss", "aud"]},
    )
    # The nonce must match the one that your app sent at sign-in
    if claims.get("nonce") != expected_nonce:
        raise jwt.InvalidTokenError("The nonce doesn't match the sign-in request")
    return claims


@app.post("/invoke")
def invoke(request: InvokeRequest, session_id: str | None = Cookie(default=None)) -> dict:
    # Take the id_token from the caller's own server-side session, not from the request body
    session = SESSIONS.get(session_id)
    if not session:
        raise HTTPException(status_code=401, detail="No signed-in session")
    try:
        user_claims = validate_id_token(session["id_token"], session.get("nonce"))
    except jwt.PyJWTError as e:
        raise HTTPException(status_code=401, detail=f"Invalid id_token: {e}")

    # Okta authentication. If either step fails, the exception stops the request
    # before your wrapper calls Snowflake.
    id_jag = get_id_jag(session["id_token"])
    access_token = get_access_token(id_jag)

    # Platform integration (Snowflake)
    snowflake_user = snowflake_whoami(access_token)
    answer = run_cortex_agent(access_token, request.prompt, user_claims)

    return {
        "ok": True,
        "snowflake_user": snowflake_user,
        "answer": answer,
    }


if __name__ == "__main__":
    import uvicorn

    # For local testing only. A real app creates the session in its sign-in callback.
    if os.environ.get("TEST_ID_TOKEN"):
        SESSIONS["local-test"] = {"id_token": os.environ["TEST_ID_TOKEN"], "nonce": None}

    uvicorn.run(app, host="127.0.0.1", port=8000)
```

> **Note:** Cache the ID-JAG and access token in process until their `exp` claim, keyed per user, so that your wrapper doesn't repeat the two-step exchange on every request. Never share a cached token between users. The ID-JAG is valid for only five minutes, and steps 1 and 2 are one retryable unit. If step 2 fails, repeat both steps from the `id_token`, because the ID-JAG may have expired.

> **Important:** Before you use this pattern in production, protect your wrapper against `id_token` replay. An `id_token` that the wrapper accepts in a request body can be replayed by anyone who steals it, until it expires, because the exchange proves that the token is valid, not that it came from the caller's own sign-in session. Take the `id_token` from your app's server-side session, as this example does. Validate its signature against the org's JWKS, and check `iss`, `aud` (your OIDC app's client ID), `exp`, and `nonce` (the one that you sent at sign-in). The example `SESSIONS` dictionary and `TEST_ID_TOKEN` setting are for local testing only.

## Verify the configuration

<AiAgentVerifyConfiguration/>

## Obtain a test ID token

<AiAgentObtainTestIdToken/>

## Run an end-to-end invocation

Start the entry point locally with your test ID token. The `TEST_ID_TOKEN` setting creates a local test session that's named `local-test`, because your wrapper reads the `id_token` from a server-side session:

```bash
TEST_ID_TOKEN="$ID_TOKEN" python3 main_snowflake.py
```

In another terminal, send a request in that session. This confirms the full `id_token`, ID-JAG, `access_token`, and Snowflake round trip:

```bash
curl -s -X POST http://localhost:8000/invoke \
  -H "Content-Type: application/json" \
  -H "Cookie: session_id=local-test" \
  -d '{"prompt": "Greet me by name in one sentence."}'
```

A successful response shows the Snowflake user and role that Snowflake mapped from the access token, and the Cortex AI agent's answer:

```json
{
  "ok": true,
  "snowflake_user": [["XAA_TEST_USER", "XAA_AGENT_ROLE"]],
  "answer": "Hello Jessie Smith, Snowflake received your request through Okta."
}
```

This confirms three things:

* **Okta:** The final access token has the user as `sub`, the AI agent as `cid`, and the Snowflake role scope in `scp`.
* **Snowflake:** With nothing but that token, Snowflake resolves the session to `XAA_TEST_USER` with the role `XAA_AGENT_ROLE`.
* **Cortex AI agent:** The AI agent runs as that user and greets them by their Okta name.

### Trace the request in Snowflake

The SQL API statement appears in Snowflake query history under the user and role that Snowflake mapped from the access token. The query ID is the `statementHandle` value in the SQL API response, so you can trace a request. For example, run the following statement, and replace `<statementHandle>` with the value from the response:

```sql
SELECT query_id, user_name, role_name, warehouse_name, execution_status
FROM TABLE(INFORMATION_SCHEMA.QUERY_HISTORY())
WHERE query_id = '<statementHandle>';
```

For this request, the statement shows the user `XAA_TEST_USER`, the role `XAA_AGENT_ROLE`, the warehouse `XAA_WH`, and the status `SUCCESS`. The `ACCOUNT_USAGE.QUERY_HISTORY` view shows the same statement, but it can lag by about 45 minutes.

## Troubleshoot your integration

The following errors are specific to the Snowflake integration:

| Error | Root cause | Fix |
| --- | --- | --- |
| Okta step 1 fails with `invalid_scope: The following scopes are not allowed for this request: [session:role:...]` | The scope isn't in the AI agent's resource connection allowlist. Adding it to the authorization server and the access policy rule isn't enough. | On the AI agent's **Resource connections** tab, edit the **default** connection and add the scope to **Only allow**. See [Add the Snowflake role scope in Okta](#add-the-snowflake-role-scope-in-okta). |
| Snowflake returns `401` with `{"code":"390303","message":"Invalid OAuth access token. null"}`. The SQL API and the `:run` call return the same response. | The access token is expired, or the issuer, JWKS URL, or audience in the security integration doesn't match the token | Get a new access token. Set `EXTERNAL_OAUTH_ISSUER` to the token's `iss` claim and `EXTERNAL_OAUTH_AUDIENCE_LIST` to its `aud` claim (`api://default`). Parameters are case-sensitive. |
| Snowflake accepts the token but can't find the user | No Snowflake user has a `login_name` equal to the token's `sub` claim | Set `LOGIN_NAME` on the Snowflake user to the Okta username |
| Wrong role, or role errors | The token has no `session:role:<ROLE>` scope, or the role isn't granted to the user | Add the scope, and run `GRANT ROLE ... TO USER ...` |
| You can't use `ACCOUNTADMIN`, `SECURITYADMIN`, `ORGADMIN`, or `GLOBALORGADMIN` | Snowflake blocks these roles for External OAuth by default | Use a dedicated role |
| The AI agent call returns `401` with `{"code":"399513","message":"The agent does not exist or access is not authorized for the current role. ...: DB.SCHEMA.AGENT"}` | The AI agent name is wrong, or the role lacks `USAGE` on the AI agent. Snowflake returns the same response for both cases. | Check the AI agent name, and run the `USAGE` grants in [Set up Snowflake for the AI agent](#set-up-snowflake-for-the-ai-agent) |
| Your wrapper returns `401` with `Invalid id_token` or `No signed-in session` | The session has no `id_token`, or the `id_token` is expired, or its signature, `iss`, `aud`, or `nonce` check failed | Sign in again, and check that `OIDC_CLIENT_ID` is the client ID of the OIDC app that issued the `id_token` |
| The response is a stream, not JSON | `stream` defaults to `true` | Send `"stream": false` and `Accept: application/json` |
| `scopes_supported` in the authorization server metadata doesn't list `session:role:...` | The metadata omits custom scopes | No action is needed. The scope still works. |

The following errors come from the Okta token exchange and are covered in [Set up imported AI agent token exchange: Troubleshooting](/docs/guides/ai-agent-third-party-token-exchange/main/#troubleshooting):

* `invalid_scope: openid not allowed`
* `invalid_client: JWKSet not configured`
* `invalid_client: kid is invalid`
* `access_denied: no_matching_policy`
* `Only service apps can use client_credentials`

## Next steps

Your AI agent can now authenticate as a user and call Okta-protected resources on their behalf. To define the resources and scopes that you permit the AI agent to reach, see [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/). For more information, see the Okta for AI Agents documentation on governing access to AI agents.

To let a caller use several Snowflake roles, add one `session:role:` scope for each role, or use the `EXTERNAL_OAUTH_ANY_ROLE_MODE` parameter with the `session:role-any` scope. To create Snowflake users automatically from Okta, see the SCIM provisioning in Okta's Snowflake app integration.

## See also

* [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/)
* [Set up imported AI agent token exchange](/docs/guides/ai-agent-third-party-token-exchange/)
* [Snowflake Cortex Agents](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents)
* [Configure Okta for External OAuth](https://docs.snowflake.com/en/user-guide/oauth-okta)
* [Run a Cortex Agent (REST API)](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-run)
