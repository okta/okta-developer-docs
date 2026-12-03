---
title: Okta Agent Gateway
meta:
  - name: description
    content: Learn how Okta Agent Gateway enforces identity and policy on AI agent tool calls to enterprise MCP servers.
---

# Okta Agent Gateway

Okta Agent Gateway is an identity-native proxy that sits between AI agents and the enterprise tools that they call. It aggregates tools from multiple remote MCP servers behind a single Okta-secured endpoint. It also enforces identity and policy on every tool call, and produces a unified audit trail. Agent Gateway extends the Okta identity fabric to AI agents that the enterprise doesn't build or control.

## The problem it solves

For AI agents that an enterprise builds in-house, the agent's code can be configured to call Okta directly. It can request tokens, respect scopes, and log actions. Most enterprise AI agents, however, are configured rather than coded. The enterprise doesn't own the AI agent's code and can't add Okta calls to it.

Without something in the path of the AI agent's outbound requests, there's no way to enforce Okta on those AI agents. The typical workaround is giving the AI agent a long-lived API key or service account credential.

This approach provides broad, standing access with no per-call policy enforcement, no per-user attribution, and no audit trail. It also gives the AI agent direct access to the credential, which prompt injection, log leaks, or a compromised model could use to steal.

### The solution

Agent Gateway solves this by sitting in the path of AI agent requests to connected resources that flow through the gateway. AI agents authenticate to the gateway with an Okta-issued token. The gateway enforces policy, retrieves downstream credentials on behalf of the AI agent, and injects them into outbound calls. As a result, the AI agent never holds or sees the credentials for the tools that it uses.

## How it works

Agent Gateway follows a decoupled architecture with two layers:

* **Control plane (Okta)**: Admins configure gateways (virtual MCP servers), resource connections, tool capabilities, and authorization policy through the Admin Console or the Okta APIs. The control plane stores all configuration. The gateway (data plane) fetches it and refreshes it periodically, so that configuration changes propagate without AI agent-side reconfiguration.
* **Data plane (gateway relay)**: An Okta-hosted relay container that handles live AI agent traffic. It validates inbound tokens and consults the configuration that's loaded from the control plane. It then retrieves downstream credentials through OAuth Security Token Service (STS) or Cross-App Access (XAA). Finally, it injects them into outbound calls and proxies requests to remote MCP servers.

The two layers are independently scalable. The data plane picks up configuration changes in the control plane without AI agent-side reconfiguration.

### Agent Gateway flow

