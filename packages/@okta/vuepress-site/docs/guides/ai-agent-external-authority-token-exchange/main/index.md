---
title: Set up AI agent token exchange with an external IdP
excerpt: Learn how to configure Okta to accept an access token from an external IdP, such as Microsoft Entra, as the subject token in AI agent token exchange.
layout: Guides
---
<ApiLifecycle access="ie" />

Configure your org to accept an access token from an external identity provider (IdP) that Okta doesn't control, such as Microsoft Entra, as the subject token in AI agent token exchange.

---

#### Learning outcomes

- Understand how an external IdP acts as an external authority in AI agent token exchange.
- Configure an OIDC IdP and its external authority IdP profile.
- Link users to the IdP.
- Create an AI agent link that maps an external client to an AI agent or an Agent Gateway.
- Understand the token exchange request and how Okta validates the token.

#### What you need

- An Okta org with Agent SSO or an Okta for AI Agents subscription.
- An Okta user account with the super admin role.
- An OIDC IdP that issues the access tokens, and its issuer URL and JSON Web Key Set (JWKS) URL. See [Entra requirements](#entra-requirements) if the IdP is Microsoft Entra.
- A registered AI agent in your Okta org. See [Add and register AI agents](https://help.okta.com/okta_help.htm?type=oie&id=ai-agent-register).
- Users who exist in your org and who can sign in to Okta.
- A scoped OAuth 2.0 [access token](/docs/guides/implement-oauth-for-okta/) with the `okta.idps.manage`, `okta.users.manage`, and `okta.aiAgents.manage` scopes.

---

## Overview

In the standard [AI agent token exchange flow](/docs/guides/ai-agent-token-exchange/), the subject token comes from an Okta authorization server. In this guide, the subject token is an access token that an external IdP issues. You configure the external IdP with the external authority IdP profile in your org. That IdP profile means that Okta trusts it for token exchange and uses its subject token to identify a user and a calling client.

Use this flow when the external IdP can't issue an Identity Assertion JWT Authorization Grant (ID-JAG). If your IdP can issue an ID-JAG, see [Configure XAA with an external IdP](/docs/guides/xaa-external-idp/) instead.

The flow works in the following way:

1. An AI agent obtains an access token from an external IdP on behalf of a user.
1. An AI agent authenticates to Okta with its own credentials and sends the external access token as the `subject_token` to the org authorization server.
1. Okta verifies the IdP from the token issuer value (`iss`) and validates the token signature and claims against the IdP configuration.
1. Okta checks the AI agent link and resolves the user through the user link.

Complete the following steps to configure that flow:

1. [Configure the IdP](#configure-the-idp).
1. [Link users to the IdP](#link-users-to-the-idp).
1. [Create an AI agent link](#create-an-ai-agent-link).
1. [Exchange the token](#exchange-the-token).

## Entra requirements

If you use Microsoft Entra as your external IdP, review the following requirements. You configure these items in Entra, not in Okta. Okta has no control over them. See the linked Microsoft documentation for the steps.

- You need an app registration with an Application ID URI. The Application ID URI is the value of the `aud` claim in the access token. See [Configure an application to expose a web API](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-configure-app-expose-web-apis).
- You need an access token that an AI agent obtains through the on-behalf-of flow. See [Microsoft identity platform and OAuth 2.0 On-Behalf-Of flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-on-behalf-of-flow).

Entra's `sub` claim is unique to each app, so the subject claim for Entra tokens is usually `oid`. The client ID claim is `azp` in v2.0 tokens, or `appid` in v1.0 tokens. See [Access token claims reference](https://learn.microsoft.com/en-us/entra/identity-platform/access-token-claims-reference).

## Configure the IdP

For Okta to accept access tokens from an external IdP, you set up two things on the IdP. First, you set the IdP's usage to custom token exchange (the `EXTERNAL_AUTHORITY` capability), so that Okta accepts its tokens in a token exchange. Second, you set the token exchange claims mapping, which names the token claims that identify the user and the calling client (the `claims.subject` and `claims.clientId` properties of the IdP profile).

Okta uses the `iss` claim in each token to find the IdP. If no active IdP, or more than one, has the `EXTERNAL_AUTHORITY` capability for that [issuer](https://developer.okta.com/docs/api/openapi/okta-oauth/guides/overview/#access-token-scopes-and-claims), Okta rejects the token. Configure only one IdP for each issuer.

You can't combine `EXTERNAL_AUTHORITY` with `XAA` on the same IdP. If your IdP can issue an ID-JAG, see [Configure XAA with an external IdP](/docs/guides/xaa-external-idp/).

> **Note:** In the Admin Console, the IdP usage options for this flow are **Custom token exchange** and **SSO and Custom token exchange**. See [Configure an identity provider for custom token exchange](https://help.okta.com/okta_help.htm?type=oie&id=security-idp-config-custom-token-exchange).

### Create the IdP for custom token exchange

Create an OIDC IdP that Okta can match to the issuer of the access tokens and use to verify their signatures.

1. Send a `POST` request to the [Create an IdP](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProvider/#tag/IdentityProvider/operation/createIdentityProvider) endpoint.
   1. Set `type` and `protocol.type` to `OIDC`.
   1. Set `capabilities` to `["EXTERNAL_AUTHORITY"]`. If the IdP also signs users in to Okta, set it to `["SSO", "EXTERNAL_AUTHORITY"]`.
   1. Set `protocol.issuer.url` to the value of the `iss` claim in the access tokens that the IdP issues. If the IdP has only the `EXTERNAL_AUTHORITY` capability, the issuer can't be hosted by Okta.
   1. Set `protocol.endpoints.jwks.url` to the URL where Okta retrieves the IdP's signing keys.
   [[style="list-style-type:lower-alpha"]]

   This example omits the authorization endpoint, token endpoint, and client secret. An IdP with only the `EXTERNAL_AUTHORITY` capability doesn't need them.

   ```bash
   curl -i -X POST \
     'https://{yourOktaDomain}/api/v1/idps' \
     -H 'Authorization: Bearer {yourOktaAccessToken}' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/json' \
     -d '{
       "type": "OIDC",
       "name": "Entra external authority",
       "capabilities": ["EXTERNAL_AUTHORITY"],
       "protocol": {
         "type": "OIDC",
         "scopes": ["openid"],
         "credentials": {
           "client": {
             "client_id": "{clientId}"
           }
         },
         "issuer": {
           "url": "https://login.microsoftonline.com/{tenantId}/v2.0"
         },
         "endpoints": {
           "jwks": {
             "binding": "HTTP-REDIRECT",
             "url": "https://login.microsoftonline.com/{tenantId}/discovery/v2.0/keys"
           }
         }
       }
     }'
   ```

1. Save the `id` from the response. You use it as `{idpId}` in the following steps.

### Add the token exchange claims mapping

Add a profile to the IdP that names the claims that Okta reads from the access tokens. Different IdPs put the user and the calling client in different claims. For example, Entra identifies the user in `oid` and the client in `azp`. The IdP profile determines the claims that Okta reads from the access token. Okta can't match a token to a user or to an AI agent link until it knows the claims that it needs to read.

1. Send a `POST` request to the [Create an IdP profile](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProvider/#tag/IdentityProvider/operation/createIdentityProviderProfile) endpoint.
   1. Set `type` to match the IdP's `capabilities`. Use `EXTERNAL_AUTHORITY` for `["EXTERNAL_AUTHORITY"]`, or `SSO_EXTERNAL_AUTHORITY` for `["SSO", "EXTERNAL_AUTHORITY"]`.
   1. Set `protocol.type` to `OIDC`.
   1. Set `protocol.response.claims.subject` to the name of the token claim that identifies the user. Okta matches the value of this claim to a user that's linked to the IdP.
   1. Set `protocol.response.claims.clientId` to the name of the token claim that identifies the calling client. Okta matches the value of this claim to an AI agent link.
   [[style="list-style-type:lower-alpha"]]

   Both `claims` properties are required.

   ```bash
   curl -i -X POST \
     'https://{yourOktaDomain}/api/v1/idps/{idpId}/profiles' \
     -H 'Authorization: Bearer {yourOktaAccessToken}' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/json' \
     -d '{
       "type": "EXTERNAL_AUTHORITY",
       "protocol": {
         "type": "OIDC",
         "response": {
           "claims": {
             "subject": "oid",
             "clientId": "azp"
           }
         }
       }
     }'
   ```

Note the following rules about IdP profiles:

- An IdP can have only one profile of each type.
- An IdP can't have both an XAA profile and an external authority profile.
- An IdP with only the `EXTERNAL_AUTHORITY` capability can't have an SSO profile or a step-up profile.

### Change the IdP profile

To change the claim names, send a `PUT` request to the [Replace an IdP profile](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProvider/#tag/IdentityProvider/operation/replaceIdentityProviderProfile) endpoint. The profile `type` can't change.

To change how the IdP is used, for example to add SSO, delete the profile and create a new profile with a different `type`.

1. Send a `DELETE` request to the [Delete an IdP profile](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProvider/#tag/IdentityProvider/operation/deleteIdentityProviderProfile) endpoint.
1. Update the `capabilities` of the IdP.
1. Create the new profile. See [Add the token exchange claims mapping](#add-the-token-exchange-claims-mapping).

## Link users to the IdP

The access token identifies the user by their account at the external IdP. Link each Okta user to the IdP so that Okta can match the token to the user. Okta doesn't create users or link accounts automatically for this flow. Each user must exist in your org and be able to sign in. Okta doesn't link accounts automatically or create users through Just-In-Time (JIT) provisioning for this flow.

1. Send a `POST` request to the [Link a user to an IdP](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProviderUsers/#tag/IdentityProviderUsers/operation/linkUserToIdentityProvider) endpoint for each user.
   1. Set `{idpId}` to the ID of the IdP and `{userId}` to the ID of the Okta user.
   1. Set `externalId` to the value of the claim that you named in `claims.subject`, for example, the user's `oid` value for Entra.
   [[style="list-style-type:lower-alpha"]]

   ```bash
   curl -i -X POST \
     'https://{yourOktaDomain}/api/v1/idps/{idpId}/users/{userId}' \
     -H 'Authorization: Bearer {yourOktaAccessToken}' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/json' \
     -d '{
       "externalId": "{subjectClaimValue}"
     }'
   ```

> **Note:** For this flow, `externalId` isn't the value of the `sub` claim. It's the value of the claim that you named in `claims.subject`.

## Create an AI agent link

An AI agent link maps a client at the external IdP to the Okta resource that the client can reach. In the Okta API, this object is a delegation link. An AI agent link is required for the token exchange. Each combination of IdP and external client ID can have only one AI agent link.

Create the link for the type of access that the client needs.

- [Direct access to an AI agent](#direct-access-to-an-ai-agent): An AI agent exchanges the external token itself. Use this when you build an AI agent in code, for example in Azure AI Foundry, so that your code can send the token exchange request to Okta.
- [Gateway access](#gateway-access): The client reaches an Agent Gateway that trusts the IdP. Use this for low-code AI agents, such as Copilot Studio, that can't change how they send their tokens, so the gateway validates the external token for them.

### Direct access to an AI agent

Create an AI agent link from the external client to an AI agent.

1. Send a `POST` request to the [Create a delegation link](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/delegationlinks/other/createdelegationlink) endpoint.
   1. Set `from.type` to `EXTERNAL_AUTHORITY` and `from.tokenType` to `ACCESS_TOKEN`.
   1. Set `from.externalAuthorityOrn` to the ORN of the IdP. The IdP must be active and have an external authority profile.
   1. Set `from.externalClientIdClaimValue` to the value of the client ID claim (`claims.clientId`) in the tokens that the client presents.
   1. Set `from.externalAudienceClaimValue` to the value of the `aud` claim in the tokens that the client presents.
   1. Set `to.resourceOrn` to the ORN of an AI agent.
   [[style="list-style-type:lower-alpha"]]

   ```bash
   curl -i -X POST \
     'https://{yourOktaDomain}/workload-principals/api/v1/delegation-links' \
     -H 'Authorization: Bearer {yourOktaAccessToken}' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/json' \
     -d '{
       "from": {
         "type": "EXTERNAL_AUTHORITY",
         "tokenType": "ACCESS_TOKEN",
         "externalAuthorityOrn": "orn:okta:idp:{orgId}:identity_provider:{idpId}",
         "externalClientIdClaimValue": "{externalClientId}",
         "externalAudienceClaimValue": "api://{applicationIdUri}"
       },
       "to": {
         "resourceOrn": "orn:okta:directory:{orgId}:workload-principals:ai-agents:{agentId}"
       }
     }'
   ```

### Gateway access

> **Note:** Agent Gateway is available with the Okta for AI Agents subscription.

Create an AI agent link from the external client to the Agent Gateway. The gateway must already use the IdP as its authorization server. See [Use an external IdP as the authorization server](/docs/guides/ai-configure-agent-gateway/main/#use-an-external-idp-as-the-authorization-server).

1. Send a `POST` request to the [Create a delegation link](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/tags/delegationlinks/other/createdelegationlink) endpoint.
   1. Set `from.type` to `EXTERNAL_AUTHORITY` and `from.tokenType` to `ACCESS_TOKEN`.
   1. Set `from.clientOrn` to the ORN of the Okta client that maps to the external client.
   1. Set `from.externalClientIdClaimValue` to the value of the client ID claim (`claims.clientId`) in the tokens that the client presents.
   1. Set `to.resourceOrn` to the ORN of the Agent Gateway.
   [[style="list-style-type:lower-alpha"]]

   ```bash
   curl -i -X POST \
     'https://{yourOktaDomain}/workload-principals/api/v1/delegation-links' \
     -H 'Authorization: Bearer {yourOktaAccessToken}' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/json' \
     -d '{
       "from": {
         "type": "EXTERNAL_AUTHORITY",
         "tokenType": "ACCESS_TOKEN",
         "clientOrn": "orn:okta:idp:{orgId}:apps:oidc_client:{clientId}",
         "externalClientIdClaimValue": "{externalClientId}"
       },
       "to": {
         "resourceOrn": "orn:okta:directory:{orgId}:workload-principals:virtual-mcp:{gatewayId}"
       }
     }'
   ```

You don't set `externalAudienceClaimValue` for gateway access. You can omit `from.externalAuthorityOrn`, because Okta derives it from the IdP that protects the gateway.

## Exchange the token

You configured the IdP, linked your users to it, and created an AI agent link for the external client. The last step is the token exchange itself. In this step, an AI agent sends the external access token to Okta, and Okta validates it against that configuration.

An AI agent authenticates with its own credentials and sends the external access token as the `subject_token` in a token exchange request to the org authorization server. For the remaining request parameters and the response, see [Exchange subject token for resource token](/docs/guides/ai-agent-token-exchange/#exchange-subject-token-for-resource-token).

| Parameter | Description and value |
| --- | --- |
| `grant_type` | The value must be `urn:ietf:params:oauth:grant-type:token-exchange`. |
| `subject_token` | The access token that the external IdP issued. |
| `subject_token_type` | The value must be `urn:ietf:params:oauth:token-type:access_token`. |
| `client_assertion_type` | The value must be `urn:ietf:params:oauth:client-assertion-type:jwt-bearer`. |
| `client_assertion` | A signed JWT that authenticates an AI agent. |

Okta validates the external access token in the following way:

1. Okta finds the active IdP that has the `EXTERNAL_AUTHORITY` capability and whose issuer matches the `iss` claim in the token. If no IdP matches, or more than one IdP matches, Okta rejects the request.
1. Okta confirms that the token is signed with the RS256 algorithm and has a `kid` header.
1. Okta verifies the signature with a key from the JWKS endpoint that's configured for the IdP.
1. Okta validates the `exp`, `iat`, and `nbf` claims. Okta allows a clock skew of 60 seconds.

Okta then checks the AI agent link and resolves the user. The claim that you named in `claims.subject` must match one Okta user through the user link, and that user must be able to sign in.

## See also

- [Set up AI agent token exchange](/docs/guides/ai-agent-token-exchange/)
- [Configure XAA with an external IdP](/docs/guides/xaa-external-idp/)
- [Configure an Agent Gateway](/docs/guides/ai-configure-agent-gateway/)
- [External Identity Providers](/docs/concepts/identity-providers/)
