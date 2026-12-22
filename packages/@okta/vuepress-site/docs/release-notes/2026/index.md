---
title: Okta Classic Engine API release notes 2026
---

# Okta Classic Engine API release notes (2026)

<a href="/rss/classic.xml">
  <img src="/img/icons/Feed-icon.svg" alt="RSS" width="20" height="20" />
  Subscribe to RSS
</a>

## December

### Version 2026.51.0
<!-- Published on: 2026-12-16T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Provisioning Tasks API is now GA in Preview](#provisioning-tasks-api-is-now-ga-in-preview) | December 16, 2026 |
| [Rate limit notifications available for standard admin roles](#rate-limit-notifications-available-for-standard-admin-roles) | December 16, 2026 |

#### Provisioning Tasks API is now GA in Preview

A new [Provisioning Tasks API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/ProvisioningTask/) has been added to list, retrieve, and run actions on app assignment, deprovision, and sync password tasks. It supports SCIM filters and cursor pagination, and it runs bulk actions as asynchronous requests that you can check by execution ID. Requests require the `okta.provisioningTasks.read` or `okta.provisioningTasks.manage` scope.
<!-- OKTA-1337749 PROVISIONING_TASKS_PUBLIC_API -->

#### Rate limit notifications available for standard admin roles

Rate limit warning and violation email notifications are now available to more standard admin roles. Previously, only super admins received these emails.

A super admin can now turn on **Rate limit warning and violation** notifications for the app, org, read-only, mobile, API access management, and report admin roles. Admins with these roles can also opt in or out for themselves. The notifications are off by default for these roles, so no admin receives rate limit emails until a super admin enables the role or the admin opts in.

You can manage these subscriptions with the [Subscriptions API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/subscription/other/subscribebynotificationtyperole).

See [Who receives email alerts](/docs/reference/rl2-monitor/#who-receives-email-alerts).
<!-- OKTA-1299781 OKTA-1349139 -->

### Version 2026.50.1
<!-- Published on: 2026-12-09T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [New IP service categories for enhanced dynamic zones](#new-ip-service-categories-for-enhanced-dynamic-zones) | December 9, 2026 |
| [Self-service registration enhancements](#self-service-registration-enhancements) | December 9, 2026 |
| [Bugs fixed in 2026.50.1](#bugs-fixed-in-2026-50-1) | December 9, 2026 |

#### New IP service categories for enhanced dynamic zones

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports seven new proxy service categories: `123_PROXY`, `9PROXY_PROXY`, `IPROYAL_PROXY`, `KOOKEEY_PROXY`, `SHOPSOCKS5_PROXY`, `STARRY_PROXY`, and `UNION_PROXY`.
<!-- OKTA-1351301 -->

#### Self-service registration enhancements

This release includes security enhancements to the self-service registration (SSR) policy configuration for Classic Engine orgs.

#### Bugs fixed in 2026.50.1

* When you listed the tokens issued to an app that had a large number of tokens (`GET /apps/{appId}/tokens`), an HTTP 500 error sometimes occurred. (OKTA-1279602)

* When you created a Smart Card identity provider (IdP) with `POST /idps`, requests with a `kid` that didn't match an existing certificate succeeded, and requests without `protocol.credentials` returned an HTTP 500 error. (OKTA-1295361)

* When admins selected **Refresh App Groups** for a ServiceNow app, Okta initiated a group import even when the **Import groups** option was disabled in the app's provisioning settings. (OKTA-1322414)

* The Replace a network zone endpoint (`PUT /api/v1/zones/{zoneId}`) didn't take effect for ThreatInsight right away when you added an IP address to the `gateways` or `proxies` property of a zone listed in the `excludeZones` property of the ThreatInsight configuration. Traffic from that IP address stayed blocked for up to 50 minutes. (OKTA-1330960)

### Version 2026.48.0
<!-- Published on: 2026-12-02T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [On-prem Connector for SAP NetWeaver ABAP is GA in Production](#on-prem-connector-for-sap-netweaver-abap-is-ga-in-production) | December 2, 2026 |
| [Bugs fixed in 2026.48.0](#bugs-fixed-in-2026-48-0) | December 2, 2026 |

#### On-prem Connector for SAP NetWeaver ABAP is GA in Production

The new On-prem Connector for SAP NetWeaver ABAP lets admins manage SAP users and entitlements through the Okta On-prem SCIM Agent. Orgs can use access requests, access certifications, lifecycle management, and entitlement management with their SAP environments. See [On-prem Connector for SAP NetWeaver ABAP](/docs/guides/oin-on-prem-connectors-overview/).
<!-- OKTA-1335930 -->

#### Bugs fixed in 2026.48.0

* The Create a network zone API (`POST /zones`) allowed you to create a network zone with duplicate IP addresses when the same address was listed both as a single IP and as an IP range. (OKTA-1277740)

* When you called the Subscriptions API with `GET /api/v1/roles/REPORT_ADMIN/subscriptions`, the response was an empty array (`[]`) instead of the role's subscriptions, unlike the other standard admin roles. (OKTA-1299781)

* When a user was deactivated, group rules that used the `hasDirectoryUser()` expression evaluated against the deactivated user and removed them from their assigned groups. (OKTA-1314378)

* The API request `PUT /api/v1/users/{userId}` sometimes returned an HTTP 500 error instead of an HTTP 400 error when you used a unique attribute value that was already in use. (OKTA-1317958)

## November

### Version 2026.46.0
<!-- Published on: 2026-11-19T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Support cases for ISV integration and submission help](#support-cases-for-isv-integration-and-submission-help) |

#### Support cases for ISV integration and submission help

Integration builders can now submit support cases in the Okta Support Center for help with building, testing, or submitting an Okta Integration Network (OIN) integration. The option to submit a support case is available only after integration builders start a draft integration. The `developers@okta.com` email address is no longer a support channel for OIN integrations. See [How to Create a Support Case](https://support.okta.com/help/s/article/How-to-Create-a-Support-Case?language=en_US) and [Publish an OIN integration](https://developer.okta.com/docs/guides/submit-app-overview/).

### Version 2026.45.1
<!-- Published on: 2026-11-04T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.45.1](#bug-fixed-in-2026-45-1)| November 04, 2026 |

#### Bug fixed in 2026.45.1

Users without the super admin role could modify the URL for a Secure Password Store app instance, such as one created from the [SWA Template app](https://www.okta.com/integrations/template-app/). (OKTA-1314535)

## October

### Version 2026.44.0
<!-- Published on: 2026-10-28T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Anything-as-a-Source device import is GA in Production](#anything-as-a-source-device-import-is-ga-in-production) | August 5, 2026 |
| [High Risk Proxy detection is GA in Preview](#high-risk-proxy-detection-is-ga-in-preview) | October 28, 2026 |
| [Actor claim support for OAuth 2.0 On-Behalf-Of Token Exchange is GA in Production](#actor-claim-support-for-oauth-2-0-on-behalf-of-token-exchange-is-ga-in-production) | October 7, 2026 |
| [System Log event for indicators of compromise detection is GA in Preview](#system-log-event-for-indicators-of-compromise-detection-is-ga-in-preview) | October 28, 2026 |
| [New System Log event for updates to the managed server's attributes in Okta Privileged Access](#new-system-log-event-for-updates-to-the-managed-server-s-attributes-in-okta-privileged-access) | October 28, 2026 |
| [System Log event for updated IoC protection status is GA in Preview](#system-log-event-for-updated-ioc-protection-status-is-ga-in-preview) | October 28, 2026 |
| [OAuth 2.0 client credentials grant is GA](#oauth-2-0-client-credentials-grant-is-ga) |  |
| [Monitor integration performance](#monitor-integration-performance) ||
| [Bugs fixed in 2026.44.0](#bugs-fixed-in-2026-44-0) | October 28, 2026 |

#### Anything-as-a-Source device import is GA in Production

The Identity Sources API now supports bulk device import for Anything-as-a-Source (XaaS) integrations, through the [Upload the device profiles to be upserted in Okta](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identitysource/other/uploadidentitysourcedevicesforupsert) (`/api/v1/identity-sources/{identitySourceId}/sessions/{sessionId}/bulk-devices-upsert`) and [Upload the device external IDs to be deleted in Okta](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identitysource/other/uploadidentitysourcedevicesfordelete) (`/api/v1/identity-sources/{identitySourceId}/sessions/{sessionId}/bulk-devices-delete`) endpoints. These calls allow you to synchronize device inventory (serial number, platform, and display name) from your identity source in the same identity-source session as your user and group data, giving you a single workflow to keep all three entity types in sync. See [Build an Anything-as-a-Source custom client integration](/docs/guides/anything-as-a-source/).
<!-- OKTA-1214738 OKTA-1218468 OKTA-1295023 IDENTITY_SOURCE_DEVICE_IMPORT -->

#### High Risk Proxy detection is GA in Preview

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/listnetworkzones#other/listnetworkzones/t=response&c=200&path=&d=2/ipservicecategories) now supports a new `HIGH_RISK_PROXIES` IP service category. This category is powered by an Okta-curated list of proxy providers that Okta CyberDefense has identified as consistently high-risk, based on correlation with observed attacks such as credential stuffing and rate-limit abuse.
<!-- OKTA-1216387 NETWORK_ZONE_HIGH_RISK_PROXIES_DETECTION -->

#### Actor claim support for OAuth 2.0 On-Behalf-Of Token Exchange is GA in Production

OAuth 2.0 On-Behalf-Of Token Exchange now stamps an actor claim (`act`) onto issued access tokens to identify the service app that requested the exchange. If the subject token already carries an `act` claim from an earlier exchange, that claim nests under `act.act`, which provides a verifiable delegation chain of up to five service apps. See [Set up OAuth 2.0 On-Behalf-Of Token Exchange](/docs/guides/set-up-token-exchange/main/).
<!-- OKTA-1265993 ON_BEHALF_TOKEN_EXCHANGE_ACT_CLAIM -->

#### System Log event for indicators of compromise detection is GA in Preview

The System Log now shows the `security.threat.ioc.detect` event when a request matches an indicator of compromise (IoC) from Okta Threat Intelligence. The `outcome.result` is `DENY` when Okta blocks the request, or `ALLOW` when an admin has opted out of the protection and Okta takes no action. The `securityContext.indicators` list identifies the matching indicators. See [Event Types](/docs/reference/api/event-types/?q=security.threat.ioc.detect).
<!-- OKTA-1287415 -->

#### New System Log event for updates to the managed server's attributes in Okta Privileged Access

A new System Log event (`pam.server.update`) has been added to track changes for servers managed by Okta Privileged Access. The event is generated when a server becomes inactive and it stops contacting Okta for longer than its configured visibility window. See [Event Types](https://developer.okta.com/docs/reference/api/event-types/).
<!-- OKTA-1295331 -->

#### System Log event for updated IoC protection status is GA in Preview

The System Log now shows the `security.ioc_protection.status.update` event when an admin disables (opts out of) or enables the protective actions that Okta takes when a request matches an indicator of compromise (IoC). The event's `target.changeDetails` shows the previous and new status, which is `ENABLED` or `DISABLED`. The event triggers only when the setting changes. See [Event Types](/docs/reference/api/event-types/?q=security.ioc_protection.status.update).
<!-- OKTA-1295421 -->

#### OAuth 2.0 client credentials grant is GA

The OAuth 2.0 client credentials grant simplifies and secures SCIM and Actions integration setup. ISVs specify only a token endpoint, with no shared credentials or sign-in redirects to manage. Admins set their own tenant-specific client ID and secret. Okta generates and refreshes access tokens automatically, so user sync stays reliable without manual sign-in.
<!-- OKTA-1293764 -->

#### Monitor integration performance

After your integration is published in the Okta Integration Network (OIN), you can now track its adoption and health through monthly usage reports. Independent software vendors (ISVs) can use these reports to see how customers use their integrations. Use these insights to prioritize your roadmap, focus on the capabilities that customers use most, and keep your OIN listing current.
<!-- OKTA-1288974-->

#### Bugs fixed in 2026.44.0

* The [List all member users](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/group/other/listgroupusers) API (`GET /api/v1/groups/{groupId}/users`) returned the first page again instead of the remaining members when paging through large app-imported groups. (OKTA-1265598)

* When you created an OIDC app (`POST /apps`) with `self_signed_tls_client_auth` as the token endpoint authentication method, the request succeeded even when the app had no JWK with an `x5c` attribute. (OKTA-1294374)

* The Application Public Keys API (`POST /apps/{appId}/credentials/jwks/{keyId}/lifecycle/deactivate`) incorrectly allowed you to deactivate the last active JWK with an `x5c` attribute for an app that used `self_signed_tls_client_auth`. This caused the app's requests to the `/token` endpoint to fail. (OKTA-1299403)

### Version 2026.42.1
<!-- Published on: 2026-10-14T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Mutual TLS client authentication for OAuth 2.0 is self-service EA in Preview](#mutual-tls-client-authentication-for-oauth-2-0-is-self-service-ea-in-preview) | October 14, 2026 |

#### Mutual TLS client authentication for OAuth 2.0 is self-service EA in Preview

The `self_signed_tls_client_auth` client authentication method is now available for OAuth 2.0 and OpenID Connect apps. Clients authenticate by presenting a self-signed X.509 certificate during the TLS handshake. Okta then issues access tokens that are bound to that certificate, so an intercepted token can't be replayed without the certificate's private key. The `self_signed_tls_client_auth` value is supported for the `token_endpoint_auth_method` property in the Apps API and the Dynamic Client Registration API. See [Client authentication methods](https://developer.okta.com/docs/api/openapi/okta-oauth/guides/client-auth#tls-client-certificate).

<!-- OAUTH2_MTLS OKTA-1294131 preview date: oct 14, 2026 -->

### Version 2026.41.0
<!-- Published on: 2026-10-07T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Actor claim support for OAuth 2.0 On-Behalf-Of Token Exchange is GA in Preview](#actor-claim-support-for-oauth-2-0-on-behalf-of-token-exchange-is-ga-in-preview) | October 7, 2026 |
| [Password provisioning is now configurable during user creation](#password-provisioning-is-now-configurable-during-user-creation) | October 7, 2026 |
| [PowerShell scripts for Active Directory is GA in Production](#powershell-scripts-for-active-directory-is-ga-in-production) | October 7, 2026 |
| [New System Log events for staging Access Certification campaigns is EA](#new-system-log-events-for-staging-access-certification-campaigns-is-ea) | October 7, 2026 |
| [App branding migration](#app-branding-migration) | October 7, 2026 |
| [Developer documentation updates in 2026.41.0](#developer-documentation-updates-in-2026-41-0) | October 7, 2026 |

#### Actor claim support for OAuth 2.0 On-Behalf-Of Token Exchange is GA in Preview

OAuth 2.0 On-Behalf-Of Token Exchange now stamps an actor claim (`act`) onto issued access tokens to identify the service app that requested the exchange. If the subject token already carries an `act` claim from an earlier exchange, that claim nests under `act.act`, which provides a verifiable delegation chain of up to five service apps. See [Set up OAuth 2.0 On-Behalf-Of Token Exchange](/docs/guides/set-up-token-exchange/main/).
<!-- OKTA-1265993 ON_BEHALF_TOKEN_EXCHANGE_ACT_CLAIM preview date: oct 7, 2026 -->

#### Password provisioning is now configurable during user creation

Enable or disable whether Okta sends a password during user creation in SCIM 2.0 test app templates (OAuth Bearer Token, Basic Auth, and Header Auth). To configure this, navigate to **Provisioning** > **To App** > **Create Users** and toggle the **Set password when creating a new user** setting. See [To App](/docs/guides/scim-provisioning-integration-connect/main/#to-app).

#### PowerShell scripts for Active Directory is GA in Production

Admins can now execute custom PowerShell scripts in on-premises Active Directory environments using the Active Directory agent to support custom lifecycle management functionalities. After configuration, admins can invoke scripts through Okta Workflows using the Okta public API. See [Enable and configure PowerShell script in Active Directory](https://help.okta.com/okta_help.htm?type=oie&id=ad-agent-powershell-script) and [Invoke a remote script on the AD agent](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/directoriesintegration/other/invokeremotescript).

#### New System Log events for staging Access Certification campaigns is EA

The System Log now logs the following events for staging Access Certification campaigns:

* `certification.campaign.stage.start`: This event is logged when the staging process starts for a campaign.
* `certification.campaign.stage.end`: This event is logged when the campaign staging process ends. The `outcome.result` field reports `SUCCESS` if the campaign snapshot is created successfully, or `FAILURE` if there were errors during the staging process.

See [Event Types](https://developer.okta.com/docs/reference/api/event-types/?q=campaign.stage).
<!-- OKTA-1282649  Preview Oct. 7, 2026 -->

#### App branding migration

Currently, when you upgrade to Identity Engine, that upgrade happens for your entire org, at a global level. You must prepare all of your customizations and integrations for every app before upgrading your tenant and then reconfigure your upgraded org. If anything goes wrong, the whole upgrade must be rolled back.

The app branding migration feature allows eligible orgs to stage, preview, and deploy Identity Engine on an app-by-app basis while preserving their Classic Engine customizations and brands. Upgrade your most important and high-traffic apps first and with confidence, while leaving less critical apps for a later time. If anything goes wrong, only the affected apps need to be rolled back. See [App-level upgrade](/docs/guides/app-level-upgrade/). <!--OKTA-1255018, KS: team.authx.interop.preOieUpgradeEligibility.enabled -->

#### Developer documentation updates in 2026.41.0

Beginning in October, Okta release version notations are changing from year.month to year.week. For example, 2026.10.0 will become 2026.41.0, where 41 indicates the week of the year that the deployment occurs. More information is available in this [knowledge base article](https://support.okta.com/help/s/article/okta-update-to-delivery-release-cadence-and-deployment-version-naming-in-october-2026).

## September

### Weekly release 2026.09.1
<!-- Published on: 2026-09-16T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bugs fixed in 2026.09.1](#bugs-fixed-in-2026-09-1)| September 16, 2026|

#### Bugs fixed in 2026.09.1

* For orgs that make rapid, back-to-back API calls (automated workflows, for example), updating a user's profile (`POST /users/{userId}`) sometimes returned a success response without saving the changes. This occurred when the request was quickly followed by a request to expire the user's password with a temporary password (`POST /users/{userId}/lifecycle/expire_password_with_temp_password`). (OKTA-1259883)

* The app logo wasn't rendered properly for apps created with the Okta Integration Wizard (OIW) when retrieved through the `GET /apps` or `GET /apps/{appId}` API requests. (OKTA-1241189)

### Monthly release 2026.09.0
<!-- Published on: 2026-09-10T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Additional telephony inline hook payload fields are self-service EA in Preview](#additional-telephony-inline-hook-payload-fields-are-self-service-ea-in-preview) | August 26, 2026 |
| [Cross App Access submission through the OIN Wizard is GA in Production](#cross-app-access-submission-through-the-oin-wizard-is-ga-in-production) | |
| [New IP Service available for enhanced dynamic network zones](#new-ip-service-available-for-enhanced-dynamic-network-zones) | September 10, 2026 |
| [New Malware Proxies IP Service available for enhanced dynamic network zones is GA in Production](#new-malware-proxies-ip-service-available-for-enhanced-dynamic-network-zones-is-ga-in-production) | August 5, 2026 |
| [PowerShell scripts for Active Directory is GA in Preview](#powershell-scripts-for-active-directory-is-ga-in-preview) | September 10, 2026 |
| [Search, filter, and export apps for Applications page is EA](#search-filter-and-export-apps-for-applications-page-is-ea) | September 10, 2026 |

#### Additional telephony inline hook payload fields are self-service EA in Preview

The telephony inline hook request payload now includes two new fields:

- [`data.context.app.clientId`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/inlinehook/webhooks/createtelephonyinlinehook#webhooks/createtelephonyinlinehook/t=request&path=data/context/app/clientid): The `clientId` field identifies the app that the user signs in to. It's included only for client-initiated Identity Engine sign-in flows to an OIDC or OAuth 2.0 app.
- [`data.messageProfile.isResend`](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/inlinehook/webhooks/createtelephonyinlinehook#webhooks/createtelephonyinlinehook/t=request&path=data/messageprofile/isresend): The `isResend` field indicates whether the one-time passcode (OTP) is a resend within the same authentication session. It's present in every request when the feature is enabled.

See [Manage Early Access and Beta features](https://help.okta.com/okta_help.htm?id=ext_secur_manage_ea_bata) to enable the Additional Telephony Inline Hook Payload Fields feature.

<!-- FF: TELEPHONY_INLINE_HOOK_ADDITIONAL_PAYLOAD_FIELDS, OKTA-1180957 preview date: Aug 26, 2026 -->

#### Cross App Access submission through the OIN Wizard is GA in Production

ISV and partners can now configure, test, and submit Cross App Access (XAA) integrations to the Okta Integration Network (OIN) directly through the OIN Wizard. Integrators can define client and resource app roles, enabling enterprise customers and Okta admins to discover, centrally govern, and securely deploy policy-driven app-to-app and AI agent connections from the OIN catalog. See [Submit Cross App Integration (XAA) through the OIN wizard](/docs/guides/submit-xaa-app/main/). <!-- OKTA-1264344 FF: XAA_OIN_SUBMISSION GA Production -->

#### New IP Service available for enhanced dynamic network zones

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports the `REMOTE_DESKTOP` service.

#### New Malware Proxies IP Service available for enhanced dynamic network zones is GA in Production

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports a new `MALWARE_PROXIES` IP service category. This category is powered by Okta's CyberDefense, covering proxy services associated with malware and botnet activity (including 911 S5, NSOCKS, iProxy, BHProxies, and others). <!-- OKTA-1195474 FF: NETWORK_ZONE_MALWARE_PROXY_DETECTION GA Preview August 5, 2026 -->

#### PowerShell scripts for Active Directory is GA in Preview

Admins can now execute custom PowerShell scripts in on-premises Active Directory environments using the Active Directory agent to support custom lifecycle management functionalities. After configuration, admins can invoke scripts through Okta Workflows using the Okta public API. See [Enable and configure PowerShell script in Active Directory](https://help.okta.com/okta_help.htm?type=oie&id=ad-agent-powershell-script) and [Invoke a remote script on the AD agent](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/directoriesintegration/other/invokeremotescript).

#### Search, filter, and export apps for Applications page is EA

The **Applications** page now provides options to filter apps by type and status, search apps by name or client ID, and view apps by last modified date. You can also export apps to CSV to turn your filtered list into an audit-ready report. During Early Access, labelling uses IGA Governance Labels and is only available for OIG customers. Use the [List all applications that match search filters](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/application/other/listapplicationsbysearch) API to search and filter apps programmatically.

## August

### Weekly release 2026.08.4
<!-- Published on: 2026-09-02T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.08.4](#bug-fixed-in-2026-08-4) | September 2, 2026 |

#### Bug fixed in 2026.08.4

API calls to `GET /api/v1/mappings` using filter parameters, such as `sourceId` or `afterId`, returned an invalid link in the response header. (OKTA-1193755)

### Weekly release 2026.08.2
<!-- Published on: 2026-08-19T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.08.2](#bug-fixed-in-2026-08-2) | August 19, 2026 |

#### Bug fixed in 2026.08.2

The endpoints `POST /api/v1/users` and `POST /api/v1/users/{userId}` intermittently returned an HTTP 400 error stating that a profile property wasn't defined, even though the property existed on the user's schema. (OKTA-1210697)

### Weekly release 2026.08.1
<!-- Published on: 2026-08-12T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [New IP service categories for enhanced dynamic zones](#new-ip-service-categories-for-enhanced-dynamic-zones) | August 12, 2026 |

#### New IP service categories for enhanced dynamic zones

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports several new IP service categories. <!-- OKTA-1239915 -->

### Monthly release 2026.08.0
<!-- Published on: 2026-08-05T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [New Proxy service for enhanced dynamic zones is GA in Production](#new-proxy-service-for-enhanced-dynamic-zones-is-ga-in-production) | August 5, 2026 |
| [New System Log events for Office 365 app-based provisioning is GA in Production](#new-system-log-events-for-office-365-app-based-provisioning-is-ga-in-production) | August 5, 2026 |
| [Replace a Group Rule API can now update assigned groups is GA in Production](#replace-a-group-rule-api-can-now-update-assigned-groups-is-ga-in-production) | July 1, 2026 |
| [Anything-as-a-Source device import is EA](#anything-as-a-source-device-import-is-ea) | August 5, 2026 |
| [New Research Release lifecycle](#new-research-release-lifecycle) | August 5, 2026 |
| [New user behavior permissions](#new-user-behavior-permissions) | August 5, 2026 |
| [Developer documentation updates in 2026.08.0](#developer-documentation-updates-in-2026-08-0) | August 5, 2026 |
| [Bug fixed in 2026.08.0](#bug-fixed-in-2026-08-0) | August 5, 2026 |

#### New Proxy service for enhanced dynamic zones is GA in Production

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports the `PROXYLINE_PROXY` service.

#### New System Log events for Office 365 app-based provisioning is GA in Production

The System Log now logs the following events for app-based authentication for Office 365 provisioning:

* `app.office365.provisioning_app.create`: This event is logged when Okta creates a dedicated Microsoft Entra ID app that's registered and used for Office 365 provisioning.
* `app.office365.provisioning_app_credential.rotate`: This event is logged when Okta rotates the client secret of the registered Microsoft Entra ID app that's used for Office 365 provisioning. The `Outcome` field in this event's data indicates whether the client secret rotation was successful or not.

See [Event Types](/docs/reference/api/event-types/?q=app.office365). <!-- OKTA-1226574 -->

#### Replace a Group Rule API can now update assigned groups is GA in Production

 The [Replace a group rule](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/grouprule/other/replacegrouprule) endpoint now supports updating the `actions` object to modify the groups assigned to a group rule. <!-- OKTA-1128862 FF EDITABLE_GROUP_RULE_TARGETS to GA Preview July 1, 2026 -->

#### Anything-as-a-Source device import is EA

The Identity Sources API now supports bulk device import for Anything-as-a-Source (XaaS) integrations, through the [Upload the device profiles to be upserted in Okta](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identitysource/other/uploadidentitysourcedevicesforupsert) (`/api/v1/identity-sources/{identitySourceId}/sessions/{sessionId}/bulk-devices-upsert`) and [Upload the device external IDs to be deleted in Okta](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/identitysource/other/uploadidentitysourcedevicesfordelete) (` /api/v1/identity-sources/{identitySourceId}/sessions/{sessionId}/bulk-devices-delete`) endpoints. These calls allow you to synchronize device inventory (serial number, platform, and display name) from your identity source in the same identity-source session as your user and group data, giving you a single workflow to keep all three entity types in sync. See [Build an Anything-as-a-Source custom client integration](/docs/guides/anything-as-a-source/). <!-- OKTA-1218468 FF: IDENTITY_SOURCE_DEVICE_IMPORT EA date: August 5, 2026 -->

#### New Research Release lifecycle

A new Research Release lifecycle, marked with a Research Release badge, is now available for Okta APIs and developer documentation. Research Release features are available exclusively to members of the Okta Research Partner Program for a fixed evaluation period, before a feature moves toward Early Access or General Availability. See [Release lifecycle](https://developer.okta.com/docs/api/openapi/okta-management/guides/release-lifecycle#research-release). <!-- OKTA-1234133 -->

#### New user behavior permissions

The following custom admin permissions are now available to manage user behavior detection:

* `okta.users.behaviors.manage`
* `okta.users.behaviors.read`
* `okta.users.behaviors.reset`

See [Permissions in Okta](https://developer.okta.com/docs/api/openapi/okta-management/guides/permissions). <!-- OKTA-1146814 -->

#### Developer documentation updates in 2026.08.0

* The [Build an Anything-as-a-Source custom client integration](/docs/guides/anything-as-a-source/) guide now supports bulk device import for Anything-as-a-Source (XaaS) integrations. <!-- OKTA-1218468 -->

* The [Add the Identity Engine SDK to your app](/docs/guides/oie-upgrade-add-sdk-to-your-app/main/) guide now includes a JavaScript tab. It explains how to install the latest Okta Authentication JavaScript SDK and register your app's origin as a trusted origin for browser-based apps. <!-- OKTA-1220257 -->

* The [Upgrade your app to the Identity Engine SDK](/docs/guides/oie-upgrade-api-sdk-to-oie-sdk/main/) guide now includes a JavaScript tab. It maps Classic Engine Authentication SDK methods to Identity Engine SDK calls for sign-in, MFA, and password recovery flows, with code samples for each use case. <!-- OKTA-1216425 -->

* The [Plan embedded auth app upgrades](/docs/guides/oie-upgrade-plan-embedded-upgrades/main/) guide has been reorganized. It adds a "When to use this guide" section, clarifies that Okta delivers the Sign-In Widget Gen3 only as Okta-hosted, and rewrites several sections for clarity. <!-- OKTA-1216410 -->

* The React tab of [Sign in to your SPA with Auth JS](/docs/guides/sign-in-to-spa-authjs/main/) has been rewritten to fix out-of-date sample code. It replaces the deprecated Create React App setup with Vite, updates the sign-in flow to Auth JS's Step Mode pattern, and adds the full working component code. <!-- OKTA-889035 -->

#### Bug fixed in 2026.08.0

The `next` link in the `Link` response header for `GET /api/v1/apps/{id}/users` didn't include the expand query parameter. (OKTA-1230324)

## July

### Weekly release 2026.07.3
<!-- Published on: 2026-07-29T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bugs fixed in 2026.07.3](#bugs-fixed-in-2026-07-3) | July 29, 2026 |

#### Bugs fixed in 2026.07.3

* Some proxies and VPNs weren't supported as values in the `ipServiceCategories` field when creating or replacing an enhanced dynamic zone. (OKTA-1223345)

* Integrator orgs with Bring Your Own Telephony (BYOT) received the "Your free tier organization has reached the limit of SMS requests that can be sent within a 30 day period" error, even though this cost-control limit no longer applied. (OKTA-1214692)

* When a client retrieved information about user grants and tokens with an `expand` query parameter and pagination that required a next page, the `next` link in the response's `Link` header omitted `expand`.

  This issue affected the following endpoints:

    - `GET /users/{id}/grants`
    - `GET /users/me/grants`
    - `GET /users/me/clients/{clientId}/grants`
    - `GET /users/{id}/clients/{clientId}/grants`
    - `GET /apps/{id}/tokens`

  (OKTA-1230325)

* When you modified a `LinkedObject` attribute value on a user profile, Okta failed to push the updated value to downstream provisioning-enabled apps. (OKTA-311345)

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
| [New IP Service available for enhanced dynamic network zones](#new-ip-service-available-for-enhanced-dynamic-network-zones) | July 1, 2026 |
| [Improved group member search functionality is GA in Production](#improved-group-member-search-functionality-is-ga-in-production) | July 1, 2026 |
| [Group push support in API Integration Actions apps](#group-push-support-in-api-integration-actions-apps) | July 1, 2026 |
| [Delete group push mappings in ERROR state](#delete-group-push-mappings-in-error-state) | July 1, 2026 |
| [Replace a Group Rule API can now update assigned groups is GA in Preview](#replace-a-group-rule-api-can-now-update-assigned-groups-is-ga-in-preview) | July 1, 2026 |
| [Developer documentation updates in 2026.07.0](#developer-documentation-updates-in-2026-07-0) | July 1, 2026 |

#### New IP Service available for enhanced dynamic network zones

The `ipServiceCategories` object of the [Enhanced Dynamic Network Zone API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/networkzone/other/getnetworkzone#other/getnetworkzone/t=response&c=200&path=&d=2/ipservicecategories) now supports the `VIGOR_SSL_VPN` service category. <!-- OKTA-1202013 -->

#### Improved group member search functionality is GA in Production

You can now search for group members using the new `search` parameter of the `GET /api/v1/groups/{groupId}/users` endpoint. This makes it easier to find members without knowing their exact profile details. See [List all member users](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/group/other/listgroupusers). <!-- OKTA-1197716 -->

#### Group push support in API Integration Actions apps

Apps that use API Integration Actions to perform provisioning can now use the [Group Push](https://help.okta.com/okta_help.htm?type=oie&id=ext_Directory_Using_Group_Push) feature. This enables the group import functionality for apps that use [group API contracts](/docs/guides/oin-api-actions-contracts/#provisioning-list-groups) in their provisioning actions.
<!-- OKTA-1094245, OKTA-1196942, ENG_DISABLE_GROUP_PUSH_ENHANCEMENTS_FOR_ACTIONS, Preview: July 1, 2026 -->

#### Delete group push mappings in ERROR state

The [Delete a group push mapping](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/grouppushmapping/other/deletegrouppushmapping) endpoint now supports deleting group push mappings in the `ERROR` state, alongside the `INACTIVE` state. <!-- OKTA-1210326 -->

#### Replace a Group Rule API can now update assigned groups is GA in Preview

The [Replace a group rule](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/grouprule/other/replacegrouprule) endpoint now supports updating the `actions` object to modify the groups assigned to a group rule. <!-- OKTA-1128862 FF EDITABLE_GROUP_RULE_TARGETS to GA Preview July 1, 2026 -->

#### Developer documentation updates in 2026.07.0

* The Okta Developer landing page now features new sections for Journeys and release notes. A Journey is a curated, expert-driven, end-to-end guide built around a small-to-medium-sized development project. This update delivers streamlined access to both Journeys and the latest platform updates. See [Okta Developer landing page](https://developer.okta.com/). <!-- OKTA-1169801 -->

* The new [Sign in mobile users with a self-hosted page](/docs/guides/sign-users-in-mobile-self-hosted/main/android/) guide helps developers build a native, password-based sign-in flow using the [Okta Client SDK for Kotlin](https://github.com/okta/okta-mobile-kotlin). This guide demonstrates how to use the Resource Owner Password grant type, track authentication states, store tokens securely, and manage sessions. <!-- OKTA-1200887 -->

* The new [Configure the Client SDK for Kotlin to use an Okta-hosted sign-in form](/docs/guides/sign-into-mobile-app-redirect/main/android/) helps developers integrate browser-based redirect authentication into mobile apps. This guide covers project setup, custom callback URI configuration, refresh tokens for session continuity, and secure token attachment to outgoing server calls with HTTP interceptors. <!-- OKTA-1089674 -->

* The [Sign users in to your SPA](/docs/guides/sign-into-spa-redirect/main/angular/) using the redirect model guide for Angular has been updated for Angular CLI v21, `@okta/okta-angular` v8.0, and the Okta Auth JavaScript SDK v8.0.1. This enhancement simplifies the setup by using standalone provider APIs and functional route guard. <!-- OKTA-1192767 -->

## June

### Monthly release 2026.06.0
<!-- Published on: 2026-06-03T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [New enhancements to the Groups API endpoints is GA in Production](#new-enhancements-to-the-groups-api-endpoints-is-ga-in-production) | June 3, 2026 |
| [Service accounts is GA in Production](#service-accounts-is-ga-in-production) | May 6, 2026 |
| [New Directories Integration endpoints to view extended Active Directory group attributes is GA in Preview](#new-directories-integration-endpoints-to-view-extended-active-directory-group-attributes-is-ga-in-preview) | June 3, 2026 |
| [SHA-256 digest algorithm support is GA in Production](#sha-256-digest-algorithm-support-is-ga-in-production) | December 10, 2025 |
| [Seamless ISV experience for SCIM is GA in Production](#seamless-isv-experience-for-scim-is-ga-in-production) | June 3, 2026 |
| [New System Log event for database privileged access management is EA](#new-system-log-event-for-database-privileged-access-management-is-ea) | May 13, 2026 |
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

#### SHA-256 digest algorithm support is GA in Production

Okta now supports the SHA-256 digest algorithm when hashing SAML AuthnRequests that are sent to external IdPs. <!-- IDP_SHA256_DIGEST_ALGORITHM_SUPPORT OKTA-1061375 preview date: Dec 10, 2025 -->

#### Seamless ISV experience for SCIM is GA in Production

Okta now provides a seamless ISV experience to optimize the [Okta Integration Network (OIN)](https://www.okta.com/integrations/) submission experience for SCIM integrations. This new experience enables independent software vendors (ISVs) to build and manually test their SCIM integration metadata before submission to the OIN. This reduces the time needed for the OIN team to review and validate that the SCIM integration functions as intended, which shortens the time to publish in the OIN. This experience also incorporates communication processes in Salesforce, enabling improved collaboration internally within Okta teams and externally with ISVs. See [Publish an OIN integration overview](https://developer.okta.com/docs/guides/submit-app-overview/) and [Submit an integration with the OIN Wizard](https://developer.okta.com/docs/guides/submit-oin-app/scim/main/) guide.

#### New System Log event for database privileged access management is EA

New System Log events allow you to track when database integrations are created (`pam.integration.create`) or removed (`pam.integration.delete`) in Okta Privileged Access. See [Event Types](/docs/reference/api/event-types/).
<!--  OKTA-1166896 - Added in Release 2026.05.1 -->

#### Bugs fixed in 2026.06.0

* The `application.lifecycle.update` event in the System Log didn't populate the `changeDetails` field when Active Directory app settings were updated. (OKTA-1178325)

* In orgs where you can create passkeys, and you enrolled a WebAuthn factor with the Factors API, the enrollment response didn't set `requireResidentKey` as `true`. (OKTA-1176293)

* The `/.well-known/oauth-authorization-server` metadata [endpoint](https://developer.okta.com/docs/api/openapi/okta-oauth/oauth/customas/getwellknownoauthconfigurationcustomas) for custom authorization servers used a path (`/oauth2/{authorizationServerId}/.well-known/oauth-authorization-server`) that didn't comply with RFC 8414, which prevented RFC-compliant OAuth 2.0 clients from retrieving authorization server metadata. The RFC-compliant path (`/.well-known/oauth-authorization-server/oauth2/{authorizationServerId}`) is now supported alongside the existing path. (OKTA-998096)

* POST requests to the `/brands/{brandId}/themes/{themeId}/background-image` and `/brands/{brandId}/themes/{themeId}/background-image` endpoints with invalid filenames returned a 500 Internal Server Error message. (OKTA-1120411)

## May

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
| [Service accounts is GA in Preview](#service-accounts-is-ga-in-preview) | May 6, 2026 |
| [SHA-256 digest algorithm support is GA in Preview](#sha-256-digest-algorithm-support-is-ga-in-preview) | May 6, 2026 |
| [Developer documentation update in 2026.05.0](#developer-documentation-update-in-2026-05-0) | May 6, 2026 |

#### Service accounts is GA in Preview

The Okta Managed User Accounts API is now available for Okta Privileged Access-enabled orgs. Okta Privileged Access secures SaaS service accounts that allows customers to monitor, manage, and control access to service accounts in their SaaS apps. Okta users designated with privileged access are treated as service accounts that resource admins can assign to resource groups and projects, and security admins can create policies to configure which users can access them. The Okta Managed User Accounts API provides operations to manage these user accounts in Okta Universal Directory with OPA.

This feature is available only if you're subscribed to Okta Privileged Access. Ensure that you've set up the Okta Privileged Access app before creating app accounts through the API.

<!-- See [Okta Managed User Accounts](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/oktamanageduseraccount), [Service Accounts](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/serviceaccount) and [Manage service accounts](https://help.okta.com/okta_help.htm?type=oie&id=ud-privileged-acnt). <!-- OKTA-1165876, OKTA-955102 FF: SERVICE_ACCOUNTS and CUSTOM_ADMIN_ROLE_SERVICE_ACCOUNTS preview date: May 6, 2026 -->

#### SHA-256 digest algorithm support is GA in Preview

Okta now supports the SHA-256 digest algorithm when hashing SAML AuthnRequests that are sent to external IdPs. <!-- IDP_SHA256_DIGEST_ALGORITHM_SUPPORT OKTA-1061375 preview date: Dec 10, 2025 -->

#### Developer documentation update in 2026.05.0

The new [Sign-up flows](/docs/concepts/sign-up-flows/ ) guide provides best practices for designing secure, high-conversion registration strategies. This resource helps developers balance user experience and security by covering topics such as progressive enrollment and automated group assignments.

## April

### Weekly release 2026.04.3
<!-- Published on: 2026-04-29T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bugs fixed in 2026.04.3](#bugs-fixed-in-2026-04-3)| April 29, 2026 |

#### Bugs fixed in 2026.04.3

* If you included `strict=true` as a query parameter in the Update a user [endpoint](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/user/other/updateuser) to update a user’s Active Directory (AD) password, an HTTP 200 OK response was returned even if the update failed in AD. (OKTA-1145080)

* When you sent a [POST request](/docs/reference/api/authn/#step-up-authentication-without-okta-session) to the `/authn` endpoint with MFA Factor Sequencing with Okta Verify first in the chain, the response included Okta Verify metadata. (OKTA-1055365)

### Weekly release 2026.04.1
<!-- Published on: 2026-04-08T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.04.1](#bug-fixed-in-2026-04-1)| April 8, 2026 |

#### Bug fixed in 2026.04.1

The `AuthnRequestId` field in the System Log wasn't included for authorization code flow and device code flow token request events. (OKTA-1082636)

### Monthly release 2026.04.0
<!-- Published on: 2026-04-02T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Slack integration for Identity Governance](#slack-integration-for-identity-governance) | February 18, 2026 |
| [Custom admin permissions for inline and event hooks is GA in Production](#custom-admin-permissions-for-inline-and-event-hooks-is-ga-in-production) | December 10, 2025 |
| [Increase to the maximum access duration limit ](#increase-to-the-maximum-access-duration-limit) | April 1, 2026 |
| [Developer documentation update in 2026.04.0](#developer-documentation-update-in-2026-04-0) | April 1, 2026 |
| [Bug fixed in 2026.04.0](#bug-fixed-in-2026-04-0)| April 1, 2026 |

#### Slack integration for Identity Governance

Okta for Government Moderate and Government High customers who use commercial Slack instances can now integrate Slack with their org to streamline access management in Access Requests and Access Certifications. Users can now submit and approve requests in Slack, as well as receive Slack notifications for access requests and certification campaigns. Feature availability varies depending on whether the Unified requester experience feature is enabled. See [Okta Identity Governance Limitations for Public Sector Service](https://support.okta.com/help/s/article/okta-identity-governance-compatibility-limitations-for-public-sector-service?language=en_US ) and [Integrate Slack](https://help.okta.com/okta_help.htm?type=oie&id=csh-ar-integrate-slack).

The following APIs support governance Slack integration settings and are available as Beta:

* Org Slack integration setting: **Org Governance Settings** > [Create an org integration](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/createorgintegration)
* Access Certification Slack integration setting: **Org Governance Settings** > [Update the org certification settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/updateorgcertificationsettings)
* Access Request Slack integration setting: **Access Request - V2** > **Request Settings** > [Update the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/updateorgrequestsettingsv2) <!-- OKTA-1138055 preview date: February 18, 2026 -->

#### Custom admin permissions for inline and event hooks is GA in Production

The inline hook and event hook framework now supports read and write permissions for custom admin roles. This enhancement gives fine-grained access to manage inline and event hooks that previously required the super admin role. See [Hooks admin roles](https://developer.okta.com/docs/guides/hooks-best-practices/#hook-admin-roles). <!-- OKTA-1133787 HOOKS_PUBLIC_PERMISSIONS preview date: December 10, 2025 -->

#### Increase to the maximum access duration limit

When you create or edit access request conditions, you can now set `accessDurationSettings.duration` or `accessDurationSettings.maximumDuration` to a maximum of 365 days or 52 weeks. <!-- OKTA-1081978 preview date: April 1, 2026-->

#### Developer documentation update in 2026.04.0

The contents of the SCIM FAQ doc have been added to the new [SCIM integration concepts and requirements](/docs/concepts/scim/faqs/) doc.

#### Bug fixed in 2026.04.0

When an admin added users to read-only groups using the Groups API (`PUT /api/v1/groups/{groupId}/users/{userId}`), the endpoint incorrectly returned HTTP 501 (Not Implemented) instead of HTTP 403 (Forbidden). (OKTA-1139611)

## March

### Weekly release 2026.03.3
<!-- Published on: 2026-03-25T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bugs fixed in 2026.03.3](#bugs-fixed-in-2026-03-3) | March 25, 2026 |

* For realm resources, the List all resource set resources API (`api/v1/iam/resource-sets/{resourceSetIdOrLabel}/resources`) returned a `null` value for the `_links.self` parameter. (OKTA-1135761)

#### Bugs fixed in 2026.03.3

### Weekly release 2026.03.2
<!-- Published on: 2026-03-18T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bugs fixed in 2026.03.2](#bugs-fixed-in-2026-03-2) | March 18, 2026 |

#### Bugs fixed in 2026.03.2

* The Agent Pools API returned a generic illegal argument exception when invalid parameters were provided. (OKTA-1112681)

* Agent Pool update requests didn't verify that the provided pool ID was a valid app instance ID. (OKTA-890681)

* An [update a user schema](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/schema/other/updateuserprofile) request failed with a timeout error when it included a large number of identity providers. (OKTA-1010509)

### Weekly release 2026.03.1
<!-- Published on: 2026-03-11T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bug fixed in 2026.03.1](#bug-fixed-in-2026-03-1)| March 11, 2026 |

#### Bug fixed in 2026.03.1

Some of the custom advanced sign-on settings for integrations created using the [Application API](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/application/other/createapplication) weren't correctly reflected on the app instance page. (OKTA-1109692)

### Monthly release 2026.03.0
<!-- Published on: 2026-03-04T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Self-Service for Enhanced Disaster Recovery is self-service EA in Preview](#self-service-for-enhanced-disaster-recovery-is-self-service-ea-in-preview) | March 4, 2026 |
| [Submit API service integrations](#submit-api-service-integrations) | March 4, 2026 |
| [Admin Console Home page](#admin-console-home-page) | March 4, 2026 |
| [New Directories Integration endpoints to view extended Active Directory group attributes is GA in Preview](#new-directories-integration-endpoints-to-view-extended-active-directory-group-attributes-is-ga-in-preview) | March 4, 2026 |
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

#### Enable custom admin permissions for inline and event hooks is GA in preview

The inline hook and event hook framework now supports read and write permissions for custom admin roles. This enhancement gives fine-grained access to manage inline and event hooks that previously required the super admin role. See [Hooks admin roles](/docs/guides/hooks-best-practices/).
<!-- OKTA-1113869 preview date: December 10, 2025  -->

#### Developer documentation updates in 2026.03.0

* Okta's [API reference pages](https://developer.okta.com/docs/api/) are undergoing a migration, which started on February 24. While the look and feel may vary across pages during this time, all technical documentation remains accurate and up to date.
* You can no longer submit API service integrations through the OIN Manager, so the instructions have been removed from the [OIN Manager](/docs/guides/submit-app/wfconnector/main/) guide. To submit an API service integration, use the [OIN Wizard](/docs/guides/submit-apiservice-app/main/).
* A new guide is available for Okta Enhanced Disaster Recovery, a feature that gives admins direct control over business continuity. Learn how to:
  * Initiate failover and restoration (failback) using the self-service portal or APIs.
  * Validate system resilience by safely testing recovery capabilities.
  * Automate failover processes to minimize downtime during an outage.

  See [Manage org recovery with Okta Enhanced Disaster Recovery](/docs/guides/manage-orgs-okta-edr/).

#### Bug fixed in 2026.03.0

In some orgs, password reset emails didn't allow users to reset their password. (OKTA-1120290)

## February

### Weekly release 2026.02.2
<!-- Published on: 2026-02-20T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bug fixed in 2026.02.2](#bug-fixed-in-2026-02-2)| February 19, 2026 |

#### Bug fixed in 2026.02.2

Invalid device enrollments sometimes caused the Firebase Cloud Messaging (FCM) push notification service to stop for all users. (OKTA-1013806)

### Monthly release 2026.02.0
<!-- Published on: 2026-02-05T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Lightweight Directory Access Protocol Bidirectional Group Management is GA in Production](#lightweight-directory-access-protocol-bidirectional-group-management) | December 5, 2025 |
| [Developer documentation updates in 2026.02.0](#developer-documentation-updates-in-2026-02-0) | February 4, 2026 |
| [Bugs fixed in 2026.02.0](#bugs-fixed-in-2026-02-0)| |

#### Lightweight Directory Access Protocol Bidirectional Group Management

The [Bidirectional Group Management API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/DirectoriesIntegration) has been expanded to allow you to manage Lightweight Directory Access Protocol (LDAP) groups from within Okta. You can add or remove users from groups based on their identity and access requirements. This ensures that changes made to user access in Okta are reflected in LDAP.

Okta can only manage group memberships for users and groups imported into Okta using the LDAP or Active Directory (AD) integration. It isn't possible to manage users and groups that weren't imported through LDAP or AD integration or are outside the organizational unit's scope for the integration using this feature.

#### Developer documentation updates in 2026.02.0

* All references to deprecated API Postman collections are now removed from [Home | Okta Developer](https://developer.okta.com/) and replaced with references to the [Okta Public API Collections](https://www.postman.com/okta-eng/okta-public-api-collections/overview) workspace.
* The new [Universal Directory](/docs/concepts/universal-directory/) concept provides a comprehensive overview of Okta's Universal Directory (UD). UD is the centralized data layer that serves as the foundation for the entire Okta platform. This new doc replaces the previous User Profiles concept and goes into more depth on its components and advantages.
* The Okta developer portal search results now include the API references.

#### Bugs fixed in 2026.02.0

* When users requested metadata for a non-existent identity provider, the system attempted to trigger an undefined error code. This caused a secondary exception in the Splunk logs. (OKTA-504955)
* When no-cache, no-store headers from `/oauth2/<authorizationServerId>/v1/keys` were returned, it caused an unnecessarily high number of requests to `/oauth2/<authorizationServerId>/v1/keys`. (OKTA-1099636)
* Scopes that were skipped during granular consent were still included in the access token after grants were created. (OKTA-1045702)

## January

### Weekly release 2026.01.2
<!-- Published on: 2026-01-29T12:00:00Z -->
| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bug fixed in 2026.01.2](#bug-fixed-in-2026-01-2)| January 28, 2026 |

#### Bug fixed in 2026.01.2

When you call the List all Groups API ([`/api/v1/groups`](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Group/#tag/Group/operation/listGroups)) with the `expand=stats` query parameter, the response returned inaccurate data for the `_embedded.stats.hasAdminPrivileges` field for groups with assigned custom roles. (OKTA-1094903)

### Weekly release 2026.01.1
<!-- Published on: 2026-01-14T12:00:00Z -->
| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bugs fixed in 2026.01.1](#bugs-fixed-in-2026-01-1)| January 14, 2026 |

#### Bugs fixed in 2026.01.1

* The `agentType` parameter wasn't required in the `POST /api/v1/agentPools` endpoint and an exception didn't occur if that parameter was missing. (OKTA-1071106)

* After provisioning a group from Active Directory or reactivating a user in an Okta group ([Reactivate a user API](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/UserLifecycle/#tag/UserLifecycle/operation/reactivateUser)), Okta assigned an admin role to the user through group rules but didn't create a System Log event for the assignment. (OKTA-1071233)

### Monthly release 2026.01.0
<!-- Published on: 2026-01-08T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Encryption of ID tokens and access tokens is GA in Production](#encryption-of-id-tokens-and-access-tokens-is-ga-in-production) | August 7, 2025 |
| [Unified claims generation for custom apps is GA in Production](#unified-claims-generation-for-custom-apps-is-ga-in-production) | July 30, 2025 |
| [Additional Anything-as-a-Source API endpoints is GA in Production](#additional-anything-as-a-source-api-endpoints-is-ga-in-production) | December 10, 2025 |
| [Anything-as-a-Source for groups and group memberships API is GA in Production](#anything-as-a-source-for-groups-and-group-memberships-api-is-ga-in-production) | December 10, 2025 |
| [Developer documentation updates in 2026.01.0](#developer-documentation-updates-in-2026-01-0) | January 7, 2026 |
| [Bugs fixed in 2026.01.0](#bugs-fixed-in-2026-01-0)| January 8, 2025 |

#### Encryption of ID tokens and access tokens is GA in Production

You can now encrypt OIDC ID tokens for Okta-protected custom app integrations using JSON Web Encryption. You can also now encrypt access tokens minted by a custom authorization server. See [Key management](/docs/guides/key-management/main/). <!-- OIDC_TOKEN_ENCRYPTION OKTA-978457 -->

#### Unified claims generation for custom apps is GA in Production

Unified claims generation is a new streamlined interface for managing claims (OIDC) and attribute statements (SAML) for Okta-protected custom app integrations. In addition to group and user profile claims, the following new claim types are available: `entitlements` (required OIG), `device.profile`, `session.id`, and `session.amr`. See [Okta Expression Language in Identity Engine](/docs/reference/okta-expression-language-in-identity-engine/). <!-- GENERIC_FEDERATED_CLAIM_LAYER OKTA-971830 -->

#### Additional Anything-as-a-Source API endpoints is GA in Production

Anything-as-a-Source (XaaS) capabilities allow customers to use a custom identity source with Okta. With XaaS, customers can source entities such as users into Okta Universal Directory by connecting a custom HR app or a custom database. This release offers Anything-as-a-Source APIs for both individual operations and bulk operations on groups, group memberships, and users. Okta now enables creating and updating users, creating and updating groups, and managing group memberships into Okta Universal Directory from any identity source using the Identity Source APIs. See [Identity Sources](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentitySource/).

<!-- OKTA-1063549 IDENTITY_SOURCE_MANAGE_INDIVIDUAL_ENTITIES Preview date: December 10, 2025-->

#### Anything-as-a-Source for groups and group memberships API is GA in Production

Anything-as-a-Source (XaaS) capabilities allow customers to use a custom identity source with Okta. With XaaS, customers can source entities such as users into Okta Universal Directory by connecting a custom HR app or a custom database. This release offers XaaS capabilities with groups and group memberships, allowing customers to start sourcing groups with XaaS. Okta now enables creating and updating users, creating and updating groups, and managing group memberships into Okta Universal Directory from any identity source using the Identity Source APIs. See [Identity Sources](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentitySource/).

<!-- IDENTITY_SOURCE_APPS_GROUPS OKTA-1009858 Preview date: December 10, 2025-->

#### Developer documentation updates in 2026.01.0

* The rate limits documentation has been revised and updated on the References tab. New updates include detailed explanations on rate limit buckets, as well as more information on how to increase your rate limits. See the [Rate Limits overview](/docs/reference/rate-limits/).
* The Okta API release notes now provide an RSS feed for each API release note category: [Classic Engine](/docs/release-notes/2026/), [Identity Engine](/docs/release-notes/2026-okta-identity-engine/), [Identity Governance](/docs/release-notes/2026-okta-identity-governance/), [Privileged Access](/docs/release-notes/2026-okta-privileged-access/), [Access Gateway](/docs/release-notes/2026-okta-access-gateway/), and [Aerial](/docs/release-notes/2026-okta-aerial/). Click the RSS icon to subscribe.

#### Bugs fixed in 2026.01.0

* The following attributes weren't properly being gated as reserved attributes: `orgid`, `activationstatus`, `apistatus`, `logintype`, `initialreconcilecomplete`, `activationdate`, `statuschangeddate`, `apilastupdate`, `passwordexpirationguess`, `passwordexpirationcursor`, `numunlocks`, `changedstatus`. See [Review reserved attributes](https://help.okta.com/okta_help.htm?type=oie&id=reserved-attributes). (OKTA-1049339)

* An error sometimes occurred when an admin attempted to update the username for an app user. (OKTA-1047716)
