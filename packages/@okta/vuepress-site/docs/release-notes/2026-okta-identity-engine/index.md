---
title: Okta Identity Engine API release notes 2026
---

<ApiLifecycle access="ie" />

# Okta Identity Engine API release notes (2026)

<a href="/rss/identity-engine.xml">
  <img src="/img/icons/Feed-icon.svg" alt="RSS" width="20" height="20" />
  Subscribe to RSS
</a>

## December

### Version 2026.51.0
<!-- Published on: 2026-12-16T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Provisioning Tasks API is now GA in Preview](#provisioning-tasks-api-is-now-ga-in-preview) | December 16, 2026 |
| [Application Grants API support for Client ID Metadata Document (CIMD) apps](#application-grants-api-support-for-client-id-metadata-document-cimd-apps) | December 16, 2026 |
| [Resource indicators and multiple audiences for custom authorization servers is GA in Production](#resource-indicators-and-multiple-audiences-for-custom-authorization-servers-is-ga-in-production) | December 16, 2026 |
| [On-demand identity verification is GA in Preview](#on-demand-identity-verification-is-ga-in-preview) | November 18, 2026 |
| [Attack protection policy is GA in Preview](#attack-protection-policy-is-ga-in-preview) | November 11, 2026 |
| [Rate limit notifications available for standard admin roles](#rate-limit-notifications-available-for-standard-admin-roles) | December 16, 2026 |
| [Device Integrations API now returns the Device Posture Provider claim lifetime is GA in Preview](#device-integrations-api-now-returns-the-device-posture-provider-claim-lifetime-is-ga-in-preview) | December 16, 2026 |
| [Device Assurance Policies API now supports grace period notification frequency is GA in Preview](#device-assurance-policies-api-now-supports-grace-period-notification-frequency-is-ga-in-preview) | December 16, 2026 |
| [Authentication method update for API service integrations in the OIN Wizard](#authentication-method-update-for-api-service-integrations-in-the-oin-wizard)| |
| [Developer documentation updates in 2026.51.0](#developer-documentation-updates-in-2026-51-0) | December 16, 2026 |
| [Bug fixed in 2026.51.0](#bug-fixed-in-2026-51-0) | December 16, 2026 |

#### Provisioning Tasks API is now GA in Preview

A new [Provisioning Tasks API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/ProvisioningTask/) has been added to list, retrieve, and run actions on app assignment, deprovision, and sync password tasks. It supports SCIM filters and cursor pagination, and it runs bulk actions as asynchronous requests that you can check by execution ID. Requests require the `okta.provisioningTasks.read` or `okta.provisioningTasks.manage` scope.
<!-- OKTA-1337749 PROVISIONING_TASKS_PUBLIC_API -->

#### Application Grants API support for Client ID Metadata Document (CIMD) apps

The [Application Grants API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/applicationgrants) now supports apps that use a CIMD. This allows you to grant, list, retrieve, and revoke `okta.*` scopes for these apps, so that tokens that are issued to them include the granted scopes.
<!-- OKTA-1187160 -->

#### Resource indicators and multiple audiences for custom authorization servers is GA in Production

Custom authorization servers now support multiple audiences and the OAuth 2.0 `resource` parameter ([RFC 8707](https://datatracker.ietf.org/doc/html/rfc8707)). Clients specify the resource that they want to access, and Okta issues a token scoped to that API or MCP server. This reduces the risk of the token being reused elsewhere and is especially useful for AI agents.

You can set a `defaultAudience` and use the new `resourceValidationMode` property of the authorization server. In `LENIENT` mode (the default), Okta falls back to the default audience for an unrecognized `resource` value, so existing integrations keep working. In `STRICT` mode, Okta returns an `invalid_target` error for a `resource` value that isn't one of the audiences of the authorization server. See [Authorization Servers](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/AuthorizationServer/).
<!-- OKTA-1212300 ENG_MULTIPLE_AUDIENCES_FOR_CUSTOM_AS -->

#### On-demand identity verification is GA in Preview

Your OIDC apps can now request identity verification (IDV) for a specific user at any point in the flow, such as before the user completes a high-risk action. Okta uses the IDV vendor configured in your org, and your app receives an ID token that indicates whether the user was verified.

To start verification, send a `GET /oauth2/v1/authorize` request to the org authorization server with the new `acr_values` value `urn:okta:identity-assurance:idv`, plus the `idv_integration_id` and `login_hint` parameters. After the user completes verification, exchange the authorization code at `POST /oauth2/v1/token` using the new `urn:okta:params:oauth:grant-type:identity-assurance` grant type. The ID token is returned in the `access_token` field. To use the flow, add the new grant type to the app's `grant_types` in the Apps API. See [Request on-demand identity verification](/docs/guides/on-demand-identity-verification/main/).
<!-- OKTA-1258338 IDV_TRANSACTIONAL_IDENTITY_ASSURANCE -->

#### Attack protection policy is GA in Preview

Bot protection currently uses one detection threshold and one action for every protected flow. Admins have to choose between letting more bots through on sign-up or adding friction to every sign-in. With the attack protection policy, admins create a rule for each sign-in, sign-up, and password reset flow, with its own bot likeliness threshold and action. See the [Policy API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy). This policy lets admins enforce Okta Challenge where bot traffic costs the most and monitor the rest. When you enable the feature, your existing bot protection settings migrate to the policy automatically, and, after you turn on Attack Protection, changes made with the [Bot Protection APIs](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/botprotection) no longer take effect. See also [Attack protection](https://help.okta.com/okta_help.htm?type=oie&id=itp-attack-protection).
<!-- OKTA-1153230 ATTACK_PROTECTION_CONFIGURATION_RULES -->

#### Rate limit notifications available for standard admin roles

Rate limit warning and violation email notifications are now available to more standard admin roles. Previously, only super admins received these emails.

A super admin can now turn on **Rate limit warning and violation** notifications for the app, org, read-only, mobile, API access management, and report admin roles. Admins with these roles can also opt in or out for themselves. The notifications are off by default for these roles, so no admin receives rate limit emails until a super admin enables the role or the admin opts in.

You can manage these subscriptions with the [Subscriptions API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/subscription/other/subscribebynotificationtyperole).

See [Who receives email alerts](/docs/reference/rl2-monitor/#who-receives-email-alerts).
<!-- OKTA-1299781 OKTA-1349139 -->

#### Device Integrations API now returns the Device Posture Provider claim lifetime is GA in Preview

The Device Integrations API now returns a `claimLifetime` property for the Device Posture Provider (`com.okta.deviceidp`) integration. The value is an ISO 8601 duration, from 5 minutes to 24 hours, that sets how long device posture claims stay valid before users are redirected to the provider again. Admins set the value in the Admin Console, and the property is read-only in the API. It is omitted when the value isn't configured for the org.
<!-- OKTA-1341649 DEVICE_ASSURANCE_CONFIGURABLE_POSTURE_TTL -->

#### Device Assurance Policies API now supports grace period notification frequency is GA in Preview

The Device Assurance Policies API (`POST /api/v1/device-assurances` and `PUT /api/v1/device-assurances/{id}`) now supports a `gracePeriod.cooldown` object. Set `cooldown.type` to `BY_DURATION` and `cooldown.duration` to an ISO 8601 period (for example, `P1D`) to control how often users in a grace period are reminded to fix their device, instead of at every sign-in. If you omit `cooldown`, users are reminded at every sign-in. See [Device Assurance Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/deviceassurance).
<!-- OKTA-1296915 DEVICE_ASSURANCE_GRACE_PERIOD_NOTIFICATION -->

#### Authentication method update for API service integrations in the OIN Wizard

The OIN Wizard no longer shows the **Authentication properties** section when ISVs configure an API service integration. Instead, the side panel shows that API service integrations use client secret authentication. API requests are unchanged.
<!-- OKTA-1339426 Remove "Public key / Private key" client authentication option (Coming soon) from API Service integrations in the Integration Wizard -->

#### Developer documentation updates in 2026.51.0

* The new [Secure a Tines AI agent](/docs/guides/ai-agent-secure-tines/main/) guide is now available. Learn how to add Okta authentication to an existing Tines AI agent. <!-- OKTA-1302954 -->

* The new [Secure a Microsoft Copilot Studio AI agent](/docs/guides/ai-agent-secure-microsoft-copilot-studio/main/) guide is now available. Learn how to add Okta authentication to an existing Microsoft Copilot Studio AI agent. <!-- OKTA-1322261 -->

#### Bug fixed in 2026.51.0

* Token exchange requests for ID-JAGs were rejected if any system scopes were included in a list of otherwise-valid requested scopes. (OKTA-1337121)

### Version 2026.50.1
<!-- Published on: 2026-12-09T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Device Integration APIs are GA in Production](#device-integration-apis-are-ga-in-production) | December 9, 2026 |
| [Cross App Access for Agent Gateway is GA in Preview](#cross-app-access-for-agent-gateway-is-ga-in-preview) | December 9, 2026 |
| [Okta for AI Agents v1 APIs migration to v2](#okta-for-ai-agents-v1-apis-migration-to-v2) | December 9, 2026 |
| [New IP service categories for enhanced dynamic zones](#new-ip-service-categories-for-enhanced-dynamic-zones) | December 9, 2026 |
| [All-of device assurance conditions for app sign-in policy rules are self-service EA in Preview](#all-of-device-assurance-conditions-for-app-sign-in-policy-rules-are-self-service-ea-in-preview) | December 9, 2026 |
| [Block API traffic to the Classic Engine Authentication API is self-service EA in Preview](#block-api-traffic-to-the-classic-engine-authentication-api-is-self-service-ea-in-preview) | December 9, 2026 |
| [Bugs fixed in 2026.50.1](#bugs-fixed-in-2026-50-1) | December 9, 2026 |

#### Device Integration APIs are GA in Production

Device Integration APIs are now available, providing operations to retrieve, and activate or deactivate, an endpoint security integration in your org. See the [Device Integrations API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/deviceintegrations).
<!-- OKTA-905229 DEVICE_ASSURANCE_CUSTOM_POSTURE_PROVIDER DEVICE_INTEGRATIONS_PUBLIC_API IDP_DEVICE_POSTURE_CLAIMS_MAPPING -->

#### Cross App Access for Agent Gateway is GA in Preview

Agent Gateway can now [connect to MCP servers](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/virtualmcpconnections/other/createvirtualmcpconnection) with Cross App Access (XAA). When an AI agent calls a tool through the gateway, Okta exchanges the user's identity for a short-lived token scoped to that MCP server. Users skip a separate consent prompt for each server, and admins control which MCP servers and scopes each gateway can reach from Okta. This works with MCP servers protected by an Okta custom authorization server, and with third-party authorization servers that support XAA.

See [Agent Gateway flow with XAA](/docs/concepts/agent-gateway/#agent-gateway-flow-with-xaa) and [Create a connection to a remote MCP server](/docs/guides/ai-configure-agent-gateway/main/#create-a-connection-to-a-remote-mcp-server).
<!-- OKTA-1333855 OKTA-1335234 SECURE_AI_GATEWAY_XAA -->

#### Okta for AI Agents v1 APIs migration to v2

The Okta for AI Agents APIs are now Generally Available in v2, covering agent registration, credentials, resource connections for MCP, API and A2A servers, delegation links, client auth settings, and Agent Gateway. Build agent automation on APIs directly or with Terraform support. See [Migrate Okta for AI Agents APIs from V1 to V2](/docs/guides/ai-agent-v2api-migration/main/).
<!-- OKTA-1341933 SECURE_AI_APIS_V2 -->

#### New IP service categories for enhanced dynamic zones

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports seven new proxy service categories: `123_PROXY`, `9PROXY_PROXY`, `IPROYAL_PROXY`, `KOOKEEY_PROXY`, `SHOPSOCKS5_PROXY`, `STARRY_PROXY`, and `UNION_PROXY`.
<!-- OKTA-1351301 -->

#### All-of device assurance conditions for app sign-in policy rules are self-service EA in Preview

The [Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy) now supports the `required` property on the `conditions.device.assurance` object of app sign-in policy rules. Use `required` to list the device assurance policies that a device must all satisfy. Previously, a rule could only match a device that satisfied any one of the listed policies, which the `include` property still does. You can't set both `include` and `required` in the same request. A request that sets both returns an `HTTP 400 Bad Request` error.

Because each device assurance policy has its own grace period, you can use `required` to combine a policy with no grace period, such as a jailbreak check, with a policy that has one, such as a minimum OS version. A device that fails the first policy is blocked, and a device that fails the second has time to remediate. If more than one failing policy has a grace period, the shortest grace period applies.
<!-- OKTA-1330250 DEVICE_ASSURANCE_AND_JOINS -->

#### Block API traffic to the Classic Engine Authentication API is self-service EA in Preview

You can now block API traffic to the Classic Engine Authentication API (endpoints under `/api/v1/authn`) with the **Block Classic Authentication API** feature. When you enable this, any custom integration that calls these endpoints receives an error. **Block Classic Authentication API** is a [self-service Early Access](/docs/concepts/feature-lifecycle-management/#self-service-features) feature. See [Manage Early Access and Beta features](https://help.okta.com/okta_help.htm?id=ext_secur_manage_ea_bata) to enable it.

<!-- OKTA-1345141 -->

#### Bugs fixed in 2026.50.1

* When you listed the tokens issued to an app that had a large number of tokens (`GET /apps/{appId}/tokens`), an HTTP 500 error sometimes occurred. (OKTA-1279602)

* When you created a Smart Card identity provider (IdP) with `POST /idps`, requests with a `kid` that didn't match an existing certificate succeeded, and requests without `protocol.credentials` returned an HTTP 500 error. (OKTA-1295361)

* When a user signed in with Okta Verify FastPass using an enrollment whose device had been deleted, the sign-in sometimes looped, with `/idp/idx/authenticators/poll` repeatedly returning another FastPass challenge. (OKTA-1314666)

* When admins selected **Refresh App Groups** for a ServiceNow app, Okta initiated a group import even when the **Import groups** option was disabled in the app's provisioning settings. (OKTA-1322414)

* For some orgs, users couldn't sign in with a Smart Card identity provider (IdP) when the certificate chain on their smart card included intermediate certificates. (OKTA-1325596)

* The Replace a network zone endpoint (`PUT /api/v1/zones/{zoneId}`) didn't take effect for ThreatInsight right away when you added an IP address to the `gateways` or `proxies` property of a zone listed in the `excludeZones` property of the ThreatInsight configuration. Traffic from that IP address stayed blocked for up to 50 minutes. (OKTA-1330960)

* When you added certificate policy bindings (`policyBindings`) to a Smart Card identity provider, users could still sign in with certificates that didn't contain any of the bound policy object identifiers (OIDs). (OKTA-1331877)

* Some of the AI Agent APIs, including [AI Agent Providers](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentproviders), [MCP Server Registrations](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration), and [STS authorization](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/stsauthorization) returned a feature-not-enabled error for orgs that had Okta for AI Agents but didn't also have the enhancements feature enabled. (OKTA-1333562)

* When a user signed in with a Smart Card identity provider (IdP) that had certificate policy bindings, the `user.authentication.auth_via_IDP` System Log event didn't record which certificate policy object identifiers (OIDs) were matched. (OKTA-1344149)

### Version 2026.48.0
<!-- Published on: 2026-12-02T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [New endpoints for device OS accounts is GA in Preview](#new-endpoints-for-device-os-accounts-is-ga-in-preview) | July 15, 2026 |
| [AI agent lifecycle events have new event types](#ai-agent-lifecycle-events-have-new-event-types) | December 2, 2026 |
| [New event types for Secure Access Monitor plugin registration and deletion](#new-event-types-for-secure-access-monitor-plugin-registration-and-deletion) | December 2, 2026 |
| [Self-service registration policy for ITP is GA in Production](#self-service-registration-policy-for-itp-is-ga-in-production) | October 7, 2026 |
| [Device Visibility for Windows: Desktop MFA and Device-Bound SSO is GA in Preview](#device-visibility-for-windows-desktop-mfa-and-device-bound-sso-is-ga-in-preview) | November 18, 2026 |
| [Delegation links API now supports MCP server metadata](#delegation-links-api-now-supports-mcp-server-metadata) | December 2, 2026 |
| [Updates to the user.risk.detect System Log event](#updates-to-the-user-risk-detect-system-log-event) | December 2, 2026 |
| [Runtime Kill Switch for Agent Gateway AI agents is GA in Preview](#runtime-kill-switch-for-agent-gateway-ai-agents-is-ga-in-preview) | December 2, 2026 |
| [On-prem Connector for SAP NetWeaver ABAP is GA in Production](#on-prem-connector-for-sap-netweaver-abap-is-ga-in-production) | December 2, 2026 |
| [Choose which IdP federated users re-authenticate with is EA](#choose-which-idp-federated-users-re-authenticate-with-is-ea) | December 2, 2026 |
| [Developer documentation updates in 2026.48.0](#developer-documentation-updates-in-2026-48-0) | December 2, 2026 |
| [Bugs fixed in 2026.48.0](#bugs-fixed-in-2026-48-0) | December 2, 2026 |

#### New endpoints for device OS accounts is GA in Preview

The `GET /api/v1/devices/{deviceId}/os-accounts` and `GET /api/v1/devices/{deviceId}/os-accounts/{osAccountId}` endpoints return fields for each OS account, including `status`, `lastSeenAt`, and linked device resource details. Use the `expand` query parameter to include user profile or enrollment details in the response. Set `expand` to `users` for the Okta user profile, or to `account_linked_enrollments` for Platform SSO and desktop MFA enrollment status and last authentication time. This supports the Device Visibility feature for macOS and Windows devices. See [List all OS accounts for a device](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/device/other/listdeviceosaccounts) and [Retrieve an OS account](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/device/other/getdeviceosaccount).
<!-- OKTA-847027 OKTA-1195839 OKTA-1161889 DEVICE_ACCESS_DEVICE_VISIBILITY -->

#### AI agent lifecycle events have new event types

AI agent operations now generate System Log events with `workload_principal.ai_agent.` event types instead of the shared `workload_principal.` types. The renamed events are `register`, `update`, `activate`, `deactivate`, `delete`, `sign_on_provider.add`, and `sign_on_provider.remove`. For example, deactivating an AI agent now generates `workload_principal.ai_agent.deactivate` instead of `workload_principal.deactivate`. Update any System Log queries, event hooks, or log streaming filters that use the previous event types for AI agents. See [Event Types](/docs/reference/api/event-types/?q=workload_principal.ai_agent).
<!-- OKTA-1194888 OKTA-1095175 -->

#### New event types for Secure Access Monitor plugin registration and deletion

Secure Access Monitor now generates the `workload_principal.secure_access_monitor.register` event when a plugin is registered and the `workload_principal.secure_access_monitor.delete` event when a plugin is deleted. Previously, it generated the shared `workload_principal.register` and `workload_principal.delete` events. See [Event Types](/docs/reference/api/event-types/?q=workload_principal.secure_access_monitor).
<!-- OKTA-1194895 OKTA-1322762 -->

#### Self-service registration policy for ITP is GA in Production

The [Policies](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy) API now supports the `SELF_SERVICE_REGISTRATION` policy type for ITP. Use it to control self-service registration attempts based on network zone and email domain checks.

A self-service registration policy rule can evaluate the requester's network zone and check whether the registration email domain is on Okta's list of known suspicious or disposable domains. When a rule matches, its action allows or denies the registration attempt.

Use the [Map a resource to a policy](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/mapresourcetopolicy) API with the new `PROFILE_ENROLLMENT` resource type to link a self-service registration policy to a profile enrollment policy.
<!-- OKTA-1182716 OKTA-1204105 SELF_SERVICE_REGISTRATION_POLICY -->

#### Device Visibility for Windows: Desktop MFA and Device-Bound SSO is GA in Preview

The device details page for managed Windows devices now shows Desktop MFA (DMFA) enrollments and Device-Bound SSO (DBSSO) sessions. When a Windows device registered through Okta Device Access has a DMFA enrollment, the OS account is linked to the Okta user. The offline factors enrolled for that OS account appear in the account details alongside DBSSO session status and factors. This makes it easier for IT and security admins to confirm which users and offline factors are enrolled on a Windows device. See [View Windows device details](https://help.okta.com/okta_help.htm?type=oie&id=devices-view-details-win).
<!-- OKTA-1255602 -->

#### Delegation links API now supports MCP server metadata

The List all delegation links operation (`GET /workload-principals/api/v1/delegation-links`) now supports `expand=mcpServerMetadata`. When a link's source (`from.clientOrn`) is an MCP server, the response includes `_embedded.mcpServerMetadata` with the MCP server's ID and name.
<!-- OKTA-1310808 -->

#### Updates to the user.risk.detect System Log event

The `user.risk.detect` System Log event now includes more context for select Identity Threat Protection detections:

* A `Session` target is added for session-bound detections.
* An `AuthenticatorEnrollment` target is added for the Suspected Brute Force Attack detection when an authenticator was involved.
* `securityContext.indicators` now contains the flagged IP address for the Entity Critical Action From High Threat IP and Okta Threat Intelligence detections, and the flagged user agent for the Suspicious Authenticator Enrollment from an emulator detection.

See [Event Types](/docs/reference/api/event-types/?q=user.risk.detect).
<!-- OKTA-1316271 -->

#### Runtime Kill Switch for Agent Gateway AI agents is GA in Preview

AI agents that are linked to an Agent Gateway now have Runtime Kill Switch functionality. When you [deactivate an AI agent](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/secures-ai-workload-principals/agentregistration/deactivateaiagent),  the Agent Gateway immediately stops accepting requests from that agent, usually within seconds, so it can no longer reach its resources through the gateway. This helps orgs quickly respond to threats, and provides an audit trail for every action taken. See [Agent Gateway](https://developer.okta.com/docs/guides/ai-configure-agent-gateway/main/).
<!-- OKTA-1323039 SECURE_AI_AGENT_KILL_SWITCH_UI -->

#### On-prem Connector for SAP NetWeaver ABAP is GA in Production

The new On-prem Connector for SAP NetWeaver ABAP lets admins manage SAP users and entitlements through the Okta On-prem SCIM Agent. Orgs can use access requests, access certifications, lifecycle management, and entitlement management with their SAP environments. See [On-prem Connector for SAP NetWeaver ABAP](/docs/guides/oin-on-prem-connectors-overview/).
<!-- OKTA-1335930 -->

#### Choose which IdP federated users re-authenticate with is EA

The identity claims sourcing policy now supports two new `refresh.redirectType` values. Set `SPECIFIC` to redirect users to an identity provider (IdP) that you choose, or `IDP_DISCOVERY` to redirect users to the IdP that your IdP routing rules select. You can also set `refresh.fallback.redirectType` to define the behavior when no IdP is selected. This helps orgs with more than one IdP keep re-authentication tied to the IdP they trust most. See [Configure the identity claims sourcing policy](/docs/guides/configure-identity-claims-sourcing-policy/main/).
<!-- OKTA-1331253 -->

#### Developer documentation updates in 2026.48.0

* The [API Integration Actions reference](/docs/guides/oin-api-actions-contracts/) has been updated to include required properties in the schema output, actions error handling, as well as property strictness, defaults, and constraints. JSON examples are also included for each action schema contract. This is helpful if you're integrating your app with Okta using API integration actions in the Integration Builder. <!-- OKTA-1298765 -->

* The new [Secure a ServiceNow AI Agent Studio agent](/docs/guides/ai-agent-secure-servicenow-ai-agent-studio/main/) guide is now available. Learn how to add Okta authentication to an existing ServiceNow AI Agent Studio agent. <!-- OKTA-1230264 -->

* The new [Secure a Databricks Genie AI agent](/docs/guides/ai-agent-secure-databricks/main/) guide is now available. Learn how to add Okta authentication to an existing Databricks Genie AI agent. <!-- OKTA-1291961 -->

#### Bugs fixed in 2026.48.0

* The Test integration step of the OIN Wizard had design inconsistencies and unclear text. (OKTA-1238473)

* The Create a network zone API (`POST /zones`) allowed you to create a network zone with duplicate IP addresses when the same address was listed both as a single IP and as an IP range. (OKTA-1277740)

* When you called the Subscriptions API with `GET /api/v1/roles/REPORT_ADMIN/subscriptions`, the response was an empty array (`[]`) instead of the role's subscriptions, unlike the other standard admin roles. (OKTA-1299781)

* For orgs with a custom domain and a custom authorization server whose issuer was set to the custom URL, ID-JAG token exchanges for Agent-to-Agent and MCP server connections returned an `invalid_target` error from the `/token` endpoint. (OKTA-1313061)

* When a user was deactivated, group rules that used the `hasDirectoryUser()` expression evaluated against the deactivated user and removed them from their assigned groups. (OKTA-1314378)

* The API request `PUT /api/v1/users/{userId}` sometimes returned an HTTP 500 error instead of an HTTP 400 error when you used a unique attribute value that was already in use. (OKTA-1317958)

## November

### Version 2026.47.1
<!-- Published on: 2026-11-18T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [New Agent Gateway System Log events](#new-agent-gateway-system-log-events) | November 18, 2026 |
| [On-demand identity verification is self-service EA in Preview](#on-demand-identity-verification-is-self-service-ea-in-preview) | November 18, 2026 |
| [SPIFFE JWT-SVID client authentication is GA](#spiffe-jwt-svid-client-authentication-is-ga) | November 18, 2026 |
| [Smart Card certificate policy AMR mapping is EA in Preview](#smart-card-certificate-policy-amr-mapping-is-ea-in-preview) | November 18, 2026 |
| [Device Visibility for Windows: Desktop MFA and Device-Bound SSO is EA](#device-visibility-for-windows-desktop-mfa-and-device-bound-sso-is-ea) | November 18, 2026 |
| [Bugs fixed in 2026.47.1](#bugs-fixed-in-2026-47-1) | November 18, 2026 |

#### New Agent Gateway System Log events

The [Event Types](/docs/reference/api/event-types/?q=agent_gateway) reference now lists three System Log events that Agent Gateway generates for virtual MCP servers:

* `agent_gateway.mcp.session.establish`: An AI agent starts a session with a virtual MCP server.
* `agent_gateway.mcp.tools.list`: An AI agent requests the list of tools on a virtual MCP server.
* `agent_gateway.mcp.tool.call`: An AI agent calls a tool. The event shows the target MCP server and the outcome.
* `agent_gateway.request.authenticate`: Agent Gateway denies a request from an AI agent that was deactivated after Okta issued its access token.

Use the `mcp.*` events to audit which AI agents connect to your virtual MCP servers and which tools they call on behalf of users.

Use the `agent_gateway.request.authenticate` event to confirm that a deactivated AI agent can no longer use Agent Gateway and to detect continued attempts. The `outcome.result` is always `DENY`. Successful authentication, and requests with missing, malformed, or expired tokens, don't generate this event. To trace a denial to the deactivation, match `actor.alternateId` with the `workload_principal.ai_agent.deactivate` event.
<!-- OKTA-1316091 -->

#### On-demand identity verification is self-service EA in Preview

Your OIDC apps can now request identity verification (IDV) for a specific user at any point in the flow, such as before the user completes a high-risk action. Okta uses the IDV vendor configured in your org, and your app receives an ID token that indicates whether the user was verified.

To start verification, send a `GET /oauth2/v1/authorize` request to the org authorization server with the new `acr_values` value `urn:okta:identity-assurance:idv`, plus the `idv_integration_id` and `login_hint` parameters. After the user completes verification, exchange the authorization code at `POST /oauth2/v1/token` using the new `urn:okta:params:oauth:grant-type:identity-assurance` grant type. The ID token is returned in the `access_token` field. To use the flow, add the new grant type to the app's `grant_types` in the Apps API.
<!-- OKTA-1258338 IDV_TRANSACTIONAL_IDENTITY_ASSURANCE -->

#### SPIFFE JWT-SVID client authentication is GA

Okta now supports SPIFFE JWT-SVID client authentication, based on the [SPIFFE framework](https://spiffe.io/). An AI agent can prove its own identity to Okta with a short-lived JWT-SVID that's issued by your SPIFFE-compliant workload identity system, such as SPIRE. You don't need to create, store, or rotate a separate client secret or private key for them.

To use it, register your SPIFFE trust domain (`POST /spiffe/api/v1/trust-domains`), then set the app's authentication method to `spiffe_jwt` (`POST /api/v1/apps`). The feature is available to orgs that are subscribed to Okta for AI Agents. See [Authenticate a client with a SPIFFE JWT-SVID](/docs/guides/spiffe-jwt-client-auth/main/) and [Create a SPIFFE trust domain registration](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/spiffetrustdomainregistration/other/createspiffetrustdomainregistration).
<!-- OKTA-1320898 OAUTH2_SPIFFE_JWT_CLIENT_AUTH -->

#### Smart Card certificate policy AMR mapping is EA in Preview

The Identity Providers API now supports the `properties.policyBindings` property on Smart Card (X509) IdPs. This allows you to map certificate policy object identifiers (OIDs) to authentication method references (AMR). Sign-in attempts with a matching certificate carry those AMR values into an access sign-in policy evaluation. See the [Identity Providers API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identityprovider/other/createidentityprovider#other/createidentityprovider/t=request&path=properties/policybindings).
<!-- OKTA-1316363 X509_CERTIFICATE_POLICY_AMR_MAPPING -->

#### Device Visibility for Windows: Desktop MFA and Device-Bound SSO is EA

The device details page for managed Windows devices now shows Desktop MFA (DMFA) enrollments and Device-Bound SSO (DBSSO) sessions. When a Windows device registered through Okta Device Access has a DMFA enrollment, the OS account is linked to the Okta user. The offline factors enrolled for that OS account appear in the account details alongside DBSSO session status and factors. This makes it easier for IT and security admins to confirm which users and offline factors are enrolled on a Windows device. See [View Windows device details](https://help.okta.com/okta_help.htm?type=oie&id=devices-view-details-win).
<!-- OKTA-1255602 -->

#### Bugs fixed in 2026.47.1

* The Devices API returned different `status` values for the same pre-registered device, depending on which endpoint was called. (OKTA-1318524)

* After a native app requested tokens with the `interclient_access` and `offline_access` scopes (`/token`), users were sometimes prompted to sign in again instead of being signed in to a target web app without a prompt. (OKTA-1279818)

### Version 2026.46.0
<!-- Published on: 2026-11-11T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Source property for AI agents](#source-property-for-ai-agents) | November 11, 2026 |
| [Passkey (FIDO2 WebAuthn) support for user identification policies is GA in Production](#passkey-fido2-webauthn-support-for-user-identification-policies-is-ga-in-production) | November 11, 2026 |
| [Multiple platform mappings and external ID filter for AI agents](#multiple-platform-mappings-and-external-id-filter-for-ai-agents) | November 11, 2026 |
| [AI agent attributes in custom claims is GA in preview](#ai-agent-attributes-in-custom-claims-is-ga-in-preview) | November 11, 2026 |
| [Attack protection policy is EA](#attack-protection-policy-is-ea) | November 11, 2026 |
| [Start API Integration Actions integrations from the Home page is GA in Production](#start-api-integration-actions-integrations-from-the-home-page-is-ga-in-production)| |
| [Support cases for ISV integration and submission help](#support-cases-for-isv-integration-and-submission-help) |
| [Bugs fixed in 2026.46.0](#bugs-fixed-in-2026-46-0)| November 11, 2026 |

#### Source property for AI agents

The AI agent registration APIs now return a read-only `source` property in agent responses. The property shows how the agent was added to Okta:
* `IMPORTED` for agents imported from a provider
* `MANUAL` for agents registered manually
The `source` property appears in the GET and LIST responses for both v1 and v2 of the [AI Agent Registration API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentregistration). Okta sets the value, so requests that include `source` in the body don't change it.
<!-- OKTA-1318926 -->

#### Passkey (FIDO2 WebAuthn) support for user identification policies is GA in Production

You can now manage rules in the user identification policy to control whether the **Sign in with a passkey** button appears on an app-by-app basis, instead of relying on a single org-wide setting. This makes it easier to manage pilot groups during passkey rollouts and to tailor the sign-in experience for individual apps. See [Configure a user identification policy](/docs/guides/user-identification-policies/main/).

<!--FVM for UIP for Passkeys for Monthly/Weekly Release <2026.46.0> OKTA-1317708 -->
#### Multiple platform mappings and external ID filter for AI agents

AI agent provider integrations can now map attributes for more than one platform. You can also filter AI agents by external ID.

Previously, each integration supported one platform mapping, so you needed a separate integration for each platform from the same provider. In the [AI Agent Providers API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentproviders/other/getaiagentproviderprofilemapping), use the `perPlatform` array on a property mapping to set a source expression for each platform. Each entry updates only the platform that it names. To remove a platform's source, send an empty `sourceExpression`. An AWS provider integration can also now include both `AWS_BEDROCK_AGENTS` and `AWS_BEDROCK_AGENTCORE`.

In the [AI Agent Registrations API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentregistration), use the `search` parameter with `profile.externalId eq "{externalId}"` to find an agent by the ID from its source system. The filter supports only the `eq` operator. <!-- SECURE_AI_AGENTS_SCHEMA_POST_GA SECURE_AI_AGENTS_SCHEMA OKTA-1316311 OKTA-1264176 preview 11.12.2026 2026.46.0-->

#### AI agent attributes in custom claims is GA in preview

Okta Expression Language now supports the `agent` object in custom claims. Use `agent.id` and `agent.profile` attributes, such as `agent.profile.name`, to add AI agent data to access tokens. This allows resource servers to identify which AI agent is calling them. <!-- SECURE_AI_AGENTS_EL_CONTEXT OKTA-1303899 OKTA-1293195 preview 11.12.2026 2026.46.0-->

#### Attack protection policy is EA

Bot protection currently uses one detection threshold and one action for every protected flow. Admins have to choose between letting more bots through on sign-up or adding friction to every sign-in. With the attack protection policy, admins create a rule for each sign-in, sign-up, and password reset flow, with its own bot likeliness threshold and action. See the [Policy API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy).This policy lets admins enforce Okta Challenge where bot traffic costs the most and monitor the rest. When you enable the feature, your existing bot protection settings migrate to the policy automatically, and, after you turn on Attack Protection, changes made with the [Bot Protection APIs](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/botprotection) no longer take effect. See also [Attack protection](https://help.okta.com/okta_help.htm?type=oie&id=itp-attack-protection).

#### Start API Integration Actions integrations from the Home page is GA in Production

ISVs can now start and manage API Integration Actions integrations directly from the **Home** page of their Okta Integrator Free Plan org, instead of only through the **Your OIN Integrations** dashboard. This gives ISVs one consistent place to start any integration type, making it easier to find the right path when beginning a build. See [Submit an integration with the OIN Wizard](/docs/guides/submit-wfactions-app/main/).

#### Support cases for ISV integration and submission help

Integration builders can now submit support cases in the Okta Support Center for help with building, testing, or submitting an Okta Integration Network (OIN) integration. The option to submit a support case is available only after integration builders start a draft integration. The `developers@okta.com` email address is no longer a support channel for OIN integrations. See [How to Create a Support Case](https://support.okta.com/help/s/article/How-to-Create-a-Support-Case?language=en_US) and [Publish an OIN integration](https://developer.okta.com/docs/guides/submit-app-overview/).

#### Bugs fixed in 2026.46.0

* When you sent an invalid `showSignInButton` value in a `USER_IDENTIFICATION` policy rule request (either POST or PUT `/policies/{policyId}/rules` requests), the HTTP 400 error response incorrectly referred to the `type` field. (OKTA-1307433)

* When you tried to delete a `webauthn` factor that had the `PENDING_ACTIVATION` status (`DELETE /users/{userId}/factors/{factorId}`), an HTTP 500 Internal Server Error occurred, even though the factor was deleted. (OKTA-1264748)

### Version 2026.45.1
<!-- Published on: 2026-11-04T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Import staged AI agents](#import-staged-ai-agents) | November 04, 2026|
| [Multiple AGENT_IMPORT client authentication settings per app instance](#multiple-agent-import-client-authentication-settings-per-app-instance) | November 04, 2026 |
| [Bugs fixed in 2026.45.1](#bugs-fixed-in-2026-45-1)| November 04, 2026 |

#### Import staged AI agents

You can now import AI agents that are in a staged or preview state. See [Start the import of an AI agent provider](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/secures-ai-workload-principals/agentproviders/startaiagentproviderimport).
<!-- OKTA-1310881 -->

#### Multiple AGENT_IMPORT client authentication settings per app instance

The [Client Auth Settings API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/resourceserverclientauthsettings/other/listclientauthsettings)(`POST /resource-servers/api/{version}/client-auth-settings`) now supports multiple client authentication settings with the `AGENT_IMPORT` purpose for the same Okta Integration Network (OIN) app instance. Previously, creating a second `AGENT_IMPORT` setting for an app instance returned a `400 Bad Request` error. Each setting has its own client credentials and OAuth configuration, so platforms in one app instance can authenticate separately. Settings with other purposes, such as `STS`, are still limited to one per app instance.
<!-- OKTA-1303935 -->

#### Bugs fixed in 2026.45.1

* The `PUT /policies/{policyId}/rules/{ruleId}` endpoint incorrectly increased a rule's priority value each time a request omitted priority for some policy types, including `POST_AUTH_SESSION`. (OKTA-1310339)

* A `POST /workload-principals/api/v1/mcp-servers/{mcpServerId}/connections` returned 400 Bad Request when the connection already existed instead of 409 Conflict. (OKTA-1307607)

* Token refresh failed for MCP server connections that used `client_secret_basic` client authentication and pointed to an Okta authorization server. The refresh request sent the client credentials in both the Authorization header and the request body, which caused a `multiple_client_credentials` error. (OKTA-1304803)

* Users without the super admin role could modify the URL for a Secure Password Store app instance, such as one created from the [SWA Template app](https://www.okta.com/integrations/template-app/). (OKTA-1314535)


## October

### Version 2026.44.0
<!-- Published on: 2026-10-28T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Self-service registration policy for ITP is GA in Preview](#self-service-registration-policy-for-itp-is-ga-in-preview) | October 7, 2026 |
| [Anything-as-a-Source device import is GA in Production](#anything-as-a-source-device-import-is-ga-in-production) | August 5, 2026 |
| [High Risk Proxy detection is GA in Preview](#high-risk-proxy-detection-is-ga-in-preview) | October 28, 2026 |
| [Connect MCP servers to downstream resources as OAuth clients is GA in Preview](#connect-mcp-servers-to-downstream-resources-as-oauth-clients-is-ga-in-preview) | October 28, 2026 |
| [Actor claim support for OAuth 2.0 On-Behalf-Of Token Exchange is GA in Production](#actor-claim-support-for-oauth-2-0-on-behalf-of-token-exchange-is-ga-in-production) | October 7, 2026 |
| [Connect with Okta removal](#connect-with-okta-removal) | October 28, 2026 |
| [System Log event for indicators of compromise detection is GA in Preview](#system-log-event-for-indicators-of-compromise-detection-is-ga-in-preview) | October 28, 2026 |
| [OAuth 2.0 client credentials grant is GA](#oauth-2-0-client-credentials-grant-is-ga) ||
| [Okta Expression Language support for XAA resource identifiers](#okta-expression-language-support-for-xaa-resource-identifiers)| |
| [Monitor integration performance](#monitor-integration-performance) ||
| [New System Log event for updates to the managed server's attributes in Okta Privileged Access](#new-system-log-event-for-updates-to-the-managed-server-s-attributes-in-okta-privileged-access) | October 28, 2026 |
| [System Log event for updated IoC protection status is GA in Preview](#system-log-event-for-updated-ioc-protection-status-is-ga-in-preview) | October 28, 2026 |
| [Cross App Access support for MCP Servers is GA in Preview](#cross-app-access-support-for-mcp-servers-is-ga-in-preview) | October 28, 2026 |
| [Cross App Access with an external identity provider is GA in Preview](#cross-app-access-with-an-external-identity-provider-is-ga-in-preview) | October 28, 2026 |
| [Match on AAGUID alone for passkey authenticator groups is self-service EA in Preview](#match-on-aaguid-alone-for-passkey-authenticator-groups-is-self-service-ea-in-preview) | October 28, 2026 |
| [Single audience claim for custom authorization servers](#single-audience-claim-for-custom-authorization-servers) | October 28, 2026 |
| [Incomplete authorization check for SAML delegation links to MCP servers](#incomplete-authorization-check-for-saml-delegation-links-to-mcp-servers) | October 28, 2026 |
| [Developer documentation updates in 2026.44.0](#developer-documentation-updates-in-2026-44-0) | October 28, 2026 |
| [Bugs fixed in 2026.44.0](#bugs-fixed-in-2026-44-0) | October 28, 2026 |

#### Self-service registration policy for ITP is GA in Preview

The [Policies](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy) API now supports the `SELF_SERVICE_REGISTRATION` policy type for ITP. Use it to control self-service registration attempts based on network zone and email domain checks.

A self-service registration policy rule can evaluate the requester's network zone and check whether the registration email domain is on Okta's list of known suspicious or disposable domains. When a rule matches, its action allows or denies the registration attempt.

Use the [Map a resource to a policy](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/mapresourcetopolicy) API with the new `PROFILE_ENROLLMENT` resource type to link a self-service registration policy to a profile enrollment policy.
<!-- OKTA-1182716 OKTA-1204105 SELF_SERVICE_REGISTRATION_POLICY -->

#### Anything-as-a-Source device import is GA in Production

The Identity Sources API now supports bulk device import for Anything-as-a-Source (XaaS) integrations, through the [Upload the device profiles to be upserted in Okta](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identitysource/other/uploadidentitysourcedevicesforupsert) (`/api/v1/identity-sources/{identitySourceId}/sessions/{sessionId}/bulk-devices-upsert`) and [Upload the device external IDs to be deleted in Okta](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identitysource/other/uploadidentitysourcedevicesfordelete) (`/api/v1/identity-sources/{identitySourceId}/sessions/{sessionId}/bulk-devices-delete`) endpoints. These calls allow you to synchronize device inventory (serial number, platform, and display name) from your identity source in the same identity-source session as your user and group data, giving you a single workflow to keep all three entity types in sync. See [Build an Anything-as-a-Source custom client integration](/docs/guides/anything-as-a-source/).
<!-- OKTA-1214738 OKTA-1218468 IDENTITY_SOURCE_DEVICE_IMPORT -->

#### High Risk Proxy detection is GA in Preview

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/listnetworkzones#other/listnetworkzones/t=response&c=200&path=&d=2/ipservicecategories) now supports a new `HIGH_RISK_PROXIES` IP service category. This category is powered by an Okta-curated list of proxy providers that Okta CyberDefense has identified as consistently high-risk, based on correlation with observed attacks such as credential stuffing and rate-limit abuse.
<!-- OKTA-1216387 NETWORK_ZONE_HIGH_RISK_PROXIES_DETECTION -->

#### Connect MCP servers to downstream resources as OAuth clients is GA in Preview

MCP servers registered in Okta can now act as OAuth clients. Use the [MCP Server Connections API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/mcpserverconnections/other/createmcpserverconnection) to create a connection to each downstream resource, with its own scopes, and revoke it at any time. At runtime, the MCP server exchanges the user's access token at the /oauth2/v1/token endpoint for a downstream access token. Each call carries the user's identity, so downstream systems log the user instead of a shared service account. See [Connect MCP servers to downstream resources](/docs/guides/ai-mcp-server-token-exchange/main/).
<!-- OKTA-1251282 SECURE_AI_MCP_AS_CLIENT -->

#### Actor claim support for OAuth 2.0 On-Behalf-Of Token Exchange is GA in Production

OAuth 2.0 On-Behalf-Of Token Exchange now stamps an actor claim (`act`) onto issued access tokens to identify the service app that requested the exchange. If the subject token already carries an `act` claim from an earlier exchange, that claim nests under `act.act`, which provides a verifiable delegation chain of up to five service apps. See [Set up OAuth 2.0 On-Behalf-Of Token Exchange](/docs/guides/set-up-token-exchange/main/).
<!-- OKTA-1265993 ON_BEHALF_TOKEN_EXCHANGE_ACT_CLAIM -->

#### Connect with Okta removal

The Early Access **Connect with Okta** feature is no longer available. The legacy **Manage Connections** tab on the Admin Console app profile pages and the associated **Application Cross App Access Connections** APIs (`/api/v1/apps/{appId}/cwo/connections`) have been retired. Configurations created under this feature will no longer function as of release 2026.44.0. Reconfigure Cross App Access (XAA) integrations using the current [AI agent-to-app resource connections](https://help.okta.com/okta_help.htm?type=oie&id=apps-apps-manage-cross-app-access) in the Admin Console to avoid disruptions.
See [Configure AI agent-to-app with XAA](https://developer.okta.com/docs/guides/xaa-agent-to-app/main/).
<!-- OKTA-1268002 ENABLE_CONNECT_WITH_OKTA -->

#### System Log event for indicators of compromise detection is GA in Preview

The System Log now shows the `security.threat.ioc.detect` event when a request matches an indicator of compromise (IoC) from Okta Threat Intelligence. The `outcome.result` is `DENY` when Okta blocks the request, or `ALLOW` when an admin has opted out of the protection and Okta takes no action. The `securityContext.indicators` list identifies the matching indicators. See [Event Types](/docs/reference/api/event-types/?q=security.threat.ioc.detect).
<!-- OKTA-1287415 -->

#### OAuth 2.0 client credentials grant is GA

The OAuth 2.0 client credentials grant simplifies and secures SCIM and Actions integration setup. ISVs specify only a token endpoint, with no shared credentials or sign-in redirects to manage. Admins set their own tenant-specific client ID and secret. Okta generates and refreshes access tokens automatically, so user sync stays reliable without manual sign-in.
<!-- OKTA-1293764 -->

#### Okta Expression Language support for XAA resource identifiers

Resource identifiers (formerly protected resources) for Cross App Access (XAA) resource apps now support Okta Expression Language. See [Dynamic properties with Okta Expression Language
](/docs/guides/submit-xaa-app/main/#dynamic-properties-with-okta-expression-language).
<!-- OKTA-1263995 -->

#### Monitor integration performance

After your integration is published in the Okta Integration Network (OIN), you can now track its adoption and health through monthly usage reports. Independent software vendors (ISVs) can use these reports to see how customers use their integrations. Use these insights to prioritize your roadmap, focus on the capabilities that customers use most, and keep your OIN listing current.
<!-- OKTA-1288974-->

#### New System Log event for updates to the managed server's attributes in Okta Privileged Access

A new System Log event (`pam.server.update`) has been added to track changes for servers managed by Okta Privileged Access. The event is generated when a server becomes inactive and it stops contacting Okta for longer than its configured visibility window. See [Event Types](https://developer.okta.com/docs/reference/api/event-types/).
<!-- OKTA-1295331 -->

#### System Log event for updated IoC protection status is GA in Preview

The System Log now shows the `security.ioc_protection.status.update` event when an admin disables (opts out of) or enables the protective actions that Okta takes when a request matches an indicator of compromise (IoC). The event's `target.changeDetails` shows the previous and new status, which is `ENABLED` or `DISABLED`. The event triggers only when the setting changes. See [Event Types](/docs/reference/api/event-types/?q=security.ioc_protection.status.update).
<!-- OKTA-1295421 -->

#### Cross App Access support for MCP Servers is GA in Preview

Cross App Access enables Okta admins to securely connect AI agents to third-party MCP servers. This gives admins full visibility and control over actions taken on behalf of users and eliminates user consent prompts at runtime.

See [Cross App Access (XAA) for external authorization servers](https://help.okta.com/okta_help.htm?type=oie&id=ai-agent-mcp-server-xaa) in the product documentation and [Set up AI agent token exchange > MCP server](/docs/guides/ai-agent-token-exchange/mcpserver/main/).
<!-- OKTA-1296037 SECURE_AI_MCP_SERVERS_XAA_FOR_EXTERNAL_AS -->

#### Cross App Access with an external identity provider is GA in Preview

Cross App Access (XAA) now supports an Identity Assertion JWT Authorization Grant (ID-JAG) issued directly by an external OpenID Connect (OIDC) identity provider (IdP) or by another Okta org. Until now, an AI agent could use XAA with your custom authorization server only if Okta issued its identity assertion. AI agents that signed in through another IdP, or through another Okta org, needed a separate Okta credential. Now your custom authorization server can accept an ID-JAG directly from a trusted OIDC IdP or another Okta org that supports XAA.

Clients can present the ID-JAG to the custom authorization server `/token` endpoint (`POST /oauth2/{authServerId}/v1/token`) as a `jwt-bearer` grant, without first exchanging it with Okta. You can restrict which IdPs that a policy rule accepts by setting the `xaaSupportedIdentityProvider` condition. See [Configure XAA with an external IdP](/docs/guides/xaa-external-idp/main/).
<!-- OKTA-1309544 OKTA-1305064 EXTERNAL_IDP_XAA_SUPPORT -->

#### Match on AAGUID alone for passkey authenticator groups is self-service EA in Preview

The Authenticators API now supports the `matchOnAaguidAlone` property on AAGUID groups for the `webauthn` authenticator. This allows users to enroll authenticators from a group that don't provide a trusted attestation certificate. See [`matchOnAaguidAlone`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/authenticator/other/replaceauthenticatormethod#other/replaceauthenticatormethod/t=request&path=&d=8/settings/aaguidgroups[]/matchonaaguidalone).
<!-- OKTA-1299535 WEBAUTHN_AAGUID_GROUP_MATCH_ON_AAGUID_ALONE -->

#### Single audience claim for custom authorization servers

For orgs with the **Multiple audiences for custom authorization servers** feature enabled, access tokens now have a single `aud` claim value by default. A custom authorization server can still list up to 100 `audiences`, but the `/token` endpoint now accepts at most one `resource` parameter. A request with more than one `resource` fails with an `invalid_target` error. For authorization code, device code, and refresh token grants, the `resource` must be one of the resources from the original `/authorize` request. It's required if that request specified more than one. See [`/token`](https://developer.okta.com/docs/api/openapi/okta-oauth/oauth/customas/tokencustomas).
<!-- OKTA-1296114 -->

#### Incomplete authorization check for SAML delegation links to MCP servers

The [Create a delegation link API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/delegationlinks/other/createdelegationlink) didn't apply the correct permission check when linking a SAML app to a vMCP server. Some admins could create these delegation links without the intended vMCP server permission.
<!-- OKTA-1300914 -->

#### Developer documentation updates in 2026.44.0

* The new [Build an XAA resource app](/docs/journeys/XAA-resource-app/main/) journey helps you plan to add Cross App Access (XAA) functionality to your resource server and the authorization server protecting it. After you build and test your resource server with the XAA flow, you can submit your resource app integration to the Okta Integration Network (OIN). <!-- OKTA-1232134 -->

* The new [Build an XAA requesting app](/docs/journeys/XAA-requesting-app/main/) journey helps you plan to add Cross App Access (XAA) functionality to your existing SSO app. After you build and test your app with the XAA flow, you can submit your app integration to the Okta Integration Network (OIN). <!-- OKTA-1232133 -->

* Learn how to validate ID-JAG tokens and resolve user identities on your resource authorization server for the Cross App Access (XAA) flow. See [Validate ID-JAG token for your authorization server](/docs/guides/xaa-validate-id-jag/main/). <!-- OKTA-1232139 -->

#### Bugs fixed in 2026.44.0

* The [List all member users](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/group/other/listgroupusers) API (`GET /api/v1/groups/{groupId}/users`) returned the first page again instead of the remaining members when paging through large app-imported groups. (OKTA-1265598)

* AI agents that used SAML user delegation and CIMD client registration couldn't perform token exchange. (OKTA-1289140)

* When you created an OIDC app (`POST /apps`) with `self_signed_tls_client_auth` as the token endpoint authentication method, the request succeeded even when the app had no JWK with an `x5c` attribute. (OKTA-1294374)

* The Application Public Keys API (`POST /apps/{appId}/credentials/jwks/{keyId}/lifecycle/deactivate`) incorrectly allowed you to deactivate the last active JWK with an `x5c` attribute for an app that used `self_signed_tls_client_auth`. This caused the app's requests to the `/token` endpoint to fail. (OKTA-1299403)

### Version 2026.42.1
<!-- Published on: 2026-10-14T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Mutual TLS client authentication for OAuth 2.0 is self-service EA in Preview](#mutual-tls-client-authentication-for-oauth-2-0-is-self-service-ea-in-preview) | October 14, 2026 |
| [Device Visibility for macOS: Device Bound SSO sessions is EA](#device-visibility-for-macos-device-bound-sso-sessions-is-ea) | October 14, 2026 |
| [Bug fixed in 2026.42.1](#bug-fixed-in-2026-42-1) | October 14, 2026 |

#### Mutual TLS client authentication for OAuth 2.0 is self-service EA in Preview

The `self_signed_tls_client_auth` client authentication method is now available for OAuth 2.0 and OpenID Connect apps. Clients authenticate by presenting a self-signed X.509 certificate during the TLS handshake. Okta then issues access tokens that are bound to that certificate, so an intercepted token can't be replayed without the certificate's private key. The `self_signed_tls_client_auth` value is supported for the `token_endpoint_auth_method` property in the Apps API and the Dynamic Client Registration API. See [Client authentication methods](https://developer.okta.com/docs/api/openapi/okta-oauth/guides/client-auth#tls-client-certificate).

<!-- OAUTH2_MTLS OKTA-1294131 preview date: oct 14, 2026 -->

#### Device Visibility for macOS: Device Bound SSO sessions is EA

The [Devices API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/device) now includes three endpoints that return Device-Bound SSO session and device capability data for the Device Visibility feature:

* `GET /api/v1/devices/{deviceId}/device-sessions` returns the active Device-Bound SSO sessions on a device, with one entry per user. Each entry includes the session `id`, the `userId`, and the factors verified in the session. Each factor has a `type`, `displayName`, `key`, and `lastUsedOn` time.
* `GET /api/v1/devices/{deviceId}/capabilities` returns the status (`READY` or `NOT_READY`) of the `platformSso`, `deviceBoundSso`, `sensorMode`, and `desktopMfaRecoveryPin` capabilities on a device. When a capability is `NOT_READY`, `reasons` lists the unmet preconditions.
* `GET /api/v1/devices/{deviceId}/os-accounts/{osAccountId}/capabilities` returns the `deviceBoundSso` status for an OS account. When it is `NOT_READY`, `reasons` lists what is missing.

These endpoints require the `okta.devices.read` scope. They support the Device Visibility feature for macOS devices. See [View macOS device details](https://help.okta.com/okta_help.htm?type=oie&id=devices-view-details-macos) to use the feature in the Admin Console.

<!-- ENG_DEVICE_VISIBILITY_DBSSO_VISIBILITY OKTA-1244980 preview date: oct 14, 2026 -->

#### Bug fixed in 2026.42.1

A GET request to the List all potential connections endpoint (`/workload-principals/api/v1/potential-connections`) didn't return MCP servers linked to an inactive custom authorization server. (OKTA-1283300)

### Version 2026.41.0
<!-- Published on: 2026-10-07T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [NFC authenticator available with Adaptive MFA](#nfc-authenticator-available-with-adaptive-mfa) | October 7, 2026 |
| [Okta Expression Language now supports a session IdP property](#okta-expression-language-now-supports-a-session-idp-property) | October 7, 2026 |
| [Actor claim support for OAuth 2.0 On-Behalf-Of Token Exchange is GA in Preview](#actor-claim-support-for-oauth-2-0-on-behalf-of-token-exchange-is-ga-in-preview) | October 7, 2026 |
| [Prompt users to enroll a passkey is GA in Production](#prompt-users-to-enroll-a-passkey-is-ga-in-production) | August 5, 2026 |
| [Password provisioning is now configurable during user creation](#password-provisioning-is-now-configurable-during-user-creation) | October 7, 2026 |
| [User identification policy is GA in Production](#user-identification-policy-is-ga-in-production) | August 5, 2026 |
| [WebAuthn authenticator enrollments include transports values is GA in Production](#webauthn-authenticator-enrollments-include-transports-values-is-ga-in-production) | August 5, 2026 |
| [PowerShell scripts for Active Directory is GA in Production](#powershell-scripts-for-active-directory-is-ga-in-production) | October 7, 2026 |
| [New System Log events for staging Access Certification campaigns is EA](#new-system-log-events-for-staging-access-certification-campaigns-is-ea) | October 7, 2026 |
| [Self-service registration policy for ITP is self-service EA in Preview](#self-service-registration-policy-for-itp-is-self-service-ea-in-preview) | October 7, 2026 |
| [Email channel for Direct Authentication is self-service EA in Preview](#email-channel-for-direct-authentication-is-self-service-ea-in-preview) | October 7, 2026 |
| [Authenticator Groups API is self-service EA in Preview](#authenticator-groups-api-is-self-service-ea-in-preview) | October 7, 2026 |
| [Single Certificate Issuer is GA in Preview](#single-certificate-issuer-is-ga-in-preview) | October 7, 2026 |
| [App branding migration](#app-branding-migration) | October 7, 2026 |
| [Developer documentation updates in 2026.41.0](#developer-documentation-updates-in-2026-41-0) | October 7, 2026 |
| [Bugs fixed in 2026.41.0](#bugs-fixed-in-2026-41-0) | October 7, 2026 |

#### NFC authenticator available with Adaptive MFA

The NFC authenticator is now available to orgs with Adaptive MFA. Frontline workers can tap their NFC badge on a reader and enter a PIN to sign in to Okta-protected apps on shared Windows workstations. See [Configure the NFC authenticator](https://help.okta.com/okta_help.htm?type=oie&id=configure-nfc-authenticator).

#### Okta Expression Language now supports a session IdP property

Okta Expression Language now supports `session.idp` in app sign-in policies that use expressions. `session.idp` is a property that returns the ID of the identity provider (IdP) that established a user's current session. This allows you to write app sign-in policy conditions based on which IdP a user authenticated through. See [Session properties](/docs/reference/okta-expression-language-in-identity-engine/#session-properties). <!-- OKTA-1277317 -->

#### Actor claim support for OAuth 2.0 On-Behalf-Of Token Exchange is GA in Preview

OAuth 2.0 On-Behalf-Of Token Exchange now stamps an actor claim (`act`) onto issued access tokens to identify the service app that requested the exchange. If the subject token already carries an `act` claim from an earlier exchange, that claim nests under `act.act`, which provides a verifiable delegation chain of up to five service apps. See [Set up OAuth 2.0 On-Behalf-Of Token Exchange](/docs/guides/set-up-token-exchange/main/).
<!-- OKTA-1265993 ON_BEHALF_TOKEN_EXCHANGE_ACT_CLAIM preview date: oct 7, 2026 -->

#### Prompt users to enroll a passkey is GA in Production

You can now configure a passkey enrollment promotion nudge that prompts users to enroll a passkey authenticator when they sign in. The nudge is non-blocking. It only applies when the passkey authenticator is optional, and users who skip it can still sign in with another authenticator. You can control how often the prompt reappears and how many times a user can skip it before Okta stops showing it. See [Passkey enrollment promotion](/docs/concepts/policies/#passkey-enrollment-promotion/). <!-- OKTA-1230760, ENROLLMENT_POLICY_PROMOTION, preview date: aug 5, 2026 -->

#### Password provisioning is now configurable during user creation

Enable or disable whether Okta sends a password during user creation in SCIM 2.0 test app templates (OAuth Bearer Token, Basic Auth, and Header Auth). To configure this, navigate to **Provisioning** > **To App** > **Create Users** and toggle the **Set password when creating a new user** setting. See [To App](/docs/guides/scim-provisioning-integration-connect/main/#to-app).

#### User identification policy is GA in Production

The Policies API now supports the `USER_IDENTIFICATION` policy type. Use it to control whether the **Sign in with Okta FastPass** button appears on an app's sign-in page. This replaces a single org-wide setting with per-app control.

Okta automatically creates and maintains a user identification policy for each app sign-in policy. You manage only the policy's rule. Use the `userIdentification.settings.securityMethods.fastpass.showSignInButton` rule action (`ALWAYS` or `NEVER`) to control the button.

See the [Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/listPolicies) and [Configure a user identification policy](/docs/guides/user-identification-policies/main/).

#### WebAuthn authenticator enrollments include transports values is GA in Production

The WebAuthn enrollment profile now includes a `transports` field that’s returned in responses used by Okta's embedded Identity Engine SDKs. The `transports` field reports how an enrolled authenticator communicates with a client device, such as `usb`, `nfc`, or `ble`. <!-- OKTA-1196205, WEBAUTHN_AUTHENTICATION_TRANSPORTS, preview date: aug 5, 2026 -->

#### PowerShell scripts for Active Directory is GA in Production

Admins can now execute custom PowerShell scripts in on-premises Active Directory environments using the Active Directory agent to support custom lifecycle management functionalities. After configuration, admins can invoke scripts through Okta Workflows using the Okta public API. See [Enable and configure PowerShell script in Active Directory](https://help.okta.com/okta_help.htm?type=oie&id=ad-agent-powershell-script) and [Invoke a remote script on the AD agent](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/directoriesintegration/other/invokeremotescript).

#### New System Log events for staging Access Certification campaigns is EA

The System Log now logs the following events for staging Access Certification campaigns:

* `certification.campaign.stage.start`: This event is logged when the staging process starts for a campaign.
* `certification.campaign.stage.end`: This event is logged when the campaign staging process ends. The `outcome.result` field reports `SUCCESS` if the campaign snapshot is created successfully, or `FAILURE` if there were errors during the staging process.

See [Event Types](https://developer.okta.com/docs/reference/api/event-types/?q=campaign.stage).
<!-- OKTA-1282649  Preview Oct. 7, 2026 -->

#### Self-service registration policy for ITP is self-service EA in Preview

The [Policies](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy) API now supports the `SELF_SERVICE_REGISTRATION` policy type for ITP. Use it to control self-service registration attempts based on network zone and email domain checks.

A self-service registration policy rule can evaluate the requester's network zone and check whether the registration email domain is on Okta's list of known suspicious or disposable domains. When a rule matches, its action allows or denies the registration attempt.

Use the [Map a resource to a policy](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/mapresourcetopolicy) API with the new `PROFILE_ENROLLMENT` resource type to link a self-service registration policy to a profile enrollment policy. <!-- OKTA-1182716, OKTA-1204105, FF SELF_SERVICE_REGISTRATION_POLICY -->

#### Email channel for Direct Authentication is self-service EA in Preview

Direct Authentication now supports email as a channel for out-of-band authentication, alongside Okta Verify push, SMS, and voice. Apps can sign users in with a one-time code sent by email, either as a [primary factor](https://developer.okta.com/docs/guides/configure-direct-auth-grants/oobem/main/) or as an [MFA step-up](https://developer.okta.com/docs/guides/configure-direct-auth-grants/mfaoobem/main/).

#### Authenticator Groups API is self-service EA in Preview

You can now create and manage authenticator groups and reference them in authenticator enrollment policies. Use authenticator groups to define groups of authenticators for end-user enrollment, instead of simply marking each one required, optional, or disabled. You can require users to enroll a minimum number of authenticators from an authenticator group. This flexibility supports acceptable backup authenticators, gives end users more secure choices, and simplifies enrollment policy management. See [Authenticator groups](/docs/concepts/policies/#authenticator-groups). <!--OKTA-1262813, FF: ENROLLMENT_POLICY_AUTHENTICATOR_GROUPS, EA Preview: Oct 7, 2026 -->

#### Single Certificate Issuer is GA in Preview

With Single Certificate Issuer, you can configure one certificate authority and trust it for device registration, Okta Device Access, and management attestation, instead of setting up and maintaining a separate certificate authority or SCEP configuration for each purpose. This reduces the number of certificate authorities admins need to create, renew, and track, simplifying device management setup for organizations that use certificate-based device trust. See the [Certificate Authority to Scope Mappings](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/certificateauthoritytoscopemapping) API. <!-- OKTA-1197469, FF: CERTIFICATE_CONSOLIDATION, GA Preview: Oct 7, 2026 -->

#### App branding migration

Currently, when you upgrade to Identity Engine, that upgrade happens for your entire org, at a global level. You must prepare all of your customizations and integrations for every app before upgrading your tenant and then reconfigure your upgraded org. If anything goes wrong, the whole upgrade must be rolled back.

The app branding migration feature allows eligible orgs to stage, preview, and deploy Identity Engine on an app-by-app basis while preserving their Classic Engine customizations and brands. Upgrade your most important and high-traffic apps first and with confidence, while leaving less critical apps for a later time. If anything goes wrong, only the affected apps need to be rolled back. See [App-level upgrade](/docs/guides/app-level-upgrade/). <!--OKTA-1255018, KS: team.authx.interop.preOieUpgradeEligibility.enabled -->

#### Developer documentation updates in 2026.41.0

* Beginning in October, Okta release version notations are changing from year.month to year.week. For example, 2026.10.0 will become 2026.41.0, where 41 indicates the week of the year that the deployment occurs. More information is available in this [knowledge base article](https://support.okta.com/help/s/article/okta-update-to-delivery-release-cadence-and-deployment-version-naming-in-october-2026). <!-- OKTA-1292244-->

* The new [Secure a Salesforce Agentforce agent](/docs/guides/ai-agent-secure-salesforce-agentforce/main/) is now available. Learn how to add Okta authentication to an existing Salesforce Agentforce AI agent. <!-- OKTA-1230262 -->

* The new [Secure a Google Vertex AI agent](/docs/guides/ai-agent-secure-google-vertex/main/) is now available. Learn how to add Okta authentication to an existing Google Vertex AI agent. <!-- OKTA-1230270 -->

#### Bugs fixed in 2026.41.0

* The `certification.campaign.launch` System Log was triggered in error when the staging process started for an Access Certification campaign. (OKTA-1268484)

* AI agents using a SAML app for user access weren't able to access their STS resource connections. (OKTA-1266073)

## September

### Weekly release 2026.09.2
<!-- Published on: 2026-09-30T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Agent SSO support for third-party OIDC apps is GA in Preview](#agent-sso-support-for-third-party-oidc-apps-is-ga-in-preview) | September 30, 2026 |
| [Unique MCP server names](#unique-mcp-server-names) | September 30, 2026|
| [Automatic phishing resistance for FastPass in authentication chains](#automatic-phishing-resistance-for-fastpass-in-authentication-chains) | September 30, 2026|
| [Secure multiple MCP servers with Okta custom authorization servers is GA in Preview](#secure-multiple-mcp-servers-with-okta-custom-authorization-servers-is-ga-in-preview) | September 30, 2026|
| [Extensible AI Agent Profile Schema and Custom Attributes is Beta](#extensible-ai-agent-profile-schema-and-custom-attributes-is-beta) | September 30, 2026|
| [Editable resource URL for MCP servers](#editable-resource-url-for-mcp-servers) | September 30, 2026|
| [Cross App Access support for AI agents and apps for all customers is GA in Production](#cross-app-access-support-for-ai-agents-and-apps-for-all-customers-is-ga-in-production) | August 17, 2026|
| [Certificate Authorities API is EA](#certificate-authorities-api-is-ea) | September 30, 2026|
| [Passkey (FIDO2 WebAuthn) authenticator enabled by default](#passkey-fido2-webauthn-authenticator-enabled-by-default) | September 30, 2026 |
| [Bugs fixed in 2026.09.2](#bugs-fixed-in-2026-09-2) | September 30, 2026 |

#### Agent SSO support for third-party OIDC apps is GA in Preview

Okta now supports Cross App Access (XAA) to secure and manage interactions between OIDC requesting agentic apps and OIDC or SAML SSO resource apps. With XAA, admins can grant permission for custom or OIN third-party AI agents to perform actions on behalf of enterprise users without requiring runtime user consent, providing centralized visibility and control over agentic actions regardless of the SSO protocol. See [Configure AI agent-to-app with XAA](/docs/guides/xaa-agent-to-app/main/).

In this Agent SSO release, the **Resource Server** tab in requesting and resource apps has been renamed to **Machine Assignments**, where admins can manage non-human identity connections through the **Resources** tile (to link AI agents to target resources) and the **Callers** tile (to configure access methods for resource app callers). See [Resource Server to Machine Assignments](/docs/guides/xaa-agent-to-app/main/#resource-server-to-machine-assignments).

If your org is subscribed to Okta for AI Agents, the **Resource Server** tab is also renamed to **Machine Assignments**. In addition, the **Machine Assignments** > **Callers** tile contains the Brokered Consent access method for your resource app callers.
<!-- OKTA-1281732 SECURE_AI_XAA_PHASE_3, Preview: Sept 30, 2026 -->

#### Unique MCP server names

The MCP Server Registrations API (`POST /resource-servers/api/v1/mcp-servers`) now enforces `displayName` uniqueness within an org. <!-- OKTA-1279178 -->

#### Automatic phishing resistance for FastPass in authentication chains

The `phishingResistant` property for the Okta FastPass authenticator is now set as `REQUIRED` by default in app sign-in policy rules that use authentication method chains. See [Create a policy rule](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicyrule). <!--OKTA-1112028-->

#### Secure multiple MCP servers with Okta custom authorization servers is GA in Preview

You can now secure multiple MCP servers with a single Okta custom authorization server. This feature comes with built-in support for Cross App Access (XAA), so that chain of custody from your end user through every agent hop is preserved when accessing MCP servers secured by an Okta custom authorization server. See the [AI Agent Connections API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentconnections), [Potential Connections API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentpotentialconnections/other/listpotentialconnectionsbytype), and the [methods for managing authorization servers for MCP servers](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/addmcpserverauthorizationserver). <!-- SECURE_AI_MCP_SERVERS_CUSTOM_AS APIs BETA 2026.09.2 OKTA-1283629 -->

#### Extensible AI Agent Profile Schema and Custom Attributes is Beta

You can now extend Okta AI Agent profiles with custom schema attributes and map attributes from AI agent providers to Okta. <!--OKTA-1255399-->

Key API enhancements:

* **Profile schema**: Use GET and `POST /workload-principals/api/v1/ai-agents/schema/default` to retrieve and add custom attributes. Supported types are `STRING`, `INTEGER`, and `BOOLEAN`, with optional `enum` constraints. See the [AI Agent Schema API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentschema/other/getaiagentschema).

* **Provider attributes and mappings**: Use `GET /ai-agents/provider-attributes/{providerName}` to discover a provider's source attributes. Use GET and `PUT /workload-principals/api/v1/ai-agent-providers/{providerId}/profile-mappings` to view and update profile mappings. See the [AI Agent Providers API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentproviders/other/getaiagentproviderprofilemapping).

* **Agent registration and updates**: The profile object now accepts custom attribute key-value pairs on `POST /workload-principals/api/v1/ai-agents`, `PUT /workload-principals/api/v1/ai-agents/{agentId}`, and `PATCH /workload-principals/api/v1/ai-agents/{id}`. See the [AI Agent Registrations API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentregistration).
<!-- (/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentregistration/other/registeraiagent#other/registeraiagent/t=request&path=profile) -->

* **Providers and statistics**: Add `?expand=profileMapping` to `GET /ai-agents/providers` to embed mapping metadata. `AIAgentProviderStats` now includes `mappedAttributeCount`. See [List all AI agent providers](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentproviders/other/listaiagentproviders#other/listaiagentproviders/t=request&in=query&path=expand) and [List all stats for AI agent provider.](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentproviders/other/listaiagentproviderstats).

#### Editable resource URL for MCP servers

You can now update an MCP server's `resourceUrl` by sending a [PATCH request](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/updatemcpserver). This isn't supported for MCP servers registered from an Okta Integration Network (OIN) catalog integration, where the URL comes from the catalog entry. Updating the resource URL triggers another metadata discovery for the MCP server, which overwrites its existing detected metadata.

MCP server read responses also now include `resourceServerGlobalId`, a read-only field returned only for MCP servers registered from an OIN catalog integration. <!-- OKTA-1242273 FF: SECURE_AI_MCP_SERVERS_CUSTOM_AS -->

#### Cross App Access support for AI agents and apps for all customers is GA in Production

Use XAA to secure access between custom SSO-agentic requesting apps and SSO resource apps. XAA enables customers to connect AI agents and apps to take action on behalf of a user, and removes the need for user consent at runtime. The XAA connection is managed by Okta admins, providing them with visibility and control over which actions an AI agent can take on behalf of a user across the supported OIDC and SAML SSO protocols. See [Configure AI agent-to-app with XAA](/docs/guides/xaa-agent-to-app/main/).

For agentic requesting apps that use OIDC for SSO, Okta enables binding an AI agent with an OIDC SSO app so that they share the same credentials. If you want to remove this configuration in Okta, delete the AI agent and the corresponding OIDC app.

From this AI agent-app binding capability, admins can now configure direct user authentication for the AI agent. If you have an Okta for AI Agent org and have previously used the **Delegation** tab to configure AI agent access through delegation links, you need to reconfigure them with the **User access** tab. See the [Migration from Okta for AI Agent delegation link](/docs/guides/xaa-agent-to-app/main/#migration-from-okta-for-ai-agent-delegation-link) guidance.
<!-- OKTA-1212187 SECURE_AI_XAA Preview: Aug 17, 2026 -->

#### Certificate Authorities API is EA

You can now use the Certificate Authorities API to view the certificate authorities (CAs) that Okta hosts for your org, download their certificates, and complete a CA renewal. Okta generates a replacement CA certificate before your current one expires. Use this API to activate the replacement and migrate your SCEP configurations to it, either by rolling over an existing configuration or creating a parallel one while you update your MDM software. Existing SCEP enrollment URLs continue to work. For details, see the [Certificate Authorities](https://developer.okta.com/docs/api) API. <!-- OKTA-1278746, FF: ENG_OKTA_CA_PARALLEL_SCEP, Preview date: Sept 30, 2026 -->

#### Passkey (FIDO2 WebAuthn) authenticator enabled by default

The Passkey (FIDO2 WebAuthn) authenticator is now available by default in all newly created orgs to ensure protection by a phishing-resistant authenticator from the start. As a possession and biometric or knowledge-based factor, Passkey (FIDO2 WebAuthn) meets the requirements for phishing resistance and user presence. See [Configure the Passkey (FIDO2 WebAuthn) authenticator](https://help.okta.com/okta_help.htm?type=oie&id=configure-passkeys). <!-- OKTA-1280300,
FFs: PASSKEYS_REBRAND, WEBAUTHN, MULTIPLE_FACTOR_ENROLLMENTS; CCS: team.passwordless.webauthn.activateAuthenticatorForNewOrg, team.passwordless.webauthn.useUserVerificationRequiredConfigDefaultSettings -->

#### Bugs fixed in 2026.09.2

* You could create a SAML delegation link and bind an OIDC app to one AI agent at the same time. (OKTA-1267499)

* You could create multiple SAML delegation links for a single AI agent. (OKTA-1267493)

* Apps that were used for SAML delegation to AI Agents were allowed to change their sign-in mode from SAML. (OKTA-1254499)

### Weekly release 2026.09.1
<!-- Published on: 2026-09-16T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [CIMD for AI Agents is Beta](#cimd-for-ai-agents-is-beta) | September 16, 2026|
| [Agent Gateway APIs are Beta](#agent-gateway-apis-are-beta) | September 16, 2026|
| [MCP server discovery APIs are Beta](#mcp-server-discovery-apis-are-beta) | September 16, 2026|
| [Token exchange requests now support scopes](#token-exchange-requests-now-support-scopes) | September 16, 2026 |
| [CIMD for OIDC apps is GA in Preview](#cimd-for-oidc-apps-is-ga-in-preview) | September 16, 2026 |
| [User identification policy is GA in Preview](#user-identification-policy-is-ga-in-preview) | August 5, 2026 |
| [Bugs fixed in 2026.09.1](#bugs-fixed-in-2026-09-1)| September 16, 2026|

#### CIMD for AI Agents is Beta

You can now register AI agents with a CIMD so they can identify themselves with a URL instead of a static client ID. See [Register an AI agent](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentregistration/other/registeraiagent), [Update an AI agent](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentregistration/other/updateaiagent), and [Retrieve an AI agent](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentregistration/other/getaiagent). See [Register AI agents with a Client ID Metadata Document (CIMD)](/docs/guides/ai-agent-cimd-registration/main/).<!-- AI_AGENT_CIMD_REGISTRATION OKTA-1270231 BETA 2026.09.1 -->

#### Agent Gateway APIs are Beta

Okta Agent Gateway is an identity-native proxy that sits between AI agents and the enterprise tools that they call. It aggregates tools from multiple remote MCP servers behind a single Okta-secured endpoint, enforces identity and policy on every tool call, and produces a unified audit trail. Use the [Virtual MCP Servers API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/virtualmcpserverresource ) as a read access tool for virtual MCP servers registered as resource servers. <!-- SECURE_AI_VIRTUAL_MCP_SERVERS https://oktainc.atlassian.net/browse/OKTA-1254085 BETA 2026.09.1 -->

#### MCP server discovery APIs are Beta

When you register an MCP server, you can now test your credentials and discover its available tools. New APIs start discovery on a third-party MCP server and let you list or retrieve the resulting toolsets, metadata, and tools. This verifies your connections and shows you the server's capabilities. See [MCP server discovery APIs](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/startmcpserverdiscovery). <!-- SECURE_AI_AGENTS_MCP_TOOL_DISCOVERY OKTA-1269954 BETA release 2026.09.1 -->

#### Token exchange requests now support scopes

Requests with scopes that an AI agent makes to exchange an ID-JAG for an access token are now allowed if the scopes match what is in the ID-JAG.
<!--OKTA-1237979 -->

#### CIMD for OIDC apps is GA in Preview

You can now register a custom OIDC app integration with a Client ID Metadata Document (CIMD) by setting `cimdClient` and `cimdUrl` on the app's OAuth 2.0 client, instead of manually configuring redirect URIs, grant types, and a client secret. When the app requests a token, Okta reads its configuration from the hosted document. See [Register apps with a Client ID Metadata Document (CIMD)](/docs/guides/app-cimd-registration/main/). <!-- OKTA-1230419, preview date: Sep 16, 2026 -->

#### User identification policy is GA in Preview

The Policies API now supports the `USER_IDENTIFICATION` policy type. Use it to control whether the **Sign in with Okta FastPass** button appears on an app's sign-in page. This replaces a single org-wide setting with per-app control.

Okta automatically creates and maintains a user identification policy for each app sign-in policy. You manage only the policy's rule. Use the `userIdentification.settings.securityMethods.fastpass.showSignInButton` rule action (`ALWAYS` or `NEVER`) to control the button.

See the [Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/listPolicies) and [Configure a user identification policy](/docs/guides/user-identification-policies/main/).

#### Bugs fixed in 2026.09.1

* For orgs that make rapid, back-to-back API calls (automated workflows, for example), updating a user's profile (`POST /users/{userId}`) sometimes returned a success response without saving the changes. This occurred when the request was quickly followed by a request to expire the user's password with a temporary password (`POST /users/{userId}/lifecycle/expire_password_with_temp_password`). (OKTA-1259883)

* The app logo wasn't rendered properly for apps created with the Okta Integration Wizard (OIW) when retrieved through the `GET /apps` or `GET /apps/{appId}` API requests. (OKTA-1241189)

* You could create up to five custom SMTP servers using the API (`POST /email-servers`), even though only one was supported. (OKTA-1220744)

### Monthly release 2026.09.0
<!-- Published on: 2026-09-10T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [NFC authenticator is self-service EA in Preview](#nfc-authenticator-is-self-service-ea-in-preview) | September 2, 2026 |
| [Additional telephony inline hook payload fields are self-service EA in Preview](#additional-telephony-inline-hook-payload-fields-are-self-service-ea-in-preview) | August 26, 2026 |
| [API support for Dynamic Client Registration is Beta](#api-support-for-dynamic-client-registration-is-beta) | September 10, 2026 |
| [Okta Integration Network MCP server registration is Beta](#okta-integration-network-mcp-server-registration-is-beta) | September 10, 2026 |
| [New IP Service available for enhanced dynamic network zones](#new-ip-service-available-for-enhanced-dynamic-network-zones) | September 10, 2026 |
| [Prompt users to enroll a passkey is GA in Preview](#prompt-users-to-enroll-a-passkey-is-ga-in-preview) | August 5, 2026 |
| [WebAuthn authenticator enrollments include transports values is GA in Preview](#webauthn-authenticator-enrollments-include-transports-values-is-ga-in-preview) | August 5, 2026 |
| [New Malware Proxies IP Service available for enhanced dynamic network zones is GA in Production](#new-malware-proxies-ip-service-available-for-enhanced-dynamic-network-zones-is-ga-in-production) | August 5, 2026 |
| [PowerShell scripts for Active Directory is GA in Preview](#powershell-scripts-for-active-directory-is-ga-in-preview) | September 10, 2026 |
| [Search, filter, and export apps for Applications page is EA](#search-filter-and-export-apps-for-applications-page-is-ea) | September 10, 2026 |
| [Cross App Access submission through the OIN Wizard is GA in Production](#cross-app-access-submission-through-the-oin-wizard-is-ga-in-production) | |
| [Developer documentation updates in 2026.09.0](#developer-documentation-updates-in-2026-09-0) | September 2, 2026 |

#### NFC authenticator is self-service EA in Preview

Okta now supports an NFC authenticator as an authentication method for frontline workers signing in to Okta-protected apps on Windows desktop shared workstations. To authenticate, an end user taps their NFC badge on a reader and enters a short PIN to meet MFA requirements, without needing a phone, password, or shared account.

The NFC authenticator uses the `proximity` authenticator type and the `nfc_pin` key. Use the Proximity Providers API to list supported proximity provider types (`GET /api/v1/proximity-providers`) and to retrieve the supported items for a type, such as the NFC tags available for the NFC authenticator (`GET /api/v1/proximity-providers/{proximityProviderType}`). Each item reports an `authenticatorCharacteristics.hardwareProtected` value that determines whether a successful sign-in returns the `hwk` AMR claim. See [Proximity authentication](/docs/concepts/proximity-authentication/) and the [Proximity Providers API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/ProximityProvider/).

<!-- NFC_AUTHENTICATOR, OKTA-1247733, preview date: Sep 2, 2026 -->

#### Additional telephony inline hook payload fields are self-service EA in Preview

The telephony inline hook request payload now includes two new fields:

- [`data.context.app.clientId`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/inlinehook/webhooks/createtelephonyinlinehook#webhooks/createtelephonyinlinehook/t=request&path=data/context/app/clientid): The `clientId` field identifies the app that the user signs in to. It's included only for client-initiated Identity Engine sign-in flows to an OIDC or OAuth 2.0 app.
- [`data.messageProfile.isResend`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/inlinehook/webhooks/createtelephonyinlinehook#webhooks/createtelephonyinlinehook/t=request&path=data/messageprofile/isresend): The `isResend` field indicates whether the one-time passcode (OTP) is a resend within the same authentication session. It's present in every request when the feature is enabled.

See [Manage Early Access and Beta features](https://help.okta.com/okta_help.htm?id=ext_secur_manage_ea_bata) to enable the Additional Telephony Inline Hook Payload Fields feature.

<!-- FF: TELEPHONY_INLINE_HOOK_ADDITIONAL_PAYLOAD_FIELDS, OKTA-1180957 preview date: Aug 26, 2026 -->

#### API support for Dynamic Client Registration is Beta

The MCP Server Registrations API now includes a `registrationEndpoint` property that provides the URL of the OAuth 2.0 Dynamic Client Registration endpoint. See the `registrationEndpoint` [property](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/updatemcpserverauthorizationserver#other/updatemcpserverauthorizationserver/t=request&path=registrationendpoint).

Also, the Client Authentication Settings API now includes a `registrationMethod` property that enables you to define how OAuth client credentials for a resource connection are registered. See the `registrationMethod` [property](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/resourceserverclientauthsettings/other/createclientauthsettings#other/createclientauthsettings/t=request&path=registrationmethod).

This feature is following a slow rollout with preview deployment throughout mid-September, followed by production.
<!-- SECURE_AI_MCP__SERVER_DCR Beta release 2026.09.0 -->

#### Okta Integration Network MCP server registration is Beta

You can now use the Okta Integration Network property `registrationType` to register an MCP server from an Okta Integration Network catalog entry. See [Register an MCP server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/registermcpserver#other/registermcpserver/t=request&path=&oneof=0/registrationtype). This feature is following a slow rollout with preview deployment throughout mid-September, followed by production.
<!-- SECURE_AI_MCP_OIN_CATALOG preview release 2026.09.0-->

#### New IP Service available for enhanced dynamic network zones

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports the `REMOTE_DESKTOP` service.

#### Prompt users to enroll a passkey is GA in Preview

You can now configure a passkey enrollment promotion nudge that prompts users to enroll a passkey authenticator when they sign in. The nudge is non-blocking. It only applies when the passkey authenticator is optional, and users who skip it can still sign in with another authenticator. You can control how often the prompt reappears and how many times a user can skip it before Okta stops showing it. See [Passkey enrollment promotion](/docs/concepts/policies/#passkey-enrollment-promotion/). <!-- OKTA-1230760, ENROLLMENT_POLICY_PROMOTION, preview date: aug 5, 2026 -->

#### WebAuthn authenticator enrollments include transports values is GA in Preview

The WebAuthn enrollment profile now includes a `transports` field that’s returned in responses used by Okta's embedded Identity Engine SDKs. The `transports` field reports how an enrolled authenticator communicates with a client device, such as `usb`, `nfc`, or `ble`. <!-- OKTA-1196205, WEBAUTHN_AUTHENTICATION_TRANSPORTS, preview date: aug 5, 2026 -->

#### New Malware Proxies IP Service available for enhanced dynamic network zones is GA in Production

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports a new `MALWARE_PROXIES` IP service category. This category is powered by Okta's CyberDefense, covering proxy services associated with malware and botnet activity (including 911 S5, NSOCKS, iProxy, BHProxies, and others). <!-- OKTA-1195474 FF: NETWORK_ZONE_MALWARE_PROXY_DETECTION GA Preview August 5, 2026 -->

#### PowerShell scripts for Active Directory is GA in Preview

Admins can now execute custom PowerShell scripts in on-premises Active Directory environments using the Active Directory agent to support custom lifecycle management functionalities. After configuration, admins can invoke scripts through Okta Workflows using the Okta public API. See [Enable and configure PowerShell script in Active Directory](https://help.okta.com/okta_help.htm?type=oie&id=ad-agent-powershell-script) and [Invoke a remote script on the AD agent](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/directoriesintegration/other/invokeremotescript).

#### Search, filter, and export apps for Applications page is EA

The **Applications** page now provides options to filter apps by type and status, search apps by name or client ID, and view apps by last modified date. You can also export apps to CSV to turn your filtered list into an audit-ready report. During Early Access, labelling uses IGA Governance Labels and is only available for OIG customers. Use the [List all applications that match search filters](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/application/other/listapplicationsbysearch) API to search and filter apps programmatically.

#### Cross App Access submission through the OIN Wizard is GA in Production

ISV and partners can now configure, test, and submit Cross App Access (XAA) integrations to the Okta Integration Network (OIN) directly through the OIN Wizard. Integrators can define client and resource app roles, enabling enterprise customers and Okta admins to discover, centrally govern, and securely deploy policy-driven app-to-app and AI agent connections from the OIN catalog. See [Submit Cross App Integration (XAA) through the OIN wizard](/docs/guides/submit-xaa-app/main/). <!-- OKTA-1264344 FF: XAA_OIN_SUBMISSION GA Production -->

#### Developer documentation updates in 2026.09.0

* The new [Replace Classic Engine auth flows with Identity Engine](/docs/journeys/OCI-replace-ce-auth-flows/main/) journey helps orgs that have already upgraded to Identity Engine retire lingering Classic Engine authentication patterns, such as the Classic Authentication API, Factors API, Sessions API, or an older self-hosted Sign-In Widget. This journey covers choosing a supported deployment model (redirect, self-hosted widget, embedded SDK, or direct authentication APIs), configuring authentication policies, and validating the modernized flow. <!-- OKTA-1215415 -->

* The [Add the Identity Engine SDK to your app](/docs/guides/oie-upgrade-add-sdk-to-your-app/javascript/main/) guide now includes JavaScript instructions. This addition explains how to install the Okta Auth JS SDK as a preparatory step before upgrading a JavaScript app's authentication flows to Identity Engine. It highlights that a single package (`@okta/okta-auth-js`) supports both Classic Engine and Identity Engine, and flags the need to register the app's origin as a trusted origin for browser-based apps that call the Okta org directly. <!-- OKTA-1220257 -->

* The new [Audit your Classic API dependencies](/docs/guides/oie-upgrade-audit-classic-api-dependencies/main/) guide helps organizations inventory Classic Engine authentication dependencies after upgrading to Okta Identity Engine. It provides guidance on searching for direct Classic API calls, factor enrollment, session management, and legacy SDKs, then mapping each dependency to supported Identity Engine replacement paths with an audit worksheet template. <!-- OKTA-1216283 -->

* The new [Manage the identifier-first sign-in transition](/docs/guides/oie-manage-id-first-signin/main/) guide and [Okta Identity Engine: Identifier-First Sign-in Experience](/docs/concepts/oie-idfirst-signin/) concept doc explain how the move from Classic Engine to Identity Engine changes sign-in flows from a combined form to a two-page identifier-first flow. The concept doc details how this pattern asks users for their identifier first, then dynamically determines the appropriate authentication method. The guide covers testing strategies and security considerations for planning your transition before going live. <!-- OKTA-1216265 -->

* The new [Choose an Identity Engine sign-in deployment model](/docs/guides/oie-choose-signin-deploy/main/) guide outlines four authentication deployment approaches for apps upgraded to Okta Identity Engine, ranked from simplest to most complex. It covers Okta-Hosted Redirect, Self-Hosted Gen2 Widget, Embedded SDK or Auth.js, and Direct Authentication APIs, helping developers select the deployment model that best fits their needs. <!-- OKTA-1216227 -->

* Learn how to implement Cross App Access (XAA) for your AI agent (agentic requesting app) in [Implement XAA token exchange for your requesting app](/docs/guides/xaa-request-token-ex/main/). <!-- OKTA-1250906 -->

* A new guide is available for vendors to [expose XAA metadata for their resource app](/docs/guides/xaa-resource-metadata/main/). <!-- OKTA-1232140 -->

* The [Cross App Access (XAA)](/docs/concepts/xaa/) concept has been added to the developer.okta.com portal, providing an overview of how XAA works and how it's implemented in Okta. <!-- OKTA-1232137 -->

## August

### Weekly release 2026.08.4
<!-- Published on: 2026-09-02T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.08.4](#bug-fixed-in-2026-08-4) | September 2, 2026 |

#### Bug fixed in 2026.08.4

API calls to `GET /api/v1/mappings` using filter parameters, such as `sourceId` or `afterId`, returned an invalid link in the response header. (OKTA-1193755)

### Weekly release 2026.08.3
<!-- Published on: 2026-08-27T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Manual MCP registration is Beta](#manual-mcp-registration-is-beta) | August 26, 2026 |
| [Bug fixed in 2026.08.3](#bug-fixed-in-2026-08-3)| August 26, 2026 |

#### Manual MCP registration is Beta

You can now add manually configured authorization servers to a third-party MCP server using the **Add an authorization server to an MCP server** API. Include the `issuer`, `authorizationEndpoint`, and `tokenEndpoint` parameters in your request. You can also update authorization servers (discovered or manually added). The `issuer` parameter is immutable. An MCP server can have multiple authorization servers, including a mix of discovered and manually added ones. See the [Add an authorization server to an MCP server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/addmcpserverauthorizationserver) and [Update an authorization server for an MCP server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/updatemcpserverauthorizationserver) APIs.
<!-- SECURE_AI_MCP_SERVER_ENHANCEMENTS to Beta 2026.08.3 OKTA-1255807 -->

#### Bug fixed in 2026.08.3

* After an org upgraded to Identity Engine, `sms` and `call` factors that were migrated from Classic Engine returned an incorrect `created` date from the Factors API (`GET /api/v1/users/{userId}/factors`). The date reflected the factor's first use for authentication rather than its original enrollment date. (OKTA-1172610)

* When a user who was removed from an app in Okta was re-assigned to it, the status remained in a "Disabled" state in the app's UI. (OKTA-1217473)

### Weekly release 2026.08.2
<!-- Published on: 2026-08-19T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Unified identity for AI agents is GA in Production](#unified-identity-for-ai-agents-is-ga-in-production) | August 19, 2026 |
| [Bugs fixed in 2026.08.2](#bugs-fixed-in-2026-08-2) | August 19, 2026 |

#### Unified identity for AI agents is GA in Production

Okta now resolves AI agent identities across every registration path into a single authoritative record per org. Each agent can now carry an `externalId` and `platform` value to ensure agents are unique. This feature adds new endpoints for listing, reviewing, resolving staged conflicts and managing provider priority. See [AI Agent Providers](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentproviders). <!-- OKTA-1246247 FF: SECURE_AI_AGENTS_UNIFY_IDENTITY -->

#### Bugs fixed in 2026.08.2

* When you added a URL value to parameters for resource server API endpoints, the trailing slash was removed. (OKTA-1250066)

* When you added a manual MCP server with an incomplete URL, the endpoint `POST /resource-servers/api/v1/mcp-servers` returned an HTTP 400 error.  (OKTA-1246008)

* When you sent a PATCH request to `/resource-servers/api/v1/mcp-servers/{mcpServerId}/authorization-servers/{authServerId}` that included the immutable `issuer` or `type` fields, the API silently ignored those fields instead of returning an HTTP 4xx error. (OKTA-1244902)

* The endpoints `POST /api/v1/users` and `POST /api/v1/users/{userId}` intermittently returned an HTTP 400 error stating that a profile property wasn't defined, even though the property existed on the user's schema. (OKTA-1210697)

### Weekly release 2026.08.1
<!-- Published on: 2026-08-12T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Cross App Access support for AI agents and apps for all customers](#cross-app-access-support-for-ai-agents-and-apps-for-all-customers) | August 17, 2026 |
| [New IP service categories for enhanced dynamic zones](#new-ip-service-categories-for-enhanced-dynamic-zones) | August 12, 2026 |
| [Authorization and token endpoints now support multiple resources per refresh token is GA in Preview](#authorization-and-token-endpoints-now-support-multiple-resources-per-refresh-token-is-ga-in-preview) | August 12, 2026 |
| [Bugs fixed in 2026.08.1](#bugs-fixed-in-2026-08-1) | August 12, 2026 |

#### Cross App Access support for AI agents and apps for all customers

Use XAA to secure access between custom SSO-agentic requesting apps and SSO resource apps. XAA enables customers to connect AI agents and apps to take action on behalf of a user, and removes the need for user consent at runtime. The XAA connection is managed by Okta admins, providing them with visibility and control over which actions an AI agent can take on behalf of a user across the supported OIDC and SAML SSO protocols. See [Configure AI agent-to-app with XAA](/docs/guides/xaa-agent-to-app/main/).

For agentic requesting apps that use OIDC for SSO, Okta enables binding an AI agent with an OIDC SSO app so that they share the same credentials. If you want to remove this configuration in Okta, delete the AI agent and the corresponding OIDC app.

From this AI agent-app binding capability, admins can now configure direct user authentication for the AI agent. If you have an Okta for AI Agent org and have previously used the **Delegation** tab to configure AI agent access through delegation links, you need to reconfigure them with the **User access** tab. See the [Migration from Okta for AI Agent delegation link](/docs/guides/xaa-agent-to-app/main/#migration-from-okta-for-ai-agent-delegation-link) guidance.

<!-- OKTA-1212187 SECURE_AI_XAA Preview: Aug 17, 2026 -->

#### New IP service categories for enhanced dynamic zones

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports several new IP service categories. <!-- OKTA-1239915 -->

#### Authorization and token endpoints now support multiple resources per refresh token is GA in Preview

The `/authorize` and `/token` endpoints for custom authorization servers now accept multiple `resource` parameters. Request a refresh token that's scoped to several resources at authorization time. Then exchange it at `/token` (`grant_type=refresh_token`) for an access token whose `aud` claim is just one of those resources. One refresh token now covers multiple resources, and each call mints a precisely scoped, single-audience token, instead of one refresh token per resource. See [Resource Indicators for OAuth 2.0](https://datatracker.ietf.org/doc/html/rfc8707).

This feature is only available for orgs that are subscribed to Okta for AI Agents and have the agent-to-agent connections feature enabled. <!-- OKTA-1245853 FF: SECURE_AI_A2A_SERVERS -->

#### Bugs fixed in 2026.08.1

* In some cases, the [Create a log stream](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/logstream/other/createlogstream) limit of two active streams could be exceeded. (OKTA-1179998)

* When an AI agent import returned a 404 error, the [Validate an AI agent provider](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentproviders/other/validateaiagentprovider) endpoint returned an HTTP 500 error. (OKTA-1216248)

* The `okta.users.credentials.resetFactors` permission incorrectly allowed you to enroll authenticators on behalf of users (`POST /users/{userId}/factors`). (OKTA-1220095)

* For some orgs, when you [Register an AI agent](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentregistration/other/registeraiagent) with a name shorter than five characters, a minimum-length validation error was returned, even though the minimum had been reduced to three characters. (OKTA-1242199)

### Monthly release 2026.08.0
<!-- Published on: 2026-08-05T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Flexible Okta Verify authenticator configuration is self-service EA in Preview](#flexible-okta-verify-authenticator-configuration-is-self-service-ea-in-preview) | August 5, 2026 |
| [Prompt users to enroll a passkey is self-service EA in Preview](#prompt-users-to-enroll-a-passkey-is-self-service-ea-in-preview) | August 5, 2026 |
| [User identification policy is EA in Preview](#user-identification-policy-is-ea-in-preview) | August 5, 2026 |
| [WebAuthn authenticator enrollments include transports values is self-service EA in Preview](#webauthn-authenticator-enrollments-include-transports-values-is-self-service-ea-in-preview) | August 5, 2026 |
| [New minimum character length for AI agent names](#new-minimum-character-length-for-ai-agent-names) | August 5, 2026 |
| [New Proxy service for enhanced dynamic zones is GA in Production](#new-proxy-service-for-enhanced-dynamic-zones-is-ga-in-production) | August 5, 2026 |
| [New System Log events for Office 365 app-based provisioning is GA in Production](#new-system-log-events-for-office-365-app-based-provisioning-is-ga-in-production) | August 5, 2026 |
| [Customizable emails for Passkey (FIDO2 WebAuthn) authenticator is GA in Production](#customizable-emails-for-passkey-fido2-webauthn-authenticator-is-ga-in-production) | May 20, 2026 |
| [Email authenticator auto-enrollment and recovery management is GA in Production](#email-authenticator-auto-enrollment-and-recovery-management-is-ga-in-production) | May 6, 2026 |
| [Breached credentials protection configuration API is GA in Production](#breached-credentials-protection-configuration-api-is-ga-in-production) | August 5, 2026 |
| [Replace a Group Rule API can now update assigned groups is GA in Production](#replace-a-group-rule-api-can-now-update-assigned-groups-is-ga-in-production) | July 1, 2026 |
| [New user behavior permissions](#new-user-behavior-permissions) | August 5, 2026 |
| [Anything-as-a-Source device import is EA](#anything-as-a-source-device-import-is-ea) | August 5, 2026 |
| [New Research Release lifecycle](#new-research-release-lifecycle) | August 5, 2026 |
| [Advanced device posture checks is GA in Production](#advanced-device-posture-checks-is-ga-in-production) |  April 9, 2025 |
| [New fields query parameter for Groups, Realms, and Devices list endpoints is GA in Production](#new-fields-query-parameter-for-groups-realms-and-devices-list-endpoints-is-ga-in-production) | July 1, 2026 |
| [Submit Identity Verification integration is GA in Production](#submit-identity-verification-integration-is-ga-in-production)| |
| [Developer documentation updates in 2026.08.0](#developer-documentation-updates-in-2026-08-0) | August 5, 2026 |
| [Bugs fixed in 2026.08.0](#bugs-fixed-in-2026-08-0) | August 5, 2026 |

#### Flexible Okta Verify authenticator configuration is self-service EA in Preview

You can now split the Okta Verify authenticator into three separate authenticators: Okta Verify TOTP (`okta_verify_totp`), Okta Verify Push (`okta_verify_push`), and Okta Verify FastPass (`okta_verify_fastpass`). Each authenticator is independently configurable, giving you granular control over how users enroll and use the Okta Verify authenticators. Users continue to authenticate and enroll through a single process in the Okta Verify app.

Existing API integrations remain backward compatible for read operations. GET requests still return the legacy `okta_verify` key. Requests that create, update, or reference an authenticator in a policy must use the new `okta_verify_totp`, `okta_verify_push`, or `okta_verify_fastpass` key. You don’t need to update existing policies that reference `okta_verify`. See [Configure Okta Verify as standalone authenticators](/docs/guides/authenticators-okta-verify/aspnet/main/#configure-okta-verify-as-standalone-authenticators). <!-- OKTA-1239328 OKTA_VERIFY_AUTHENTICATOR_BREAKDOWN, preview date: aug 5, 2026 -->

#### Prompt users to enroll a passkey is self-service EA in Preview

You can now configure a passkey enrollment promotion nudge that prompts users to enroll a passkey authenticator when they sign in. The nudge is non-blocking. It only applies when the passkey authenticator is optional, and users who skip it can still sign in with another authenticator. You can control how often the prompt reappears and how many times a user can skip it before Okta stops showing it. See [Passkey enrollment promotion](/docs/concepts/policies/#passkey-enrollment-promotion/). <!-- OKTA-1230760, ENROLLMENT_POLICY_PROMOTION, preview date: aug 5, 2026 -->

#### User identification policy is EA in Preview

The Policies API now supports the `USER_IDENTIFICATION` policy type. Use it to control whether the **Sign in with Okta FastPass** button appears on an app's sign-in page. This replaces a single org-wide setting with per-app control.

Okta automatically creates and maintains a user identification policy for each app sign-in policy. You manage only the policy's rule. Use the `userIdentification.settings.securityMethods.fastpass.showSignInButton` rule action (`ALWAYS` or `NEVER`) to control the button.

See the [Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/listPolicies) and [Configure a user identification policy]!(/docs/guides/user-identification-policies/main/).

#### WebAuthn authenticator enrollments include transports values is self-service EA in Preview

The WebAuthn enrollment profile now includes a `transports` field that’s returned in responses used by Okta's embedded Identity Engine SDKs. The `transports` field reports how an enrolled authenticator communicates with a client device, such as `usb`, `nfc`, or `ble`. <!-- OKTA-1196205, WEBAUTHN_AUTHENTICATION_TRANSPORTS, preview date: aug 5, 2026 -->

#### New minimum character length for AI agent names

You can now Register an AI Agent (POST /workload-principals/api/v1/ai-agents) with a `profile.name` that contains a minimum of three characters.

#### New Proxy service for enhanced dynamic zones is GA in Production

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports the `PROXYLINE_PROXY` service.

#### New System Log events for Office 365 app-based provisioning is GA in Production

The System Log now logs the following events for app-based authentication for Office 365 provisioning:
* `app.office365.provisioning_app.create`: This event is logged when Okta creates a dedicated Microsoft Entra ID app that's registered and used for Office 365 provisioning.

* `app.office365.provisioning_app_credential.rotate`: This event is logged when Okta rotates the client secret of the registered Microsoft Entra ID app that's used for Office 365 provisioning. The `Outcome` field in this event's data indicates whether the client secret rotation was successful or not.

See [Event Types](/docs/reference/api/event-types/?q=app.office365). <!-- OKTA-1226574 -->

#### Customizable emails for Passkey (FIDO2 WebAuthn) authenticator is GA in Production

The [Custom Email Templates API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/customtemplates) now includes the `WebAuthnPreRegistrationPin` email template which is sent to users when an admin pre-registers a Passkey (FIDO2 WebAuthn) authenticator on their behalf. You can customize the template subject and body.<!-- OKTA-1169564 WEBAUTHN_PRE_ENROLLMENT_CUSTOMIZABLE_PIN_EMAIL preview date: May 20, 2026 -->

#### Email authenticator auto-enrollment and recovery management is GA in Production

Use the Policies API to control the automatic enrollment of email as an authenticator and configure email-based password recovery, unlock, and change where email isn't an authenticator. See [`autoEnroll`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicy#other/createpolicy/t=request&path=&d=1/settings/authenticators/enroll/autoenroll) and [`allowRecoveryEmailWithoutEnrollment`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicyrule#other/createpolicyrule/t=request&path=&d=1/actions/selfservicepasswordreset/settings/allowrecoveryemailwithoutenrollment). <!-- OKTA-1169086 EMAIL_ENROLLMENT_AND_RECOVERY_CONTROL preview date: may 6, 2026 -->

#### Breached credentials protection configuration API is GA in Production

You can now configure the detection method Okta uses to identify breached credentials, through the Breached Credential Protection API's [Retrieve the breached credential protection configuration](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/breachedcredentialprotection/other/getbreachedcredentialprotectionconfiguration) and [Replace the breached credential protection configuration](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/breachedcredentialprotection/other/replacebreachedcredentialprotectionconfiguration) endpoints. These requests provide Okta Customer Identity (OCI) customers with Identity Threat Protection programmatic control over the premium breached-credentials detection feed, so you can identify compromised credentials sooner. See [Breached credentials protection](https://help.okta.com/okta_help.htm?type=oie&id=csh-breached-password). <!-- OKTA-1136174 -->

#### Replace a Group Rule API can now update assigned groups is GA in Production

 The [Replace a group rule](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/grouprule/other/replacegrouprule) endpoint now supports updating the `actions` object to modify the groups assigned to a group rule. <!-- OKTA-1128862 FF EDITABLE_GROUP_RULE_TARGETS to GA Preview July 1, 2026 -->

#### New user behavior permissions

The following custom admin permissions are now available to manage user behavior detection:

* `okta.users.behaviors.manage`
* `okta.users.behaviors.read`
* `okta.users.behaviors.reset`

See [Permissions in Okta](https://developer.okta.com/docs/api/openapi/okta-management/guides/permissions). <!-- OKTA-1146814 -->

#### Anything-as-a-Source device import is EA

The Identity Sources API now supports bulk device import for Anything-as-a-Source (XaaS) integrations, through the [Upload the device profiles to be upserted in Okta](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identitysource/other/uploadidentitysourcedevicesforupsert) (`/api/v1/identity-sources/{identitySourceId}/sessions/{sessionId}/bulk-devices-upsert`) and [Upload the device external IDs to be deleted in Okta](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identitysource/other/uploadidentitysourcedevicesfordelete) (` /api/v1/identity-sources/{identitySourceId}/sessions/{sessionId}/bulk-devices-delete`) endpoints. These calls allow you to synchronize device inventory (serial number, platform, and display name) from your identity source in the same identity-source session as your user and group data, giving you a single workflow to keep all three entity types in sync. See [Build an Anything-as-a-Source custom client integration](/docs/guides/anything-as-a-source/). <!-- OKTA-1218468 FF: IDENTITY_SOURCE_DEVICE_IMPORT EA date: August 5, 2026 -->

#### New Research Release lifecycle

A new Research Release lifecycle, marked with a Research Release badge, is now available for Okta APIs and developer documentation. Research Release features are available exclusively to members of the Okta Research Partner Program for a fixed evaluation period, before a feature moves toward Early Access or General Availability. See [Release lifecycle](https://developer.okta.com/docs/api/openapi/okta-management/guides/release-lifecycle#research-release). <!-- OKTA-1234133 -->

#### Advanced device posture checks is GA in Production

Advanced device posture checks let admins enforce compliance based on customized device attributes that extend beyond Okta's standard checks. Using osquery, the feature facilitates real-time security assessments across macOS and Windows devices, giving orgs enhanced visibility and control over their device fleet to ensure that only trusted devices can access sensitive resources. This feature is available only if you're subscribed to *Okta Device Access (ODA)*. See [Configure advanced posture checks and custom remediation|https://developer.okta.com/docs/guides/device-assurance-posture-checks-and-remediation/main/] and the [Device Posture Checks API|https://developer.okta.com/docs/api/openapi/okta-management/management/tag/DevicePostureCheck/]. <!-- OSQUERY_CUSTOM_DEVICE_POSTURE_CHECKS_RELEASE, DEVICE_UNMANAGED_CHECKS, DEVICE_AUTHENTICATOR_INTEGRATIONS OKTA-1162878 OKTA-1193941 Preview date: April 9, 2025 -->

#### New fields query parameter for Groups, Realms, and Devices list endpoints is GA in Production

The `GET /api/v1/groups`, `GET /api/v1/realms`, and `GET /api/v1/devices` endpoints now support the fields query parameter that specifies which fields to include in the response. Use this parameter to reduce the response payload size when your integration only needs a subset of fields. See [Groups API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/group), [Realms API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/realm), and [Devices API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/device). <!--OKTA-1208394 Preview: July 1, 2026, Prod: August 5, 2026 -->

#### Submit Identity Verification integration is GA in Production

ISVs can now build, test, and submit Identity Verification (IDV) integrations to the Okta Integration Network (OIN) using the OIN Wizard. This enables customers and Okta admins to discover and configure their preferred IDV providers directly from the OIN app catalog, without manually entering IDV-specific details each time. See [Submit an IDV integration with the OIN Wizard](/docs/guides/submit-oin-app/xidv/main/).<!-- IDV Submission on OIN Wizard - Q2 OKTA-1148097-->

#### Developer documentation updates in 2026.08.0

* The [Build an Anything-as-a-Source custom client integration](/docs/guides/anything-as-a-source/) guide now supports bulk device import for Anything-as-a-Source (XaaS) integrations. <!-- OKTA-1218468 -->

* The [Add the Identity Engine SDK to your app](/docs/guides/oie-upgrade-add-sdk-to-your-app/main/) guide now includes a JavaScript tab. It explains how to install the latest Okta Authentication JavaScript SDK and register your app's origin as a trusted origin for browser-based apps. <!-- OKTA-1220257 -->

* The [Upgrade your app to the Identity Engine SDK](/docs/guides/oie-upgrade-api-sdk-to-oie-sdk/main/) guide now includes a JavaScript tab. It maps Classic Engine Authentication SDK methods to Identity Engine SDK calls for sign-in, MFA, and password recovery flows, with code samples for each use case. <!-- OKTA-1216425 -->

* The [Plan embedded auth app upgrades](/docs/guides/oie-upgrade-plan-embedded-upgrades/main/) guide has been reorganized. It adds a "When to use this guide" section, clarifies that Okta delivers the Sign-In Widget Gen3 only as Okta-hosted, and rewrites several sections for clarity. <!-- OKTA-1216410 -->

* The [Okta device profile](/docs/reference/okta-expression-language-in-identity-engine/#okta-device-profile) section of the Expression Language reference now documents many previously undocumented device attributes, including device.id, device.assurance.screenLockType, device.caller.* signals, and additional device.profile.* properties such as disk encryption type, integrity checks, and serial number. <!-- OKTA-1227875 -->

* The React tab of [Sign in to your SPA with Auth JS](/docs/guides/sign-in-to-spa-authjs/main/) has been rewritten to fix out-of-date sample code. It replaces the deprecated Create React App setup with Vite, updates the sign-in flow to Auth JS's Step Mode pattern, and adds the full working component code. <!-- OKTA-889035 -->

#### Bugs fixed in 2026.08.0

* When you called the List all delegation links API (`/workload-principals/api/v1/delegation-links`) with a filter containing three or more `from.clientOrn` values without parentheses, an HTTP 400 `INVALID_FILTER` error was returned. (OKTA-1237936)

* The List all authorization servers for an MCP servers API (`/resource-servers/api/v1/mcp-servers/{mcpServerId}/authorization-servers) returned a `self` link pointing to the base URL instead of the actual authorization server link. (OKTA-1236306)

* The `next` link in the `Link` response header for `GET /api/v1/apps/{id}/users` didn't include the expand query parameter. (OKTA-1230324)

* When you called `POST /workload-principals/api/v1/ai-agents/{agentId}/connections` for an app that was already configured as a delegation caller for the same AI Agent, the resource connection was created. (OKTA-1226327)

## July

### Weekly release 2026.07.3
<!-- Published on: 2026-07-29T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Editable issuer URL for AI agent resource connections](#editable-issuer-url-for-ai-agent-resource-connections) | July 29, 2026 |
| [Removal of Application Cross App Access Connections API](#removal-of-application-cross-app-access-connections-api) | July 29, 2026 |
| [Skipped failed entries during AI agent import](#skipped-failed-entries-during-ai-agent-import) | July 29, 2026 |
| [Bugs fixed in 2026.07.3](#bugs-fixed-in-2026-07-3) | July 29, 2026 |

#### Editable issuer URL for AI agent resource connections

The [`issuerUrl`](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentconnections/other/updateresourceconnection#other/updateresourceconnection/t=request&path=issuerurl) has been added to the request body in the [Updates a resource connection](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentconnections/other/updateresourceconnection) request (`PATCH /workload-principals/api/v1/ai-agents/{agentId}/connections/{connectionId}`).
<!-- OKTA-1215253 OKTA_FOR_AI_AGENTS -->

#### Removal of Application Cross App Access Connections API

The removal of the Application Cross App Access Connections API is scheduled for an upcoming release. Your existing managed connection configurations will stop working. Use the corresponding [Okta for AI Agents API](https://developer.okta.com/docs/api/secures-ai) to reconfigure your [connections](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentconnections/other/createresourceconnection) with `IDENTITY_ASSERTION_APP_INSTANCE`.

For instructions on how AI agent connections are configured in the Admin Console, see [Configure resource server connectors](https://help.okta.com/okta_help.htm?type=oie&id=ai-agent-rsc-svr-config).
<!-- OKTA-1221183 pre XAA phase 2, Preview: July 29, 2026 -->

#### Skipped failed entries during AI agent import

When you import AI agents from a provider with the [Start the import of an AI agent provider](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/secures-ai-workload-principals/agentproviders/startaiagentproviderimport) request, Okta now skips the failed entries and creates or updates the successful ones.
<!-- OKTA-123454 -->

#### Bugs fixed in 2026.07.3

* Some proxies and VPNs weren't supported as values in the `ipServiceCategories` field when creating or replacing an enhanced dynamic zone. (OKTA-1223345)

* When you passed an unsupported or invalid URI for `requested_token_type` during a token exchange flow, the `POST /oauth2/v1/token` endpoint returned an unrelated error message. (OKTA-1219667)

* The `createAIAgentProvider` operation failed when the request body's `configuration` field used camel case keys, such as `clientId`. (OKTA-1225831)

* In some orgs, users couldn't authenticate with their IdP, even though `trustClaims` was enabled and the IdP had already satisfied the app sign-in policy's phishing resistant requirement by including `phr` or `phrh` AMR claims. (OKTA-1204547)

* Integrator orgs with Bring Your Own Telephony (BYOT) received the "Your free tier organization has reached the limit of SMS requests that can be sent within a 30 day period" error, even though this cost-control limit no longer applied. (OKTA-1214692)

* When a client retrieved information about user grants and tokens with an `expand` query parameter and pagination that required a next page, the `next` link in the response's `Link` header omitted `expand`.

  This issue affected the following endpoints:

    - `GET /users/{id}/grants`
    - `GET /users/me/grants`
    - `GET /users/me/clients/{clientId}/grants`
    - `GET /users/{id}/clients/{clientId}/grants`
    - `GET /apps/{id}/tokens`

  (OKTA-1230325)

### Weekly release 2026.07.2
<!-- Published on: 2026-07-15T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Agent-to-agent audience update](#agent-to-agent-audience-update) | July 15, 2026 |
| [Cross app access for AI agents and apps](#cross-app-access-for-ai-agents-and-apps) | July 15, 2026 |
| [Agent-to-agent connections is GA in Production](#agent-to-agent-connections-is-ga-in-production) | June 17, 2026 |
| [New endpoints for device OS accounts is EA in Preview](#new-endpoints-for-device-os-accounts-is-ea-in-preview) | July 15, 2026 |
| [Submit Identity Verification integration is EA](#submit-identity-verification-integration-is-ea)| |
| [Bugs fixed in 2026.07.2](#bugs-fixed-in-2026-07-2) | July 15, 2026 |

#### Agent-to-agent audience update

The agent-to-agent server resource url (`audience` parameter) can now be a free-form string. <!-- OKTA-1215276 -->

#### Cross app access for AI agents and apps

Cross app access now secures connections between custom SAML requesting apps and OIDC/SAML resource apps. The [Delegation links APIs](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/delegationlinks/other/listdelegationlinks#other/listdelegationlinks/) and [Resource connections and potential connections APIs](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/agentpotentialconnections/other/listpotentialconnectionsbytype#other/listpotentialconnectionsbytype/request/query) have been updated with the option to use the `tokenType` parameter and `connectionType` parameter with the new SAML requesting apps.
This feature allows admins to securely connect AI agents and apps to take action on behalf of users, bypassing the need for user consent. Admins retain full visibility and granular control over every action an AI agent can execute for a user. See [Configure resource server connectors](https://help.okta.com/okta_help.htm?type=oie&id=ai-agent-custom-rsc-svr). <!-- FF SECURE_AI_XAA_SAML preview and prod release 2026.07.2 OKTA-1215150 -->

#### Agent-to-agent connections is GA in Production

Agent-to-agent server connections allow admins to connect AI agents to other AI agents through delegated links. Admins can manage scopes to restrict access to the appropriate AI agent tasks, and allow service apps to call AI agents without user context. Using tokens and the System Log, admins can view all the users, AI agents, and apps that call an AI agent. See [Agent-to-agent token exchange](/docs/guides/ai-agent-token-exchange/agent-to-agent/main/).

The Delegation Links API is BETA. Delegated links are explicit, configurable policy statements that declare which principals (OIDC apps or other agents) and token types each agent accepts as valid proof of identity. This replaces the implicit linked app policy. See [Delegation Links](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/delegationlinks). <!-- FF SECURE_AI_A2A_SERVERS preview release 2026.06.2 OKTA-1197640 -->

#### New endpoints for device OS accounts is EA in Preview

The `GET /api/v1/devices/{deviceId}/os-accounts` and `GET /api/v1/devices/{deviceId}/os-accounts/{osAccountId}` endpoints return fields for each OS account, including `status`, `lastSeenAt`, and linked device resource details. Use the `expand` query parameter to include user profile or enrollment details in the response. Set `expand` to `users` for the Okta user profile, or to `account_linked_enrollments` for Platform SSO and desktop MFA enrollment status and last authentication time. This supports the Device Visibility feature for macOS and Windows devices. See [View device details](https://help.okta.com/okta_help.htm?type=oie&id=devices-view-details) to use the feature in the Admin Console. <!-- OKTA-1195839, OKTA-1161889, FF: DEVICE_ACCESS_DEVICE_VISIBILITY, EA, Release: July 15, 2026 (2026.07.2) -->

#### Submit Identity Verification integration is EA

ISVs can now build, test, and submit Identity Verification (IDV) integrations to the Okta Integration Network (OIN) using the OIN Wizard. This enables customers and Okta admins to discover and configure their preferred IDV providers directly from the OIN app catalog, without manually entering IDV-specific details each time. See [Submit an IDV integration with the OIN Wizard](/docs/guides/submit-oin-app/xidv/main/).

#### Bugs fixed in 2026.07.2

* After an org in Classic Engine without MFA enabled migrated to Identity Engine, deleting the email authenticator required enrollment of the org's designated recovery authenticator during self-service registration. (OKTA-1216937)

* Some scopes were missing from the API Service Submission scope picker.(OKTA-1216857)

### Weekly release 2026.07.1
<!-- Published on: 2026-07-08T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.07.1](#bug-fixed-in-2026-07-1) | July 8, 2026 |

#### Bug fixed in 2026.07.1

The GET `/apps/{appId}/tokens` endpoint sometimes returned fewer results than the requested `limit` and omitted the `next` link in the `Link` header, even when more tokens existed for the app. (OKTA-1155607)

### Monthly release 2026.07.0
<!-- Published on: 2026-07-01T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bot protection is GA in Production](#bot-protection-is-ga-in-production) | July 1, 2026 |
| [New fields query parameter for Groups, Realms, and Devices list endpoints is GA in Preview](#new-fields-query-parameter-for-groups-realms-and-devices-list-endpoints-is-ga-in-preview) | July 1, 2026 |
| [New IP Service available for enhanced dynamic network zones](#new-ip-service-available-for-enhanced-dynamic-network-zones) | July 1, 2026 |
| [Improved group member search functionality is GA in Production](#improved-group-member-search-functionality-is-ga-in-production) | July 1, 2026 |
| [Customizable emails for Passkey (FIDO2 WebAuthn) authenticator is GA in Preview](#customizable-emails-for-passkey-fido2-webauthn-authenticator-is-ga-in-preview) | May 20, 2026 |
| [Email authenticator auto-enrollment and recovery management is GA in Preview](#email-authenticator-auto-enrollment-and-recovery-management-is-ga-in-preview) | May 6, 2026 |
| [Advanced device posture checks is GA in Preview](#advanced-device-posture-checks-is-ga-in-preview) | April 9, 2025 |
| [Clear Managed Chrome Profile Browsing Data is GA in Production](#clear-managed-chrome-profile-browsing-data-is-ga-in-production) | June 3, 2026 |
| [Group push support in API Integration Actions apps](#group-push-support-in-api-integration-actions-apps) | July 1, 2026 |
| [Delete group push mappings in ERROR state](#delete-group-push-mappings-in-error-state) | July 1, 2026 |
| [Replace a Group Rule API can now update assigned groups is GA in Preview](#replace-a-group-rule-api-can-now-update-assigned-groups-is-ga-in-preview) | July 1, 2026 |
| [Native to Web SSO is GA in Production](#native-to-web-sso-is-ga-in-production) | January 7, 2026 |
| [Removal of Cross App Access as a self-service feature](#removal-of-cross-app-access-as-a-self-service-feature) | July 1, 2026 |
| [Spec-compliant client ID claims for AI agent tokens](#spec-compliant-client-id-claims-for-ai-agent-tokens) | Jun 11, 2026 |
| [SCIM filter use added to endpoints](#scim-filter-use-added-to-endpoints) | Jun 11, 2026 |
| [Agent-to-agent connections is EA in Preview](#agent-to-agent-connections-is-ea-in-preview)| June 17, 2026 |
| [Register an AI agent API appId parameter deprecated](#register-an-ai-agent-api-appid-parameter-deprecated) | June 17, 2026 |
| [Improved validation for Create a client authentication settings endpoint](#improved-validation-for-create-a-client-authentication-settings-endpoint) | June 24, 2026 |
|[Edit catalog info of published integrations without testing](#edit-catalog-info-of-published-integrations-without-testing)||
| [Developer documentation updates in 2026.07.0](#developer-documentation-updates-in-2026-07-0) | July 1, 2026 |
| [Bugs fixed in 2026.07.0](#bugs-fixed-in-2026-07-0)| July 1, 2026 |

#### Bot protection is GA in Production

The [Bot Protection API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/botprotection) enables orgs to automatically identify and mitigate bot traffic by configuring remediation actions within the Identity Threat Protection (ITP) landing page. See [Bot protection](https://help.okta.com/okta_help.htm?type=oie&id=about_bot_protection). <!-- OKTA-1209042 BOT_PROTECTION -->

#### New fields query parameter for Groups, Realms, and Devices list endpoints is GA in Preview

The `GET /api/v1/groups`, `GET /api/v1/realms`, and `GET /api/v1/devices` endpoints now support the fields query parameter that specifies which fields to include in the response. Use this parameter to reduce the response payload size when your integration only needs a subset of fields. See [Groups API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/group), [Realms API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/realm), and [Devices API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/device). <!--OKTA-1208394 -->

#### New IP Service available for enhanced dynamic network zones

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports the `VIGOR_SSL_VPN` service category. <!-- OKTA-1202013 -->

#### Improved group member search functionality is GA in Production

You can now search for group members using the new `search` parameter of the `GET /api/v1/groups/{groupId}/users` endpoint. This makes it easier to find members without knowing their exact profile details. See [List all member users](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/group/other/listgroupusers). <!-- OKTA-1197716 -->

#### Customizable emails for Passkey (FIDO2 WebAuthn) authenticator is GA in Preview

The [Custom Email Templates API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/customtemplates) now includes the `WebAuthnPreRegistrationPin` email template which is sent to users when an admin pre-registers a Passkey (FIDO2 WebAuthn) authenticator on their behalf. You can customize the template subject and body.

<!-- OKTA-1169564 WEBAUTHN_PRE_ENROLLMENT_CUSTOMIZABLE_PIN_EMAIL preview date: May 20, 2026 -->

#### Email authenticator auto-enrollment and recovery management is GA in Preview

Use the Policies API to control the automatic enrollment of email as an authenticator and configure email-based password recovery, unlock, and change where email isn't an authenticator. See [`autoEnroll`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicy#other/createpolicy/t=request&path=&d=1/settings/authenticators/enroll/autoenroll) and [`allowRecoveryEmailWithoutEnrollment`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicyrule#other/createpolicyrule/t=request&path=&d=1/actions/selfservicepasswordreset/settings/allowrecoveryemailwithoutenrollment).

<!-- OKTA-1169086 EMAIL_ENROLLMENT_AND_RECOVERY_CONTROL preview date: may 6, 2026 -->

#### Advanced device posture checks is GA in Preview

Advanced device posture checks let admins enforce compliance based on customized device attributes that extend beyond Okta's standard checks. Using osquery, the feature facilitates real-time security assessments across macOS and Windows devices, giving orgs enhanced visibility and control over their device fleet to ensure that only trusted devices can access sensitive resources. This feature is available only if you're subscribed to Okta Device Access (ODA). See [Configure advanced posture checks and custom remediation](/docs/guides/device-assurance-posture-checks-and-remediation/main/) and the [Device Posture Checks API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/DevicePostureCheck/). <!-- OSQUERY_CUSTOM_DEVICE_POSTURE_CHECKS_RELEASE, DEVICE_UNMANAGED_CHECKS, DEVICE_AUTHENTICATOR_INTEGRATIONS OKTA-1162878 OKTA-1193941 Preview date: April 9, 2025 -->

#### Clear Managed Chrome Profile Browsing Data is GA in Production

Clear Managed Chrome Profile Browsing Data provides real-time remediation by instantly purging local session data (cookies and cache) within managed Chrome profiles upon ITP detection. By transforming the browser into a policy-enforced workspace, it ensures immediate, automated protection. See [Clear the managed Chrome profile browsing data API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/user/other/clearchromedata). <!-- OKTA-1115952 CLEAR_CHROME_DATA -->

#### Group push support in API Integration Actions apps

Apps that use API Integration Actions to perform provisioning can now use the [Group Push](https://help.okta.com/okta_help.htm?type=oie&id=ext_Directory_Using_Group_Push) feature. This enables the group import functionality for apps that use [group API contracts](/docs/guides/oin-api-actions-contracts/#provisioning-list-groups) in their provisioning actions.
<!-- OKTA-1094245, OKTA-1196942, ENG_DISABLE_GROUP_PUSH_ENHANCEMENTS_FOR_ACTIONS, Preview: July 1, 2026 -->

#### Delete group push mappings in ERROR state

The [Delete a group push mapping](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/grouppushmapping/other/deletegrouppushmapping) endpoint now supports deleting group push mappings in the `ERROR` state, alongside the `INACTIVE` state. <!-- OKTA-1210326 -->

#### Replace a Group Rule API can now update assigned groups is GA in Preview

The [Replace a group rule](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/grouprule/other/replacegrouprule) endpoint now supports updating the `actions` object to modify the groups assigned to a group rule. <!-- OKTA-1128862 FF EDITABLE_GROUP_RULE_TARGETS to GA Preview July 1, 2026 -->

#### Native to Web SSO is GA in Production

Native to Web SSO creates a seamless, unified authentication experience when a user transitions from an OIDC app (like a native or web app) to a web app (either OIDC or SAML). This feature uses standard, web-based federation protocols like SAML and OpenID Connect that help bridge the gap between two different app environments, using a single-use, one-way interclient trust SSO token. This eliminates repeating already provided sign-on assurances, and simplifies development by reducing authentication complexity.

The list endpoints for the [Application Interclient Trust Mappings API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/applicationinterclienttrustmappings/other/listinterclientallowedapplications) now support pagination. Use the `after` and `limit` query parameters to page through results for those operations. The maximum number of allowed apps per target app has increased from 5 to 50.

<!-- NATIVE_TO_WEB_ONE_TIME_TOKEN_EXCHANGE OKTA-1065285 preview date: January 7, 2026 -->

#### Removal of Cross App Access as a self-service feature

You can no longer enable or disable the **Cross App Access** feature from the Early Access section of the **Settings** > **Features** page in the Admin Console. To change the availability of this feature for your org, contact [Okta Support](https://support.okta.com). If you have an Integrator Free Plan org, contact [Developer Support](https://support.okta.com/help/s/?language=en_US) to enable the feature. This change doesn't impact any existing configurations.
<!-- OKTA-1203672 ENABLE_CONNECT_WITH_OKTA -->

#### Spec-compliant client ID claims for AI agent tokens

Okta Expression Language profiles now include the `app.clientId` property during user claim evaluations for AI agent OAuth 2.0 clients. This allows developers to generate spec-compliant tokens during AI agent flows.

#### SCIM filter use added to endpoints

The [List all authorization servers for an API server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/apiserverregistration/other/listapiserverauthorizationservers) and [List all authorization servers for an MCP server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/listmcpserverauthorizationservers) endpoints now use the SCIM filter.

#### Agent-to-agent connections is EA in Preview

Agent-to-agent server connections allow admins to connect AI agents to other AI agents through delegated links.
Admins can manage scopes to restrict access to the appropriate AI agent tasks, and allow service apps to call AI agents without user context. Using tokens and the System Log, admins can view all the users, AI agents, and apps that call an AI agent. See [Agent-to-agent token exchange](/docs/guides/ai-agent-token-exchange/agent-to-agent/main/).

The Delegated Links API is BETA. Delegated links are explicit, configurable policy statements that declare which principals (OIDC apps or other agents) and token types each agent accepts as valid proof of identity. This replaces the implicit linked app policy. See the [Delegation Links API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/delegationlinks). <!-- FF SECURE_AI_A2A_SERVERS preview release 2026.06.2 OKTA-1197640 -->

#### Register an AI agent API appId parameter deprecated

The `appId` parameter for the Register an AI agent API has been deprecated. Use the [Delegation Links API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/delegationlinks) instead. <!-- FF SECURE_AI_A2A_SERVERS OKTA-1180123 in preview 2026.06.2 -->

#### Improved validation for Create a client authentication settings endpoint

Validation for the [Create a client authentication settings endpoint](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/resourceserverclientauthsettings/other/createclientauthsettings) now restricts the `purpose` parameter to a single value. <!-- OKTA-120008 -->

#### Edit catalog info of published integrations without testing

The OIN Wizard now includes an **Edit** > **Catalog Info** path that allows independent software vendors (ISVs) to update details like the app name, description, logo, and support contacts without running tests. While functional modifications like SAML or SCIM changes still require full validation, these catalog information updates are submitted directly for review. See [Update your integration](/docs/guides/update-oin-app/openidconnect/main/#update-your-integration). <!-- OKTA-1148191 -->

#### Developer documentation updates in 2026.07.0

* The new [Prepare to upgrade to Okta Identity Engine](/docs/journeys/OCI-prepare-upgrade-oie/main/) journey helps you plan and execute a Classic Engine to Identity Engine migration. This journey covers policy and authenticator changes, integration inventory, Sign-In Widget updates, and custom code revisions to help you upgrade with minimal disruption. <!-- OKTA-1167295 -->

* The new [Upgrade registration inline hooks to Identity Engine](/docs/guides/oie-upgrade-registration-inline-hook/main/) guide explains how to upgrade your registration inline hook from Okta Classic Engine to Okta Identity Engine. It includes details on payload updates and introduces the new Identity Engine use case of progressive profile enrollment. <!-- OKTA-1182951 -->

* The new [Update your event hooks for Identity Engine](/docs/guides/oie-upgrade-event-hooks/main/) guide explains how to update your event hooks from Okta Classic Engine to Okta Identity Engine. It includes details on payload updates and highlights new Identity Engine only event types. <!-- OKTA-1182949 -->

* The new [API changes after the upgrade](/docs/guides/oie-upgrade-api-changes/main/) guide describes how specific Okta APIs behave differently or are unsupported after upgrading to Identity Engine. It covers breaking changes and migration guidance for the [Authentication API](/docs/reference/api/authn/), [Sessions API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Session/), and [Factors API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/UserFactor/). <!-- OKTA-1185560 -->

* The new [Test your widget's existing customizations](/docs/guides/oie-upgrade-test-widget-custom/main/) guide helps you validate Sign-In Widget customizations in a test environment before a production upgrade. It covers how to identify affected customization types, set up a test org, and resolve common upgrade issues. <!-- OKTA-1185573 -->

* The new [Identify your Okta authentication integrations and customizations](/docs/guides/oie-upgrade-identify-integrations/main/) guide helps you discover and record every Okta integration point before upgrading to Identity Engine. It covers redirect sign-in, embedded widgets, SDKs, API tokens, hooks, Workflows, and directory agents, and provides worksheets to assess upgrade impact and assign owners. <!-- OKTA-1177823 -->

* The Okta Developer landing page now features new sections for Journeys and release notes. A Journey is a curated, expert-driven, end-to-end guide built around a small-to-medium-sized development project. This update delivers streamlined access to both Journeys and the latest platform updates. See [Okta Developer landing page](https://developer.okta.com/). <!-- OKTA-1169801 -->

* The new [Plan your upgrade rollout](/docs/guides/oie-upgrade-rollout-plan/main/) guide explains how to plan and execute a staged upgrade from Classic Engine to Okta Identity Engine. The guide covers how to sequence the upgrade across orgs, gradually roll out Identity Engine flows, and replace unsupported features, such as Integrated Windows Authentication, Device Trust, and Okta Mobile. <!-- OKTA-1192952 -->

* The [OIN Wizard: Update an integration](/docs/guides/update-oin-app/openidconnect/main) guide has been updated to include API Integration Actions instructions. ISVs can edit and resubmit a published app that's built with API Integration Actions. This feature is only available on Okta Integrator Free Plan orgs. <!-- OKTA-1177141 -->

* The new [Configure a device posture IdP](/docs/guides/device-posture-idp/main/) guide describes how to integrate an external compliance service as a device posture identity provider. The guide shows how to use the [Device Integrations API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/deviceintegrations) to retrieve and activate the device posture provider integration. It also shows how to use the [Device Assurance Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/deviceassurance) to consume device posture signals in a device assurance policy. <!-- OKTA-953417 -->

* The new [Sign in mobile users with a self-hosted page](/docs/guides/sign-users-in-mobile-self-hosted/main/android/) guide helps developers build a native, password-based sign-in flow using the [Okta Client SDK for Kotlin](https://github.com/okta/okta-mobile-kotlin). This guide demonstrates how to use the Resource Owner Password grant type, track authentication states, store tokens securely, and manage sessions. <!-- OKTA-1200887 -->

* The new [Configure the Client SDK for Kotlin to use an Okta-hosted sign-in form](/docs/guides/sign-into-mobile-app-redirect/main/android/) helps developers integrate browser-based redirect authentication into mobile apps. This guide covers project setup, custom callback URI configuration, refresh tokens for session continuity, and secure token attachment to outgoing server calls with HTTP interceptors. <!-- OKTA-1089674 -->

* The new [Configure advanced posture checks and custom remediation guide](/docs/guides/device-assurance-posture-checks-and-remediation/main/) shows how to use the [Device Posture Checks API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/deviceposturecheck) to enforce custom osquery checks on macOS and Windows devices. It also covers configuring custom remediation instructions that help end users fix noncompliant devices before they regain access. <!-- OKTA-896213 -->

* The [Sign users in to your SPA](/docs/guides/sign-into-spa-redirect/main/angular/) using the redirect model guide for Angular has been updated for Angular CLI v21, `@okta/okta-angular` v8.0, and the Okta Auth JavaScript SDK v8.0.1. This enhancement simplifies the setup by using standalone provider APIs and functional route guard. <!-- OKTA-1192767 -->

#### Bugs fixed in 2026.07.0

* When a Native to Web SSO flow used an `interclient_token` to sign in to a target OpenID Connect (OIDC) app that had Single Logout (SLO) session data enabled, the authorization code exchange returned an unclear error message. (OKTA-1183163)

* Developers were able to delete a [custom authorization server](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/authorizationserver/other/deleteauthorizationserver) that was used in AI agent resource connections. (OKTA-1182513)

* In the System Log, the `target.detailEntry.methodTypeUsed` field for authenticator events incorrectly showed the challenge prompt method instead of the authentication method. (OKTA-1200335)

## June

### Weekly release 2026.06.3
<!-- Published on: 2026-06-24T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Improved validation for Create a client authentication settings endpoint](#improved-validation-for-create-a-client-authentication-settings-endpoint) | June 24, 2026 |

#### Improved validation for Create a client authentication settings endpoint

Validation for the [Create a client authentication settings endpoint](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/resourceserverclientauthsettings/other/createclientauthsettings) now restricts the `purpose` parameter to a single value. <!-- OKTA-120008 -->

### Weekly release 2026.06.2
<!-- Published on: 2026-06-17T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Agent-to-agent connections is EA in Preview](#agent-to-agent-connections-is-ea-in-preview)| June 17, 2026 |
| [Register an AI agent API appId parameter deprecated](#register-an-ai-agent-api-appid-parameter-deprecated) | June 17, 2026 |
| [Bugs fixed in 2026.06.2](#bugs-fixed-in-2026-06-2) | June 17, 2026 |

#### Agent-to-agent connections is EA in Preview

Agent-to-agent server connections allow admins to connect AI agents to other AI agents through delegated links.
Admins can manage scopes to restrict access to the appropriate AI agent tasks, and allow service apps to call AI agents without user context. Using tokens and the System Log, admins can view all the users, AI agents, and apps that call an AI agent. See [Agent-to-agent token exchange](/docs/guides/ai-agent-token-exchange/agent-to-agent/main/).

The Delegated Links API is BETA. Delegated links are explicit, configurable policy statements that declare which principals (OIDC apps or other agents) and token types each agent accepts as valid proof of identity. This replaces the implicit linked app policy. See the [Delegation Links API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/delegationlinks). <!-- FF SECURE_AI_A2A_SERVERS preview release 2026.06.2 OKTA-1197640 -->

#### Register an AI agent API appId parameter deprecated

The `appId` parameter for the Register an AI agent API has been deprecated. Use the [Delegation Links API](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/delegationlinks) instead. <!-- FF SECURE_AI_A2A_SERVERS OKTA-1180123 in preview 2026.06.2 -->

#### Bugs fixed in 2026.06.2

* When an admin deleted an Okta managed user account (`DELETE /privileged-access/api/v1/okta-service-accounts/{id}`) from Okta Privileged Access, the linked Okta user was suspended. (OKTA-1199623)

* Read-only admins couldn't view submissions in the OIN Wizard and received a 403 (Access Forbidden) error. (OKTA-981845)

### Weekly release 2026.06.1
<!-- Published on: 2026-06-10T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Spec-compliant client ID claims for AI agent tokens](#spec-compliant-client-id-claims-for-ai-agent-tokens) | Jun 11, 2026 |
| [SCIM filter use added to endpoints](#scim-filter-use-added-to-endpoints) | Jun 11, 2026 |
| [Bug fixed in 2026.06.1](#bug-fixed-in-2026-06-1)|Jun 11, 2026 |

#### Spec-compliant client ID claims for AI agent tokens

Okta Expression Language profiles now include the `app.clientId` property during user claim evaluations for AI agent OAuth 2.0 clients. This allows developers to generate spec-compliant tokens during AI agent flows.

#### SCIM filter use added to endpoints

The [List all authorization servers for an API server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/apiserverregistration/other/listapiserverauthorizationservers) and [List all authorization servers for an MCP server](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-resource-servers/tags/mcpserverregistration/other/listmcpserverauthorizationservers) endpoints now use the SCIM filter.

#### Bug fixed in 2026.06.1

When a requesting client requested the `interclient_access` scope without a trust relationship configured, the error message was unclear. (OKTA-1119468)

### Monthly release 2026.06.0
<!-- Published on: 2026-06-03T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [New enhancements to the Groups API endpoints is GA in Production](#new-enhancements-to-the-groups-api-endpoints-is-ga-in-production) | June 3, 2026 |
| [Service accounts is GA in Production](#service-accounts-is-ga-in-production) | May 6, 2026 |
| [New Directories Integration endpoints to view extended Active Directory group attributes is GA in Preview](#new-directories-integration-endpoints-to-view-extended-active-directory-group-attributes-is-ga-in-preview) | June 3, 2026 |
| [Clear Managed Chrome Profile Browsing Data is GA in Preview](#clear-managed-chrome-profile-browsing-data-is-ga-in-preview) | June 3, 2026 |
| [Bring your own telephony credentials is GA in Production](#bring-your-own-telephony-credentials-is-ga-in-production) | January 7, 2026 |
| [SHA-256 digest algorithm support is GA in Production](#sha-256-digest-algorithm-support-is-ga-in-production) | December 10, 2025 |
| [Seamless ISV experience for SCIM is GA in Production](#seamless-isv-experience-for-scim-is-ga-in-production) | June 3, 2026 |
| [New System Log event for database privileged access management is EA](#new-system-log-event-for-database-privileged-access-management-is-ea) | June 3, 2026 |
| [Search, filtering, and configurable views for AI agents is GA in Production](#search-filtering-and-configurable-views-for-ai-agents-is-ga-in-production) | May 28, 2026 |
| [Bugs fixed in 2026.06.0](#bugs-fixed-in-2026-06-0)| June 3, 2026 |

#### New enhancements to the Groups API endpoints is GA in Production

The **List all member users** (`GET /api/v1/groups/{groupId}/users`) endpoint now supports an `expand` query parameter, which allows group membership data and group rules to be retrieved in a single API call. The new **List all group rules for a user** (`GET /api/v1/groups/{groupId}/users/{userId}/group-rules`) endpoint returns all group rules that manage a specific user's membership in a group. See [List all member users](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/group/other/listgroupusers#other/listgroupusers/t=request&in=query&path=expand) and [List all group rules for a user](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/group/other/listgrouprulesforuseringroup).

<!-- (OKTA-1153307) -->

#### Service accounts is GA in Production

The Okta Managed User Accounts API is now available for Okta Privileged Access-enabled orgs. Okta Privileged Access secures SaaS service accounts that allows customers to monitor, manage, and control access to service accounts in their SaaS apps. Okta users designated with privileged access are treated as service accounts that resource admins can assign to resource groups and projects, and security admins can create policies to configure which users can access them. The Okta Managed User Accounts API provides operations to manage these user accounts in Okta Universal Directory with OPA.
This feature is available only if you're subscribed to Okta Privileged Access. Ensure that you've set up the Okta Privileged Access app before creating app accounts through the API.

See [Okta Managed User Accounts](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/oktamanageduseraccount), [Service Accounts](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/serviceaccount), and [Manage service accounts](https://help.okta.com/okta_help.htm?type=oie&id=ud-privileged-acnt).

<!-- OKTA-1165876, OKTA-955102 FF: SERVICE_ACCOUNTS and CUSTOM_ADMIN_ROLE_SERVICE_ACCOUNTS preview date: May 6, 2026, -->

#### New Directories Integration endpoints to view extended Active Directory group attributes is GA in Preview

New API endpoints have been added to the Directories Integration (`POST /api/v1/directories/{appInstanceId}/group/{groupId}/query` and `GET /api/v1/directories/{appInstanceId}/group/{groupId}/query/{resultId}`), which allows for the real-time retrieval of any standard or custom attribute from Active Directory (AD) groups. You can now programmatically access attributes, like cost centers and department codes, without waiting for a full directory sync. This feature allows you to accelerate automation by using live AD group metadata, while simultaneously eliminating manual data management by creating a single, reliable bridge between your on-premises directory details and your cloud ecosystem. See [Directories Integrations API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/directoriesintegration).

#### Clear Managed Chrome Profile Browsing Data is GA in Preview

Clear Managed Chrome Profile Browsing Data provides real-time remediation by instantly purging local session data (cookies and cache) within managed Chrome profiles upon ITP detection. By transforming the browser into a policy-enforced workspace, it ensures immediate, automated protection. See [Clear the managed Chrome profile browsing data API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/user/other/clearchromedata).

#### Bring your own telephony credentials is GA in Production

You can now connect your own telephony provider using a new simplified setup that doesn’t require you to use a telephony inline hook. You can handle usage billing directly with your provider. Okta currently supports Twilio and Telesign.

To configure your own telephony credentials, you can use the [Custom Telephony Provider API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/CustomTelephonyProvider/) or you can use the [Admin Console](https://help.okta.com/okta_help.htm?type=oie&id=configure-telephony-providers).

<!--  OKTA-1075267 CUSTOM_TELEPHONY_PROVIDERS preview date: Jan 7, 2026 -->

#### SHA-256 digest algorithm support is GA in Production

Okta now supports the SHA-256 digest algorithm when hashing SAML AuthnRequests that are sent to external IdPs. <!-- IDP_SHA256_DIGEST_ALGORITHM_SUPPORT OKTA-1061375 preview date: Dec 10, 2025 -->

#### Seamless ISV experience for SCIM is GA in Production

Okta now provides a seamless ISV experience to optimize the [Okta Integration Network (OIN)](https://www.okta.com/integrations/) submission experience for SCIM integrations. This new experience enables independent software vendors (ISVs) to build and manually test their SCIM integration metadata before submission to the OIN. This reduces the time needed for the OIN team to review and validate that the SCIM integration functions as intended, which shortens the time to publish in the OIN. This experience also incorporates communication processes in Salesforce, enabling improved collaboration internally within Okta teams and externally with ISVs. See [Publish an OIN integration overview](https://developer.okta.com/docs/guides/submit-app-overview/) and [Submit an integration with the OIN Wizard](https://developer.okta.com/docs/guides/submit-oin-app/scim/main/) guide.

#### New System Log event for database privileged access management is EA

New System Log events allow you to track when database integrations are created (`pam.integration.create`) or removed (`pam.integration.delete`) in Okta Privileged Access. See [Event Types](/docs/reference/api/event-types/).
<!--  OKTA-1166896 - Added in Release 2026.05.1 -->

#### Search, filtering, and configurable views for AI agents is GA in Production

Admins can now use enhanced filtering, search, and configuration capabilities on the **AI agents**, **AI agent providers**, and **Import Monitoring** > **AI agent import** pages.

<!-- OKTA-1184819 SECURE_AI_AGENTS_FILTERS_AND_SEARCH preview date: May 28, 2026 -->

#### Bugs fixed in 2026.06.0

* The `application.lifecycle.update` event in the System Log didn't populate the `changeDetails` field when Active Directory app settings were updated. (OKTA-1178325)

* In Identity Engine orgs where both a v1 (Classic Engine) session (`sid` cookie) and an Identity Engine session (`idx` cookie) were active, calls to the deprecated endpoint `DELETE /api/v1/sessions/me` returned HTTP 404 errors and left the v1 session active when the Identity Engine session had already been deleted. (OKTA-1163605)

* When `actor_token_type` wasn't included in an interclient token exchange request to a custom authorization server, Okta returned an invalid audience error instead of an error related to the missing parameter. (OKTA-1116317)

* The `/.well-known/oauth-authorization-server` metadata [endpoint](https://developer.okta.com/docs/api/openapi/okta-oauth/oauth/customas/getwellknownoauthconfigurationcustomas) for custom authorization servers used a path (`/oauth2/{authorizationServerId}/.well-known/oauth-authorization-server`) that didn't comply with RFC 8414, which prevented RFC-compliant OAuth 2.0 clients from retrieving authorization server metadata. The RFC-compliant path (`/.well-known/oauth-authorization-server/oauth2/{authorizationServerId}`) is now supported alongside the existing path. (OKTA-998096)

* POST requests to the `/brands/{brandId}/themes/{themeId}/background-image` and `/brands/{brandId}/themes/{themeId}/background-image` endpoints with invalid filenames returned a 500 Internal Server Error message. (OKTA-1120411)

## May

### Weekly release 2026.05.3
<!-- Published on: 2026-05-28T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Search, filtering, and configurable views for AI agents is GA in Production](#search-filtering-and-configurable-views-for-ai-agents-is-ga-in-production) | May 28, 2026 |
| [Bugs fixed in 2026.05.3](#bugs-fixed-in-2026-05-3)| May 28, 2026 |

#### Search, filtering, and configurable views for AI agents is GA in Production

Admins can now use enhanced filtering, search, and configuration capabilities on the **AI agents**, **AI agent providers**, and **Import Monitoring** > **AI agent import** pages.

<!-- OKTA-1184819 SECURE_AI_AGENTS_FILTERS_AND_SEARCH preview date: May 28, 2026 -->

#### Bugs fixed in 2026.05.3

* The Potential Connections API for AI agents returned incorrect relative HREF links that were missing the org URL. (OKTA-1173194)

* A generic error message was returned when a token exchange request to `/oauth2/v1/token` omitted the `audience` parameter. (OKTA-1116286)

### Weekly release 2026.05.2
<!-- Published on: 2026-05-20T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Email claim included in ID-JAG tokens](#email-claim-included-in-id-jag-tokens) | May 20, 2026 |
| [Bugs fixed in 2026.05.2](#bugs-fixed-in-2026-05-2) | May 20, 2026 |

#### Email claim included in ID-JAG tokens

Identity Assertion Authorization Grant JWT (ID-JAG) tokens now include the `email` claim when the `email` scope is requested during SSO in cross-app access flows.

#### Bugs fixed in 2026.05.2

* When the **Map primary email to login setting** was enabled, a POST request to the `/idp/myaccount/emails` endpoint changed the username before the new email was verified, leaving the primary email attribute unchanged. (OKTA-1147280)
* Sometimes, the Just-in-Time (JIT) testing mechanism in the OIN Wizard failed to execute the test and immediately reported a failure, which prevented ISVs from resubmitting updated integrations. (OKTA-1019331)
* The OIN Wizard auto-tester failed during SSO because an HTTP 308 redirect dropped the required code and state parameters from the callback URL. (OKTA-1101077)

### Weekly release 2026.05.1
<!-- Published on: 2026-05-13T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bugs fixed in 2026.05.1](#bugs-fixed-in-2026-05-1)| May 13, 2026 |

#### Bugs fixed in 2026.05.1

* The `okta.eventhooks.manage` permission didn't allow an admin or service app to create an event hook. (OKTA-1162004)

* In the Admin Console, group searches and membership count API operations intermittently failed with 504 timeout errors for groups with very large memberships. (OKTA-1134762)

* POST requests to the `/api/v1/policies/{policyId}/rules` endpoint and PUT requests to the `/api/v1/policies/{policyId}/rules/{ruleId}` endpoint returned a successful response when the same app was specified in both the include and exclude lists of the app conditions. (OKTA-1115016)

* Custom attributes in Workday failed to sync during incremental imports unless a base attribute was simultaneously updated, even when a transaction log was generated for the custom attribute change. (OKTA-1089429)

### Monthly release 2026.05.0
<!-- Published on: 2026-05-06T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
  |[Automated syncing of attributes from SCIM server is GA in Production](#automated-syncing-of-attributes-from-scim-server-is-ga-in-production)| |
| [Identity claims sourcing policy is self-service EA in Preview](#identity-claims-sourcing-policy-is-self-service-ea-in-preview) | May 6, 2026 |
| [Email authenticator auto-enrollment and recovery management is self-service EA in Preview](#email-authenticator-auto-enrollment-and-recovery-management-is-self-service-ea-in-preview) | May 6, 2026 |
| [Managed connections renamed to resource connections is GA in Production](#managed-connections-renamed-to-resource-connections-is-ga-in-production) | May 6, 2026 |
| [Service accounts is GA in Preview](#service-accounts-is-ga-in-preview) | May 6, 2026 |
| [PIV Identity Provider JIT provisioning updates](#piv-identity-provider-jit-provisioning-updates) | May 6, 2026 |
| [PIV Identity Provider supports dynamic user matching](#piv-identity-provider-supports-dynamic-user-matching) | May 6, 2026 |
| [SHA-256 digest algorithm support is GA in Preview](#sha-256-digest-algorithm-support-is-ga-in-preview) | Dec 10, 2025 |
| [Skip counts for authenticator enrollment grace periods is GA in Production](#skip-counts-for-authenticator-enrollment-grace-periods-is-ga-in-production) | Feb 4, 2026 |
| [Client update policy is GA in Production](#client-update-policy-is-ga-in-production) | Jan 7, 2026 |
| [Passkeys rebrand is GA in Production](#passkeys-rebrand-is-ga-in-production) | Feb 4, 2026 |
| [OIN submissions for API Integration Actions](#oin-submissions-for-api-integration-actions) |  |
| [Developer documentation updates in 2026.05.0](#developer-documentation-updates-in-2026-05-0) | May 6, 2026 |
| [Bug fixed in 2026.05.0](#bug-fixed-in-2026-05-0)| May 6, 2026 |

#### Automated syncing of attributes from SCIM server is GA in Production

The new **Import User Schema** feature streamlines provisioning by automatically syncing attributes directly from your SCIM server instead of using a static template. By selecting the **Import user schema** checkbox, Okta fetches core attributes from the `urn:ietf:params:scim:schemas:core:2.0:User` schema and extension attributes from the /`Schemas` and `/ResourceTypes` endpoints. After these attributes are identified, you can add these specific fields through the **Add Attribute** picklist in the **Profile Editor**. This ensures that only supported attributes are populated, eliminating the need to manually remove unnecessary fields during setup. See [Automated configuration](/docs/guides/submit-oin-app/scim/main/#automated-configuration).

<!-- OKTA-1167768, Automated Service/Operations discovery for SCIM submissions, Production: May 12, 2026 -->

#### Identity claims sourcing policy is self-service EA in Preview

You can now configure the identity claims sourcing policy which enables federated users to re-authenticate with their most recent and active SSO IdP.

Reauthentication to an IdP helps Okta admins secure federated identities by redirecting federated users to their source SAML, OIDC, or Org2Org IdP when a policy requires them to reauthenticate. By forcing reauthentication at the source IdP, admins can close security gaps from long-lived sessions and remove the need to configure duplicate MFA enrollment in Okta.

See [Configure the identity claims sourcing policy](/docs/guides/configure-identity-claims-sourcing-policy/main/).

<!-- SUPPORT_FOR_REAUTH_WITH_EXTERNAL_IDP OKTA-1169603 preview date: May 6, 2026 -->

#### Email authenticator auto-enrollment and recovery management is self-service EA in Preview

Use the Policies API to control the automatic enrollment of email as an authenticator and configure email-based password recovery, unlock, and change where email isn't an authenticator. See [`autoEnroll`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicy#other/createpolicy/t=request&path=&d=1/settings/authenticators/enroll/autoenroll) and [`allowRecoveryEmailWithoutEnrollment`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicyrule#other/createpolicyrule/t=request&path=&d=1/actions/selfservicepasswordreset/settings/allowrecoveryemailwithoutenrollment).

<!-- OKTA-1169086 EMAIL_ENROLLMENT_AND_RECOVERY_CONTROL preview date: may 6, 2026 -->

#### Managed connections renamed to resource connections is GA in Production

The **Managed connections** tab has been renamed to **Resource connections** on the Okta for AI Agents pages. The associated System Logs' event types, debug data key, and details entries have been renamed accordingly.

#### Service accounts is GA in Preview

The Okta Managed User Accounts API is now available for Okta Privileged Access-enabled orgs. Okta Privileged Access secures SaaS service accounts that allows customers to monitor, manage, and control access to service accounts in their SaaS apps. Okta users designated with privileged access are treated as service accounts that resource admins can assign to resource groups and projects, and security admins can create policies to configure which users can access them. The Okta Managed User Accounts API provides operations to manage these user accounts in Okta Universal Directory with OPA.

This feature is available only if you're subscribed to Okta Privileged Access. Ensure that you've set up the Okta Privileged Access app before creating app accounts through the API.

<!-- See [Okta Managed User Accounts](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/oktamanageduseraccount), [Service Accounts](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/serviceaccount) and [Manage service accounts](https://help.okta.com/okta_help.htm?type=oie&id=ud-privileged-acnt).-->

<!-- OKTA-1165876, OKTA-955102 FF: SERVICE_ACCOUNTS and CUSTOM_ADMIN_ROLE_SERVICE_ACCOUNTS preview date: May 6, 2026 -->

#### PIV Identity Provider JIT provisioning updates

The `allowUserUpdates` attribute for PIV Identity Providers is now available. When enabled, Just-In-Time (JIT) provisioning updates existing user profiles with attributes from the PIV certificate during every authentication. See [Replace an IdP](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identityprovider/other/replaceidentityprovider). <!-- OKTA-1158921 PIV_JIT_PROVISIONING 06 May 26 -->

#### PIV Identity Provider supports dynamic user matching

The PIV Identity Provider now includes the `allowDynamicUserMatching` parameter. This allows you to link PIV certificates to existing user profiles using custom matching logic, providing greater flexibility for resolving identities during authentication. See [Replace an IdP](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identityprovider/other/replaceidentityprovider). <!-- OKTA-1116984 PIV_JIT_PROVISIONING 06 May 26 -->

#### SHA-256 digest algorithm support is GA in Preview

Okta now supports the SHA-256 digest algorithm when hashing SAML AuthnRequests that are sent to external IdPs. <!-- IDP_SHA256_DIGEST_ALGORITHM_SUPPORT OKTA-1061375 preview date: Dec 10, 2025 -->

#### Skip counts for authenticator enrollment grace periods is GA in Production

This feature allows admins to define a number of skips end users can defer enrollment into an authenticator, as well as customizations to the prompt when end users see the grace period. See [Grace periods](/docs/concepts/policies/#grace-periods) and [type](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicy#other/createpolicy/t=response&c=200&path=&d=1/settings/authenticators/enroll/graceperiod).

<!-- OKTA-1044803 FF: ENROLLMENT_POLICY_GRACE_PERIOD_V2 preview date: Feb 4, 2026 -->

#### Client update policy is GA in Production

The Policies API now supports the `CLIENT_POLICY` type, enabling you to enforce or defer app updates across different device platforms. This lets you programmatically align app versions with internal change management processes. See the [Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/listPolicies) and [Release controls policy](https://help.okta.com/okta_help.htm?type=oie&id=ext-ov-release-controls). <!-- OKTA_VERIFY_RELEASE_CONTROL_POLICY OKTA-1036332 January 7, 2026 -->

#### Passkeys rebrand is GA in Production

The FIDO2 (WebAuthn) authenticator is being rebranded to Passkey (FIDO2 WebAuthn), and Okta is introducing enhanced administrative controls and a streamlined user experience. This update centralizes passkey management through a consolidated settings page, allows for customized authenticator naming, and introduces a dedicated **Sign in with a passkey** button within the Sign-In Widget. These enhancements simplify the authentication journey and provide users with a more intuitive sign-in process with the **Sign in with a passkey** button.

For more information about the new settings and updates, see [Passkeys and WebAuthn](/docs/guides/authenticators-web-authn/aspnet/main/#passkeys-and-webauthn) and [Configure the Passkey (FIDO2 WebAuthn) authenticator](https://help.okta.com/okta_help.htm?type=oie&id=csh-configure-webauthn).

<!-- OKTA-1012303 FF: PASSKEYS_REBRAND preview date: Feb 4, 2026 -->

#### OIN submissions for API integration actions

Independent Software Vendors (ISVs) can now use the low-code Okta Integration Builder to integrate their apps with API integration actions. This allows ISVs to integrate their existing APIs with Okta actions without adopting specific protocols, such as SCIM or GTR. ISVs can submit integrations that use API integration actions to the OIN catalog using the OIN Wizard.

See [API integration actions](/docs/guides/oin-api-actions/) and [Submit an integration with API integration actions](/docs/guides/submit-wfactions-app/main/). The OIN Wizard and Okta Integration Builder are only available on Integrator Free Plan orgs.
<!-- OKTA-1007250, OKTA-1145738, ACTIONS_3P_SUBMISSION, Production: May 12, 2026 -->

#### Developer documentation updates in 2026.05.0

* The new [Sign-up flows](/docs/concepts/sign-up-flows/ ) guide provides best practices for designing secure, high-conversion registration strategies. This resource helps developers balance user experience and security by covering topics such as progressive enrollment and automated group assignments.

* The new [Script your user migration with the Okta Users API](/docs/guides/migrate-to-okta-with-scripts/) guide demonstrates how to programmatically import users from an external system to Okta using the Okta Users API. This guide provides best practices and sample code to help you script three import scenarios.

* The new [Migrate users to Okta](/docs/journeys/OCI-migrate-users/main/) journey helps you move your existing user accounts into Okta's Universal Directory, centralizing identity management and improving security.

* The new [Plan your user migration to Okta](/docs/guides/migrate-to-okta-plan/main/) guide helps you create a more comprehensive and tailored migration plan. It provides a structured, question-based approach to planning.

* The new [Test your migration plan](/docs/guides/test-your-migration-plan/main/) guide helps you test your migration method before moving to production. It provides a systematic approach to create test scenarios, track defects, and establish a rollback plan.

* The [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/authserver/main/) guide has been updated to include configuration instructions for resource servers (such as MCP servers). The Token Exchange flow diagram has also been updated to be specific for each resource type.

#### Bug fixed in 2026.05.0

* Some API responses to unauthenticated passwordless flows included values for the `deviceName` property. (OKTA-828990)

* The **Support Contact (for Okta use only)** field was incorrectly located on the **Configure your integration** page instead of the **Integration details** page where other catalog properties are managed. (OKTA-1147858)

## April

### Weekly release 2026.04.3
<!-- Published on: 2026-04-29T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Identity Threat Protection managed with Terraform](#identity-threat-protection-managed-with-terraform) | April 29, 2026 |

#### Identity Threat Protection managed with Terraform

You can now manage Okta Identity Threat Protection (ITP) using the Okta Terraform Provider. This allows admins to manage their entire threat protection surface using an Infrastructure-as-Code (IaC) approach, ensuring consistent, repeatable, and scalable security configurations. See [Manage Identity Threat Protection resources using Terraform](/docs/guides/terraform-manage-itp/main/). <!-- OKTA-1122778 -->

### Weekly release 2026.04.2
<!-- Published on: 2026-04-15T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bugs fixed in 2026.04.2](#bugs-fixed-in-2026-04-2)| April 15, 2026 |

#### Bugs fixed in 2026.04.2

* When Entitlement Management was enabled in Integrator Free Plan orgs, SCIM apps experienced import failures if users had existing entitlements. (OKTA-1150897)
<!--  Okta Integrator Free Plan org bug -->

* When Entitlement Management was enabled in Integrator Free Plan orgs, group push for SCIM apps failed with an error and prevented groups from synchronizing.(OKTA-1149228)
<!-- Okta Integrator Free Plan org bug -->

* The request body parameter `riskLevel` of the [Upsert the user's risk API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/userrisk/other/upsertuserrisk#other/upsertuserrisk/t=request&path=risklevel) didn't support the `MEDIUM` risk level. (OKTA-1130873)

### Weekly release 2026.04.1
<!-- Published on: 2026-04-08T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bugs fixed in 2026.04.1](#bugs-fixed-in-2026-04-1)| April 8, 2026 |

#### Bugs fixed in 2026.04.1

* WebAuthn transport values, which specify the connection method that WebAuthn authenticators use to communicate with a user's device, weren't returned by the List all authenticator enrollments [endpoint](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/userauthenticatorenrollments/other/listauthenticatorenrollments). (OKTA-1118046)

* The `AuthnRequestId` field in the System Log wasn't included for authorization code flow and device code flow token request events. (OKTA-1082636)

### Monthly release 2026.04.0
<!-- Published on: 2026-04-02T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Entitlements Management and API service on the Admin Console Home page](#entitlements-management-and-api-service-on-the-admin-console-home-page) | |
|[Authentication requirement for OIN Manager migration](#authentication-requirement-for-oin-manager-migration)||
| [Submit entitlement management integrations is GA in Production](#submit-entitlement-management-integrations-is-ga-in-production) | Nov 5, 2025 |
| [Slack integration for Identity Governance](#slack-integration-for-identity-governance) | February 18, 2026 |
| [Custom admin permissions for inline and event hooks is GA in Production](#custom-admin-permissions-for-inline-and-event-hooks-is-ga-in-production) | December 10, 2025 |
| [Increase to the maximum access duration limit ](#increase-to-the-maximum-access-duration-limit) | April 1, 2026 |
| [Authentication requirement for OIN Manager migration is GA in Production](#authentication-requirement-for-oin-manager-migration-is-ga-in-production) | April 1, 2026 |
| [Skip counts for authenticator enrollment grace periods is GA in Preview](#skip-counts-for-authenticator-enrollment-grace-periods-is-ga-in-preview) | Feb 4, 2026 |
| [Client update policy is GA in Preview](#client-update-policy-is-ga-in-preview) | January 7, 2026 |
| [Support for custom risk reasons in User Risk API](#support-for-custom-risk-reasons-in-user-risk-api) | April 1, 2026 |
| [Detection settings in session protection is GA in Production](#detection-settings-in-session-protection-is-ga-in-production) | December 10, 2025 |
| [Passkeys rebrand is GA in Preview](#passkeys-rebrand-is-ga-in-preview) | Feb 4, 2026 |
| [Maximum consecutive characters setting for passwords is GA in Production](#maximum-consecutive-characters-setting-for-passwords-is-ga-in-production) | Dec 10, 2025 |
| [New password complexity property is GA in Production](#new-password-complexity-property-is-ga-in-production) | June 4, 2025 |
| [Express Submission in the OIN Wizard](#express-submission-in-the-oin-wizard) | |
| [Developer documentation updates in 2026.04.0](#developer-documentation-updates-in-2026-04-0) | April 1, 2026 |
| [Bugs fixed in 2026.04.0](#bugs-fixed-in-2026-04-0)| April 1, 2026 |

#### Entitlements Management and API service on the Admin Console Home page

The **Home** page in the Admin Console now includes **Entitlements Management** and **API service** integrations. ISVs can initiate the full entitlements and API service integration flows and track progress directly from the **Home** page. A new **Entitlements** toggle enables fine-grained access control and real-time validation to ensure integrations are built with all security requirements. <!-- OKTA-1134610 -->

#### Authentication requirement for OIN Manager migration

After migrating a SCIM integration from the OIN Manager to the OIN Wizard, the **Basic** option is visible in the **Authentication mode** dropdown list. However, you can't select this option for resubmission. Select a different authentication method to complete the submission.
<!-- OKTA-1114958 -->

#### Submit entitlement management integrations is GA in Production

Independent Software Vendors (ISVs) can now submit SCIM 2.0-based entitlement management integrations to the Okta Integration Network (OIN). This enhancement enables customers and IT admins to discover, manage, and assign fine-grained entitlements such as roles and permissions directly from Okta. By standardizing entitlement management, organizations can automate access assignments and streamline Identity Governance, ensuring that users receive the right access and roles without manual intervention. See [Submit an integration with the OIN Wizard](https://developer.okta.com/docs/guides/submit-oin-app/scim/main/). <!-- OKTA-1025782 ENTITLEMENTS_SUBMISSION Preview date: Nov 5, 2025 -->

#### Slack integration for Identity Governance

Okta for Government Moderate and Government High customers who use commercial Slack instances can now integrate Slack with their org to streamline access management in Access Requests and Access Certifications. Users can now submit and approve requests in Slack, as well as receive Slack notifications for access requests and certification campaigns. Feature availability varies depending on whether the Unified requester experience feature is enabled. See [Okta Identity Governance Limitations for Public Sector Service](https://support.okta.com/help/s/article/okta-identity-governance-compatibility-limitations-for-public-sector-service?language=en_US ) and [Integrate Slack](https://help.okta.com/okta_help.htm?type=oie&id=csh-ar-integrate-slack).

The following APIs support governance Slack integration settings and are available as Beta:

* Org Slack integration setting: **Org Governance Settings** > [Create an org integration](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/createorgintegration)
* Access Certification Slack integration setting: **Org Governance Settings** > [Update the org certification settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/updateorgcertificationsettings)
* Access Request Slack integration setting: **Access Request - V2** > **Request Settings** > [Update the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/updateorgrequestsettingsv2) <!-- OKTA-1138055 Preview date: February 18, 2026 -->

#### Custom admin permissions for inline and event hooks is GA in Production

The inline hook and event hook framework now supports read and write permissions for custom admin roles. This enhancement gives fine-grained access to manage inline and event hooks that previously required the super admin role. See [Hooks admin roles](https://developer.okta.com/docs/guides/hooks-best-practices/#hook-admin-roles). <!-- OKTA-1133787 HOOKS_PUBLIC_PERMISSIONS Preview: December 10, 2025-->

#### Increase to the maximum access duration limit

When you create or edit access request conditions, you can now set `accessDurationSettings.duration` or `accessDurationSettings.maximumDuration` to a maximum of 365 days or 52 weeks. <!-- OKTA-1081978 preview date: April 1, 2026-->

#### Authentication requirement for OIN Manager migration is GA in Production

After an admin migrates a SCIM integration from the OIN Manager to the OIN Wizard, the **Basic** option is visible in the **Authentication mode** dropdown list. However, you can't select this option for resubmission. Select a different authentication method to complete the submission.

#### Skip counts for authenticator enrollment grace periods is GA in Preview

This feature allows admins to define a number of skips end users can defer enrollment into an authenticator, as well as customizations to the prompt when end users see the grace period. See [Grace periods](/docs/concepts/policies/#grace-periods) and [type](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicy#other/createpolicy/t=response&c=200&path=&d=1/settings/authenticators/enroll/graceperiod). <!-- OKTA-1044803 FF: ENROLLMENT_POLICY_GRACE_PERIOD_V2 preview date: Feb 4, 2026 -->

#### Client update policy is GA in Preview

The Policies API now supports the `CLIENT_POLICY` type, enabling you to enforce or defer app updates across different device platforms. This lets you programmatically align app versions with internal change management processes. See the [Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/listPolicies) and [Release controls policy](https://help.okta.com/okta_help.htm?type=oie&id=ext-ov-release-controls). <!-- OKTA_VERIFY_RELEASE_CONTROL_POLICY OKTA-1036332 January 7, 2026 -->

#### Support for custom risk reasons in User Risk API

The PUT `/api/v1/users/{userId}/risk` [endpoint](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/userrisk/other/upsertuserrisk) now accepts an optional `riskReason` field in the request body that provides a custom reason for the risk level change. If a value isn't provided, the parameter defaults to `override.by.admin`. <!--OKTA-1104360, OKTA-1141971 -->

#### Detection settings in session protection is GA in Production

Tailor ITP to your org's security priorities to gain control and balance security with a seamless user experience. With new detection settings, you can define which session context changes trigger policy reevaluations, helping you focus only on what truly matters. See [Session protection](https://help.okta.com/okta_help.htm?type=oie&id=csh-continuous-access-evaluation). <!-- OKTA-1016513 SESSION_VIOLATION_DETECTION_CONFIGURATION Preview date: December 10, 2025 -->

#### Passkeys rebrand is GA in Preview

The FIDO2 (WebAuthn) authenticator is being rebranded to Passkeys (FIDO2 WebAuthn) and Okta is introducing enhanced administrative controls and a streamlined user experience. This update centralizes passkey management through a consolidated settings page, allows for customized authenticator naming, and introduces a dedicated **Sign in with a passkey** button within the Sign-In Widget. These enhancements simplify the authentication journey and provide users with a more intuitive sign-in process with the **Sign in with a passkey** button.

For more information about the new settings and updates, see [Passkeys and WebAuthn](/docs/guides/authenticators-web-authn/aspnet/main/#passkeys-and-webauthn) and [Configure the Passkeys (FIDO2 WebAuthn) authenticator](https://help.okta.com/okta_help.htm?type=oie&id=csh-configure-webauthn). <!-- OKTA-1012303 FF: PASSKEYS_REBRAND preview date: Feb 4, 2026 -->

#### Maximum consecutive characters setting for passwords is GA in Production

You can now use the `maxConsecutiveCharacters` property to limit the number of consecutive repeating characters in passwords. This feature enhances security by allowing you to customize your password strength requirements. See the [Policy API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicy#other/createpolicy/t=request&path=&d=3/settings/password/complexity/maxconsecutivecharacters). <!-- PASSWORD_POLICY_MAX_CONSECUTIVE_REPEATING_CHARACTERS OKTA-922058 preview org date: Dec 10, 2025 -->

#### New password complexity property is GA in Production

You can now use the `oelStatement` property to block words from being used in passwords. This feature enhances security by allowing you to customize your password strength requirements. See the [Policy API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/other/createpolicy#other/createpolicy/t=request&path=&d=3/settings/password/complexity/oelstatement). <!-- OKTA-849300 PASSWORD_POLICY_OEL_STATEMENT preview date: June 4, 2025 -->

#### Express Submission in the OIN Wizard

Express Submission reduces the time-to-value for independent software vendors (ISVs) to submit Express Configuration functionality for Auth0-enabled SaaS apps to the OIN. With Express Submission, ISVs can input Auth0 metadata into Okta and generate the necessary public key on demand to complete their Express Configuration setup in the OIN Wizard. This eliminates intervention from the OIN operations team and enables quicker submission and publication of Express Configuration functionality apps in the OIN. See [Express Submission](/docs/guides/express-submission/main/).
<!-- OKTA-1140034 EXPRESS_SUBMISSION_LITE No Preview date, Production date: April 7 -->

#### Developer documentation updates in 2026.04.0

* The new [Manage delegates for governance](/docs/guides/iga-delegates/main/) guide describes how to manage governance delegate assignments and settings using the Okta Identity Governance (OIG) APIs.

* The contents of the SCIM FAQ doc have been added to the new [SCIM integration concepts and requirements](/docs/concepts/scim/faqs/) doc.

#### Bugs fixed in 2026.04.0

* When an admin added users to read-only groups using the Groups API (`PUT /api/v1/groups/{groupId}/users/{userId}`), the endpoint incorrectly returned HTTP 501 (Not Implemented) instead of HTTP 403 (Forbidden). (OKTA-1139611)

* The Factors API didn't return enrollment information about the Okta FastPass factor (`signed_nonce`) for some users who didn't have Okta Verify with push notifications enrolled or enabled. (OKTA-1052073)

* ISVs were unable to submit their integrations for review despite passing all validation tests. (OKTA-1134528)

* App instances incorrectly displayed the logo from the published version of a submission instead of the logo from the latest version. (OKTA-1136513)

* Integrator Free Tier (IFT) orgs incorrectly showed and enforced a 5-instance limit in the OIN Wizard. (Okta-1044631)

## March

### Weekly release 2026.03.3
<!-- Published on: 2026-03-25T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bugs fixed in 2026.03.3](#bugs-fixed-in-2026-03-3) | March 25, 2026 |

* The Sign-In Widget didn't load the bot protection enforcement challenge required on some endpoints, leading to an incorrect user redirect to a 403 page. (OKTA-1125106) (OKTA-1136962)

* For realm resources, the List all resource set resources API (`api/v1/iam/resource-sets/{resourceSetIdOrLabel}/resources`) returned a `null` value for the `_links.self` parameter. (OKTA-1135761)

* When users attempted to authenticate on Android devices, some password managers didn't allow them to register passkeys. (OKTA-1135513)

### Weekly release 2026.03.2
<!-- Published on: 2026-03-18T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bugs fixed in 2026.03.2](#bugs-fixed-in-2026-03-2) | March 18, 2026 |

#### Bugs fixed in 2026.03.2

* The Agent Pools API returned a generic illegal argument exception when invalid parameters were provided. (OKTA-1112681)

* Agent Pool update requests didn't verify that the provided pool ID was a valid app instance ID. (OKTA-890681)

* When you used the Create an org [endpoint](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/orgcreator/other/createchildorg) to create a child org and then enabled Identity Engine for the org, `POST_AUTH_SESSION` and `ENTITY_RISK` policies and policy rules were sometimes deleted. (OKTA-1111235)

* You sometimes weren't able to [deactivate an Okta Integration IdP](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identityprovider/other/deactivateidentityprovider) that had `trustClaims: true`, even when all your authentication policies didn't require trusted claims. (OKTA-1088872)

* An [update a user schema](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/schema/other/updateuserprofile) request failed with a timeout error when it included a large number of identity providers. (OKTA-1010509)

### Weekly release 2026.03.1
<!-- Published on: 2026-03-11T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bugs fixed in 2026.03.1](#bugs-fixed-in-2026-03-1)| March 11, 2026 |

#### Bugs fixed in 2026.03.1

* The Sign-In Widget didn't load the bot protection enforcement challenge required on some endpoints, leading to an incorrect user redirect to a 403 page. (OKTA-1125106)

* The mandatory SSO configuration check for testing information was incorrectly bypassed for all SSO submissions. (OKTA-1119127)

* Some of the custom advanced sign-on settings for integrations created using the [Application API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/application/other/createapplication) weren't correctly reflected on the app instance page. (OKTA-1109692)

### Monthly release 2026.03.0
<!-- Published on: 2026-03-04T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Self-Service for Enhanced Disaster Recovery is self-service EA in Preview](#self-service-for-enhanced-disaster-recovery-is-self-service-ea-in-preview) | March 4, 2026 |
| [Submit API service integrations](#submit-api-service-integrations) | March 4, 2026 |
| [Admin Console Home page](#admin-console-home-page) | March 4, 2026 |
| [New Directories Integration endpoints to view extended Active Directory group attributes is GA in Preview](#new-directories-integration-endpoints-to-view-extended-active-directory-group-attributes-is-ga-in-preview) | March 4, 2026 |
| [Grace period for device assurance is GA in Production](#grace-period-for-device-assurance-is-ga-in-production) | October 9, 2024 |
| [Dynamic OS version compliance for device assurance is GA in Production](#dynamic-os-version-compliance-for-device-assurance-is-ga-in-production) | February 7, 2024 |
| [Enable custom admin permissions for inline and event hooks is GA in Preview](#enable-custom-admin-permissions-for-inline-and-event-hooks-is-ga-in-preview) | December 10, 2025 |
| [Developer documentation updates in 2026.03.0](#developer-documentation-updates-in-2026-03-0) | March 4, 2026 |
| [Bug fixed in 2026.03.0](#bug-fixed-in-2026-03-0)| March 4, 2026 |

#### Self-Service for Enhanced Disaster Recovery is self-service EA in Preview

When unexpected infrastructure-related outages occur, orgs need an immediate and reliable way to maintain business continuity. Okta's Standard Disaster Recovery, implemented by Okta's operations teams, provides failover and failback with a recovery time objective of one hour.

Okta's Enhanced Disaster Recovery (Enhanced DR) gives admins the option to manage their org's recovery. This feature empowers admins by providing direct, self-service tools and APIs to manage, test, and automate the failover and restoration processes for their impacted orgs.

With Enhanced DR, admins gain active control to initiate a failover and restore for impacted orgs directly from the Okta Disaster Recovery Admin portal or through APIs. Additionally, teams can validate their system's resilience by safely testing these failover and restoration capabilities at their convenience. Finally, Enhanced DR enables orgs to automate failover processes by using real-time monitoring to invoke failover APIs, significantly minimizing downtime during an actual event. See [Manage org recovery with Okta Enhanced Disaster Recovery](/docs/guides/manage-orgs-okta-edr/).
<!-- OKTA-663592 preview date: March 4, 2026  -->

#### Submit API service integrations

Independent Software Vendors (ISVs) can now use the OIN Wizard to submit API service integrations to the Okta Integration Network (OIN). Previously, ISVs provided metadata in the OIN Manager. With this update, ISVs can create and configure API service apps directly within the OIN Wizard
The OIN Wizard currently supports only client secret authentication for API service integrations. ISVs can also generate credentials and perform end-to-end testing independently. These improvements streamline the app submission process and ensure a faster, more secure review. See [Submit an integration with the OIN Wizard](/docs/guides/submit-apiservice-app/main/).
<!-- OKTA-1119846 API_SERVICE_SUBMISSION preview date: March 4, 2026  -->

#### Admin Console Home page

The new Admin Console **Home** page for IFT orgs provides a faster way to start and manage your app submissions. Instead of navigating through the previous **Applications and Resources** > **Your OIN Integrations** path, you can now initiate submissions directly from the **Home** page. This guided experience helps you select integration types, understand requirements through a new **Quick Start guide**, and track your submission in real time from build to publication. It also includes a **Coming Soon** section to preview and register for upcoming integrations, making the entire process more centralized and efficient.
<!-- OKTA-1117696 IFT_GETTING_STARTED_EXPERIENCE preview date: March 4, 2026  -->

#### New Directories Integration endpoints to view extended Active Directory group attributes is GA in Preview

New API endpoints have been added to the Directories Integration (`POST /api/v1/directories/{appInstanceId}/group/{groupId}/query` and `GET /api/v1/directories/{appInstanceId}/group/{groupId}/query/{resultId}`), which allows for the real-time retrieval of any standard or custom attribute from Active Directory (AD) groups. You can now programmatically access attributes, like cost centers and department codes, without waiting for a full directory sync. This feature allows you to accelerate automation by using live AD group metadata, while simultaneously eliminating manual data management by creating a single, reliable bridge between your on-premises directory details and your cloud ecosystem. See [Directories Integrations API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/directoriesintegration).
<!-- OKTA-1117092 AD_GROUP_READ_ATTRIBUTES preview date: March 4, 2026  -->

#### Grace period for device assurance is GA in Production

Occasionally, users' devices might fall out of compliance with security policies due to temporary conditions such as missed software updates or unapproved network connections. Without a grace period, they would be immediately blocked from accessing critical resources, which disrupts productivity and causes frustration. The grace period for device assurance feature allows you to define a temporary window during which non-compliant devices can still access resources. This gives users time to remediate issues without being locked out, balancing productivity with security standards.

See [Device Assurance Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/DeviceAssurance/#tag/DeviceAssurance/operation/createDeviceAssurancePolicy!path=0/gracePeriod&t=request) and the [Add a device assurance policy guide](https://help.okta.com/okta_help.htm?type=oie&id=csh-device-assurance-add). <!-- DEVICE_ASSURANCE_GRACE_PERIOD OKTA-803140 Preview date: October 9, 2024 -->

#### Dynamic OS version compliance for device assurance is GA in Production

You can configure OS version compliance by using device assurance. However, you have to manually update the policies every time a new OS version or patch is released. With **Dynamic OS version compliance**, Okta updates device assurance policies with the latest OS versions and patches, eliminating the need for manual updates. With this feature you can ensure OS version compliance in your org without tracking OS releases. See [Dynamic OS version compliance](https://help.okta.com/okta_help.htm?type=oie&id=csh-device-assurance-add) and [Device Assurance Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/DeviceAssurance/#tag/DeviceAssurance/operation/createDeviceAssurancePolicy!path=1/osVersion&t=request). <!-- DEVICE_ASSURANCE_DYNAMIC_OS_SUPPORT OKTA-651282 Preview date: February 7, 2024 -->

#### Enable custom admin permissions for inline and event hooks is GA in preview

The inline hook and event hook framework now supports read and write permissions for custom admin roles. This enhancement gives fine-grained access to manage inline and event hooks that previously required the super admin role. See [Hooks admin roles](/docs/guides/hooks-best-practices/).
<!-- OKTA-1113869 preview date: December 10, 2025  -->

#### Developer documentation updates in 2026.03.0

* Okta's [API reference pages](https://developer.okta.com/docs/api/) are undergoing a migration, which started on February 24. While the look and feel may vary across pages during this time, all technical documentation remains accurate and up to date.
* You can no longer submit API service integrations through the OIN Manager, so the instructions have been removed from the [OIN Manager](/docs/guides/submit-app/wfconnector/main/) guide. To submit an API service integration, use the [OIN Wizard](/docs/guides/submit-apiservice-app/main/).
* The new [Plan your self-service registration](/docs/concepts/self-service-registration/) doc explains the self-service registration (SSR) flow, how it works, its default state, and three different ways to customize and configure it.
* A new guide is available for Okta Enhanced Disaster Recovery, a feature that gives admins direct control over business continuity. Learn how to:
  * Initiate failover and restoration (failback) using the self-service portal or APIs.
  * Validate system resilience by safely testing recovery capabilities.
  * Automate failover processes to minimize downtime during an outage.

  See [Manage org recovery with Okta Enhanced Disaster Recovery](/docs/guides/manage-orgs-okta-edr/main).
* The new [Enable and configure a sign-up form](/docs/guides/enable-configure-signupform/main/) guide explains how to configure a Self-Service Registration flow to securely automate how you onboard new users. You learn how to build policies that go beyond a simple sign-up form by defining required user information, automating group assignments, and enforcing security measures like email verification and authenticator enrollment.
* The new [Add a sign-up form to your web app](/docs/journeys/OCI-web-sign-up/main/) journey helps you implement a sign-up form for your web app, reducing onboarding friction and accelerating user acquisition.
* The new [Sign users up with an Okta-hosted sign-up form](/docs/guides/signup-oktahosted/main/) guide illustrates how to implement a Self-Service Registration flow on page using the Okta-hosted Sign-In Widget. It also covers how to customize an out-of-the-box experience for your app using the Okta Auth JavaScript SDK.
* The new [Sign users up with a self-hosted sign-up form](/docs/guides/signup-selfhosted/main/) guide illustrates how to implement a self-hosted sign-up experience using the Okta Auth JavaScript SDK and the Okta embedded Sign-In Widget.

#### Bug fixed in 2026.03.0

Bot detection events were logged for standard Admin/Management API calls when the Sign-In Widget wasn't involved. (OKTA-1113990)

## February

### Weekly release 2026.02.3
<!-- Published on: 2026-02-25T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bug fixed in 2026.02.3](#bug-fixed-in-2026-02-3)| February 25, 2026 |

#### Bug fixed in 2026.02.3

An incorrect error occurred when a user made a request to the `/primary-authenticate` endpoint with a `challenge_hint` value that was a valid OAuth 2.0 grant type, but not a valid value for the `/primary-authenticate` endpoint. (OKTA-1116277)

### Weekly release 2026.02.2
<!-- Published on: 2026-02-20T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bug fixed in 2026.02.2](#bug-fixed-in-2026-02-2)| February 19, 2026 |

#### Bug fixed in 2026.02.2

In orgs with Device claims support for Okta-to-Okta Claims Sharing enabled, claims weren't sent in the SAML assertion if device signals weren't collected in the IdP org. (OKTA-1112627)

### Weekly release 2026.02.1
<!-- Published on: 2026-02-11T12:00:00Z -->
| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bug fixed in 2026.02.1](#bugs-fixed-in-2026-02-1)| February 11, 2026 |

#### Bug fixed in 2026.02.1

SMS and Call factor rate limits were sometimes incorrectly reported by the direct authentication APIs. (OKTA-1107880)

### Monthly release 2026.02.0
<!-- Published on: 2026-02-05T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Linux as a platform condition is GA in Preview](#linux-as-a-platform-condition-is-ga-in-preview) | February 4, 2026 |
| [Skip counts for authenticator enrollment grace periods is self-service EA in Preview](#skip-counts-for-authenticator-enrollment-grace-periods-is-self-service-ea-in-preview) | February 4, 2026 |
| [Dynamic OS version compliance for device assurance is GA in Preview](#dynamic-os-version-compliance-for-device-assurance-is-ga-in-preview) | February 4, 2024 |
| [Grace period for device assurance is GA in Preview](#grace-period-for-device-assurance-is-ga-in-preview) | October 9, 2024 |
| [Lightweight Directory Access Protocol Bidirectional Group Management is GA in Production](#lightweight-directory-access-protocol-bidirectional-group-management-is-ga-in-production) | December 5, 2025 |
| [Detection settings in session protection is GA in Preview](#detection-settings-in-session-protection-is-ga-in-preview) | February 4, 2026 |
| [Passkeys Rebrand is self-service EA in Preview](#passkeys-rebrand-is-self-service-ea-in-preview) | February 4, 2026 |
| [Custom FIDO2 AAGUID is GA in Production](#custom-fido2-aaguid-is-ga-in-production) | July 16, 2025 |
| [OAuth 2.0 support for custom email providers is self-service EA in Preview](#oauth-2-0-support-for-custom-email-providers-is-self-service-ea-in-preview) | February 4, 2026 |
| [Okta as a fallback IdP is self-service EA in Preview](#okta-as-a-fallback-idp-is-self-service-ea-in-preview) | January 28, 2026 |
| [Developer documentation updates in 2026.02.0](#developer-documentation-updates-in-2026-02-0) | February 4, 2026 |
| [Bugs fixed in 2026.02.0](#bugs-fixed-in-2026-02-0)| |

#### Linux as a platform condition is GA in Preview

Okta now supports `LINUX` as a device platform condition in the following policy types and policy rules:

* App sign-in policies (`ACCESS_POLICY` rules)
* Okta account management policy rules (Rules for the Okta account management `ACCESS_POLICY`)
* Identity provider routing rules (`IDP_DISCOVERY` rules)

See the [Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/createPolicyRule!path=0/conditions/platform/exclude/os/type&t=request).
<!-- OKTA-1093354 LINUX_SUPPORT_FOR_POLICIES preview date: Feb 4, 2026 -->

#### Skip counts for authenticator enrollment grace periods is EA

This feature allows admins to define a number of skips that end users can defer enrollment into an authenticator, as well as customizations to the prompt when end users see the grace period. See [Grace periods](/docs/concepts/policies/#grace-periods) and [type](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/createPolicy!path=1/settings/authenticators/enroll/gracePeriod/0/type&t=request).

<!-- OKTA-1044803 FF: ENROLLMENT_POLICY_GRACE_PERIOD_V2 preview date: Feb 4, 2026 -->

#### Dynamic OS version compliance for device assurance is GA in Preview

You can configure OS version compliance by using device assurance. However, you have to manually update the policies every time a new OS version or patch is released. With **Dynamic OS version compliance**, Okta updates device assurance policies with the latest OS versions and patches, eliminating the need for manual updates. With this feature you can ensure OS version compliance in your org without tracking OS releases. See [Dynamic OS version compliance](https://help.okta.com/okta_help.htm?type=oie&id=csh-device-assurance-add) and [Device Assurance Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/DeviceAssurance/#tag/DeviceAssurance/operation/createDeviceAssurancePolicy!path=1/osVersion&t=request). <!-- DEVICE_ASSURANCE_DYNAMIC_OS_SUPPORT OKTA-651282 Preview date: February 6, 2024 -->

#### Grace period for device assurance is GA in Preview

Occasionally, users' devices might fall out of compliance with security policies due to temporary conditions such as missed software updates or unapproved network connections. Without a grace period, they would be immediately blocked from accessing critical resources, which disrupts productivity and causes frustration. The grace period for device assurance feature allows you to define a temporary window during which non-compliant devices can still access resources. This gives users time to remediate issues without being locked out, balancing productivity with security standards.

See [Device Assurance Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/DeviceAssurance/#tag/DeviceAssurance/operation/createDeviceAssurancePolicy!path=0/gracePeriod&t=request) and the [Add a device assurance policy guide](https://help.okta.com/okta_help.htm?type=oie&id=csh-device-assurance-add). <!-- DEVICE_ASSURANCE_GRACE_PERIOD OKTA-803140 Preview date: October 9, 2024 -->

#### Lightweight directory access protocol bidirectional group management is GA in Production

The [Bidirectional Group Management API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/DirectoriesIntegration) has been expanded to allow you to manage Lightweight Directory Access Protocol (LDAP) groups from within Okta. You can add or remove users from groups based on their identity and access requirements. This ensures that changes made to user access in Okta are reflected in LDAP.

Okta can only manage group memberships for users and groups imported into Okta using the LDAP or Active Directory (AD) integration. It isn't possible to manage users and groups that weren't imported through LDAP or AD integration or are outside the organizational unit's scope for the integration using this feature.

#### Detection settings in session protection is GA in Preview

Tailor ITP to your org's security priorities to gain control and balance security with a seamless user experience. With new detection settings, you can define which session context changes trigger policy re-evaluations, helping you focus only on what truly matters. See [Session protection](https://help.okta.com/okta_help.htm?type=oie&id=csh-continuous-access-evaluation).

#### Passkeys rebrand is self-service EA in Preview

The FIDO2 (WebAuthn) authenticator is being rebranded to Passkeys (FIDO2 WebAuthn). The FIDO2 (WebAuthn) authenticator is being rebranded to Passkeys (FIDO2 WebAuthn) and Okta is introducing enhanced administrative controls and a streamlined user experience. This update centralizes passkey management through a consolidated settings page, allows for customized authenticator naming, and introduces a dedicated **Sign in with a passkey** button within the Sign-In Widget. These enhancements simplify the authentication journey and provide users with a more intuitive sign-in process with the **Sign in with a passkey** button.

For more information about the new settings and updates, see [Configure the FIDO2 (WebAuthn) authenticator](https://help.okta.com/okta_help.htm?type=oie&id=csh-configure-webauthn) and [`settings`](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Authenticator/#tag/Authenticator/operation/replaceAuthenticatorMethod!path=8/settings&t=request).

<!-- OKTA-1012303 FF: PASSKEYS_REBRAND preview date: Feb 4, 2026 -->

#### Custom FIDO2 AAGUID is GA in Production

You can now use the [Authenticators API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Authenticator/) to create, view, and update custom Authenticator Attestation Global Unique Identifiers (AAGUIDs).

Admins can add non-FIDO Metadata Service (MDS) security keys and other authenticators and have more granular control over them. This extends FIDO2 (WebAuthn) authenticator support to a wider range of security keys and other authenticators, which gives admins greater flexibility and control over the security in their environment.

<!-- OKTA-971037 WEBAUTHN_CUSTOM_AAGUID preview date: July 16, 2025 -->

#### OAuth 2.0 support for custom email providers is self-service EA in Preview

You can now configure custom email providers with OAuth 2.0 authentication. You can choose between two OAuth 2.0 client configurations to fetch access tokens and use those access tokens to authenticate with your email provider's SMTP server. See [Custom email providers with OAuth 2.0](/docs/guides/custom-smtp/main/) to understand the new OAuth 2.0 methods.

* See [Use your own email provider](https://help.okta.com/okta_help.htm?type=oie&id=csh-email-provider-main) to configure them in the Admin Console.
* See the [Email Providers API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/EmailServer/) to configure them with APIs.

<!-- OKTA-1100448 FF: OAUTH_FOR_CUSTOM_SMTP_SERVER, preview date: Feb 4, 2026 -->

#### Okta as a fallback IdP is self-service EA in Preview

This feature redirects users to Okta to authenticate if the primary identity provider can't establish their identity. This can happen because of explicit rejections, like invalid credentials and MFA failures, or if an existing user session can't be silently verified, such as during a `prompt=none` OIDC request or `IsPassive=true` SAML request. See the [Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/listPolicyRules!c=200&path=4/actions&t=response). <!-- OKTA-1091224 ALLOW_IDENTITY_PROVIDER_CHAINING Preview org date: January 28, 2026 -->

#### Developer documentation updates in 2026.02.0

* All references to deprecated API Postman collections are now removed from [Home | Okta Developer](https://developer.okta.com/) and replaced with references to the [Okta Public API Collections](https://www.postman.com/okta-eng/okta-public-api-collections/overview) workspace.
* The new [Add a sign-in form to your mobile app](https://developer.okta.com/docs/journeys/OCI-mobile/main/) journey helps you build a secure and complete sign-in experience for your mobile app, giving your users seamless access while protecting their data.
* The new [Universal Directory](/docs/concepts/universal-directory/) concept provides a comprehensive overview of Okta's Universal Directory (UD). UD is the centralized data layer that serves as the foundation for the entire Okta platform. This new doc replaces the previous User Profiles concept and goes into more depth on its components and advantages.
* The Okta developer portal search results now include the API references.
* The new [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/authserver/main/) guide explains how to configure token exchange for AI agents. This feature enables you to securely request and use credentials such as Identity Assertion JWTs (ID-JAGs), secrets, or service accounts to access resources on behalf of authenticated users.
* The [/token](https://developer.okta.com/docs/api/openapi/okta-oauth/oauth/tag/OrgAS/#tag/OrgAS/operation/token) endpoint now supports token exchange flows for AI agents through the standard OAuth 2.0 Token Exchange grant type.
* The Okta Open Source Model Context Protocol (MCP) server is a secure protocol abstraction layer that enables AI agents/Large Language Models (LLMs) to interact with an Okta org. MCP clients can now communicate with the Okta scoped management APIs in natural language. This simplifies building context-aware AI workflows while ensuring strict access control and least-privilege security. To learn more and start your implementation, see the [Okta Open Source MCP Server concept](/docs/concepts/mcp-server/) and [guide](/docs/guides/mcp-server/main/). Also, MCP now has its own dedicated [Release Notes](/docs/release-notes/2026-okta-mcp-server) section. In the future, refer to this page for all MCP server announcements.

#### Bugs fixed in 2026.02.0

* When users requested metadata for a non-existent identity provider, the system attempted to trigger an undefined error code. This caused a secondary exception in the Splunk logs. (OKTA-504955)
* When no-cache, no-store headers from `/oauth2/<authorizationServerId>/v1/keys` were returned, it caused an unnecessarily high number of requests to `/oauth2/<authorizationServerId>/v1/keys`. (OKTA-1099636)

## January

### Weekly release 2026.01.2
<!-- Published on: 2026-01-29T12:00:00Z -->
| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bugs fixed in 2026.01.2](#bugs-fixed-in-2026-01-2)| January 28, 2026 |

#### Bugs fixed in 2026.01.2

* POST requests to the `/device-assurances` endpoint and PUT requests to the `/device-assurances/{deviceAssuranceId}` endpoint for `ANDROID` or `IOS` platforms permitted the inclusion of the Windows-specific `thirdPartySignalProviders.dtc` object. (OKTA-1045564)

* Upon activation (`POST /users/{id}/lifecycle/activate?sendEmail=true`), some users were enrolled in duplicate email authenticators for the same address. (OKTA-1046873)

* When you call the List all Groups API ([`/api/v1/groups`](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Group/#tag/Group/operation/listGroups)) with the `expand=stats` query parameter, the response returned inaccurate data for the `_embedded.stats.hasAdminPrivileges` field for groups with assigned custom roles. (OKTA-1094903)

* The link to the API reference for **Native to Web SSO** on the **Features** page was broken. (OKTA-1094965)

### Weekly release 2026.01.1
<!-- Published on: 2026-01-14T12:00:00Z -->
| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bug fixed in 2026.01.1](#bug-fixed-in-2026-01-1)| January 14, 2026 |

#### Bug fixed in 2026.01.1

When an admin sent a GET request to the `/idp/myaccount/password/complexity-requirements` endpoint, the response body contained HTML-escaped characters. (OKTA-1080153)

### Monthly release 2026.01.0
<!-- Published on: 2026-01-08T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Native to Web SSO is self-service EA in Preview](#native-to-web-sso-is-self-service-ea-in-preview) | January 7, 2026 |
| [Bring your own telephony credentials is self-service EA in Preview](#bring-your-own-telephony-credentials-is-self-service-ea-in-preview) | January 7, 2026 |
| [Client update policy is EA in Preview](#client-update-policy-is-ea-in-preview) | January 7, 2026 |
| [Encryption of ID tokens and access tokens is GA in Production](#encryption-of-id-tokens-and-access-tokens-is-ga-in-production) | August 7, 2025 |
| [Unified claims generation for custom apps is GA in Production](#unified-claims-generation-for-custom-apps-is-ga-in-production) | July 30, 2025 |
| [Custom FIDO2 AAGUID is GA in Preview](#custom-fido2-aaguid-is-ga-in-preview) | July 16, 2025 |
| [Improvements to the global session policy MFA requirements is GA in Production](#improvements-to-the-global-session-policy-mfa-requirements-is-ga-in-production) | December 10, 2025 |
| [Additional Anything-as-a-Source API endpoints is GA in Production](#additional-anything-as-a-source-api-endpoints-is-ga-in-production) | December 10, 2025 |
| [Anything-as-a-Source for groups and group memberships API is GA in Production](#anything-as-a-source-for-groups-and-group-memberships-api-is-ga-in-production) | December 10, 2025 |
| [Okta account management policy protection for password expiry flows is GA in Production](#okta-account-management-policy-protection-for-password-expiry-flows-is-ga-in-production) | July 2, 2025 |
| [New password complexity property is GA in Preview](#new-password-complexity-property-is-ga-in-preview) | June 4, 2025 |
| [Developer documentation updates in 2026.01.0](#developer-documentation-updates-in-2026-01-0) | January 7, 2026 |
| [Bugs fixed in 2026.01.0](#bugs-fixed-in-2026-01-0)| January 7, 2026 |

#### Native to Web SSO is self-service EA in Preview

Native to Web SSO creates a seamless, unified authentication experience when a user transitions from an OIDC app (like a native or web app) to a web app (either OIDC or SAML). This feature uses standard, web-based federation protocols like SAML and OpenID Connect that help bridge the gap between two different application environments, using a single-use, one-way interclient trust SSO token. This eliminates repeating already provided sign-on assurances, and simplifies development by reducing authentication complexity. <!-- NATIVE_TO_WEB_ONE_TIME_TOKEN_EXCHANGE OKTA-1065285 -->

#### Bring your own telephony credentials is self-service EA in Preview

You can now connect your own telephony provider using a new simplified setup that doesn't require you to use a telephony inline hook. You can handle usage billing directly with your provider. Okta currently supports Twilio and Telesign.

To configure your own telephony credentials, you can use the [Custom Telephony Provider API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/CustomTelephonyProvider/) or you can use the [Admin Console](https://help.okta.com/okta_help.htm?type=oie&id=configure-telephony-providers).
<!--  OKTA-1075267 CUSTOM_TELEPHONY_PROVIDERS-->

#### Client update policy is EA in Preview

The Policies API now supports the `CLIENT_POLICY` type, enabling you to enforce or defer app updates across different device platforms. This lets you programmatically align app versions with internal change management processes. See the [Policies API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/listPolicies) and [Release controls policy](https://help.okta.com/okta_help.htm?type=oie&id=ext-ov-release-controls). <!-- OKTA_VERIFY_RELEASE_CONTROL_POLICY OKTA-1036332 January 7, 2026 -->

#### Encryption of ID tokens and access tokens is GA in Production

You can now encrypt OIDC ID tokens for Okta-protected custom app integrations using JSON Web Encryption. You can also now encrypt access tokens minted by a custom authorization server. See [Key management](/docs/guides/key-management/main/). <!-- OIDC_TOKEN_ENCRYPTION OKTA-978457 -->

#### Unified claims generation for custom apps is GA in Production

Unified claims generation is a new streamlined interface for managing claims (OIDC) and attribute statements (SAML) for Okta-protected custom app integrations. In addition to group and user profile claims, the following new claim types are available: `entitlements` (required OIG), `device.profile`, `session.id`, and `session.amr`. See [Okta Expression Language in Identity Engine](/docs/reference/okta-expression-language-in-identity-engine/).

<!-- GENERIC_FEDERATED_CLAIM_LAYER OKTA-971830 -->

#### Custom FIDO2 AAGUID is GA in Preview

You can now use the [Authenticators API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Authenticator/) to create, view, and update custom Authenticator Attestation Global Unique Identifiers (AAGUIDs).

Admins can add non-FIDO Metadata Service (MDS) security keys and other authenticators and have more granular control over them. This extends FIDO2 (WebAuthn) authenticator support to a wider range of security keys and other authenticators, which gives admins greater flexibility and control over the security in their environment.

#### Improvements to the global session policy MFA requirements is GA in Production

The Policy API now correctly enforces MFA requirements for every sign-in attempt when **New Device** is included as a behavior and MFA is required in a global session policy. See the [Policy API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/createPolicyRule!path=3/actions/signon/factorPromptMode&t=request).

<!-- OKTA-1070041 DISALLOW_INVALID_BEHAVIOR_AND_FACTOR_MODE_COMBINATION_FOR_GSP, preview date: Dec 10, 2025 -->

#### Additional Anything-as-a-Source API endpoints is GA in Production

Anything-as-a-Source (XaaS) capabilities allow customers to use a custom identity source with Okta. With XaaS, customers can source entities such as users into Okta Universal Directory by connecting a custom HR app or a custom database. This release offers Anything-as-a-Source APIs for both individual operations and bulk operations on groups, group memberships, and users. Okta now enables creating and updating users, creating and updating groups, and managing group memberships into Okta Universal Directory from any identity source using the Identity Source APIs. See [Identity Sources](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentitySource/).

<!-- OKTA-1063549 IDENTITY_SOURCE_MANAGE_INDIVIDUAL_ENTITIES -->

#### Anything-as-a-Source for groups and group memberships API is GA in Production

Anything-as-a-Source (XaaS) capabilities allow customers to use a custom identity source with Okta. With XaaS, customers can source entities such as users into Okta Universal Directory by connecting a custom HR app or a custom database. This release offers XaaS capabilities with groups and group memberships, allowing customers to start sourcing groups with XaaS. Okta now enables creating and updating users, creating and updating groups, and managing group memberships into Okta Universal Directory from any identity source using the Identity Source APIs. See [Identity Sources](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentitySource/).

<!-- IDENTITY_SOURCE_APPS_GROUPS OKTA-1009858 -->

#### Okta account management policy protection for password expiry flows is GA in Production

This feature improves the security posture of customer orgs by protecting the password expiry flow with the Okta account management policy. Password expiry flows now require the assurance defined in an org's Okta account management policy.

You can now use the [`metadata`](/docs/reference/okta-expression-language-in-identity-engine/#okta-account-management) component in an Expression Language condition for an Okta account management policy. You can only use `metadata` in an expression that's related to password expiry. See [Enable password expiry](https://help.okta.com/okta_help.htm?type=oie&id=oamp-enable-password-expiry)

<!-- OKTA-853468 AMP_FOR_PASSWORD_EXPIRY preview org: july 2, 2025 -->

#### New password complexity property is GA in Preview

You can now use the `oelStatement` property to block words from being used in passwords. This feature enhances security by allowing you to customize your password strength requirements. See the [Policy API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/createPolicy!path=3/settings/password/complexity/oelStatement&t=request).

<!-- OKTA-849300 PASSWORD_POLICY_OEL_STATEMENT Preview date: June 4, 2025-->

#### Developer documentation updates in 2026.01.0

* The new [Express Configuration customer configuration guide template](/docs/guides/express-config-guide-template/main/) is available to help Express Configuration partners create accurate configuration guides for their customers. This resource provides standardized instructions for setting up apps that use Express Configuration, covering functionalities such as SSO, Universal Logout, and SCIM provisioning.
* The rate limits documentation has been revised and updated on the References tab. New updates include detailed explanations on rate limit buckets, as well as more information on how to increase your rate limits. See the [Rate Limits overview](/docs/reference/rate-limits/).
* The Okta API release notes now provide an RSS feed for each API release note category: [Classic Engine](/docs/release-notes/2026/), [Identity Engine](/docs/release-notes/2026-okta-identity-engine/), [Identity Governance](/docs/release-notes/2026-okta-identity-governance/), [Privileged Access](/docs/release-notes/2026-okta-privileged-access/), [Access Gateway](/docs/release-notes/2026-okta-access-gateway/), and [Aerial](/docs/release-notes/2026-okta-aerial/). Click the RSS icon to subscribe.

#### Bugs fixed in 2026.01.0

* The following attributes weren't properly being gated as reserved attributes: `orgid`, `activationstatus`, `apistatus`, `logintype`, `initialreconcilecomplete`, `activationdate`, `statuschangeddate`, `apilastupdate`, `passwordexpirationguess`, `passwordexpirationcursor`, `numunlocks`, `changedstatus`. See [Review reserved attributes](https://help.okta.com/okta_help.htm?type=oie&id=reserved-attributes). (OKTA-1049339)

* An error sometimes occurred when an admin attempted to update the username for an app user. (OKTA-1047716)