The following diagram describes the Agent Gateway flow when an AI agent invokes a tool through the gateway and the gateway uses the OAuth STS token exchange to get the downstream access token. For the flow that uses XAA instead, see [Agent Gateway flow with XAA](#agent-gateway-flow-with-xaa).

<div class="full">

   ![Sequence diagram that displays the interactions between an agent, the Okta custom and org authorization servers, agent gateway, and the remote MCP server](/img/authorization/agent-gateway-authentication-flow.svg)

   <!--
      source image: okta-developer-docs/packages/@okta/vuepress-site/.vuepress/public/img/authorization/agent-gateway-authentication-flow.svg
   -->

</div>

<!-- Generated using http://www.plantuml.com/plantuml/uml/

@startuml
skinparam monochrome true

participant "Agent\n(ex: Claude Code)" as Agent
participant "Okta custom authorization server" as CAS
participant "Gateway" as GW
participant "Okta org authorization server" as OrgAS
participant "Upstream MCP Server\n(ex: GitHub)" as Upstream

== Inbound: Agent authenticates to gateway ==

Agent -> CAS: GET /oauth2/{asId}/v1/authorize\n(authorization code + PKCE)
CAS -> Agent: Authorization code
Agent -> CAS: POST /oauth2/{asId}/v1/token\n(code + code_verifier)
CAS -> Agent: Access token (scoped to gateway)
Agent -> GW: tools/list or tools/call\n(Bearer: access token)
GW -> GW: Validate token against linked custom auth server\nCheck vMCP is ACTIVE

== Outbound: Gateway obtains downstream credential ==

GW -> OrgAS: POST /oauth2/v1/token\n(OAuth STS token exchange)
OrgAS -> OrgAS: Validate delegation link\nValidate resource connection

alt First use - no stored refresh token
    OrgAS -> Agent: interaction_required + consent URL
    Agent -> Upstream: User authenticates\nand consents in browser
    Upstream -> OrgAS: Refresh token stored
    GW -> OrgAS: Retry token exchange
end

OrgAS -> GW: Downstream access token
GW -> Upstream: Tool call\n(Bearer: downstream access token)
Upstream -> Agent: Response

@enduml
-->

When an AI agent invokes a tool through the Agent Gateway, the following sequence occurs:

1. The AI agent requests an authorization code from the Okta custom authorization server using the authorization code flow with PKCE. The authorization server returns an authorization code to the AI agent.
1. The AI agent exchanges the authorization code and PKCE code verifier for an access token. The authorization server returns an access token that's scoped to the Agent Gateway.
1. The AI agent sends a `tools/list` or `tools/call` request to the Agent Gateway with the access token as a Bearer token. The gateway validates the token against the linked authorization server and checks that the [virtual MCP server (vMCP)](#key-concepts) is active. It also checks that the AI agent hasn't been deactivated since the token was issued. See [Kill Switch](#kill-switch).
1. The gateway sends an OAuth STS token exchange request to the Okta org authorization server. It presents the AI agent's access token as the subject token. The authorization server validates the AI agent link, confirming that the AI agent's OAuth 2.0 client is authorized to delegate to this vMCP. Then, it validates that the resource connection to the remote MCP server is active.
1. (First use only) If the user has no stored refresh token for the remote MCP server, the org authorization server returns an `interaction_required` response with a consent URL. See the [Token exchange flow for OAuth Security Token Service](/docs/guides/ai-agent-token-exchange/resourceserver/main/) for an example of this entire flow.
1. The AI agent directs the user to the consent URL. This is where the user authenticates and consents to Okta accessing the remote MCP server on their behalf. The remote MCP server returns a refresh token, which Okta stores.
1. (First use only) The gateway retries the token exchange.
1. The org authorization server returns a downstream access token for the remote MCP server.
1. The gateway injects the downstream access token into the outbound call and proxies the request to the remote MCP server. The remote MCP server returns the response to the AI agent.

> **Note:** The AI agent never holds a credential for the remote service.

### Agent Gateway flow with XAA

When the connection to the remote MCP server uses XAA, the AI agent authenticates to the gateway in the same way as in the previous flow. The difference is how the gateway gets the downstream access token. The gateway uses an ID-JAG instead of the OAuth STS token exchange with a stored refresh token.

<div class="full">

   ![Sequence diagram that displays how the gateway gets a downstream access token with XAA, for an Okta custom authorization server and for an external authorization server](/img/authorization/agent-gateway-xaa-flow.svg)

   <!--
      source image: okta-developer-docs/packages/@okta/vuepress-site/.vuepress/public/img/authorization/agent-gateway-xaa-flow.svg
   -->

</div>

<!--
  TODO before publishing (confirm, then remove this comment):
  - Susan: paste the PlantUML source in the next comment into plantuml.com, export the SVG, and save it as the file named in the source image comment above. The STS diagram in the previous section is unchanged from master.
  - Q2 answered by Kevin Tang (#agent-gateway-xaa thread, 2026-12-03). The diagram and steps follow his answer. Confirm them with Isaiah Cummins / Kamron Batmanghelich (question 1 in the trimmed draft in C0BPT3D0BBL), because Kevin used an AI assistant for his answers. Three points are not stated in his answer:
    1. Kevin wrote that "the agent calls the Okta token endpoint" for the external authorization server case, then confirmed "yes" when asked if he meant the gateway relay. The diagram shows the gateway as the caller, matching the STS flow.
    2. For the custom authorization server case, the access token coming back to the gateway is inferred, and so is the `jwt-bearer` grant for that redemption. Kevin named `jwt-bearer` only for the external case.
    3. The diagram and steps omit delegation link validation and consent, because Kevin didn't mention them. Confirm whether delegation link validation still applies to an XAA exchange.
  - The diagram leaves out the inbound steps, the cached access token check, and the subject mapping to stay simple. The cache check is in the steps. Subject mapping is in the gateway guide Considerations.
  - Q1 half answered (Kevin Tang): discovery fires only grant.id_jag. Still open for Isaiah Cummins / Kamron Batmanghelich: what the System Log and API show when the gateway uses an ID-JAG at runtime.
  - The Limitations row "No scope downscoping with XAA" covers both authorization server types (Kevin Tang, Q6 and Q7). See the TODO in the gateway guide about the scope source for a custom authorization server.
-->

<!-- Generated using http://www.plantuml.com/plantuml/uml/

@startuml
skinparam monochrome true

participant "Gateway" as GW
participant "Okta org\nauthorization server" as Okta
participant "Authorization server that\nprotects the remote MCP server" as RemoteAS
participant "Remote MCP server" as MCP

alt Okta custom authorization server
    GW -> Okta: Token exchange request
    Okta -> GW: ID-JAG
    GW -> RemoteAS: Redeem ID-JAG
    RemoteAS -> GW: Access token
else External authorization server
    GW -> Okta: Token exchange request
    Okta -> RemoteAS: Redeem ID-JAG
    RemoteAS -> Okta: Access token
    Okta -> GW: Access token
end

GW -> MCP: Tool call\n(Bearer: access token)

@enduml
-->

When the gateway uses XAA, the AI agent first authenticates and sends a `tools/list` or `tools/call` request, as described in steps 1 to 3 of the [previous flow](#agent-gateway-flow). The next steps depend on the authorization server that protects the remote MCP server.

#### XAA with an Okta custom authorization server

The connection type is `IDENTITY_ASSERTION_MCP_SERVER`.

1. The gateway sends a token exchange request to Okta. Okta returns an ID-JAG.
1. The gateway redeems the ID-JAG at the custom authorization server that protects the remote MCP server. The authorization server returns an access token.
1. The gateway injects the access token into the outbound call and proxies the request to the remote MCP server. The remote MCP server returns the response to the AI agent.

#### XAA with an external authorization server

The connection type is `STS_ACCESS_TOKEN`.

1. The gateway sends an OAuth STS token exchange request to Okta.
1. Okta checks for a cached access token for that user and subject mapping. If there isn't one, Okta creates an ID-JAG. It redeems the ID-JAG at the external authorization server's token endpoint with the `jwt-bearer` grant type. The external authorization server returns an access token, which Okta caches.
1. Okta returns the access token to the gateway. The gateway never sees the ID-JAG.
1. The gateway injects the access token into the outbound call and proxies the request to the remote MCP server. The remote MCP server returns the response to the AI agent.

> **Note:** The AI agent never holds a credential for the remote service.

## Kill Switch

Agent Gateway checks an AI agent's status on every request, not only when the AI agent obtains a token. When an admin deactivates an AI agent, the gateway blocks that agent's requests. This applies even if the agent's access token hasn't expired.

Without Agent Gateway, deactivating an AI agent stops Okta from issuing new tokens. Tokens that were already issued remain usable until they expire. With Agent Gateway in the path, the gateway also rejects those tokens.

The following sequence occurs when an admin deactivates an AI agent:

1. An admin deactivates the AI agent in the Admin Console or with the Okta API. See [Block a compromised AI agent](/docs/guides/ai-configure-agent-gateway/main/#block-a-compromised-ai-agent).
1. Agent Gateway records when the AI agent was deactivated.
1. The AI agent sends a request to the gateway with an access token that it received before deactivation.
1. The gateway compares the token's issue time with the deactivation time. It rejects the request because the token is older. It returns a `401` response with `WWW-Authenticate: Bearer error="invalid_token"`.
1. The gateway doesn't use cached downstream credentials for a request that it rejects, so the AI agent can't reach the remote service.

Agent Gateway records the deactivation within seconds, and enforcement begins then. Enforcement isn't instant. It can be delayed if the gateway can't process the deactivation event.

While the AI agent is deactivated, Okta refuses to issue it new tokens. When an admin reactivates the AI agent, the agent authenticates again to get a new access token. The gateway then allows its requests.

Kill Switch applies only to AI agents that route through Agent Gateway. AI agents that call resources directly behave as before.

## Key concepts

Agent Gateway is built around a small set of concepts that govern how agents, tools, and credentials relate to each other. The following terms appear throughout the Admin Console, the APIs, and this documentation.

* **Virtual MCP server**: A virtual MCP server (vMCP) is the Okta-managed Agent Gateway endpoint. It aggregates tools from one or more remote MCP servers and exposes them to AI agents as a single MCP endpoint at `https://{subdomain}.gateway.okta.com/mcp/{resourcePath}`. AI agents discover available tools and invoke them through this URL. They don't connect to remote MCP servers directly. A vMCP has a lifecycle. It's created in `INACTIVE` status and must be explicitly activated before AI agents can connect. You can deactivate it to suspend access without deleting configurations.
* **Resource connections**: [Resource connections](https://help.okta.com/okta_help.htm?type=oie&id=ai-agent-secure) are the explicit, governable links between entities in the Agent Gateway model. The connection must be active for tool calls to succeed at runtime. Resource connections are created and managed independently of each other and of the vMCP's own lifecycle.

The link between the gateway and a remote MCP server is one example of a resource connection. It authorizes the gateway to obtain an access token for that remote MCP server through the OAuth STS token exchange or XAA. It also enables the gateway to forward tool calls to that server.

* **AI agent links**: An AI agent link declares that a specific OAuth 2.0 client (the MCP client app) is authorized to delegate to a specific vMCP on behalf of users. The Okta org authorization server evaluates AI agent links during the OAuth STS token exchange. Without an AI agent link, the token exchange fails, and the AI agent can't invoke tools. The Okta APIs call this object a delegation link.

The link between an AI agent and the Agent Gateway is one example of an AI agent link. It authorizes a specific agent to use a specific vMCP. Deleting this link stops new token exchanges for that AI agent without affecting other AI agents or the gateway itself. Tokens that are already issued remain valid until they expire. To block an AI agent's existing tokens, deactivate the agent. See [Kill Switch](#kill-switch).

* **Tools**: An admin selects specific tools from remote MCP servers to expose through a vMCP. Admins choose which tools to surface per connection. Upstream MCP servers often expose dozens of tools. Exposing all of them would expand the agent's context window unnecessarily and increase the attack surface. Tool limits are enforced per vMCP and per org (both configurable), not per connection. Tool aliases must be unique within a vMCP.
* **Custom authorization server**: Each vMCP is protected by an Okta custom authorization server. The gateway validates all inbound AI agent tokens against the linked custom authorization server. Only one custom authorization server per vMCP is supported. The custom authorization server also issues the access tokens that agents use to authenticate to the gateway.
* **WorkloadPrincipal**: When an admin registers an AI agent in Okta Universal Directory, it's created as a `WorkloadPrincipal`, a first-class managed identity in Okta that's separate from human users and traditional app service accounts. The agent's identity is tied to its `WorkloadPrincipal`, which means audit logs attribute tool calls to the AI agent regardless of credential rotation. The vMCP itself also has a `WorkloadPrincipal`. This gives Agent Gateway a dual nature. It's a resource that AI agents connect to. It's also a workload principal in its own right when authenticating to remote MCP servers.
* **Kill Switch**: Kill Switch is the Agent Gateway check that blocks requests from a deactivated AI agent, even when its access token hasn't expired. The gateway checks the AI agent's status on every request. See [Kill Switch](#kill-switch).

### Other related concepts

The following concepts aren't part of Agent Gateway itself, but they intersect with it and often come up in the same conversations. Understanding how they differ from Agent Gateway's model helps you choose the right approach for a given AI agent.

* **Cross-App Access (XAA)**: An approach to AI agent identity that delivers Okta-issued tokens to the AI agent, which then calls remote services directly. XAA is better suited to AI agents that the enterprise builds and controls. In this direct model, XAA doesn't sit in the path of every request. As a result, it can't enforce tool-level policy or produce a unified audit trail across different upstreams. For third-party AI agents the enterprise can't instrument, Agent Gateway is the appropriate choice. The two approaches also work together. Agent Gateway can use XAA outbound to get the access token for a remote MCP server, instead of using the OAuth STS token exchange.

* **Okta for AI Agents**: The broader Okta product surface for securing AI agents, of which Agent Gateway is one component. Agent Gateway extends the identity fabric for Okta for AI Agents specifically to AI agents that the enterprise doesn't build or control.

* **CIMD (Client ID Metadata Document)**: A mechanism by which an AI agent vendor publishes a single metadata URL that serves as the AI agent's OAuth 2.0 client identity across customer orgs. With CIMD, an admin doesn't need to provision an OAuth client in Okta per AI agent per org. Okta accepts the vendor's CIMD URL as the AI agent's identity. CIMD URLs are globally unique. Within an org, a given CIMD URL can identify only one AI agent.

## What you can connect

Agent Gateway applies wherever you can configure an AI agent to call an external MCP endpoint:

* **Standalone SaaS AI agents**: AI agents that are delivered as a configured product, for example, Glean or Sierra.
* **Local coding AI agents**: AI agents that run on developer machines, for example, Claude Code, Cursor, or Codex.
* **AI agent builder platforms**: Platforms where enterprises build and deploy their own AI agents, for example, Agentforce, Copilot Studio, or Bedrock AgentCore.
* **Embedded AI agents with external tool support**: AI agents that are embedded in products that support external MCP configuration, for example, Microsoft Copilot or Atlassian Rovo.
* **Homegrown AI agents**: Custom AI agents that are built in-house, after their downstream services are wrapped as MCP servers.

The exception is embedded AI agents in pure silo mode. These are AI agents that only access their host app's own data, for example, Zoom AI Companion or Workday AI. Those are governed through the host app's own admin controls and don't route external MCP traffic.

## Limitations

| Limitation | Impact |
| --- | --- |
| Tools only | MCP resources, prompts, sampling, completion, logging, and roots aren't supported. Upstream MCPs that rely on these capabilities have reduced functionality or break silently when routed through the gateway. |
| Stateless sessions | Every tool call initiates a new session with the remote MCP server. MCPs that require session state, such as multi-step workflows, resource subscriptions, and paginated responses, break silently. |
| Remote MCP servers only | The gateway relay makes outbound calls from the Okta cloud. Upstream MCP servers that run inside a private network aren't reachable. Examples include servers behind a corporate firewall or in an on-premises data center. The gateway has no way to connect to infrastructure outside of the Okta hosted environment. |
| OAuth 2.0/Bearer auth only | Upstream MCP servers must accept OAuth 2.0 Bearer tokens. The gateway obtains these tokens through the OAuth STS token exchange or XAA, and injects them into outbound calls. Upstreams that require API keys, mTLS, vaulted credentials, or custom header authentication aren't supported. |
| No scope downscoping with XAA | When the gateway uses XAA, it requests all of the scopes that are configured for the connection. You limit what an AI agent can do by selecting tools, not by narrowing scopes. Direct connections that bypass the gateway still support downscoping. |
| Shared client identity with XAA | All gateways that use the same MCP server share one client identity. The remote authorization server can't tell one gateway from another. The gateway is the policy boundary. See [Considerations](/docs/guides/ai-configure-agent-gateway/#considerations). |
| Token revocation outside Kill Switch | [Kill Switch](#kill-switch) blocks requests from a deactivated AI agent, even if its token hasn't expired. Other changes, such as deleting an AI agent link, don't affect tokens that are already issued. Those tokens remain valid at the gateway until they expire. |
| Kill Switch scope | Kill Switch applies to a whole AI agent that routes through the gateway. It can't block a single user's access through an AI agent. AI agents that don't route through the gateway behave as before. |
| Cloud-only deployment | The gateway is hosted in the Okta Workforce domain. You can't run your own copy of the gateway. |
| Dynamic Client Registration (DCR) not supported | AI agents that rely on DCR for OAuth 2.0 client registration can't use the gateway without reconfiguration. The recommended alternative is CIMD-based registration or a pre-registered client ID. |
| MCP protocol only | The gateway calls remote MCP servers, not raw REST or GraphQL APIs. To connect a REST or GraphQL API, wrap it in an MCP server first, then connect the gateway to that server. |

## Related topics

* [Configure Okta Agent Gateway using the APIs](/docs/guides/ai-configure-agent-gateway/)
* [Configure your AI agent to use Agent Gateway](/docs/guides/ai-configure-agent-for-gateway/)
* [Virtual MCP Connections API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpconnections)
* [Virtual MCP Server Registrations API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpregistration)
* [Virtual MCP Servers API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/virtualmcpserverresource)
