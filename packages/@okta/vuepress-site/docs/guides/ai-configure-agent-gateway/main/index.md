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

## Use an external IdP as the authorization server
<ApiLifecycle access="ie" />

By default, Okta creates a custom authorization server for the Agent Gateway. Instead, you can set an external IdP, such as Microsoft Entra, as the authorization server. The gateway then accepts access tokens that the external IdP issues. Okta doesn't create a custom authorization server for the gateway in this case.

To use an external IdP, add the `authorizationServer` object to the request when you [create the Agent Gateway](#create-the-agent-gateway).

### Before you begin

- Configure the IdP as an external authority, with an external authority profile. See [Configure the IdP](/docs/guides/ai-agent-external-authority-token-exchange/#configure-the-idp) in Set up AI agent token exchange with an external IdP.
- The IdP must be active and must be an OIDC IdP with an issuer.
- The admin or API token that creates the gateway needs permission to view the IdP.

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
  },
  "authorizationServer": {
    "type": "EXTERNAL_AUTHORITY",
    "identityProviderOrn": "orn:okta:idp:{orgId}:identity_providers:{idpId}",
    "audience": "{audience}"
  }
}
```

| Property | Description |
| --- | --- |
| `authorizationServer.type` | The value must be `EXTERNAL_AUTHORITY`. If you omit `authorizationServer`, Okta creates a custom authorization server for the gateway. |
| `authorizationServer.identityProviderOrn` | The ORN of the IdP. Required when `type` is `EXTERNAL_AUTHORITY`. |
| `authorizationServer.audience` | The value that the IdP puts in the `aud` claim of tokens that it issues for this gateway. For Microsoft Entra, this is the client ID of the gateway's app registration. Required when `type` is `EXTERNAL_AUTHORITY`. The maximum length is 512 characters. |

> **Note**: A gateway has one authorization server. You set it when you create the gateway and you can't change it afterward. Deleting the IdP removes its link to the gateway.

The response and the operation polling are the same as for a gateway that uses a custom authorization server. See [Create the Agent Gateway](#create-the-agent-gateway).

### Give agents access

For a gateway that uses an external IdP, create an AI agent link with `from.type` set to `EXTERNAL_AUTHORITY` for each client that calls the gateway. Set `from.externalClientIdClaimValue` to the client ID that the external IdP puts in its tokens. See [Gateway access](/docs/guides/ai-agent-external-authority-token-exchange/#gateway-access) in Set up AI agent token exchange with an external IdP.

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
* **External authorization server**: Enter the client ID and client secret that the MCP server's provider registered for Okta. Okta uses them to get the access token. Direct connections don't require this step. Tool discovery and gateways do. An MCP server without credentials can't be added to a gateway. For discovery, Okta sets the ID-JAG subject for the admin who starts discovery. It uses the authorization server's optional `subjectMappingExpression`. If you don't set one, it uses the admin's email address. If the authorization server doesn't publish a well-known metadata endpoint, Okta can't discover its token endpoint. In that case, register the MCP server manually and enter the token endpoint. In the Admin Console, enter it on the **Edit Cross App Access (XAA)** page. With the API, set `tokenEndpoint` when you [add an authorization server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/addmcpserverauthorizationserver) with `type` set to `MANUAL`. To change it later, [update the authorization server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/updatemcpserverauthorizationserver).

To start discovery with the API, see [Start the MCP server discovery](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/startmcpserverdiscovery). The reference page has a request example for each type of authorization server.

Treat the discovered tool list as informational. When an AI agent connects to an MCP server directly, it performs its own discovery with its own client ID. The tools that it sees can differ from the tools that Okta discovered.

After discovery succeeds, create the connection and then select the tools to expose.

## Create a connection to a remote MCP server

A resource connection authorizes the gateway to obtain tokens for a remote MCP server at runtime. Create one connection per remote MCP server, and then activate each connection before tool calls can succeed. The connection type depends on the authorization server that protects the remote MCP server:

* `IDENTITY_ASSERTION_MCP_SERVER`: Use this type when an Okta custom authorization server protects the remote MCP server. The gateway gets the access token through XAA.
* `STS_ACCESS_TOKEN`: Use this type for all other remote MCP servers. If an external authorization server protects the MCP server and you configured XAA, the connection references client authentication settings that have the XAA purpose. Okta then uses an ID-JAG to get the access token. Otherwise, the gateway uses the OAuth STS token exchange.

For an `IDENTITY_ASSERTION_MCP_SERVER` connection, set `scopeCondition` to `ALL_SCOPES` and `scopes` to `["*"]`. Okta uses the scopes from the token request settings.

The connection's `credential` references the token request settings by ORN. The create operation returns an `id`, not an ORN, so build the ORN from that `id`. Create the token request settings first with `POST /resource-servers/api/v1/token-request-settings`.

Build the ORN in this format:

```text
orn:{partition}:idp:{orgId}:token-request-settings:{id}
```

Take `{partition}` and `{orgId}` from any ORN that the API returns for your org. The partition is the second segment and the org ID is the fourth segment. The partition is `okta` or `oktapreview`. For example, the ORN `orn:okta:directory:00o1n8sbwArJ7OQRw406:resource-servers:mcp:mcp2c8xwvBn4h2Ry50g7` has the partition `okta` and the org ID `00o1n8sbwArJ7OQRw406`.

Replace `{id}` with the `id` from the create response. If the `id` is `rst1a2b3c4d5e6f7g8h9`, the ORN is:

```text
orn:okta:idp:00o1n8sbwArJ7OQRw406:token-request-settings:rst1a2b3c4d5e6f7g8h9
```

When an Okta custom authorization server protects the remote MCP server, add the gateway's OAuth client to an access policy on that authorization server. Okta doesn't do this for you. To find the client, search by the gateway's name. Don't select the AI agent's client, because the gateway redeems the ID-JAG, not the AI agent. If no policy allows the gateway's client, tool calls fail with the `no_matching_policy` error. In the System Log event for the denial, the `actor.detailEntry.subjectProfile` is `virtual_mcp_server`, and the `actor.id` is the gateway ID. See [Create access policies](/docs/guides/customize-authz-server/main/#create-access-policies).

See [Create a virtual MCP connection](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpconnections/other/createvirtualmcpconnection).

### Create the connection

#### Request

```json
POST /workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/connections
Authorization: Bearer {token}
Content-Type: application/json

