---
title: Configure an Agent Gateway
meta:
  - name: description
    content: Configure an Agent Gateway so AI agents can connect and invoke tools with enforced identity and policy.
layout: Guides
---

Agent Gateway is an Okta-secured endpoint that aggregates tools from multiple remote MCP servers and enforces identity and policy on every tool call. In the Okta API, an Agent Gateway is represented as a virtual MCP server (vMCP). This guide walks you through the API steps to configure an Agent Gateway. After you finish, an MCP client, such as Claude Code or Agentforce, can connect to the gateway and invoke tools.

> **Note:** This guide covers the steps to configure Agent Gateway using the Okta API. For instructions on connecting your agent to an Agent Gateway that's already set up, see [Configure an AI agent for Agent Gateway](/docs/guides/ai-configure-agent-for-gateway/).

---

#### Learning outcomes

* Register an Agent Gateway.
* Create an AI agent link.
* Retrieve a virtual MCP server.
* Connect the Agent Gateway to a remote MCP server and expose specific tools.
* Activate the gateway so AI agents can invoke tools.
* Delete an Agent Gateway.

#### What you need

* An Okta org with an Okta for AI Agents subscription. Contact [Okta Support](https://support.okta.com) to enable access to the virtual MCP servers research feature.
* At least one remote MCP server registered in Okta
* A user for testing
* The super admin role

---

## Overview

Configuring Agent Gateway involves creating a custom authorization server and then creating the Agent Gateway, which Okta automatically links to. Then, you connect the Agent Gateway to remote MCP servers. You select which tools to expose and select the AI agents that can call the Agent Gateway. The following sections walk you through the API calls required to complete this configuration and activate the gateway.

## Create the Agent Gateway

Creating the Agent Gateway registers the gateway endpoint in Okta and creates its `WorkloadPrincipal` identity. See [Create a virtual MCP](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpregistration/other/createvirtualmcp). The Agent Gateway is created in `INACTIVE` status and isn't reachable by AI agents until you activate it. See [Activate the Agent Gateway](#activate-the-agent-gateway).

> **Note:** When you create the Agent Gateway, Okta automatically creates a custom authorization server. Okta supports only one custom authorization server per Agent Gateway.

### Request

```json
POST /workload-principals/api/v1/virtual-mcp-servers
Authorization: Bearer {token}
Content-Type: application/json

{
  "resourcePath": "engineering-tools",
  "profile": {
    "displayName": "Engineering Tools",
    "description": "Aggregated MCP tools for engineering workflows"
  }
}
```

> **Note**: The `resourcePath` value must be unique within your org and can't change after creation.

### Response

```http
  202 Accepted
  Location: https://{yourOktaDomain}/workload-principals/api/v1/operations/op-4e5f6g7h
```

Poll the `Location` URL until the status is `COMPLETED` or `FAILED`. See [Poll for operation status](#poll-for-operation-status).

When the operation completes, retrieve the Agent Gateway ([Retrieve a virtual MCP](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpregistration/other/getvirtualmcp)) to get its vMCP ID and ORN for subsequent steps:

### Request

```http
  GET /workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k
  Authorization: Bearer {token}
```

### Response

```json
{
  "id": "wlp1aB2cD3eF4gH5iJ6k",
  "orn": "orn:okta:directory:00o1gjjp4jsdR3Sww4x7:workload-principals:virtual-mcp:wlp1aB2cD3eF4gH5iJ6k",
  "status": "INACTIVE",
  "profile": {
    "displayName": "Engineering Tools",
    "description": "Aggregated MCP tools for engineering workflows"
  },
  "created": "2025-06-01T10:00:00Z",
  "lastUpdated": "2025-06-01T10:00:00Z",
  "_links": {
    "self": {
      "href": "https://{yourOktaDomain}/workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k"
    },
    "resource-server": {
      "href": "https://{yourOktaDomain}/resource-servers/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k"
    }
  }
}
```

> **Note**: Make note of the `orn` in the response. You need this for more requests.

## Create an AI agent link

The AI agent link declares that the MCP client app is authorized to delegate to this Agent Gateway on behalf of users. The gateway rejects token exchanges without a valid AI agent link in place. The Okta APIs call this object a delegation link. See [Create a delegation link](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/delegationlinks/other/createdelegationlink).

### Request

```json
POST /workload-principals/api/v1/delegation-links
Authorization: Bearer {token}
Content-Type: application/json

{
  "from": {
    "type": "OKTA_AUTHORIZATION_SERVER",
    "clientOrn": "orn:okta:directory:{orgId}:workload-principals:ai-agents:{agentId}",
    "tokenType": "ACCESS_TOKEN"
  },
  "to": {
    "resourceOrn": "orn:okta:directory:00o1gjjp4jsdR3Sww4x7:workload-principals:virtual-mcp:wlp1aB2cD3eF4gH5iJ6k"
  }
}
```

The `resourceOrn` is the `orn` value from the "create the agent gateway" response in the [last section](#create-the-agent-gateway). The `from.clientOrn` value in this example references the AI agent's ORN. If you're delegating to an MCP client app, reference the MCP client app's OAuth 2.0 ORN instead (`orn:okta:idp:00o11edPwGqbUrsDm0g4:apps:oidc:0oafxqCAJWWGELFTYASJ`).

### Response

```http
  201 Created
```

```json
{
  "id": "dlk1a2b3c4d5e6f7g8h9",
  "from": {
    "type": "OKTA_AUTHORIZATION_SERVER",
    "clientOrn": "orn:okta:directory:{orgId}:workload-principals:ai-agents:{agentId}",
    "tokenType": "ACCESS_TOKEN"
  },
  "to": {
    "resourceOrn": "orn:okta:directory:00o1gjjp4jsdR3Sww4x7:workload-principals:virtual-mcp:wlp1aB2cD3eF4gH5iJ6k",
    "authorizationServerOrn": "orn:okta:idp:00o11edPwGqbUrsDm0g4:authorization_servers:aus5rb5mt2H3d1TJd0h7"
  },
  "_links": {
    "self": {
      "href": "https://{yourOktaDomain}/workload-principals/api/v1/delegation-links/dlk1a2b3c4d5e6f7g8h9"
    }
  }
}
```

> **Note:** The `to.authorizationServerOrn` value in the response is read-only. Okta infers it automatically from the Agent Gateway's linked custom authorization server, so you don't need to supply it in the request.

## Retrieve the virtual MCP server

Before you create a connection to a remote MCP server, retrieve your org's virtual MCP server. The response includes the `resourceUrl` that you use as your Agent Gateway URL. See [Retrieve the Virtual MCP Server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/virtualmcpserverresource/other/getvirtualmcpserver).

### Request

```http
  GET /resource-servers/api/v1/virtual-mcp-servers/{virtualMcpServerId}
  Authorization: Bearer {token}
```

### Response

```json
{
  "id": "wlp1aB2cD3eF4gH5iJ6k",
  "orn": "orn:okta:directory:00o1gjjp4jsdR3Sww4x7:resource-servers:virtual-mcp:wlp1aB2cD3eF4gH5iJ6k",
  "resourcePath": "production",
  "resourceUrl": "https://{yourOktaSubdomain}.gateway.okta.com/mcp/production",
  "status": "ACTIVE",
  "profile": {
    "displayName": "Production MCP Servers",
    "description": "Groups all production MCP servers for the engineering team"
  },
  "created": "2025-06-01T10:00:00Z",
  "lastUpdated": "2025-06-15T14:30:00Z",
  "_links": {
    "self": {
      "href": "https://{yourOktaDomain}/resource-servers/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k"
    },
    "authorization-servers": {
      "href": "https://{yourOktaDomain}/resource-servers/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/authorization-servers"
    },
    "tools": {
      "href": "https://{yourOktaDomain}/resource-servers/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/tools"
    }
  }
}
```

## Discover tools on an XAA-configured MCP server

Before you add tools to the gateway, Okta must discover which tools the remote MCP server offers. For an MCP server that uses XAA, the way Okta gets an access token for discovery depends on the authorization server that protects the MCP server.

Okta handles discovery differently for each type of authorization server:

* **Okta custom authorization server**: Okta gets the access token directly from the custom authorization server. You don't enter a client ID or client secret. You select the scopes when you configure the MCP server.
* **External authorization server**: Enter the client ID and client secret that the MCP server's provider registered for Okta. Okta uses them to get the access token. Direct connections don't require this step. Tool discovery and gateways do. An MCP server without credentials can't be added to a gateway. For discovery, Okta sets the ID-JAG subject for the admin who starts discovery. It uses the authorization server's optional `subjectMappingExpression`. If there's no expression, it uses the admin's Okta user ID. If the authorization server doesn't publish a well-known metadata endpoint, Okta can't discover its token endpoint. In that case, register the MCP server manually and enter the token endpoint. In the Admin Console, enter it on the **Edit Cross App Access (XAA)** page. With the API, set `tokenEndpoint` when you [add an authorization server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/addmcpserverauthorizationserver) with `type` set to `MANUAL`. To change it later, [update the authorization server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/updatemcpserverauthorizationserver).

Treat the discovered tool list as informational. When an AI agent connects to an MCP server directly, it performs its own discovery with its own client ID. The tools that it sees can differ from the tools that Okta discovered.

After discovery succeeds, create the connection and then select the tools to expose.

<!--
  TODO before publishing (confirm, then remove this comment):
  - Q12 still soft (Kevin Tang): the external authorization server handles an unoffered scope or an empty scope list, and discovery and the connection "probably" end in a generic error. Ask for the actual error, or leave undocumented. The program page (v68, issue 7) still says NEEDS SCOPING.
  - Manual registration (Q13, Raymond Jia, Kevin Tang): ships with GA. The API text above comes from the okta-oas3 spec (checked 2026-12-03, master d44f8e720): POST (addMCPServerAuthorizationServer, `type: MANUAL`) and PATCH (updateMCPServerAuthorizationServer) on /resource-servers/api/v1/mcp-servers/{mcpServerId}/authorization-servers. The same PATCH also takes `protocolSupported`, `subjectMappingExpression` (behind SECURE_AI_MCP_SERVERS_XAA_FOR_EXTERNAL_AS), and `registrationEndpoint`. Decide whether to add a request and response example and document `protocolSupported` and `subjectMappingExpression`. Ashim Nanda's P1 OKTA-1344818 (2026-12-03) says saving edited authorization server settings for an XAA configuration returns 403. Kevin Tang says it's a bug with PATCH on the authorization server, seen when an admin edits an authorization server such as the subject mapping expression after creating the MCP server. Antoine Crepin saw the same error when editing Subject Format. Ashim's workaround is to leave the Authorization server settings form on its defaults. Nobody has said that editing only the token endpoint fails. Raymond Jia opened okta-core PR 145947 at 13:16 CST (he thinks it was a permissions problem unrelated to gateway work) and was still building to test it. Before publishing, confirm that PR 145947 merged and that the PATCH, including a `tokenEndpoint` edit, works. If it doesn't, drop the update link from the manual registration sentence.
  - Kevin Tang (OKTA-1318840, Resolved): the discovery API layer is merged. Confirm whether this guide documents the discovery API or the Admin Console (Help Center) owns discovery. Add request and response examples only if the API is public.
  - The discovery subject text above comes from Kevin Tang (PR 145717, email claim ships at GA, discovery fires only grant.id_jag). It is not yet in the spec or the program page.
  - Default subject conflict: for Q3, Kevin Tang said that with no `subjectMappingExpression` Okta uses the Okta user ID, and the text above says the same. In the OKTA-1344818 thread (12:20 CST) he said the default mapping expression is already the email, though he was "not 100% sure". Antoine Crepin's demo worked with the default. Susan sent Kevin this question, with the delegation link and scope fix timing questions, in a direct message on 2026-12-03. Wait for his answer, then fix the two sentences about the default in the discovery bullet above and the "Subject mapping" bullet in Considerations.
-->

## Create a connection to a remote MCP server

A resource connection authorizes the gateway to obtain tokens for a remote MCP server at runtime. Create one connection per remote MCP server, and then activate each connection before tool calls can succeed. The connection type depends on the authorization server that protects the remote MCP server:

* `IDENTITY_ASSERTION_MCP_SERVER`: Use this type when an Okta custom authorization server protects the remote MCP server. The gateway gets the access token through XAA.
* `STS_ACCESS_TOKEN`: Use this type for all other remote MCP servers. If an external authorization server protects the MCP server and you configured XAA, the connection references client authentication settings that have the XAA purpose. Okta then uses an ID-JAG to get the access token. Otherwise, the gateway uses the OAuth STS token exchange.

For an `IDENTITY_ASSERTION_MCP_SERVER` connection, set `scopeCondition` to `ALL_SCOPES` and `scopes` to `["*"]`. Okta uses the scopes from the token request settings.

The connection's `credential` references the token request settings by ORN. The create operation returns an `id`, not an ORN, so build the ORN from that `id`: `orn:okta:idp:{orgId}:token-request-settings:{id}`. Create the token request settings first with `POST /resource-servers/api/v2/token-request-settings`.

When an Okta custom authorization server protects the remote MCP server, add the gateway to that authorization server's policy. Use the existing custom authorization server settings in the Admin Console.

See [Create a virtual MCP connection](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpconnections/other/createvirtualmcpconnection).

<!--
  TODO before publishing (confirm, then remove this comment):
  - Add a request and response example for IDENTITY_ASSERTION_MCP_SERVER. The V1 spec (okta-oas3 specs/monolith/secures-ai/spec/v1/ai-agents/connections/virtual-mcp-connections.yaml, behind SECURE_AI_GATEWAY_XAA) takes connectionType, resource.orn, authorizationServer.orn, credential (credentialType TOKEN_REQUEST_SETTINGS plus an orn), scopeCondition (ALL_SCOPES), and scopes (["*"]).
  - ORN (Kevin Tang, 2026-12-03): the admin builds the token request settings ORN from the id that POST token-request-settings returns. Returning the ORN in the response would probably be post-GA, so revisit this sentence after GA. The create operation is V2 only (createTokenRequestSettingsV2, tag ResourceServerTokenRequestSettingsV2), and the guide has no V2 links, so the sentence has no link. Add one if the V2 reference is published.
  - Kevin Tang asked "What validation are we referring to?" about delegation link validation under XAA (see the concept page TODO). Susan answered him by direct message on 2026-12-03. No reply yet, so the text says nothing about it.
  - Q14: the admin adds the gateway to the custom authorization server policy in the existing UI (Isaiah Cummins, 2026-12-03). Susan asked Barbara for her product docs topic. It isn't published yet, but Barbara will give Susan an alias. Add the link with that alias (the other product docs links in this repo use the help.okta.com/okta_help.htm?type=oie&id={alias} form), and confirm that the doc covers adding the gateway to a custom authorization server policy. The link won't resolve until the doc publishes, so check it before this guide goes live.
  - Ashim Nanda's CT24 bugs (2026-12-02, #agent-gateway-xaa): OKTA-1343323 says creating an STS_ACCESS_TOKEN connection through the V1 API with valid client auth settings fails with 400 "The resource ORN does not resolve to an active MCP server", while the V2 API accepts the same settings. The request example below uses V1. Recheck before publishing. OKTA-1343326 (P2) says tool discovery rejects valid credentials after SECURE_AI_GATEWAY_XAA is turned off and on.
-->

### Create the connection

#### Request

```json
POST /workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/connections
Authorization: Bearer {token}
Content-Type: application/json

{
  "connectionType": "STS_ACCESS_TOKEN",
  "resource": {
    "orn": "orn:okta:idp:00o1n8sbwArJ7OQRw406:client_auth_settings:rsc2c8xwvBn4h2Ry50g7"
  }
}
```

The `resource.orn` value references the `ClientAuthSettings` record for the remote MCP server. Use the same `ClientAuthSettings` record that tool discovery used, because a different one can cause runtime failures. Okta infers `resourceIndicator` from that resource automatically, so you don't need to send it. To override it later, send a `PATCH` request to the connection.

#### Response

```http
  201 Created
```

```json
{
  "connectionType": "STS_ACCESS_TOKEN",
  "id": "mcn9i0j1k2l3m4n5o6p7",
  "orn": "orn:okta:idp:00o1n8sbwArJ7OQRw406:connections:mcn9i0j1k2l3m4n5o6p7",
  "status": "ACTIVE",
  "resourceIndicator": "https://mcp.example.com",
  "resource": {
    "resourceType": "MCP_SERVER",
    "orn": "orn:okta:directory:00o1n8sbwArJ7OQRw406:resource-servers:mcp:mcp2c8xwvBn4h2Ry50g7",
    "name": "GitHub MCP Server",
    "mcpServerId": "mcp2c8xwvBn4h2Ry50g7",
    "endpointUrl": "https://mcp.example.com",
    "clientAuthSettings": {
      "orn": "orn:okta:idp:00o1n8sbwArJ7OQRw406:client_auth_settings:rsc2c8xwvBn4h2Ry50g7",
      "name": "GitHub OAuth Config",
      "_links": {
        "self": {
          "href": "https://{yourOktaDomain}/resource-servers/api/v1/client-auth-settings/rsc2c8xwvBn4h2Ry50g7"
        }
      }
    }
  },
  "_links": {
    "self": {
      "href": "https://{yourOktaDomain}/workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/connections/mcn9i0j1k2l3m4n5o6p7"
    }
  }
}
```

Repeat this step for each remote MCP server that you want to connect to this gateway.

To change a connection later, send a `PATCH` request to the same connection URL. On an `STS_ACCESS_TOKEN` connection, you can update only the `resourceIndicator` field. On an `IDENTITY_ASSERTION_MCP_SERVER` connection, you can update only the `scopeCondition` and `scopes` fields. Okta uses all scopes for the connection, whatever values you send.

### Considerations

Keep the following in mind when the gateway uses XAA to get access tokens for a remote MCP server:

* **No scope downscoping**: The gateway requests all of the scopes that are configured for the connection. For an external authorization server, the scopes come from the client authentication settings. For a custom authorization server, they come from the token request settings. To limit what an AI agent can do, select specific tools in [Add tools](#add-tools). Connections that an AI agent makes directly to an MCP server, without the gateway, still support downscoping.
* **Shared client identity**: All gateways that use the same MCP server share one client identity. The remote authorization server can't tell one gateway from another. The gateway is the policy boundary, so use its tool selection and authorization policy to control access.
* **One set of XAA credentials per gateway**: An authorization server can have more than one set of XAA credentials. A gateway uses only one of those sets to connect to the authorization server that protects a remote MCP server.
* **Subject mapping**: When an AI agent calls a tool, Okta sets the ID-JAG subject for the user whose agent made the call. It uses the external authorization server's optional `subjectMappingExpression`. If there's no expression, it uses the user's Okta user ID. If you change the expression, Okta issues a new access token instead of reusing a cached one.
* **Separate credentials for XAA and STS**: You can't share one set of client credentials between XAA and the OAuth STS token exchange. An MCP server can have both, so create a separate set of credentials for each.
* **Blocked deletion**: You can't delete token request settings while an active gateway connection uses them. Delete the connection first. You also can't delete an authorization server or a set of client credentials that XAA tool discovery uses.

<!--
  TODO before publishing (confirm, then remove this comment):
  - Kevin Tang confirmed on 2026-12-03 that scopes are forced to all on an IDENTITY_ASSERTION_MCP_SERVER connection after an incoming bug fix. Before the fix, an admin can still narrow scopes. Recheck the "No scope downscoping" bullet and the PATCH sentence after the fix ships.
  - Q9 (Raymond Jia, confirmed by Kevin Tang): an authorization server can have multiple XAA credential sets, but one gateway uses only one. Choosing all scopes saves an explicit list. The program page (decision 14) still says one XAA configuration per authorization server. Ask Kevin Huang to update it. Also confirm with Antoine Crepin / Kevin Huang that "Shared client identity" still holds, since the 2026-10-01 decision predates the multiple-credential-set design.
  - Q11 half answered (Kevin Tang): token request settings are blocked from deletion while an active connection uses them. OKTA-1326716, OKTA-1326717, and OKTA-1326718 are Resolved, but their titles cover deletion blocks for XAA tool discovery only. The "Blocked deletion" bullet says exactly that. Ask Justin Abrokwah whether an authorization server or client credential set is also blocked while a gateway connection uses it, then widen the bullet.
-->

## Add tools

Define which tools from each remote MCP server are exposed through the Agent Gateway. AI agents only see the tools that you select here. Okta manages capabilities per connection, so you add or replace tools for one connection at a time.

### Add a single tool

See [Add a capability to a virtual MCP connection](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpconnections/other/addvirtualmcpconnectioncapability).

#### Request

```json
POST /workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/connections/mcn9i0j1k2l3m4n5o6p7/capabilities
Authorization: Bearer {token}
Content-Type: application/json

{
  "sourceOrn": "orn:okta:directory:00o1gjjp4jsdR3Sww4x7:resource-servers:mcp:ems8nUa7p0g4zrZbs2f4:tools:emt1aB2cD3eF4gH5iJ6k",
  "alias": "get_github_issues"
}
```

The `sourceOrn` value identifies the tool on the remote MCP server. The `alias` value is optional. If you omit it, the alias defaults to the tool's name as the remote server reports it. Aliases must be unique within the Agent Gateway.

#### Response

```json
{
  "id": "vsc1aB2cD3eF4gH5iJ6k",
  "sourceOrn": "orn:okta:directory:00o1gjjp4jsdR3Sww4x7:resource-servers:mcp:ems8nUa7p0g4zrZbs2f4:tools:emt1aB2cD3eF4gH5iJ6k",
  "connectionOrn": "orn:okta:idp:00o1gjjp4jsdR3Sww4x7:connections:mcn9i0j1k2l3m4n5o6p7",
  "type": "TOOL",
  "status": "VALID",
  "profile": {
    "name": "get_issues",
    "description": "Get issues from a repository",
    "alias": "get_github_issues"
  }
}
```

The `status` field indicates whether the tool still exists on the remote server. `VALID` means the last discovery run found the tool. `INVALID` means it didn't.

### Replace all tools for a connection

To set the complete tool list for a connection in one call, use `PUT`. Okta removes any tool for that connection that you don't include in the request. Tools on other connections aren't affected. See [Replace all capabilities for a virtual MCP connection](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpconnections/other/replacevirtualmcpconnectioncapabilities).

#### Request

```json
PUT /workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/connections/mcn9i0j1k2l3m4n5o6p7/capabilities
Authorization: Bearer {token}
Content-Type: application/json

{
  "data": [
    {
      "sourceOrn": "orn:okta:directory:00o1gjjp4jsdR3Sww4x7:resource-servers:mcp:ems8nUa7p0g4zrZbs2f4:tools:emt1aB2cD3eF4gH5iJ6k",
      "alias": "get_github_issues"
    },
    {
      "sourceOrn": "orn:okta:directory:00o1gjjp4jsdR3Sww4x7:resource-servers:mcp:ems8nUa7p0g4zrZbs2f4:tools:emt7lM8nO9pQ0rS1tU2v"
    }
  ]
}
```

> **Note:** You can specify a maximum of 100 tools per connection. Okta returns `409 Conflict` if any aliases conflict within the provided list.

#### Response

```http
  202 Accepted
  Location: https://{yourOktaDomain}/workload-principals/api/v1/operations/op-1a2b3c4d
```

This is an asynchronous operation. Poll the `Location` URL for status. See [Poll for operation status](#poll-for-operation-status).

## Activate the Agent Gateway

Activating the Agent Gateway makes it live. The gateway only serves `ACTIVE` vMCPs, so the endpoint isn't reachable by AI agents until you complete this step. See [Activate a virtual MCP](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpregistration/other/activatevirtualmcp).

### Request

```http
  POST /workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/lifecycle/activate
  Authorization: Bearer {token}
```

### Response

```http
  202 Accepted
  Location: https://{yourOktaDomain}/workload-principals/api/v1/operations/op-5a6b7c8d
```

Poll the `Location` URL for status. When the operation completes with `"status": "COMPLETED"`, your gateway is live and agents can connect.

## Poll for operation status

Several steps in this guide return `202 Accepted` with a `Location` header that points to an operation. Use the following request to check whether the operation completed, such as when [creating](#create-the-agent-gateway), [activating](#activate-the-agent-gateway), [deleting](#delete-the-agent-gateway) the Agent Gateway, or [replacing a connection's tools](#replace-all-tools-for-a-connection). See [Retrieve a workload principal operation](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/workloadprincipaloperations/other/getworkloadprincipaloperation):

```http
  GET /workload-principals/api/v1/operations/{operationId}
  Authorization: Bearer {token}
```

The following examples show the possible responses. Possible `status` values are `SCHEDULED`, `IN_PROGRESS`, `COMPLETED`, and `FAILED`.

**In progress:**

```json
{
  "id": "op-4e5f6g7h",
  "type": "virtual-mcp:Register",
  "status": "IN_PROGRESS",
  "created": "2025-09-12T10:00:00.000Z",
  "started": "2025-09-12T10:00:01.000Z"
}
```
**Scheduled:**

```json
{
  "id": "op-4e5f6g7h",
  "type": "virtual-mcp:Register",
  "status": "SCHEDULED",
  "created": "2025-09-12T10:00:00.000Z",
  "started": "2025-09-12T10:00:01.000Z"
}
```

**Completed:**

```json
{
  "id": "op-4e5f6g7h",
  "type": "virtual-mcp:Register",
  "status": "COMPLETED",
  "created": "2025-09-12T10:00:00.000Z",
  "started": "2025-09-12T10:00:01.000Z",
  "completed": "2025-09-12T10:00:03.000Z",
  "resource": {
    "id": "wlp1aB2cD3eF4gH5iJ6k",
    "type": "virtual_mcp",
    "status": "INACTIVE",
    "_links": {
      "self": {
        "href": "https://{yourOktaDomain}/workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k"
      }
    }
  }
}
```

**Failed:**

```json
{
  "id": "op-4e5f6g7h",
  "type": "virtual-mcp:Register",
  "status": "FAILED",
  "created": "2025-09-12T10:00:00.000Z",
  "started": "2025-09-12T10:00:01.000Z",
  "completed": "2025-09-12T10:00:05.000Z",
  "errorDetails": {
    "code": "E0000001",
    "message": "custom error message."
  }
}
```

## What happens at runtime

After you complete all the preceding steps, the following sequence occurs when an AI agent invokes a tool:

> **Note**: See the [Okta Agent Gateway concept doc](/docs/concepts/agent-gateway/) for a flow diagram of the sequence.

1. The AI agent discovers the gateway's authorization server metadata from `{gatewayURL}/.well-known/oauth-protected-resource`.
1. The AI agent obtains an access token from the custom authorization server through authorization code + PKCE.
1. The AI agent presents the token to the gateway and establishes an MCP session.
1. The gateway validates the token against the linked custom authorization server and checks that the Agent Gateway is active. It also checks that the AI agent hasn't been deactivated since the token was issued. If it has, the gateway returns a `401` response with an `invalid_token` error.
1. On `tools/call`, the gateway initiates an OAuth Security Token Service token exchange with the Okta org authorization server.
1. Okta validates the AI agent link and the resource connection.
1. If this is the user's first time calling a tool from a specific remote server, an `interaction_required` response prompts the user to consent. After consent, subsequent calls are silent.
1. The gateway obtains the downstream credential, injects it into the outbound call, and proxies the request to the remote MCP server.

Only the tools that you selected in [Add tools](#add-tools) are reachable.

## Block a compromised AI agent

If an AI agent is compromised or misbehaves, deactivate it. Agent Gateway then rejects the agent's requests, even when the agent holds an access token that hasn't expired. See [Kill Switch](/docs/concepts/agent-gateway/#kill-switch).

Use the standard AI agent deactivation API. See [Deactivate an AI agent](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/secures-ai-workload-principals/agentregistration/deactivateaiagent). The request requires the `okta.aiAgents.manage` scope and the super admin role.

> **Note:** Kill Switch applies only to AI agents that route through Agent Gateway. AI agents that call resources directly behave as before.

### Request

```http
  POST /workload-principals/api/v1/ai-agents/{agentId}/lifecycle/deactivate
  Authorization: Bearer {token}
```

The request has no body. Replace `{agentId}` with the ID of the AI agent. To find the ID, see [List all AI agents](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/secures-ai-workload-principals/agentregistration/listaiagents) or [Retrieve an AI agent](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/secures-ai-workload-principals/agentregistration/getaiagent).

### Response

```http
  202 Accepted
  Location: https://{yourOktaDomain}/workload-principals/api/v1/operations/op-1a2b3c4d
```

This is an asynchronous operation. Poll the `Location` URL for status. See [Poll for operation status](#poll-for-operation-status).

While the AI agent is deactivated, Okta doesn't issue it new tokens. Agent Gateway rejects its requests with a `401` response. To reactivate the AI agent, see [Activate an AI agent](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/secures-ai-workload-principals/agentregistration/activateaiagent). After you reactivate it, the AI agent authenticates again to get a new access token.

## Delete the Agent Gateway

Deleting removes the Agent Gateway's registration and its `WorkloadPrincipal` identity entirely. This is irreversible. See [Delete a virtual MCP](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpregistration/other/deletevirtualmcp).

The Agent Gateway must be in `INACTIVE` status before you can delete it. If it's `ACTIVE`, deactivate it first. See [Deactivate a virtual MCP](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpregistration/other/deactivatevirtualmcp):

```http
  POST /workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/lifecycle/deactivate
  Authorization: Bearer {token}
```

Deactivating returns the same `202 Accepted` and `Location` pattern as [activating](#activate-the-agent-gateway) the Agent Gateway. Poll until the operation completes and the Agent Gateway's status is `INACTIVE`.

### Request

```http
  DELETE /workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k
  Authorization: Bearer {token}
```

### Response

```http
  202 Accepted
  Location: https://{yourOktaDomain}/workload-principals/api/v1/operations/op-9f8e7d6c
```

This is an asynchronous operation. Poll the `Location` URL for status. See [Poll for operation status](#poll-for-operation-status). After the operation completes, the gateway URL stops resolving, and any remaining connections and AI agent links for this Agent Gateway are no longer usable.

## Next steps

Complete the following tasks after you activate the gateway:

* Give your developers the gateway URL and client credentials so that they can configure their AI agents. See [Configure an AI agent for Agent Gateway](/docs/guides/ai-configure-agent-for-gateway/main/).
* Review administrative actions in the Okta System Log.
* Monitor requests that Agent Gateway rejects. When Agent Gateway rejects a request from a deactivated AI agent, it logs an `agent_gateway.request.authenticate` event. The event has the outcome `DENY` and the reason `Client is deactivated`. It identifies the client by its client ID and doesn't link to the AI agent. To match the event to an AI agent, get the agent with [Retrieve an AI agent](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/secures-ai-workload-principals/agentregistration/getaiagent) or [List all AI agents](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/secures-ai-workload-principals/agentregistration/listaiagents). The client ID is the `oauthClient.clientId` value. Okta limits how often it logs these events, so the System Log doesn't show every rejected request.
* To stop a specific agent's or app's access to new tokens, delete its AI agent link (`DELETE /workload-principals/api/v1/delegation-links/{delegationLinkId}`). This takes effect immediately for new token exchanges. Tokens already issued remain valid until they expire.
* To block a compromised AI agent, including requests that use tokens that it already holds, deactivate the AI agent. Agent Gateway then rejects its requests. See [Block a compromised AI agent](#block-a-compromised-ai-agent) and [Kill Switch](/docs/concepts/agent-gateway/#kill-switch).
* To cut off access to a specific remote MCP server for everyone using the gateway, deactivate that resource connection.
