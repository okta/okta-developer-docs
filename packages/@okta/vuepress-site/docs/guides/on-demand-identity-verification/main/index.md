---
title: Request on-demand identity verification
excerpt: Learn how to have Okta verify a user's identity at any moment by using an identity verification vendor, and how to handle the signed result in your app.
layout: Guides
---

<ApiLifecycle access="ea" />

Learn how to have Okta verify a user's identity at the moment your app needs it, not only when the user signs in. Signing in proves that a user has valid credentials, but some actions call for stronger proof that the user is who they claim to be. Your app sends the user to Okta, Okta hands the user to the identity verification (IDV) vendor that you configured, and your app receives a signed verification result.

For example, your app might request verification before it approves a large payment, changes the contact details used for account recovery, or grants access to sensitive records.

> **Note:** On-demand identity verification is a [self-service Early Access (EA)](/docs/concepts/feature-lifecycle-management/#self-service-features) feature. See [Manage Early Access and Beta features](https://help.okta.com/okta_help.htm?id=ext_secur_manage_ea_bata) to enable it.

---

#### Learning outcomes

- Configure an OIDC app to request identity verification.
- Send a user to Okta to verify their identity by using the authorization code flow with PKCE.
- Exchange the authorization code for a signed verification result.
- Validate the result and handle each outcome in your app.

#### What you need

- An Okta org with the on-demand identity verification feature enabled
- An active IDV vendor in your org. See [Add an IDV vendor](#add-an-idv-vendor).
- A decision on the app type to use: web, single-page (SPA), or native
- Users who are active and assigned to the app

---

## Overview

On-demand identity verification lets your app ask Okta to verify a user's identity outside of sign-in. Your app redirects the user's browser to Okta, and Okta sends the user to an IDV vendor that you configured in your org, such as Persona, CLEAR, or Incode. After the user completes verification with the vendor, your app receives a signed ID token that says whether the user was verified. Your app then decides what to do with that result.

<!-- TODO (Brian): Add a diagram. Show the app, Okta, and the IDV vendor, ending with the app receiving the signed result. Source for the diagram: https://oktainc.atlassian.net/browse/OKTA-1314959 -->

<!--
App -> Okta (/authorize) -> IDV vendor -> Okta -> App (code at redirect_uri) -> Okta (/token) -> App (signed ID token with the result)
-->

Keep these points in mind as you design your integration:

- It isn't sign-in. A verification result doesn't prove that the user signed in.
- It doesn't grant access. Your app or service applies its own policy to the result.
- It contains no personal data. The result says only whether the user was verified, not what the vendor checked.
- Not verified isn't an error. If the user completes the vendor flow but isn't verified, your app still receives a result. The result doesn't include `verified_claims`.

### Supported configurations

- OIDC web, SPA, and native apps
- The org authorization server only. You can't use on-demand identity verification with a custom authorization server. Requests to a custom authorization server endpoint fail.
- All IDV vendors that are available in the Admin Console

### Time limits and lifetimes

| Item | Value |
| --- | --- |
| Time for the user to finish the vendor flow | 10 minutes. You can't change this limit. The user must finish on the same device and browser that they started on. |
| Authorization code | Valid for 5 minutes. You can use it once. |
| Returned ID token | Valid for 1 hour |

---

## Set up on-demand identity verification

Complete these steps in your Okta org before you send requests.

### Add an IDV vendor

Okta uses the IDV vendor that you configured in your org to verify the user. If your org doesn't have an active IDV vendor, add one first. Adding a vendor involves creating an app at the vendor and then creating the vendor as an identity provider in Okta. Follow the guide for your vendor:

- [Persona](/docs/guides/add-id-verification-idp/persona/main/)
- [CLEAR Verified](/docs/guides/add-id-verification-idp/clear/main/)
- [Incode](/docs/guides/add-id-verification-idp/incode/main/)
- [Custom IDV vendor](/docs/guides/add-id-verification-idp/customidv/main/)

For an overview of IDV vendors, see [Enterprise identity verification vendor](/docs/guides/add-id-verification-idp/main/). You can also add a vendor by using the [Admin Console](https://help.okta.com/okta_help.htm?type=oie&id=id-verification).

### Create the OIDC app integration

Create an OIDC app integration for your app. You can't select the identity assurance grant type when you create the app, so you enable it in the next section.

1. In the Admin Console, go to **Applications** > **Applications and Resources**.
1. Click **Create App Integration** > **Classic experience**.
1. Select **OIDC - OpenID Connect** as the sign-in method.
1. Select the app type: **Web Application**, **Single-Page Application**, or **Native Application**.
1. Click **Next**.
1. Enter an **App integration name** and select **Use Okta-generated client ID**.
1. Add at least one entry for **Sign-in redirect URIs**. Your app receives the authorization code at this URI.
1. In the **Assignments** section, assign the users or groups that your app verifies. Only users who are active and assigned to the app can be verified.
1. Click **Save**.

### Enable identity assurance on the app

Enable the identity assurance grant type on the app integration that you just created. The grant type requires some other settings, and Okta doesn't save the change until they're in place.

1. In the Admin Console, go to **Applications and Resources** > **Applications**, and then select your OIDC app integration.
1. Configure client authentication and PKCE for your app type:
   - **Web apps and native apps:**
     1. In the **Client Credentials** panel, click **Edit**.
     1. Set **Client authentication**. Web apps must use **Public key / Private key**. Native apps can use **Public key / Private key** or **None**.
     1. Turn on **Require PKCE as additional verification**.
     1. If you chose **Public key / Private key**, add the app's public key in the **Public Keys** section. Okta uses it to verify the signatures on your request object and client assertion.
     1. Click **Save**.
   - **SPAs:** You can't edit the **Client Credentials** panel for a SPA. Client authentication is already set to **None** and PKCE is already turned on, so there's nothing more to configure.
1. On the **General** tab, in the **General Settings** panel, click **Edit**.
1. In the **Grant type** section, select **Identity assurance**.
1. Click **Save**.

> **Note:** The authorization code grant type is required unless **Identity assurance** is selected. An app that you use only for on-demand identity verification doesn't need the authorization code grant type. Your app can still enable both if it also signs users in.

### Find the IDV integration ID

Your app identifies the IDV vendor by its integration ID, which is the ID of the IDV vendor's identity provider. Any app that has the identity assurance grant type can use any active IDV vendor in the org.

To find the IDV integration ID, go to **Security** > **Identity Providers**, expand the IDV vendor's entry, and copy the **IdP ID** value. You use it when you send the request.

---

## Request identity verification

The flow is the standard OAuth 2.0 authorization code flow with PKCE, with three additions:

- The `acr_values` and `idv_integration_id` parameters
- The user to verify, which you identify in `login_hint`
- A custom grant type at `/token`

Before you start, gather the following:

- The app's client ID
- The IDV integration ID
- The Okta user ID or username of the user that you intend to verify
- For apps that use **Public key / Private key** client authentication, the app's private key and the ID (`kid`) of its public key

### Choose how your app authenticates

Every app follows the same five stages. The differences are how the app builds the request that sends the user to Okta and how it authenticates when it exchanges the code. Both depend on the app's **Client authentication** setting.

| | **Public key / Private key** (`private_key_jwt`) | **None** |
| --- | --- | --- |
| Send the request | Use a JWT-secured authorization request (JAR). Sign the parameters with the app's private key into a request object, and send only `client_id` and `request`. | Send the parameters as plain query parameters |
| Authenticate at `/token` | Send a client assertion that you sign with the app's private key | Send `client_id` |

Both kinds of app use PKCE. Everything else is identical.

### Send the user to Okta

Generate a PKCE code verifier and code challenge. See [Create the Proof Key for Code Exchange](/docs/guides/implement-grant-type/authcodepkce/main/#create-the-proof-key-for-code-exchange). Also generate a `state` value and a `nonce` value as random strings that are hard to guess. Store all of these values for the user's session. Then redirect the user's browser to `/oauth2/v1/authorize` with the following parameters.

| Parameter | Value |
| --- | --- |
| `client_id` | The app's client ID |
| `response_type` | `code` |
| `scope` | `openid` |
| `acr_values` | `urn:okta:identity-assurance:idv` |
| `idv_integration_id` | The IDV integration ID |
| `login_hint` | The Okta user ID or username of the user to verify |
| `redirect_uri` | One of the app's sign-in redirect URIs. The value must match the registered URI exactly. |
| `state` | A random value that you check when you receive the code |
| `nonce` | A random value that you check when you validate the result |
| `code_challenge` | The PKCE code challenge |
| `code_challenge_method` | `S256` |
| `response_mode` | Optional. `query` (default) or `form_post`. |

Okta accepts only these parameters, each at most once. The `login_hint` value must identify exactly one active user who is assigned to the app.

For the full request and response details, see the [`/authorize`](https://developer.okta.com/docs/api/openapi/okta-oauth/oauth/tag/OrgAS/#tag/OrgAS/operation/authorize) and [`/token`](https://developer.okta.com/docs/api/openapi/okta-oauth/oauth/tag/OrgAS/#tag/OrgAS/operation/token) API reference.

#### If the app uses None

Send the parameters in the query string. For example, this request asks Okta to verify a user and return the code to the app's callback:

```http
GET https://{yourOktaDomain}/oauth2/v1/authorize?client_id={clientId}&response_type=code&scope=openid
  &acr_values=urn:okta:identity-assurance:idv&idv_integration_id={idvIntegrationId}
  &login_hint={userIdOrUsername}&redirect_uri={redirectUri}&state={state}&nonce={nonce}
  &code_challenge={codeChallenge}&code_challenge_method=S256
```

Replace each placeholder value (in braces) with your own. Redirect the user's browser to this URL. The user must finish the verification in the same browser that started it, so don't send this request from your backend. To test the request, paste the URL into the address bar of a browser as one line.

#### If the app uses Public key / Private key

Use a JWT-secured authorization request (JAR, [RFC 9101](https://www.rfc-editor.org/rfc/rfc9101)). Put the parameters in a JSON Web Token (JWT) request object, and sign it with the app's private key. Okta checks the signature against the public key that you registered on the app. Nobody can start a verification for your app or change its parameters without your private key.

The request object takes these claims in addition to the parameters in the previous table:

| Claim | Value |
| --- | --- |
| `iss` | Required. The app's client ID |
| `aud` | Required. Your org's issuer URL, `https://{yourOktaDomain}` |
| `exp` | Recommended. An expiry time that's no more than one hour in the future |
| `iat` | Optional. The current time, in seconds since the epoch |
| `jti` | Recommended. A unique ID. Okta rejects a request object whose `jti` it has already seen. |

Sign the request object with a key from the app's JSON Web Key Set (JWKS), and put that key's ID in the `kid` header. For example, this is the payload of a request object:

```json
{
  "iss": "{clientId}",
  "aud": "https://{yourOktaDomain}",
  "iat": 1767225600,
  "exp": 1767225660,
  "jti": "{uniqueId}",
  "client_id": "{clientId}",
  "response_type": "code",
  "scope": "openid",
  "acr_values": "urn:okta:identity-assurance:idv",
  "idv_integration_id": "{idvIntegrationId}",
  "login_hint": "{userIdOrUsername}",
  "redirect_uri": "https://bank.example.com/verify/callback",
  "state": "{state}",
  "nonce": "{nonce}",
  "code_challenge": "{codeChallenge}",
  "code_challenge_method": "S256"
}
```

Send only `client_id` and the signed request object in the query string. Okta rejects the request if you send any other parameter in the query string. For example:

```http
GET https://{yourOktaDomain}/oauth2/v1/authorize?client_id={clientId}&request={signedRequestObject}
```

Redirect the user's browser to this URL. Don't send it from your backend.

### The user verifies with the vendor

Okta sends the user to the IDV vendor. The user has 10 minutes to finish on the same device and browser that they started on.

### Receive the code

When the user finishes, Okta redirects the browser to your `redirect_uri` with a code and your `state` value. For example:

```http
GET https://bank.example.com/verify/callback?code={code}&state={state}
```

With `response_mode=form_post`, Okta sends `code` and `state` in a POST body to `redirect_uri` instead.

Check that `state` matches the value that you stored when you sent the user to Okta. You can use the code once, and it expires after 5 minutes.

If the request failed, Okta sends `error` instead of `code`. See [Handle outcomes](#handle-outcomes).

### Exchange the code for the verification result

Send the code to `/oauth2/v1/token` with the identity assurance grant type, the same `redirect_uri` that you used when you sent the user to Okta, and the PKCE code verifier.

#### If the app uses None

Send `client_id` to identify the app. For example:

```bash
curl -i -X POST "https://{yourOktaDomain}/oauth2/v1/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "grant_type=urn:okta:params:oauth:grant-type:identity-assurance" \
  --data-urlencode "code={code}" \
  --data-urlencode "redirect_uri={redirectUri}" \
  --data-urlencode "code_verifier={codeVerifier}" \
  --data-urlencode "client_id={clientId}"
```

#### If the app uses Public key / Private key

Send this request from your backend. Authenticate with a client assertion, which is a JWT that you sign with the app's private key ([RFC 7523](https://www.rfc-editor.org/rfc/rfc7523)). This is a different JWT from the request object that you sent with the authorization request. Create a new one for each `/token` request, with these claims:

| Claim | Value |
| --- | --- |
| `iss` | Required. The app's client ID |
| `sub` | Required. The app's client ID |
| `aud` | Required. The token endpoint URL, `https://{yourOktaDomain}/oauth2/v1/token` |
| `exp` | Required. An expiry time that's no more than one hour in the future |
| `iat` | Optional. The current time, in seconds since the epoch |
| `jti` | Recommended. A unique ID. Okta rejects a client assertion whose `jti` it has already seen. |

Sign it with a key from the app's JWKS, and put that key's ID in the `kid` header. For example, this is the payload of a client assertion:

```json
{
  "iss": "{clientId}",
  "sub": "{clientId}",
  "aud": "https://{yourOktaDomain}/oauth2/v1/token",
  "iat": 1767225900,
  "exp": 1767226200,
  "jti": "{uniqueId}"
}
```

Sign the payload by following [Build a JWT for client authentication](/docs/guides/build-self-signed-jwt/main/). Then send the signed client assertion as `client_assertion` in the `/token` request. For example:

```bash
curl -i -X POST "https://{yourOktaDomain}/oauth2/v1/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "grant_type=urn:okta:params:oauth:grant-type:identity-assurance" \
  --data-urlencode "code={code}" \
  --data-urlencode "redirect_uri={redirectUri}" \
  --data-urlencode "code_verifier={codeVerifier}" \
  --data-urlencode "client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer" \
  --data-urlencode "client_assertion={signedClientAssertion}"
```

If your app has DPoP-bound access tokens enabled, include a valid DPoP proof, as you do for every other grant type. Okta requires it even though this request doesn't issue an access token. See [Configure OAuth 2.0 Demonstrating Proof-of-Possession](/docs/guides/dpop/nonoktaresourceserver/main/).

#### The response

For both kinds of app, Okta returns the verification result as an ID token in the `access_token` field. For example:

```json
{
  "access_token": "eyJraWQi...",
  "issued_token_type": "urn:ietf:params:oauth:token-type:id_token",
  "token_type": "N_A",
  "expires_in": 3600
}
```

The ID token isn't an access token, so don't use it as a bearer token. It expires after 1 hour.

### Validate the result and decide

Validate the ID token like any Okta ID token. Check its signature against `https://{yourOktaDomain}/oauth2/v1/keys`, and check `iss`, `aud`, and `exp`. If the app has ID token encryption configured, decrypt the token first. See [Validate ID tokens](/docs/guides/validate-id-tokens/main/).

Then check that:

- `acr` is `urn:okta:identity-assurance:idv`.
- `nonce` matches the value that you stored when you sent the user to Okta.
- `sub` is the user that you asked to verify. `sub` is the user's Okta ID, or a pairwise ID if the app uses pairwise subject identifiers.

If the token contains `verified_claims`, the user is verified. If it doesn't, the user isn't verified. For example, these are the claims of a result for a verified user:

```json
{
  "sub": "00u1a2b3c4d5e6f7g8h9",
  "acr": "urn:okta:identity-assurance:idv",
  "idv_integration_id": "0oa9z8y7x6w5v4u3t2s1",
  "nonce": "{nonce}",
  "verified_claims": {
    "verification": {
      "assurance_level": "VERIFIED",
      "time": "2026-01-01T00:04:50Z",
      "trust_framework": "IDV-DELEGATED",
      "verification_process": "inq_ABC123"
    }
  }
}
```

When the user isn't verified, the result has no `verified_claims`. Instead, it has a top-level `"assurance_level": "FAILED"` claim. If the vendor returns a reference for the session, it also has `verification_process`. For example, these are the claims of a result for a user who isn't verified:

```json
{
  "sub": "00u1a2b3c4d5e6f7g8h9",
  "acr": "urn:okta:identity-assurance:idv",
  "idv_integration_id": "0oa9z8y7x6w5v4u3t2s1",
  "nonce": "{nonce}",
  "assurance_level": "FAILED",
  "verification_process": "inq_DEF456"
}
```

`verification_process` is the vendor's reference for the session. Okta omits it from either result if the vendor doesn't provide one.

> **Important:** A verification result isn't proof of sign-in. Don't accept it in place of a sign-in token. Okta also rejects it wherever Okta accepts an ID token as proof of sign-in, such as the `id_token_hint` parameter at `/logout`.

---

## Handle outcomes

| What happens | What the app gets | What to do |
| --- | --- | --- |
| The vendor verifies the user | A result with `verified_claims` | Continue |
| The vendor doesn't verify the user | A result without `verified_claims`. This isn't an error. | Apply your own policy, such as letting the user retry or sending the user to manual review |
| The request failed | An `error` on the `redirect_uri` instead of a code. The value is `access_denied` if the vendor reports an error, `invalid_request` if the request or app configuration is invalid, or `server_error` otherwise. | For `invalid_request`, check the System Log. Otherwise, let the user retry. |
| The user never returns to the app | Nothing. Okta can't safely send the user back, so it shows the user an error page and never calls the `redirect_uri`. This happens when the user takes longer than 10 minutes, finishes on a different device or browser than the one they started on, or abandons the vendor flow. | Don't wait indefinitely. Treat a verification that hasn't returned after 10 minutes as failed, and let the user start again. |
| The `/token` request failed | An OAuth 2.0 error. The error is usually `invalid_grant`, for example when the code expires, you already used the code, or the user is no longer assigned to the app. | Start again by sending the user to Okta |

For `/token` failures, `invalid_request` means the request itself was wrong, such as a missing `code` or `code_verifier`, an unsupported client authentication method, or a request to a custom authorization server. `invalid_client` (HTTP 401) means that a web app or an app that uses **Public key / Private key** didn't authenticate with `client_assertion`.

---

## Troubleshoot your integration

When a request fails, your app usually sees a generic error. This is intentional, so that the response doesn't reveal details about your users or configuration. Okta records the specific reason in the System Log.

| Where it failed | System Log event | Where to find the reason |
| --- | --- | --- |
| Okta rejects the request | `app.oauth2.authorize` | `outcome.reason`. For most failures, also `debugContext.debugData.errorDescription`. |
| The verification with the vendor | `user.identity_verification` | `outcome.result`. A user who isn't verified shows `DENY` with the reason `CLAIMS_NOT_VERIFIED`. |
| The `/token` request | `app.oauth2.token.grant` | `outcome.reason` |

Okta also logs each successful step:

1. `user.identity_verification.start`: Okta sends the user to the vendor.
1. `user.identity_verification`: The vendor returns a result.
1. `app.oauth2.authorize.code`: Okta sends the code to the app.
1. `app.oauth2.token.grant.id_token`: The app retrieves the result.

To correlate the events for one verification, use the `idvReferenceId` value that appears in both `user.identity_verification.start` and `user.identity_verification`.

### Common causes of a rejected request

The `outcome.reason` value names the cause of the failure. These are the most common causes.

| `outcome.reason` | Cause and fix |
| --- | --- |
| `identity_assurance_feature_not_enabled` | The feature isn't enabled for the org. Turn it on in the Admin Console. |
| `identity_assurance_grant_type_not_enabled` | The app doesn't have the identity assurance grant type. Enable it on the app. |
| `identity_assurance_app_type_not_supported` | The app isn't a web, SPA, or native app. Service apps aren't supported. |
| `identity_assurance_client_not_active` | The app is inactive. Activate it. |
| `identity_assurance_unsupported_token_endpoint_auth_method` | The app's client authentication method isn't allowed for its app type. Use **Public key / Private key** for web apps, **None** for SPAs, and either for native apps. |
| `identity_assurance_missing_jar` | An app that uses **Public key / Private key** sent parameters in the query string. Send a signed request object. |
| `identity_assurance_disallowed_parameter`, `identity_assurance_duplicate_parameter`, `identity_assurance_disallowed_jar_claim` | The request included a parameter or claim that isn't allowed, or sent a parameter more than once. |
| `identity_assurance_missing_login_hint`, `identity_assurance_missing_idv_integration_id`, `identity_assurance_missing_state`, `identity_assurance_missing_nonce` | A required parameter is missing. |
| `identity_assurance_missing_pkce_challenge`, `identity_assurance_unsupported_pkce_method`, `identity_assurance_invalid_pkce_challenge` | The PKCE challenge is missing or invalid. Use `code_challenge_method=S256`. |
| `identity_assurance_unsupported_response_type`, `identity_assurance_unsupported_scope`, `identity_assurance_unsupported_acr_values`, `identity_assurance_unsupported_response_mode` | A parameter has a value that isn't allowed. Use `response_type=code`, `scope=openid`, `acr_values=urn:okta:identity-assurance:idv`, and `response_mode=query` or `form_post`. |
| `identity_assurance_custom_auth_server_not_supported` | The request went to a custom authorization server endpoint. Use the org authorization server. |
| `identity_assurance_user_not_found`, `identity_assurance_user_not_assigned` | The `login_hint` value doesn't identify exactly one active user, or the user isn't assigned to the app. |
| `identity_assurance_idv_integration_not_found`, `identity_assurance_idv_integration_inactive`, `identity_assurance_idv_integration_not_supported` | The IDV integration ID doesn't identify an active, supported IDV vendor in the org. |
| `identity_assurance_code_redemption_failed`, `identity_assurance_user_not_active_or_assigned`, `identity_assurance_result_not_found` | At `/token`, the code is unknown, expired, already used, or doesn't match the request, the user is no longer active or assigned, or the result has expired. Start again by sending the user to Okta. |

---

## Next steps

- [Validate ID tokens](/docs/guides/validate-id-tokens/main/)
- [Build a JWT for client authentication](/docs/guides/build-self-signed-jwt/main/)
- [Integrate Okta with identity verification vendors](/docs/guides/idv-integration/main/)
- [Add an identity verification vendor as an identity provider](https://help.okta.com/oie/en-us/content/topics/security/idp-idv.htm)