{
  "connectionType": "STS_ACCESS_TOKEN",
  "resource": {
    "orn": "orn:okta:idp:00o1n8sbwArJ7OQRw406:client-auth-settings:rsc2c8xwvBn4h2Ry50g7"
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
      "orn": "orn:okta:idp:00o1n8sbwArJ7OQRw406:client-auth-settings:rsc2c8xwvBn4h2Ry50g7",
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

#### Request for an identity assertion connection

For an `IDENTITY_ASSERTION_MCP_SERVER` connection, `authorizationServer.orn` references the Okta custom authorization server that protects the remote MCP server. The `credential.orn` value is the token request settings ORN that you built earlier.

```json
POST /workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/connections
Authorization: Bearer {token}
Content-Type: application/json

{
  "connectionType": "IDENTITY_ASSERTION_MCP_SERVER",
  "resource": {
    "orn": "orn:okta:directory:00o1n8sbwArJ7OQRw406:resource-servers:mcp:mcp2c8xwvBn4h2Ry50g7"
  },
  "authorizationServer": {
    "orn": "orn:okta:idp:00o1n8sbwArJ7OQRw406:authorization_servers:aus5rb5mt2H3d1TJd0h7"
  },
  "credential": {
    "credentialType": "TOKEN_REQUEST_SETTINGS",
    "orn": "orn:okta:idp:00o1n8sbwArJ7OQRw406:token-request-settings:rst1a2b3c4d5e6f7g8h9"
  },
  "scopeCondition": "ALL_SCOPES",
  "scopes": ["*"]
}
```

#### Response for an identity assertion connection

```http
  201 Created
```

```json
{
  "connectionType": "IDENTITY_ASSERTION_MCP_SERVER",
  "id": "mcn7g8h9i0j1k2l3m4n5",
  "orn": "orn:okta:idp:00o1n8sbwArJ7OQRw406:connections:mcn7g8h9i0j1k2l3m4n5",
  "status": "ACTIVE",
  "resourceIndicator": "https://mcp.example.com",
  "resource": {
    "orn": "orn:okta:directory:00o1n8sbwArJ7OQRw406:resource-servers:mcp:mcp2c8xwvBn4h2Ry50g7",
    "name": "Code Assistant MCP Server",
    "_links": {
      "self": {
        "href": "https://{yourOktaDomain}/resource-servers/api/v1/mcp-servers/mcp2c8xwvBn4h2Ry50g7"
      },
      "web": {
        "href": "https://{yourOktaDomain}/admin/apps/mcp-servers/mcp2c8xwvBn4h2Ry50g7",
        "type": "text/html"
      }
    }
  },
  "authorizationServer": {
    "orn": "orn:okta:idp:00o1n8sbwArJ7OQRw406:authorization_servers:aus5rb5mt2H3d1TJd0h7",
    "name": "Custom Authorization Server",
    "issuerUrl": "https://{yourOktaDomain}/oauth2/aus5rb5mt2H3d1TJd0h7",
    "_links": {
      "self": {
        "href": "https://{yourOktaDomain}/api/v1/authorizationServers/aus5rb5mt2H3d1TJd0h7"
      },
      "web": {
        "href": "https://{yourOktaDomain}/admin/oauth2/as/aus5rb5mt2H3d1TJd0h7",
        "type": "text/html"
      }
    }
  },
  "credential": {
    "credentialType": "TOKEN_REQUEST_SETTINGS",
    "orn": "orn:okta:idp:00o1n8sbwArJ7OQRw406:token-request-settings:rst1a2b3c4d5e6f7g8h9",
    "name": "Contacts read-only discovery",
    "scopes": ["read:accounts", "read:contacts"]
  },
  "scopeCondition": "ALL_SCOPES",
  "scopes": ["*"],
  "_links": {
    "self": {
      "href": "https://{yourOktaDomain}/workload-principals/api/v1/virtual-mcp-servers/wlp1aB2cD3eF4gH5iJ6k/connections/mcn7g8h9i0j1k2l3m4n5"
    }
  }
}
```

Repeat this step for each remote MCP server that you want to connect to this gateway.

To change a connection later, send a `PATCH` request to the same connection URL. On an `STS_ACCESS_TOKEN` connection, you can update only the `resourceIndicator` field. On an `IDENTITY_ASSERTION_MCP_SERVER` connection, you can update only the `scopeCondition` and `scopes` fields. Okta uses all scopes for the connection, whatever values you send.

### Considerations

Keep the following in mind when the gateway uses XAA to get access tokens for a remote MCP server:

* **No scope downscoping**: The gateway requests all of the scopes that are configured for the connection. For an external authorization server, the scopes come from the client authentication settings. For a custom authorization server, they come from the token request settings. To limit what an AI agent can do, select specific tools in [Add tools](#add-tools). Connections that an AI agent makes directly to an MCP server, without the gateway, still support downscoping.
* **One set of XAA credentials per gateway**: An authorization server can have more than one set of XAA credentials. A gateway uses only one of those sets to connect to the authorization server that protects a remote MCP server.
* **Subject mapping**: When an AI agent calls a tool, Okta sets the ID-JAG subject for the user whose agent made the call. It uses the external authorization server's optional `subjectMappingExpression`. If you don't set one, it uses the user's email address. If you change the expression, Okta issues a new access token instead of reusing a cached one.
* **Separate credentials for XAA and STS**: You can't share one set of client credentials between XAA and the OAuth STS token exchange. An MCP server can have both, so create a separate set of credentials for each.
* **Blocked deletion**: You can't delete token request settings while an active gateway connection uses them. Delete the connection first. You also can't delete an authorization server or a set of client credentials that XAA tool discovery uses.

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
