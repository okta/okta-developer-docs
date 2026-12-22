---
title: External Identity Providers
---

# External Identity Providers

As a developer building a custom app, you want your users to choose which Identity Provider (IdP) they use to sign in to your app. But first you should understand how IdPs connect to Okta.

What's an IdP? It's a service that creates and maintains identity information and then provides authentication services to your apps. IdPs can significantly reduce sign-in and registration friction. This allows your users to easily access apps without needing to create passwords or remember usernames.


<a href='/docs/guides/identity-providers/' class='Button--blueDarkOutline card' data-proofer-ignore>
   <span>Add an IdP integration</span>
</a>

## The big picture

Okta manages connections to other IdPs for your app and sits between your app and the IdP that authenticates your users.

* You can use Okta as the [user store](/docs/concepts/user-profiles/) for your apps. Then, users can sign in with their email and password by default. See our guides for how to sign in users to your [web](/docs/guides/sign-into-web-app-redirect/), [mobile](/docs/guides/sign-into-mobile-app-redirect/), and [single-page](/docs/guides/sign-into-spa-redirect/) apps.

* You can add connections to social IdPs like Apple or Facebook. This is called social login. It allows your users to sign in to your app using credentials from their existing social IdPs. After users authenticate, you sync their existing IdP credentials into your Okta Universal Directory while continuing to use that IdP for user authentication. This eliminates the need to store an additional username and password for that user.

* You can add connections to IdPs that you build in-house that support OpenID Connect or SAML protocols. This is also referred to as Inbound Federation or inbound SAML. The SAML flow is initiated with the Service Provider (in this case, Okta) that redirects the user to the IdP for authentication. After authentication, a user is created inside Okta, and the user is redirected back to your app along with an ID token. This allows you to use Okta to proxy between SAML-only IdPs and OpenID Connect-only apps that are normally incompatible.

  > **Note:** Social and OpenID Connect IdPs store access tokens that allow subsequent calls to IdPs after the user is authorized. For example, the token may contain the permission to add events to a user's Google calendar. After authentication, your app can use the token on more calls to add events to the user's Google calendar on the user's behalf.

* You can add connections to identity verification (IDV) vendors which work like IdPs with a few key differences. IDV vendors verify your user’s identities by requiring them to submit a proof of identity. The proof of identity can be matching a user’s digital identity against a trusted data source or requiring a user to take a selfie as a liveliness check. You can only use IDV vendors with the [Okta account management policy](/docs/guides/okta-account-management-policy/main/).

* You can also configure federation [between Okta orgs](/docs/guides/add-an-external-idp/oktatookta/main/) using OIDC or SAML. OIDC federation between Okta orgs uses the Okta Integration IdP type.

Adding any of these IdPs allows users to sign in to your app using their credentials from a specific IdP.

## Benefits of using Okta to manage IdPs

You could connect your app directly to an IdP (for example, using an SDK to add a button for **Sign in with Google**). However, using Okta as the user store for your app and letting Okta manage the IdP connections has some benefits:

* **No custom code:** Your app only needs to talk to Okta, and Okta does the rest.

* **One protocol:** Your app uses OpenID Connect to talk to Okta. Okta handles whatever protocols the other IdPs use, and this is transparent to your app.

* **Single user store:** All users are stored in Okta. You can capture the profile attributes from an IdP user and store those attributes in the Okta Universal Directory.

* **Profile sync:** If a user updates their profile at the IdP, those changes appear in Okta the next time they use the provider to sign in.

* **Account linking:** Users can use multiple IdPs to sign in, and Okta links those profiles to a single Okta user.

* **Group sync:** Okta supports group sync between Okta and enterprise SAML IdPs and OpenID Connect IdPs. This allows you to specify the groups that users should be added to.

