---
title: Okta Access Gateway API release notes 2026

---

# Okta Access Gateway API release notes (2026)

<a href="/rss/access-gateway.xml">
  <img src="/img/icons/Feed-icon.svg" alt="RSS" width="20" height="20" />
  Subscribe to RSS
</a><br><br>

Access Gateway is available for both Okta Classic Engine and Okta Identity Engine.

For Access Gateway product release notes, see [Access Gateway release notes](https://help.okta.com/okta_help.htm?type=oag&id=ext_oag_releasenotes).

## December

### Version 2026.51.0
<!-- Published on: 2026-12-14T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Access Gateway offline mode is GA](#access-gateway-offline-mode-is-ga) | December 14, 2026 |
| [Bugs fixed in 2026.51.0](#bugs-fixed-in-2026-51-0) | December 14, 2026 |

#### Access Gateway offline mode is GA

Access Gateway offline mode is now GA. When Access Gateway loses its connection to Okta, temporary offline mode enables users to still sign in to your SAML, OIDC, and legacy on-premises apps with their password or smart card. Your branded sign-in page stays available and network outages don’t stop your users from accessing mission-critical apps.

The following offline mode capabilities are now GA:

* [Offline mode configuration](/docs/guides/oag-offline-mode/main/)
* [SAML 2.0 apps](/docs/guides/oag-configure-apps-offline-mode/saml2/main/)
* [OpenID Connect (OIDC) apps](/docs/guides/oag-configure-apps-offline-mode/openidconnect/main/)
* [Smart Card authentication](/docs/guides/oag-configure-authenticator-access-policy/main/#create-a-smart-card-authenticator)
* [Access policies](/docs/guides/oag-configure-authenticator-access-policy/main/#create-an-access-policy)

Offline mode now also includes these updates:

* PostgreSQL and MariaDB are now supported as the offline mode database, alongside MySQL. Set `database.type` to `mysql`, `postgres`, or `mariadb`. Any other value returns an HTTP 400 error.
* You can now customize the offline sign-in page with a logo, favicon, background image, and theme. See [Identity Providers Offline Mode Branding](https://developer.okta.com/docs/api/openapi/oag/oag/tags/idps-offline-mode-branding) and [Customize the offline sign-in page](https://help.okta.com/okta_help.htm?type=oag&id=oag-offline-branding-configure).
* OIDC apps now support the `codeChallengeMethod` property for PKCE, sign-out properties such as `postLogoutRedirectUris` and `frontChannelLogoutUrl`, and the `dpopRequired` property.
* You can now configure offline mode in the Admin Console as well as with the API.
* The upload public key endpoint (`POST /api/v2/apps/{appId}/credentials/keys`) now returns HTTP 200 instead of HTTP 201.

To configure offline mode in the Admin Console, see [Access Gateway temporary offline mode](https://help.okta.com/okta_help.htm?type=oag&id=oag-offline-overview).

#### Bugs fixed in 2026.51.0

* When you created or updated a Smart Card authenticator (`POST /api/v2/idps/{idpId}/offline-mode/authenticators` or `PUT /api/v2/idps/{idpId}/offline-mode/authenticators/{authenticatorId}`), the `offlineCrlFailover.urls` property accepted a URL that contained `##` or had a host that didn't resolve or resolved to a loopback, link-local, or wildcard address. If an existing authenticator has `##` in a URL, `PUT /api/v2/idps/{idpId}/offline-mode/authenticators/{authenticatorId}` now returns an HTTP 400 error until you remove it. (OKTA-1338433)

* When you created or updated an offline mode LDAP directory (`POST /api/v2/idps/{idpId}/offline-mode/directories` or `PUT /api/v2/idps/{idpId}/offline-mode/directories/{directoryId}`), the `connection.connectionUrl` property accepted a host that didn't resolve. If an existing directory has such a host, `PUT /api/v2/idps/{idpId}/offline-mode/directories/{directoryId}` now returns an HTTP 400 error until you correct it. (OKTA-1339802)

## September

### Weekly release 2026.09.1
<!-- Published on: 2026-09-04T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Smart Card authentication for Access Gateway offline mode is Limited EA in Preview](#smart-card-authentication-for-access-gateway-offline-mode-is-limited-ea-in-preview) | September 4, 2026 |
| [Access policies for Access Gateway offline mode is Limited EA in Preview](#access-policies-for-access-gateway-offline-mode-is-limited-ea-in-preview) | September 4, 2026 |

#### Smart Card authentication for Access Gateway offline mode is Limited EA in Preview

Admins can now require users to sign in with a Smart Card to access apps when Access Gateway is in offline mode. Access Gateway offline mode supports a certificate-based Smart Card authenticator, such as a Personal Identity Verification (PIV) or Common Access Card (CAC), alongside the existing password authenticator. See [Configure Smart Card authentication and access policies](/docs/guides/oag-configure-authenticator-access-policy/main/).

<!-- OKTA-1252702 -->

#### Access policies for Access Gateway offline mode is Limited EA in Preview

Admins can now create access policies that control which authentication methods a group of users must use when they sign in to an app when Access Gateway is in offline mode. A policy assigns a chain of authenticators, such as a password, a Smart Card, or both, to a group of users for a given app. See [Configure Smart Card authentication and access policies](/docs/guides/oag-configure-authenticator-access-policy/main/).

As part of this change, the Assign a group to an application's offline mode policy [endpoint](https://developer.okta.com/docs/api/openapi/oag/oag/tags/application-offline-mode/other/assignapplicationofflinemodegrouppolicy) is deprecated and returns an HTTP 405 error. Use the Assign an offline mode access policy to an application [endpoint](https://developer.okta.com/docs/api/openapi/oag/oag/tags/application-offline-mode/other/assignapplicationofflinemodeaccesspolicy) instead.

<!-- OKTA-1252703 -->

## August

### Monthly release 2026.08.0
<!-- Published on: 2026-08-06T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [OpenID Connect apps in offline mode is Limited EA in Preview](#openid-connect-apps-in-offline-mode-is-limited-ea-in-preview) | August 6, 2026 |

#### OpenID Connect apps in offline mode is Limited EA in Preview

Access Gateway now supports OpenID Connect (OIDC) apps in offline mode, providing authentication resiliency when your Access Gateway instance is disconnected from Okta or temporarily offline. OIDC apps can be configured with the authorization code with PKCE and client credentials flows. See [Add apps for offline mode](/docs/guides/oag-configure-apps-offline-mode/openidconnect/main/).

## May

### Monthly release 2026.05.0
<!-- Published on: 2026-05-13T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.05.0](#bug-fixed-in-2026-05-0) | May 13, 2026 |

#### Bug fixed in 2026.05.0

The Access Gateway API was disabled when upgrading from version `2025.10.0` to `2026.03.0` or `2026.04.0`. (OKTA-1153987)

## April

### Monthly release 2026.04.0
<!-- Published on: 2026-04-08T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bugs fixed in 2026.04.0](#bugs-fixed-in-2026-04-0) | April 8, 2026 |

#### Bugs fixed in 2026.04.0

* The `postLogoutUrl` for an app couldn’t be updated using the Replace the application behavior configuration [endpoint](https://developer.okta.com/docs/api/openapi/oag/oag/tags/application-behavior/other/replacebehavior). (OKTA-1125316)
* The List all applications [endpoint](https://developer.okta.com/docs/api/openapi/oag/oag/tags/applications/other/listapplication) returned an error if an app had `STATUS_CODE_403` as the `policyDenied` value in its app behavior settings and the request was used with `?expand=behavior` as a query parameter. (OKTA-1128154)
* When you used the Replace a protected resource [endpoint](https://developer.okta.com/docs/api/openapi/oag/oag/tags/application-protected-resources/other/replaceresource), it incorrectly returned an HTTP 404 Not Found error. (OKTA-1126600)

## March

### Monthly release 2026.03.0
<!-- Published on: 2026-03-11T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Temporary Offline Access (offline mode) is Limited EA in Preview](#temporary-offline-access-offline-mode-is-limited-ea-in-preview) | March 11, 2026 |
| [Developer documentation update in 2026.03.0](#developer-documentation-update-in-2026-03-0) | March 4, 2026 |

#### Temporary Offline Access (offline mode) is Limited EA in Preview

You can now configure offline mode settings for Access Gateway. When you configure offline mode, it allows users to authenticate locally to their on-premises apps when Access Gateway can’t connect to the internet and the Okta identity provider.

See:

* [Configure offline mode](/docs/guides/oag-offline-mode/main/)
* [Access Gateway API documentation](https://developer.okta.com/docs/api/openapi/oag/guides/overview)

<!-- OKTA-930922 FF:OFFLINE_MODE -->

#### Developer documentation update in 2026.03.0

Our [API reference pages](https://developer.okta.com/docs/api/) are undergoing a migration, which started on February 24. While the look and feel may vary across pages during this time, all technical documentation remains accurate and up to date.

## February

### Monthly release 2026.02.0
<!-- Published on: 2026-02-04T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Developer documentation updates in 2026.02.0](#developer-documentation-updates-in-2026-02-0) | February 4, 2026 |

#### Developer documentation updates in 2026.02.0

The Okta developer portal search results now include the API references.

## January

### Monthly release 2026.01.0
<!-- Published on: 2026-01-08T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Developer documentation update in 2026.01.0](#developer-documentation-update-in-2026-01-0) | January 7, 2026 |

#### Developer documentation update in 2026.01.0

The Okta API release notes now provide an RSS feed for each API release note category: [Classic Engine](/docs/release-notes/2026/), [Identity Engine](/docs/release-notes/2026-okta-identity-engine/), [Identity Governance](/docs/release-notes/2026-okta-identity-governance/), [Privileged Access](/docs/release-notes/2026-okta-privileged-access/), [Access Gateway](/docs/release-notes/2026-okta-access-gateway/), and [Aerial](/docs/release-notes/2026-okta-aerial/). Click the RSS icon to subscribe.
