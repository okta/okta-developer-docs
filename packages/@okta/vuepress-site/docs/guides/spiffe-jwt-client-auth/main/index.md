---
title: Authenticate a client with a SPIFFE SVID
excerpt: Configure an OAuth 2.0 client so that a workload authenticates to Okta with its SPIFFE JWT-SVID or X.509-SVID instead of a client secret or private key.
layout: Guides
---

<ApiLifecycle access="ie" />

Configure an OAuth 2.0 client so that a workload, such as a back-end service, a scheduled job, or an AI agent, authenticates to Okta with a SPIFFE Verifiable Identity Document (SVID) from its SPIFFE deployment. The SVID is either a JWT-SVID or an X.509-SVID. You don't create, store, or rotate a client secret or a private key in Okta.

---

#### Learning outcomes

- Understand how Okta uses a SPIFFE JWT-SVID or X.509-SVID to authenticate an OAuth 2.0 client.
- Register a SPIFFE trust domain in your org.
- Configure an app integration or a Client ID Metadata Document (CIMD) client to authenticate with `spiffe_jwt` or `spiffe_x509`.
- Request a token with a JWT-SVID or an X.509-SVID.

#### What you need

- A SPIFFE implementation, such as SPIRE, that issues JWT-SVIDs or X.509-SVIDs to your workloads. See [SPIRE](https://spiffe.io/docs/latest/spire-about/).
- The SPIFFE ID of each workload that authenticates to Okta. See [SPIFFE ID specification](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE-ID.md).
- The trust domain of those SPIFFE IDs and the HTTPS URL of its bundle endpoint. Okta must be able to reach the endpoint. See [SPIFFE Trust Domain and Bundle](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE_Trust_Domain_and_Bundle.md).
  - For `spiffe_jwt`, the bundle must include JWT-SVID signing keys.
  - For `spiffe_x509`, it must include the X.509 authorities that issue your X.509-SVIDs.
- An org with SPIFFE JWT-SVID client authentication enabled. To use `spiffe_x509`, the org also needs SPIFFE X.509-SVID client authentication enabled.
- For `spiffe_x509`, an HTTP client that can present the X.509-SVID and its private key as the client certificate in the TLS handshake.
- A super or API access management admin role to manage trust domains. An org admin or read-only admin role can view trust domains but can't manage them.
- A scoped OAuth 2.0 [access token](/docs/guides/implement-oauth-for-okta/) with the `okta.spiffe.manage` and `okta.apps.manage` scopes.
- An authorization server that issues tokens to the client. See [Create an authorization server](/docs/guides/customize-authz-server/).
- For a CIMD client, an org with CIMD enabled and a CIMD URL that you host. See [Register apps with a Client ID Metadata Document (CIMD)](/docs/guides/app-cimd-registration/).

---

## Overview

This guide explains how to use SPIFFE SVIDs for client authentication with Okta. To follow the steps, you must already run SPIFFE and use Okta to protect APIs or AI agents. The guide doesn't explain how to set up SPIRE or another SPIFFE implementation.

### Key terms

This guide uses the following terms. SPIFFE terms come from the [SPIFFE standards](https://github.com/spiffe/spiffe/tree/main/standards) and Okta doesn't define them.

| Term | Description |
| --- | --- |
| SPIFFE | Secure Production Identity Framework For Everyone. A set of open-source standards for identifying software systems. |
| SPIRE | SPIFFE Runtime Environment. An implementation of the SPIFFE standards that issues identities to workloads. Other SPIFFE implementations exist, such as Istio, Consul, and cert-manager. |
| Workload | A piece of software that runs for a specific purpose, such as a back-end service, a scheduled job, or an AI agent. In this guide, a workload is also the OAuth 2.0 client that authenticates to Okta. |
| SPIFFE ID | A URI that identifies a workload, in the format `spiffe://{trustDomain}/{workloadPath}`. For example, `spiffe://example.org/payments-service`. |
| Trust domain | The identity namespace that one SPIFFE implementation controls. It's the part of a SPIFFE ID after `spiffe://` and before the next `/`. In Okta, you register each trust domain with the URL of its bundle endpoint. |
| SVID | SPIFFE Verifiable Identity Document. The document that a workload uses to prove its SPIFFE ID. An SVID is either an X.509 certificate or a JWT. Okta supports both for client authentication. |
| JWT-SVID | An SVID in JSON Web Token format. The `sub` claim holds the SPIFFE ID of the workload. Okta supports JWT-SVIDs for client authentication. |
| X.509-SVID | An SVID in X.509 certificate format. The URI subject alternative name (SAN) holds the SPIFFE ID of the workload. The workload presents it as its client certificate. |
| Bundle | The object that contains a trust domain's cryptographic keys, and is also called a trust bundle. Okta uses the keys that are marked for JWT-SVIDs to verify JWT-SVID signatures, and the keys that are marked for X.509-SVIDs to verify certificates. |
| Bundle endpoint | The HTTPS URL where a trust domain publishes its bundle. Okta retrieves the keys from this URL and caches them, so you don't upload keys to Okta. |
| Mutual TLS (mTLS) | A TLS connection in which the client also presents a certificate. A client that uses `spiffe_x509` presents its X.509-SVID this way, to the mTLS token endpoint of the authorization server. |

### SPIFFE values that Okta needs

Okta doesn't issue, store, or manage workload identities. It verifies the SVID that your SPIFFE implementation issues, and then applies your authorization server's access policy, as it does for any other client. With `spiffe_jwt`, the JWT-SVID replaces a client secret or a `private_key_jwt` assertion. With `spiffe_x509`, the X.509-SVID replaces them. The `spiffe_jwt` and `spiffe_x509` methods are based on [OAuth SPIFFE Client Authentication](https://datatracker.ietf.org/doc/draft-ietf-oauth-spiffe-client-auth/) (IETF Internet-Draft).

You bring three values from your SPIFFE implementation to Okta.

| SPIFFE value | Where it comes from | Where you use it in Okta |
| --- | --- | --- |
| Trust domain and bundle endpoint URL | Your SPIFFE implementation. The bundle endpoint publishes the public keys that verify the trust domain's SVIDs. | The trust domain registration. Okta retrieves the keys itself, so you don't register or upload keys. |
| SPIFFE ID, such as `spiffe://example.org/payments-service` | Your SPIFFE implementation assigns it to the workload. | The `spiffe_id` of the client |
| JWT-SVID or X.509-SVID | The workload requests it from your SPIFFE implementation. | For `spiffe_jwt`, the `client_assertion` in the token request. For `spiffe_x509`, the client certificate in the TLS handshake. |

### How Okta authenticates a client with an SVID

How Okta authenticates a client depends on the type of SVID.

#### JWT-SVID client authentication

When you use a JWT-SVID for client authentication, the process works in the following way.

1. The workload requests a JWT-SVID from your SPIFFE implementation, with the issuer of your authorization server as the audience. It sends the JWT-SVID and its client ID to the token endpoint of your authorization server.
1. Okta confirms that the JWT-SVID hasn't expired, that the `aud` claim is the issuer of the authorization server, and that the `sub` claim is the SPIFFE ID that you registered for the client.
1. Okta retrieves the signing keys from the bundle endpoint that you registered for the trust domain, and verifies the signature.
1. Okta authenticates the client and issues a token according to your access policy.

#### X.509-SVID client authentication

When you use an X.509-SVID for client authentication, the process works in the following way.

1. The workload requests an X.509-SVID and its private key from your SPIFFE implementation. It sends a token request to the mTLS token endpoint of your authorization server, presents the X.509-SVID as its client certificate, and includes its client ID in the request.
1. Okta confirms that the certificate is currently valid and has one URI SAN that holds the SPIFFE ID that you registered for the client.
1. Okta retrieves the X.509 authorities from the bundle endpoint that you registered for the trust domain, and confirms that one of them issued the certificate.
1. Okta authenticates the client and issues a token according to your access policy.

Okta evaluates only the certificate that the workload presents. Okta doesn't support intermediate CA certificates, so the bundle must include the CA that issued the certificate directly.

### Supported clients and limits

You can use `spiffe_jwt` or `spiffe_x509` with OpenID Connect (OIDC) web, native, and service apps that you create as app integrations, and with CIMD clients. You can also use either method with AI agents. To add an AI agent with a SPIFFE credential in the Admin Console, see [Add AI agents manually](https://help.okta.com/okta_help.htm?type=oie&id=ai-agent-add-manually). To register an AI agent as a CIMD client, see [Register AI agents with a CIMD](/docs/guides/ai-agent-cimd-registration/).

You can't use `spiffe_jwt` or `spiffe_x509` with single-page apps (SPAs) or with apps from the Okta Integration Network (OIN). Each client has one SPIFFE ID. Okta enforces that a SPIFFE ID belongs to only one app integration in your org, but it doesn't check CIMD clients. The `spiffe_jwt` method works with the org authorization server and with custom authorization servers.

The `spiffe_x509` method supports the authorization code and client credentials grant types. You can't use it with the implicit or password grant types, or with DPoP-bound access tokens. The access tokens that Okta issues aren't bound to the certificate.

## Configure client authentication with an SVID

1. [Register the trust domain](#register-the-trust-domain) so that Okta can find the keys that verify SVIDs.
1. Configure the client with its SPIFFE ID, either as [an app integration](#configure-an-app-integration) or as [a CIMD client](#configure-a-cimd-client). For a CIMD client, the app owner adds the SPIFFE ID to the CIMD document.
1. Get an SVID for the workload from your SPIFFE implementation. See [Get a JWT-SVID](#get-a-jwt-svid) or [Get an X.509-SVID](#get-an-x-509-svid).
1. [Request a token](#request-a-token) with the SVID.
1. [Manage trust domains](#manage-trust-domains) to update or remove a registration.

### Register the trust domain

Register the trust domain of the SPIFFE IDs that your workloads use. The registration tells Okta where to get the keys that verify SVIDs from that trust domain. If your workloads use SPIFFE IDs in more than one trust domain, register each of those trust domains.

Complete this task before you configure any client. Okta rejects a client configuration, and token requests from a CIMD client, when the trust domain of the SPIFFE ID isn't registered.

1. Find the trust domain of your workloads' SPIFFE IDs and the HTTPS URL of its bundle endpoint. Both come from your SPIFFE implementation. For `spiffe://example.org/payments-service`, the trust domain is `example.org`.
1. Send a `POST` request to the [Create a SPIFFE trust domain registration](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/spiffetrustdomainregistration/other/createspiffetrustdomainregistration) endpoint to register the trust domain.
   1. Set `trustDomain` to the trust domain and `bundleUrl` to the HTTPS URL of the bundle endpoint.
   1. Save the `id` from the response. You need it to update or delete the registration.
   [[style="list-style-type:lower-alpha"]]

   ```bash
   curl -i -X POST \
     'https://{yourOktaDomain}/spiffe/api/v1/trust-domains' \
     -H 'Authorization: Bearer {yourOktaAccessToken}' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/json' \
     -d '{
       "trustDomain": "example.org",
       "bundleUrl": "https://bundle.example.com/spiffe/bundle.json"
     }'
   ```

You can also register a trust domain in the Admin Console. See [Add SPIFFE trust domains](https://help.okta.com/okta_help.htm?type=oie&id=security-idp-add-spiffe-trust-domains).

Note the following rules about how registration of a trust domain works:

- The `bundleUrl` must use HTTPS and can't contain a wildcard or credentials. Okta checks that it's a valid URL, but it doesn't request the URL when you register the trust domain. Confirm that the URL returns your trust domain's bundle before you register it. A wrong URL shows up later as a failed token request.
- Each trust domain can have one registration, and you can't change `trustDomain` after you create it. An org can have up to 100 registrations. A duplicate or a request over the limit returns a `409 Conflict` error.

### Configure the client

Configure the client so that Okta can match an SVID to it. For a JWT-SVID, Okta matches the `sub` claim to the SPIFFE ID of the client. For an X.509-SVID, Okta matches the URI SAN of the certificate to the SPIFFE ID of the client.

- Use an app integration if you manage the client's configuration in your org.
- Use a CIMD client if the app owner publishes the client's configuration at a URL.

#### Configure an app integration

In this scenario, you create or update the app integration for the workload.

1. Send a `POST` request to the [Create an application](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/application/other/createapplication) endpoint to create the app integration for the workload. To update an existing app integration instead, send a `PUT` request to the [Replace an application](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Application/#tag/Application/operation/replaceApplication) endpoint with the full app object.
1. Set the properties in the request body.
   1. Set `credentials.oauthClient.token_endpoint_auth_method` to `spiffe_jwt` or `spiffe_x509`.
   [[style="list-style-type:lower-alpha"]]
   1. Set `settings.oauthClient.spiffe_id` to the SPIFFE ID of the workload. You must set both this property and `token_endpoint_auth_method`, and the trust domain of the SPIFFE ID must already be registered.
   1. For a web app, set `settings.oauthClient.redirect_uris`.
   1. For a service app, set `application_type` to `service`, `grant_types` to `["client_credentials"]`, and `response_types` to `["token"]` in `settings.oauthClient`, and omit `redirect_uris`.

   The following request creates a web app that uses `spiffe_jwt`.

   ```bash
   curl -i -X POST \
     'https://{yourOktaDomain}/api/v1/apps' \
     -H 'Authorization: Bearer {yourOktaAccessToken}' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/json' \
     -d '{
       "name": "oidc_client",
       "label": "Payments service",
       "signOnMode": "OPENID_CONNECT",
       "credentials": {
         "oauthClient": {
           "token_endpoint_auth_method": "spiffe_jwt"
         }
       },
       "settings": {
         "oauthClient": {
           "application_type": "web",
           "grant_types": ["authorization_code"],
           "response_types": ["code"],
           "redirect_uris": ["https://example.com/oauth2/callback"],
           "spiffe_id": "spiffe://example.org/payments-service"
         }
       }
     }'
   ```

   The following request creates a service app that uses `spiffe_x509`.

   ```bash
   curl -i -X POST \
     'https://{yourOktaDomain}/api/v1/apps' \
     -H 'Authorization: Bearer {yourOktaAccessToken}' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/json' \
     -d '{
       "name": "oidc_client",
       "label": "Payments service",
       "signOnMode": "OPENID_CONNECT",
       "credentials": {
         "oauthClient": {
           "token_endpoint_auth_method": "spiffe_x509"
         }
       },
       "settings": {
         "oauthClient": {
           "application_type": "service",
           "grant_types": ["client_credentials"],
           "response_types": ["token"],
           "spiffe_id": "spiffe://example.org/payments-service"
         }
       }
     }'
   ```

1. Save the `client_id` from the response. The workload sends it with every token request.

You can also set the authentication method and SPIFFE ID in the Admin Console. See [Add a SPIFFE credential for client authentication](https://help.okta.com/okta_help.htm?type=oie&id=oauth-client-cred).

Note the following rules about how updating an app integration works:

- The `spiffe_id` must be a valid SPIFFE ID, can't contain a wildcard, and can't belong to another app integration in your org.
- For `spiffe_x509`, the `spiffe_id` must include a path, such as `spiffe://example.org/payments-service`. Okta rejects a SPIFFE ID that has only a trust domain, such as `spiffe://example.org`. The path is optional for `spiffe_jwt`.
- Single-page apps and the implicit and password grant types aren't supported with `spiffe_jwt` or `spiffe_x509`.
- You can't turn on DPoP-bound access tokens (`dpop_bound_access_tokens`) for an app integration that uses `spiffe_x509`.
- Okta removes the `spiffe_id` if you change the authentication method or delete the app integration.
- If the authentication method isn't enabled for your org, Okta rejects the request.

#### Configure a CIMD client

For a CIMD client, you register the CIMD URL in your org, and the app owner, who hosts the CIMD document, adds the SPIFFE ID to it.

1. Register the CIMD URL as an app integration, or convert an existing app integration to use the CIMD URL. See [Add a CIMD client to an app integration](/docs/guides/app-cimd-registration/#add-a-cimd-client-to-an-app-integration).
1. Ask the app owner to set `token_endpoint_auth_method` to `spiffe_jwt` or `spiffe_x509` in the CIMD document and to add the `spiffe_id` of the workload. The app owner can also add `spiffe_bundle_endpoint`.

   ```json
   {
     "client_id": "https://partner.example.com/.well-known/cimd/payments-service.json",
     "client_name": "Payments service",
     "redirect_uris": ["https://partner.example.com/callback"],
     "grant_types": ["authorization_code"],
     "token_endpoint_auth_method": "spiffe_jwt",
     "spiffe_id": "spiffe://example.org/payments-service",
     "spiffe_bundle_endpoint": "https://bundle.example.com/spiffe/bundle.json"
   }
   ```

For `spiffe_x509`, the document is the same except that `token_endpoint_auth_method` is `spiffe_x509`.

Note the following rules about how updating a CIMD client works:

- Register the trust domain in your org first, even if the document includes `spiffe_bundle_endpoint`.
- If the document includes `spiffe_bundle_endpoint`, it must match the `bundleUrl` that you registered, or Okta rejects the request. If the document omits it, Okta uses the registered `bundleUrl`.
- The document doesn't need `jwks` or `jwks_uri`. This is because Okta gets the signing keys or the X.509 authorities from the trust domain.
- Okta doesn't check that a SPIFFE ID is unique across CIMD clients.

### Get a JWT-SVID

Get a JWT-SVID for the workload from your SPIFFE implementation. The workload requests it through the [SPIFFE Workload API](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE_Workload_API.md). This section shows the request with the SPIRE agent command line. If you use a different SPIFFE implementation, use its Workload API.

1. Run the following command on the node where the workload runs to request a JWT-SVID. Set `-audience` to the issuer of the authorization server that receives the token request, and don't add other audiences. For the org authorization server, the audience is the issuer of your org, which is `https://{yourOktaDomain}` unless the client uses a custom domain issuer.

   ```bash
   spire-agent api fetch jwt \
     -audience https://{yourOktaDomain}/oauth2/{authorizationServerId} \
     -socketPath /tmp/spire-agent/public/api.sock
   ```

1. Save the JWT-SVID that the command prints. You send it as the `client_assertion` in the token request.
1. Verify the claims in the JWT-SVID before you send it to Okta. A JWT-SVID has three parts separated by periods, and the claims are in the second part.
   1. Decode the second part of the JWT-SVID. The following command uses `jq`. Replace `{jwtSvid}` with the JWT-SVID.
   [[style="list-style-type:lower-alpha"]]

      ```bash
      echo '{jwtSvid}' | cut -d. -f2 | tr '_-' '/+' | jq -R '@base64d | fromjson'
      ```

      The command prints the claims.

      ```json
      {
        "sub": "spiffe://example.org/payments-service",
        "aud": "https://{yourOktaDomain}/oauth2/{authorizationServerId}",
        "exp": 1767225900,
        "iat": 1767225600,
        "jti": "5f0c2a9e-3b7d-4c1e-9a62-8d4b1e7f0a33"
      }
      ```

      The `exp` claim is required. The `iat` and `jti` claims are optional. If the JWT-SVID includes a `jti`, Okta accepts it only once, so request a new JWT-SVID for each retry.

   1. Confirm that `sub` is the SPIFFE ID that you registered for the client.
   1. Confirm that `aud` is the issuer of the authorization server that receives the token request.
   1. Confirm that `exp` is in the future and no more than one hour from now.

If a claim doesn't match, request a new JWT-SVID with the correct audience, or correct the SPIFFE ID registered for the client. Request a new JWT-SVID before the current one expires.

After your SPIFFE implementation rotates its signing keys, Okta can reject a JWT-SVID that a new key signs until Okta refreshes its cached copy of the bundle.

### Get an X.509-SVID

Get an X.509-SVID and its private key for the workload from your SPIFFE implementation. The workload requests them through the [SPIFFE Workload API](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE_Workload_API.md). This section shows the request with the SPIRE agent command line. If you use a different SPIFFE implementation, use its Workload API.

1. Run the following command on the node where the workload runs to request an X.509-SVID. Set `-write` to a directory that exists and where the workload can store the files.

   ```bash
   spire-agent api fetch x509 \
     -write /tmp/svid \
     -socketPath /tmp/spire-agent/public/api.sock
   ```

1. Save the files that the command writes. The workload presents `svid.0.pem` and `svid.0.key` as its client certificate and private key in the token request. The command also writes the trust bundle to `bundle.0.pem`. You don't send it to Okta.
1. Verify the certificate before you send it to Okta.
   1. Print the URI SAN of the certificate. The following command uses `openssl`.
   [[style="list-style-type:lower-alpha"]]

      ```bash
      openssl x509 -in /tmp/svid/svid.0.pem -noout -ext subjectAltName
      ```

      The command prints the SPIFFE ID.

      ```text
      X509v3 Subject Alternative Name:
          URI:spiffe://example.org/payments-service
      ```

   1. Confirm that the output has one URI entry and that it's the SPIFFE ID that you registered for the client.
   1. Print the date when the certificate expires.

      ```bash
      openssl x509 -in /tmp/svid/svid.0.pem -noout -enddate
      ```

      The command prints the expiry date.

      ```text
      notAfter=Jan  1 12:05:00 2027 GMT
      ```

   1. Confirm that the date is in the future.

If the SPIFFE ID doesn't match, correct the SPIFFE ID registered for the client, or get an X.509-SVID for the right workload. Request a new X.509-SVID before the current one expires.

After your SPIFFE implementation rotates the CA keys of the trust domain, Okta can reject an X.509-SVID that the new CA issued until Okta refreshes its cached copy of the bundle.

### Request a token

At this point, you have an SVID and the `client_id` of the client.

Next, send the SVID to Okta in a token request. A JWT-SVID goes to the token endpoint of the authorization server as the client assertion. An X.509-SVID goes to the mTLS token endpoint as the client certificate. In both cases, the request must also include the `client_id`, even though the SVID identifies the workload. For an app integration, the `client_id` is the Okta-generated client ID. For a CIMD client, it's the CIMD URL.

The first two flows use a JWT-SVID. The last two flows use an X.509-SVID.

#### Request a token with a JWT-SVID in the authorization code flow

Your app completes these steps. The user signs in during the authorization request.

1. Start the authorization request from the app so that the user signs in and Okta returns an authorization code. See [Implement the authorization code flow](/docs/guides/implement-grant-type/authcode/main/). That guide's token request uses a client secret, so skip it and use the request in the next step.
1. Send a `POST` request to the [`/token` endpoint](https://developer.okta.com/docs/api/openapi/okta-oauth/oauth/tag/CustomAS/#tag/CustomAS/operation/tokenCustomAS) to exchange the code for tokens.
1. Set `client_assertion_type` to `urn:ietf:params:oauth:client-assertion-type:jwt-spiffe` and `client_assertion` to the JWT-SVID. If the app requires PKCE, also include the `code_verifier` parameter.

   ```bash
   curl -i -X POST \
     'https://{yourOktaDomain}/oauth2/{authorizationServerId}/v1/token' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/x-www-form-urlencoded' \
     --data-urlencode 'grant_type=authorization_code' \
     --data-urlencode 'code={authorizationCode}' \
     --data-urlencode 'redirect_uri=https://example.com/oauth2/callback' \
     --data-urlencode 'client_id={clientId}' \
     --data-urlencode 'client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-spiffe' \
     --data-urlencode 'client_assertion={jwtSvid}'
   ```

#### Request a token with a JWT-SVID in the client credentials flow

Use this flow when the workload acts on its own behalf and not for a user. AI agent CIMD clients can't use it. See [Register AI agents with a CIMD](/docs/guides/ai-agent-cimd-registration/).

1. Configure a service app as described in [Configure an app integration](#configure-an-app-integration), and confirm that a rule in the authorization server's access policy allows the `client_credentials` grant type. See [Configure an access policy](/docs/guides/configure-access-policy/).
1. Send a `POST` request to the [`/token` endpoint](https://developer.okta.com/docs/api/openapi/okta-oauth/oauth/tag/CustomAS/#tag/CustomAS/operation/tokenCustomAS) to get an access token. Okta returns the access token if the request succeeds.

   ```bash
   curl -i -X POST \
     'https://{yourOktaDomain}/oauth2/{authorizationServerId}/v1/token' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/x-www-form-urlencoded' \
     --data-urlencode 'grant_type=client_credentials' \
     --data-urlencode 'scope={scope}' \
     --data-urlencode 'client_id={clientId}' \
     --data-urlencode 'client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-spiffe' \
     --data-urlencode 'client_assertion={jwtSvid}'
   ```

Note the following rules about how a token request with a JWT-SVID works:

- Send only the JWT-SVID as the client credential, for a client that is set to `spiffe_jwt`. A request with a second credential, such as a client secret, or a client that uses another method returns an `invalid_request` error.
- Okta matches the scheme and trust domain of the `sub` claim without regard to case, but matches the path exactly.
- Okta accepts a JWT-SVID that has a `jti` claim only once. Request a new JWT-SVID for each retry.
- You can also use `spiffe_jwt` to authenticate on the introspection and revocation endpoints.
- The org authorization server accepts `spiffe_jwt` for service apps.

If authentication with a JWT-SVID fails, Okta returns an `invalid_client` error. Check the following causes:

| Cause | What to check |
| --- | --- |
| The `sub` claim doesn't match | Check that the SPIFFE ID registered for the client |
| The trust domain isn't registered | Check that the registration for the trust domain of the SPIFFE ID exists |
| Okta can't verify the signature | Check that the `bundleUrl` is reachable and that the bundle has a key for the JWT-SVID `kid` |
| The `aud` claim is wrong | Check that it's the only audience and is the issuer of the authorization server |
| The JWT-SVID has expired | Check that `exp` is in the future and no more than one hour away |

#### Request a token with an X.509-SVID in the authorization code flow

Your app completes these steps. The user signs in during the authorization request.

1. Start the authorization request from the app so that the user signs in and Okta returns an authorization code. See [Implement the authorization code flow](/docs/guides/implement-grant-type/authcode/main/). That guide's token request uses a client secret. Instead of using a client secret, use the request in step 3.
1. Get the mTLS token endpoint. Retrieve the metadata of the authorization server and read `mtls_endpoint_aliases.token_endpoint`. The following command gets the endpoint for a custom authorization server. It uses `jq` to print only that property and omit the quotes. Save the endpoint to use in the next step.

   ```bash
   curl -s 'https://{yourOktaDomain}/oauth2/{authorizationServerId}/.well-known/oauth-authorization-server' | jq -r '.mtls_endpoint_aliases.token_endpoint'
   ```

1. Send a `POST` request to the mTLS token endpoint to exchange the code for tokens. Present the X.509-SVID and its private key as the client certificate. If the app requires PKCE, also include the `code_verifier` parameter.

   ```bash
   curl -i -X POST \
     '{mtlsTokenEndpoint}' \
     --cert /tmp/svid/svid.0.pem \
     --key /tmp/svid/svid.0.key \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/x-www-form-urlencoded' \
     --data-urlencode 'grant_type=authorization_code' \
     --data-urlencode 'code={authorizationCode}' \
     --data-urlencode 'redirect_uri=https://example.com/oauth2/callback' \
     --data-urlencode 'client_id={clientId}'
   ```

#### Request a token with an X.509-SVID in the client credentials flow

Use this flow when the workload acts on its own behalf and not for a user. Okta authenticates the client from the certificate that the workload presents in the TLS handshake, so the request has no `client_assertion`.

1. Configure a service app with `spiffe_x509` as described in [Configure an app integration](#configure-an-app-integration). To request Okta scopes, grant the app consent to them and assign it an admin role. See [Implement OAuth for Okta with a service app](/docs/guides/implement-oauth-for-okta-serviceapp/).
1. Get the mTLS token endpoint. Retrieve the metadata of the authorization server and read `mtls_endpoint_aliases.token_endpoint`. The following command gets the endpoint for the org authorization server. It uses `jq` to print only that property and omit the quotes. Save the endpoint to use in the next step.

   ```bash
   curl -s 'https://{yourOktaDomain}/.well-known/oauth-authorization-server' | jq -r '.mtls_endpoint_aliases.token_endpoint'
   ```

1. Send a `POST` request to the mTLS token endpoint. Present the X.509-SVID and its private key as the client certificate. Okta returns the access token if the request succeeds.

   ```bash
   curl -i -X POST \
     '{mtlsTokenEndpoint}' \
     --cert /tmp/svid/svid.0.pem \
     --key /tmp/svid/svid.0.key \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/x-www-form-urlencoded' \
     --data-urlencode 'grant_type=client_credentials' \
     --data-urlencode 'scope={scope}' \
     --data-urlencode 'client_id={clientId}'
   ```

Note the following rules about how a token request with an X.509-SVID works:

- Send only the X.509-SVID as the client credential, for a client that is set to `spiffe_x509`. A request that also includes a client secret doesn't authenticate with the certificate.
- Send the request to the mTLS token endpoint. Okta ignores a certificate that arrives on any other host.
- Okta binds a refresh token to the X.509-SVID that the app presents when it exchanges the authorization code. To use the refresh token, present the same certificate. A request with a different certificate, such as a renewed X.509-SVID, returns an `invalid_grant` error.

If authentication fails, Okta returns an `invalid_client` error. When Okta rejects the certificate, the `error_description` is `The client certificate presented for mutual TLS authentication is invalid.` Check the following causes:

| Cause | What to check |
| --- | --- |
| The request has no `client_id` | Check that the request body includes the `client_id` of the client |
| The request didn't go to the mTLS token endpoint | Check that you sent the request to the endpoint in `mtls_endpoint_aliases.token_endpoint` |
| The URI SAN doesn't match | Check that the certificate has one URI SAN and that it's the SPIFFE ID registered for the client |
| The trust domain isn't registered | Check that the registration for the trust domain of the SPIFFE ID exists |
| Okta can't verify the certificate | Check that the `bundleUrl` is reachable and that the bundle has a key with `use` set to `x509-svid` and an `x5c` entry for the CA that issued the certificate. A bundle that has only JWT-SVID keys fails with this error. |
| The certificate isn't a valid X.509-SVID leaf certificate | Check that it isn't a CA certificate, that its key usage is critical and includes `digitalSignature` but not `keyCertSign` or `cRLSign`, and that any extended key usage includes both `serverAuth` and `clientAuth` |
| The certificate has expired | Check the validity dates of the certificate |

### Manage trust domains

A trust domain registration tells Okta where to get the keys that verify SVIDs from that trust domain. Keep the trust domain in sync with your SPIFFE setup. Update the registration if the URL of the bundle endpoint changes. Delete it if you stop using the trust domain, or to make room under the limit of 100 registrations per org.

The following tasks change the trust domain registration, but not the clients that use it. Each request needs the ID of the registration. To find it, send a `GET` request to the [List all SPIFFE trust domain registrations](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/spiffetrustdomainregistration/other/listspiffetrustdomainregistrations) endpoint with the query `search=trustDomain eq "example.org"`.

#### Update the bundle endpoint

Update the registration when your SPIFFE implementation serves the trust domain's bundle from a different URL. Until you update it, Okta keeps requesting the old URL. To change the bundle endpoint of a trust domain, send a `PUT` request to the [Replace a SPIFFE trust domain registration](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/spiffetrustdomainregistration/other/replacespiffetrustdomainregistration) endpoint. Include the new `bundleUrl` and the existing `trustDomain` in the request body. The request can't change the `trustDomain`. If a CIMD document includes `spiffe_bundle_endpoint`, it must match the new `bundleUrl`, so ask the app owner to update it.

```bash
curl -i -X PUT \
  'https://{yourOktaDomain}/spiffe/api/v1/trust-domains/{trustDomainRegistrationId}' \
  -H 'Authorization: Bearer {yourOktaAccessToken}' \
  -H 'Accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
    "trustDomain": "example.org",
    "bundleUrl": "https://bundle.example.com/spiffe/new-bundle.json"
  }'
```

#### Delete a trust domain

Delete the registration when you no longer use the trust domain, for example after you retire it or move its workloads to another trust domain. After you delete a trust domain, workloads in it can no longer authenticate with an SVID.

1. Find the app integrations and AI agents that use the trust domain.
   1. Send a `GET` request to the [List all applications](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/application/other/listapplications) endpoint with the query `filter=spiffeTrustDomainId eq "{trustDomainRegistrationId}"` and `includeNonDeleted=true`.
   [[style="list-style-type:lower-alpha"]]
   1. Send a `GET` request to the [List all AI agents](https://developer.okta.com/docs/api/secures-ai/openapi/secures-ai-workload-principals/secures-ai-workload-principals/agentregistration/listaiagents) endpoint with the query `spiffeTrustDomainId={trustDomainRegistrationId}`.
1. Stop using the trust domain in each app integration and AI agent that the requests return, whether it's active or inactive. For an app integration, change its authentication method, change its `spiffe_id` to a SPIFFE ID in another registered trust domain, or delete it. For an AI agent, change or delete it.
1. Send a `DELETE` request to the [Delete a SPIFFE trust domain registration](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/spiffetrustdomainregistration/other/deletespiffetrustdomainregistration) endpoint to delete the registration. A successful request returns `204 No Content`.

   ```bash
   curl -i -X DELETE \
     'https://{yourOktaDomain}/spiffe/api/v1/trust-domains/{trustDomainRegistrationId}' \
     -H 'Authorization: Bearer {yourOktaAccessToken}'
   ```

Note the following rules about deleting trust domains:

- The request returns a `409 Conflict` error while an app integration or AI agent, active or inactive, still has a SPIFFE ID in that trust domain.
- Okta doesn't count CIMD clients in that check, and the `spiffeTrustDomainId` filter doesn't return them. If you delete a trust domain that only CIMD clients use, the request succeeds and their token requests fail until you register the trust domain again.

## See also

- [Client authentication methods](https://developer.okta.com/docs/api/openapi/okta-oauth/guides/client-auth/)
- [Register apps with a Client ID Metadata Document (CIMD)](/docs/guides/app-cimd-registration/)
- [Register AI agents with a Client ID Metadata Document (CIMD)](/docs/guides/ai-agent-cimd-registration/)
- [SPIFFE overview](https://spiffe.io/docs/latest/spiffe-about/overview/)
- [JWT-SVID specification](https://github.com/spiffe/spiffe/blob/main/standards/JWT-SVID.md)
- [X.509-SVID specification](https://github.com/spiffe/spiffe/blob/main/standards/X509-SVID.md)
- [OAuth SPIFFE Client Authentication](https://datatracker.ietf.org/doc/draft-ietf-oauth-spiffe-client-auth/) (IETF Internet-Draft)