* **OAuth 2.0 Scope Configuration:** Specify [OAuth 2.0 scopes](/docs/guides/implement-oauth-for-okta/main/#scopes-and-supported-endpoints) to fully control which social profile attributes are linked to Okta.

## How Okta connects to external IdPs

Okta sits between your app and the external provider. Your app only needs to talk to Okta, and Okta does the rest.

### Sign-in process

The sign-in process starts at the `/authorize` endpoint, and then goes out to the provider and back:

1. In your app, the user clicks a button similar to: **Sign in with (Identity Provider)**.
2. Your app redirects the browser to Okta.
3. Okta redirects the browser to the IdP.
4. The user is prompted to sign in at the IdP and to accept the permissions required by your app.
5. The IdP redirects the browser back to Okta.
6. Okta processes the sign-in request and adds the user to your Okta org's Universal Directory.
7. Okta redirects the browser back to your app, just like any other sign-in request.

<div class="three-quarter">

![A flow diagram showing the interactions in a sign-in flow between a user, Okta, and a third party social IdP](/img/auth/social_login_flow.png)

<!-- Source image: https://www.figma.com/file/YH5Zhzp66kGCglrXQUag2E/%F0%9F%93%8A-Updated-Diagrams-for-Dev-Docs?type=design&node-id=4336%3A21837&mode=design&t=Zl0pQHW1kqZli8ZO-1  social_login_flow -->

</div>

<!-- Source for image. Generated using http://www.plantuml.com/plantuml/uml/

@startuml
skinparam monochrome true

participant "Okta" as ok
participant "User Agent" as ua
participant "Social Identity Provider" as idp

ua -> ok: Get /oauth2/v1/authorize
ok -> ua: 302 to IdP's Authorize Endpoint + state
ua -> idp: GET IdP's Authorize Endpoint + state
ua <-> idp: User authenticates
idp -> ua: 302 to /oauth2/v1/authorize/callback + state  + code
ua -> ok: GET /oauth2/v1/authorize/callback + state  + code
ok -> ua: 302 to redirect_uri
@enduml
-->

## IdP usage

IdP usage controls the purpose of the IdP and what Okta uses it for. Select one of the following usage options:

* **SSO only**: When a user signs in through the IdP, Okta accepts that authentication as proof of identity and establishes the user's Okta session. This is the same as if the user had signed in with their password. That session then lets the user access apps and other resources.
* **Cross App Access only**: Available only for a generic OIDC IdP or an Okta Integration IdP. The IdP never signs users in or establishes an Okta session. Instead, it vouches for individual Cross App Access (XAA) authorization grants. This means that the IdP signs a specific assertion (an ID-JAG) stating that a user authorized a client to access a resource on their behalf. Okta trusts that signature as sufficient proof for that one request and then exchanges the assertion for a short-lived and scoped access token. Okta doesn't separately verify the user's identity or require a sign-in. Because users don't sign in through the IdP, each user must be linked to the IdP before Okta accepts an ID-JAG for them. See [Cross App Access (XAA)](/docs/concepts/xaa/) and [Link users to the IdP](/docs/guides/xaa-external-idp/main/#link-users-to-the-idp).
* **SSO and Cross App Access**: Available only for a generic OIDC IdP or an Okta Integration IdP. The IdP can both establish the user's Okta session (as in **SSO only**), and vouch for Cross App Access authorization grants (as in **Cross App Access only**). Both usages rely on the same issuer and signing key, so deactivating the IdP removes both at once. A signing-key rotation for the IdP can take some time to reach the Cross App Access path, since Okta caches the IdP's keys.
* **Custom Token Exchange only**: Available only for a generic OIDC IdP. The IdP issues access tokens that Okta accepts as the subject token in AI agent token exchange. Okta validates the token signature and claims against the IdP configuration, and matches the user through a linked IdP identity. The IdP doesn't sign users in to Okta. See [Set up AI agent token exchange with an external IdP](/docs/guides/ai-agent-external-authority-token-exchange/).
* **SSO and Custom Token Exchange**: Available only for a generic OIDC IdP. The IdP can both establish the user's Okta session (as in **SSO only**), and issue access tokens for custom token exchange (as in **Custom Token Exchange only**).
* **Factor only**: When a user signs in through the IdP, Okta counts that authentication as one factor (something you have) toward multifactor authentication, but not as proof of identity on its own.
* **Device posture provider**: Okta doesn't accept any claim about the user from the IdP. It accepts data about the user's device instead, for use in device assurance policies. Available only if device posture is enabled for your org. See [Configure a device posture IdP](/docs/guides/device-posture-idp/).

> **Note:** **Cross App Access only** and **SSO and Cross App Access** are mutually exclusive with **SSO only** and **Factor only** on the same IdP. An IdP that's already trusted for SSO or as a factor can't also be set to **Cross App Access only** without first removing the SSO or factor usage. You can't change the IdP usage of an IdP after you save it with **Cross App Access only** or **SSO and Cross App Access**. To use a different option, delete the IdP and create a new one.

## Account Linking and Just-In-Time provisioning

Use account linking to help create a unified view of your users within your org. Also, you can use Just-In-Time (JIT) provisioning. This creates a seamless experience for users that sign in to your app for the first time using their credentials from another IdP.

### Account Linking

Users can use multiple IdPs to sign in, and Okta can link all of those profiles to a single Okta user. This is called account linking. For example, a user signs in to your app using a different IdP than they used for registration. Account linking can then establish that the user owns both identities. This allows the user to sign in from either account.

Account linking is configured at the IdP level. When you create an IdP, these values are set by default:

* **Account matching with Persistent Name ID** (SAML IdPs only): `Enabled`
* **Account Link Policy**: `Disabled`
* **Match Against**: `Okta Username`
* **IdP username**: `idpuser.email`
  > **Note:** For a SAML IdP, select an IdP username from the dropdown list or enter an expression.

To enable account linking, select `Automatic` from the **Account Link Policy** dropdown list, and then leave the other two defaults. With these settings, when a user signs in with an external IdP, Okta searches the Universal Directory for a user's profile to link. The user profile is found when the **IdP username** value (email) passed by the IdP matches the **Match against** value (username).

> **Note:** See [Create an Identity Provider](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProvider/#tag/IdentityProvider/operation/createIdentityProvider) for API examples of creating an IdP and the `policy.accountLink` parameter values needed to configure account linking.

### JIT provisioning

When a user initially signs in to your app using another IdP, implement [JIT provisioning](https://help.okta.com/okta_help.htm?id=ext_Identity_Providers) to automatically create them an Okta account. JIT account creation and activation only work for end users who aren't already Okta users.

> **Note:** See [Add an Identity Provider](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProvider/) for API examples of creating an IdP and the `policy.accountLink` parameter values needed to configure account linking.

You can apply granular control over account linking and JIT by defining a policy and then rules for the policy. You can base a policy on various factors, such as location, group definitions, and authentication type. A specific policy rule can then be created for the groups that have been assigned to your app. You can create multiple policies with more or less restrictive rules and apply them to different groups.

You can also set up group sync to specify the groups that users should be added to. Group sync enables profile sourcing so that a user's profile gets updated each time that the user signs in. This allows you to always have the most recent data about your users.

## IdP Discovery

You can define logic to determine which IdP individual end users are routed to when they authenticate. You can define that logic only if you have more than one IdP configured in your org. For example, if you have just one external IdP, in addition to Okta itself also serving as an IdP. This functionality is called IdP Discovery, or IdP routing rules. You can configure it by using the [IdP Discovery policy](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Policy/#tag/Policy/operation/createPolicy).

To control which IdP Okta redirects federated users to when re-authentication is required, use the [identity claims sourcing policy](/docs/concepts/policies/#identity-claims-sourcing-policies). <ApiLifecycle access="ea" />

The Okta Sign-In Widget (version 2.5.0 or above) interacts with the IdP Discovery policy to redirect end users to the IdP determined by the policy.

> **Note:** Version 1 of the Okta API supports IdP Discovery with the Okta-hosted widget only.

Orgs that interact directly with the [Okta Authentication API](/docs/reference/api/authn/) to implement the user sign-in flow rather than using the widget, can still integrate IdP Discovery. Integrate IdP Discovery into your sigh-in flow by including a call to the Okta [WebFinger](/docs/reference/api/webfinger/) endpoint. This endpoint returns the IdP name that should be used for a given user, as determined by the org's defined IdP Discovery Policy.

<a href='/docs/guides/identity-providers/' class='Button--blueDarkOutline card' data-proofer-ignore>
	<span>Add an IdP integration</span>
</a>
