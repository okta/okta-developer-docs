export const concepts = [
  {
    title: "Concepts",
    path: "/docs/concepts/",
    subLinks: [
      {
        title: "API Access Management",
        path: "/docs/concepts/api-access-management/",
      },
      {
        title: "Okta Open Source MCP Server",
        path: "/docs/concepts/mcp-server/",
      },
      {
        title: "Authorization servers",
        path: "/docs/concepts/auth-servers/",
      },
      {
        title: "Cross App Access (XAA)",
        path: "/docs/concepts/xaa/",
      },
      {
        title: "Okta Agent Gateway",
        path: "/docs/concepts/agent-gateway/",
      },
      {
        title: "Brands",
        path: "/docs/concepts/brands/",
      },
      {
        title: "Sign-up flows",
        path: "/docs/concepts/sign-up-flows/",
      },
      {
        title: "Direct authentication",
        path: "/docs/concepts/direct-authentication/",
      },
      {
        title: "Event hooks",
        path: "/docs/concepts/event-hooks/",
      },
      {
        title: "External Identity Providers",
        path: "/docs/concepts/identity-providers/",
      },
      {
        title: "Feature lifecycle management",
        path: "/docs/concepts/feature-lifecycle-management/",
      },
      {
        title: "Role assignment",
        path: "/docs/concepts/role-assignment/",
      },
      {
        title: "How Okta works",
        path: "/docs/concepts/how-okta-works/",
      },
      {
        title: "Inline hooks",
        path: "/docs/concepts/inline-hooks/",
      },
      {
        title: "Interaction Code grant type",
        path: "/docs/concepts/interaction-code/",
      },
      {
        title: "Key rotation",
        path: "/docs/concepts/key-rotation/",
      },
      {
        title: "Manage user credentials",
        path: "/docs/concepts/manage-user-creds/",
      },
      {
        title: "Monitor Okta",
        path: "/docs/concepts/monitor/",
      },
      {
        title: "Multibrand architecture",
        path: "/docs/concepts/multibrand-architecture/",
      },
      {
        title: "Multi-tenant solutions",
        path: "/docs/concepts/multi-tenancy/",
      },
      {
        title: "Multifactor authentication",
        path: "/docs/concepts/mfa/",
      },
      {
        title: "OAuth 2.0 and OIDC overview",
        path: "/docs/concepts/oauth-openid/",
      },
      {
        title: "OAuth 2.0 and OIDC claims",
        path: "/docs/concepts/oauth-claims/",
      },
      {
        title: "Redirect vs. embedded deployment",
        path: "/docs/concepts/redirect-vs-embedded/",
      },
      {
        title: "Okta data model",
        path: "/docs/concepts/okta-data-model/",
      },
      {
        title: "Okta Identity Engine overview",
        path: "/docs/concepts/oie-intro/",
      },
      {
        title: "The value of Okta Identity Engine",
        path: "/docs/concepts/oie-value/",
      },
      {
        title: "Okta Identity Engine identifier-first sign-in experience",
        path: "/docs/concepts/oie-idfirst-signin/",
      },
      {
        title: "Org Creator",
        path: "/docs/concepts/org-creator/",
      },
      {
        title: "Okta organizations",
        path: "/docs/concepts/okta-organizations/",
      },
      {
        title: "Policies",
        path: "/docs/concepts/policies/",
      },
      {
        title: "Proximity authentication",
        path: "/docs/concepts/proximity-authentication/",
      },
      {
        title: "Token lifecycles",
        path: "/docs/concepts/token-lifecycles/",
      },
      {
        title: "Single Sign-On overview",
        path: "/docs/concepts/sso-overview/",
      },
      {
        title: "Self-service registration",
        path: "/docs/concepts/self-service-registration/",
      },
      {
        title: "Session management",
        path: "/docs/concepts/session/",
      },
      {
        title: "Okta Sign-In Widget",
        path: "/docs/concepts/sign-in-widget/",
      },
      {
        title: "Universal Directory",
        path: "/docs/concepts/universal-directory/",
      },
      {
        title: "Understanding IAM",
        path: "/docs/concepts/iam-overview/",
        subLinks: [
          {
            title: "Identity management factors",
            path: "/docs/concepts/iam-overview-identity-management-factors/"
          },
          {
            title: "Authentication factors",
            path: "/docs/concepts/iam-overview-authentication-factors/"
          },
          {
            title: "Authorization factors",
            path: "/docs/concepts/iam-overview-authorization-factors/"
          },
          {
            title: "Architectural factors",
            path: "/docs/concepts/iam-overview-architectural-factors/"
          },
          {
            title: "IAM terminology",
            path: "/docs/concepts/iam-overview-iam-terminology/",
            description: true,
          }
        ]
      },
      {
        title: "Understanding SAML",
        path: "/docs/concepts/saml/",
        subLinks: [
          {
            title: "SAML FAQ",
            path: "/docs/concepts/saml/faqs/",
          },
        ],
      },
      {
        title: "Understanding SCIM",
        path: "/docs/concepts/scim/",
        subLinks: [
          {
            title: "SCIM integration concepts and requirements",
            path: "/docs/concepts/scim/faqs/",
          },
          {
            title: "SCIM Protocol overview",
            path: "/docs/concepts/scim/scim-protocol/",
          },
          {
            title: "SCIM V2.0",
            path: "/docs/concepts/scim/scim-20/",
          },
          {
            title: "SCIM V1.1",
            path: "/docs/concepts/scim/scim-11/",
          },
        ],
      },
    ],
  },
];

export const guides = [
  {
    title: "Guides",
    path: "/docs/guides/",
    subLinks: [
      {
        title: "Quickstart",
        guideName: "quickstart"
      },
      {
        title: "Sign users in",
        guideName: "sign-in-overview/main",
        subLinks: [
          {
            title: "Redirect authentication",
            subLinks: [
              {
                title: "Sign in to SPA with AuthJS",
                guideName: "auth-js-redirect",
              },
              {
                title: "Sign in to SPA",
                guideName: "sign-into-spa-redirect",
              },
              {
                title: "Sign in to web application",
                guideName: "sign-into-web-app-redirect",
              },
              {
                title: "Sign in to mobile app",
                guideName: "sign-into-mobile-app-redirect",
              },
              {
                title: "Configure Swift SDK redirect",
                guideName: "mobile-swift-configure-redirect",
              },
              {
                title: "Redirect auth in the sample apps",
                guideName: "sampleapp-oie-redirectauth",
              },
              {
                title: "Refresh access and ID tokens",
                guideName: "oie-embedded-common-refresh-tokens",
              },
            ],
          },
          {
            title: "Embedded authentication",
            subLinks: [
              {
                title: "Get set up",
                subLinks: [
                  {
                    title: "Your Okta org",
                    guideName: "oie-embedded-common-org-setup",
                  },
                  {
                    title:
                      "SDK, widget, sample apps",
                    guideName: "oie-embedded-common-download-setup-app",
                  },
                  {
                    title: "Run the sample apps",
                    guideName: "oie-embedded-common-run-samples",
                  },
                ],
              },
              {
                title: "Auth JS fundamentals",
                guideName: "auth-js",
              },
              {
                title: "Embedded widget fundamentals",
                guideName: "embedded-siw",
              },
              {
                title: "Sign in to SPA: Auth JS",
                guideName: "sign-in-to-spa-authjs",
                description: true
              },
              {
                title: "Sign in to SPA: Widget",
                guideName: "sign-in-to-spa-embedded-widget",
              },
              {
                title: "Password optional",
                path: "/docs/guides/pwd-optional-overview/aspnet/main/",
                subLinks: [
                  {
                    title: "Sign up for new account with email only",
                    guideName: "pwd-optional-new-sign-up-email"
                  },
                  {
                    title: "Sign in with email only",
                    guideName: "pwd-optional-sign-in-email"
                  },
                  {
                    title: "Change your primary email address",
                    guideName: "pwd-optional-change-email"
                  },
                  {
                    title: "Best practices for password optional",
                    guideName: "pwd-optional-best-practices"
                  }
                ]
              },
              {
                title: "Embedded SDK use cases",
                subLinks: [
                  {
                    title: "Basic sign-in flow with password",
                    guideName: "oie-embedded-sdk-use-case-basic-sign-in",
                  },
                  {
                    title: "Sign in with Facebook",
                    guideName: "oie-embedded-sdk-use-case-sign-in-soc-idp",
                  },
                  {
                    title: "User password recovery",
                    guideName: "oie-embedded-sdk-use-case-pwd-recovery-mfa",
                  },
                  {
                    title: "Self-registration",
                    guideName: "oie-embedded-sdk-use-case-self-reg",
                  },
                  {
                    title: "New user activation",
                    guideName: "oie-embedded-sdk-use-case-new-user-activation",
                  },
                  {
                    title: "Sign in: password + email",
                    guideName: "oie-embedded-sdk-use-case-sign-in-pwd-email",
                  },
                  {
                    title: "Sign in: pwd and phone",
                    guideName: "oie-embedded-sdk-use-case-sign-in-pwd-phone",
                  },
                  {
                    title: "User sign out flow (local app)",
                    guideName: "oie-embedded-sdk-use-case-basic-sign-out",
                  },
                ],
              },
              {
                title: "Embedded Sign-In Widget use cases",
                subLinks: [
                  {
                    title: "Password optional",
                    subLinks: [
                      {
                        title: "Sign in with email only",
                        guideName: "pwd-optional-widget-sign-in-email"
                      }
                    ]
                  },
                  {
                    title: "Load the widget",
                    guideName: "oie-embedded-widget-use-case-load",
                  },
                  {
                    title: "Basic sign-in flow",
                    guideName: "oie-embedded-widget-use-case-basic-sign-in",
                  },
                  {
                    title: "Sign in with Facebook",
                    guideName: "oie-embedded-widget-use-case-sign-in-soc-idp",
                  },
                ],
              },
            ],
          },
          {
            title: "Authenticators",
            path: "/docs/guides/authenticators-overview/main/",
            subLinks: [
              {
                title: "Okta email",
                guideName: "authenticators-okta-email",
              },
              {
                title: "Okta Verify",
                guideName: "authenticators-okta-verify"
              },
              {
                title: "Custom authenticator",
                guideName: "authenticators-custom-authenticator"
              },
              {
                title: "Google authenticator",
                guideName: "authenticators-google-authenticator",
              },
              {
                title: "Temporary access code",
                guideName: "authenticators-tac-authenticator",
              },
              {
                title: "Web Authentication",
                guideName: "authenticators-web-authn",
              },
            ],
          },
          {
            title: "User-scoped account management",
            guideName: "configure-user-scoped-account-management",
          },
          {
            title: "Advanced use cases",
            path: "/docs/guides/advanced-use-case-overview/main/",
            subLinks: [
              {
                title: "Email Magic Links",
                guideName: "email-magic-links-overview"
              },
              {
                title: "Device context",
                guideName: "device-context"
              },
              {
                title: "Custom password recovery",
                guideName: "oie-embedded-sdk-use-case-custom-pwd-recovery-mfa",
              },
            ],
          },
          {
            title: "Mobile authentication",
            subLinks: [
              {
                title: "Identity Engine SDK overview",
                guideName: "mobile-idx-sdk-overview"
              },
              {
                title: "Sign in to your native mobile app",
                guideName: "sign-into-mobile-app-embedded"
              },
              {
                title: "Sign in mobile users with a self-hosted page",
                guideName: "sign-users-in-mobile-self-hosted"
              },
              {
                title: "Check for a session at startup",
                guideName: "check-for-session"
              },
              {
                title: "Keep the user signed in",
                guideName: "keep-user-signed-in"
              },
            ],
          },
          {
            title: "Enable and configure a sign-up form",
            guideName: "enable-configure-signupform"
          },
          {
            title: "Set up your org",
            guideName: "set-up-org"
          },
          {
            title: "Sign users up with an Okta-hosted sign-up form",
            guideName: "signup-oktahosted"
          },
          {
            title: "Sign users up with a self-hosted sign-up form",
            guideName: "signup-selfhosted"
          },
          {
            title: "Access policies",
            guideName: "configure-access-policy"
          },
          {
            title: "Global session and authn policies",
            guideName: "configure-signon-policy"
          },
          {
            title: "Multiple identifiers",
            guideName: "multiple-identifiers"
          },
          {
            title: "User identification policies",
            guideName: "user-identification-policies"
          },
          {
            title: "Okta account management policy",
            guideName: "okta-account-management-policy"
          },
          {
            title: "Keep me signed in (KMSI)",
            guideName: "keep-me-signed-in"
          },
          {
            title: "Device assurance policies",
            guideName: "device-assurance-policies"
          },
          {
            title: "Advanced posture checks and custom remediation",
            guideName: "device-assurance-posture-checks-and-remediation"
          },
          {
            title: "Device posture IdP",
            guideName: "device-posture-idp"
          },
          {
            title: "Device signal collection policies",
            guideName: "device-signal-collection-policies"
          },
          {
            title: "Test your access policies",
            guideName: "policy-simulation"
          },
          {
            title: "Policy and rule prioritization",
            guideName: "policy-rule-prioritization"
          },
          {
            title: "Add an external identity provider",
            path: "/docs/guides/identity-providers/",
            subLinks: [
              {
                title: "Enterprise identity provider",
                guideName: "add-an-external-idp"
              },
              {
                title: "Enterprise identity verification vendor",
                guideName: "add-id-verification-idp"
              },
              {
                title: "Social login",
                guideName: "social-login"
              },
              {
                title: "Login.gov",
                guideName: "add-logingov-idp"
              },
            ],
          },
          {
            title: "Integrate Okta with identity verification vendors",
            guideName: "idv-integration"
          },
          {
            title: "Request on-demand identity verification",
            guideName: "on-demand-identity-verification"
          },
          { title: "Configure AMR claims mapping", guideName: "configure-amr-claims-mapping", hidden: true },
          { title: "Configure claims sharing", guideName: "configure-claims-sharing" },
          { title: "Configure identity claims sourcing policy", guideName: "configure-identity-claims-sourcing-policy" },
          { title: "Sign users out", guideName: "oie-embedded-sdk-use-case-basic-sign-out" },
          { title: "Delete all Stay signed in sessions", guideName: "delete-all-stay-signed-in-sessions" },
          { title: "Single Logout", guideName: "single-logout" },
          {
            title: "Validate SSO federation",
            guideName: "validate-federation"
          },
          {
            title: "Basics",
            subLinks: [
              {
                title: "Create an app integration",
                guideName: "create-an-app-integration",
              },
              { title: "Enable CORS", guideName: "enable-cors" },
              { title: "Find your Okta domain", guideName: "find-your-domain" },
              {
                title: "Find your application credentials",
                guideName: "find-your-app-credentials",
              },
              {
                title: "Share app key credentials for IdPs",
                guideName: "sharing-cert",
              },
              { title: "Set up SAML Tracer", guideName: "saml-tracer" },
              {
                title: "Upgrade SAML apps to SHA256",
                guideName: "updating-saml-cert",
              },
              {
                title: "Sign Okta certs with your own CA",
                guideName: "sign-your-own-saml-csr",
              },
            ],
          },
        ],
      },
      {
        title: "Okta for AI Agents",
        subLinks: [
          {
            title: "Migrate Okta for AI Agents APIs from V1 to V2",
            guideName: "ai-agent-v2api-migration",
          },
          {
            title: "Set up AI agent token exchange",
            guideName: "ai-agent-token-exchange",
          },
          {
            title: "Set up imported AI agent token exchange",
            guideName: "ai-agent-third-party-token-exchange",
          },
          {
            title: "Configure an AI agent for Agent Gateway",
            guideName: "ai-configure-agent-for-gateway",
          },
          {
            title: "Connect MCP servers to downstream resources",
            guideName: "ai-mcp-server-token-exchange",
          },
          {
            title: "Configure an Agent Gateway",
            guideName: "ai-configure-agent-gateway",
          },
          {
            title: "Register AI agents with CIMD",
            guideName: "ai-agent-cimd-registration",
          },
          {
            title: "Secure imported AI agents",
            path: "/docs/guides/ai-agent-secure-third-party/main/",
            subLinks: [
              {
                title: "Secure Amazon Bedrock Classic AI agents with Okta",
                guideName: "ai-agent-secure-aws-bedrock"
              },
              {
                title: "Secure an Amazon Bedrock AgentCore AI agent",
                guideName: "ai-agent-secure-amazon-bedrock",
              },
              {
                title: "Secure Azure AI Foundry AI agents",
                guideName: "ai-agent-secure-azure",
              },
              {
                title: "Secure a Databricks Genie AI agent",
                guideName: "ai-agent-secure-databricks",
              },
              {
                title: "Secure a DataRobot AI agent",
                guideName: "ai-agent-secure-datarobot",
              },
              {
                title: "Secure a Google Vertex AI agent",
                guideName: "ai-agent-secure-google-vertex",
              },
              {
                title: "Secure a Microsoft Copilot Studio AI agent",
                guideName: "ai-agent-secure-microsoft-copilot-studio",
              },
              {
                title: "Secure a Salesforce Agentforce AI agent",
                guideName: "ai-agent-secure-salesforce-agentforce",
              },
              {
                title: "Secure a ServiceNow AI Agent Studio AI agent",
                guideName: "ai-agent-secure-servicenow-ai-agent-studio",
              },
              {
                title: "Secure a Tines AI agent",
                guideName: "ai-agent-secure-tines",
              },
            ],
          },
        ],
      },
      {
        title: "Okta Open Source MCP Server",
        path: "/docs/guides/okta-open-source-mcp-server/main/",
        subLinks: [
          {
            title: "Install and initialize",
            path: "/docs/guides/mcp-server/main/",
          },
          {
            title: "Set up Okta app authentication",
            path: "/docs/guides/configure-mcp-authentication/main/",
          },
          {
            title: "Configure, start, and test",
            path: "/docs/guides/start-mcp-server/main/",
          },
        ],
      },
      {
        title: "Authorization",
        subLinks: [
          {
            title: "Implement by grant type",
            guideName: "implement-grant-type",
          },
          {
            title: "Configure Device Authz grant flow",
            guideName: "device-authorization-grant",
          },
          {
            title: "Configure Direct Authentication",
            guideName: "configure-direct-auth-grants",
          },
          {
            title: "Configure SSO for native apps",
            guideName: "configure-native-sso",
          },
          {
            title: "Configure Native to Web SSO",
            guideName: "native-to-web-sso",
          },
          {
            title: "Manage credentials using the Okta Client SDK",
            guideName: "manage-user-creds",
          },
          {
            title: "Request user consent",
            guideName: "request-user-consent"
          },
          {
            title: "Rotate client secrets",
            guideName: "client-secret-rotation-key",
          },
          {
            title: "Key management",
            guideName: "key-management",
          },
          {
            title: "Register apps with CIMD",
            guideName: "app-cimd-registration",
          },
          {
            title: "Authenticate a client with a SPIFFE JWT-SVID",
            guideName: "spiffe-jwt-client-auth",
          },
          {
            title: "Set up On-Behalf-Of Token Exchange",
            guideName: "set-up-token-exchange",
          },
          {
            title: "Transactional verification using CIBA",
            guideName: "configure-ciba",
          },
          {
            title: "Tokens",
            subLinks: [
              {
                title: "Build a JWT for client authn",
                guideName: "build-self-signed-jwt",
              },
              {
                title: "Add custom claims",
                guideName: "customize-tokens-returned-from-okta",
              },
              {
                title: "Add a custom groups claim",
                guideName: "customize-tokens-groups-claim",
              },
              {
                title: "Add a dynamic allowlist",
                guideName: "customize-tokens-dynamic",
              },
              {
                title: "Add a static allowlist",
                guideName: "customize-tokens-static",
              },
              {
                title: "Federated claims with entitlements",
                guideName: "federated-claims",
              },
              { title: "Refresh access tokens", guideName: "refresh-tokens" },
              { title: "Revoke tokens", guideName: "revoke-tokens" },
              {
                title: "Work with Okta session cookies",
                guideName: "session-cookie",
              },
              {
                title: "Validate access tokens",
                guideName: "validate-access-tokens",
              },
              { title: "Validate ID tokens", guideName: "validate-id-tokens" },
            ],
          },
        ],
      },
      {
        title: "Cross App Access (XAA)",
        subLinks: [
          {
            title: "Configure AI agent-to-app with XAA",
            guideName: "xaa-agent-to-app",
          },
          {
            title: "Configure XAA with an external IdP",
            guideName: "xaa-external-idp",
          },
          {
            title: "Implement XAA token exchange for your requesting app",
            guideName: "xaa-request-token-ex",
          },
          {
            title: "Expose XAA metadata for your resource app",
            guideName: "xaa-resource-metadata",
          },
          {
            title: "Validate ID-JAG tokens on your authorization server",
            guideName: "xaa-validate-id-jag",
          },
        ],
      },
      {
        title: "Brand and Customize",
        subLinks: [
          {
            title: "Domain and email address",
            guideName: "custom-url-domain",
          },
          {
            title: "Email providers with OAuth 2.0",
            guideName: "custom-smtp",
          },
          {
            title: "Associated domains",
            guideName: "custom-well-known-uri",
          },
          {
            title: "Passkeys and custom domains",
            guideName: "custom-passkeys",
          },
          {
            title: "Sign-in page",
            guideName: "custom-widget",
          },
          {
            title: "Migrate to third generation (Gen3), Sign-In Widget",
            guideName: "custom-widget-migration-gen3",
          },
          {
            title: "Sign-In Widget (third generation)",
            guideName: "custom-widget-gen3",
          },
          {
            title: "Error pages",
            guideName: "custom-error-pages",
          },
          {
            title: "SMS messages",
            guideName: "custom-sms-messaging",
          },
          {
            title: "Email notifications",
            guideName: "custom-email",
          },
          {
            title: "Migrate brand customizations",
            guideName: "migrate-customizations",
          },
        ],
      },
      {
        title: "Okta Integration Network",
        customLandingPage: true,
        subLinks: [
          {
            title: "Lifecycle management",
            path: "/docs/guides/oin-lifecycle-mgmt-overview/",
            subLinks: [
              {
                title: "Build a SCIM integration",
                path: "/docs/guides/scim-provisioning-integration-overview/main/",
                subLinks: [
                  {
                    title: "Build your SCIM service",
                    path: "/docs/guides/scim-provisioning-integration-prepare/main/",
                  },
                  {
                    title: "Add a private SCIM integration",
                    guideName: "scim-provisioning-integration-connect",
                  },
                  {
                    title: "Test your private SCIM integration",
                    path: "/docs/guides/scim-provisioning-integration-test/main/",
                  },
                ],
              },
              {
                title: "Build a SCIM server with entitlements",
                path: "/docs/guides/scim-with-entitlements/main/",
              },
            ],
          },
          {
            title: "On-prem connectors",
            path: "/docs/guides/oin-on-prem-connectors-overview/",
            subLinks: [
              {
                title: "On-prem Connector for SAP NetWeaver ABAP",
                path: "/docs/guides/oin-on-prem-connector-sap/",
              },
            ],
          },
          {
            title: "API service integrations",
            path: "/docs/guides/oin-api-service-overview/",
            subLinks: [
              {
                title: "Build an API service integration",
                guideName: "build-api-integration",
              },
            ],
          },
          {
            title: "Support Universal Logout in your app",
            path: "/docs/guides/oin-universal-logout-overview/",
          },
          {
            title: "API Integration Actions",
            path: "/docs/guides/oin-api-actions/",
            subLinks: [
              {
                title: "Build integrations with API Integration Actions",
                guideName: "build-api-actions",
              },
              {
                title: "API Integration Actions reference",
                path: "/docs/guides/oin-api-actions-contracts/",
              }
            ],
          },
          {
            title: "Express Configuration",
            path: "/docs/guides/express-configuration/main/",
            subLinks: [
              {
                title: "Enable Express Configuration",
                guideName: "enable-express-configuration",
              },
              {
                title: "Customer configuration guide template",
                guideName: "express-config-guide-template",
              },
               {
                title: "Express Submission",
                guideName: "express-submission",
              },
            ]
          },
          {
            title: "Publish an OIN integration",
            path: "/docs/guides/submit-app-overview/",
            subLinks: [
              {
                title: "OIN submission requirements",
                guideName: "submit-app-prereq",
              },
              {
                title: "OIN Wizard: Submit an integration",
                guideName: "submit-oin-app",
              },
              {
                title: "Submit a Cross App Access integration",
                guideName: "submit-xaa-app",
              },
              {
                title: "Submit an API service integration",
                guideName: "submit-apiservice-app",
              },
              {
                title: "Submit an integration with API integration actions",
                guideName: "submit-wfactions-app",
              },
              {
                title: "OIN Wizard: Update an integration",
                guideName: "update-oin-app",
              },
              {
                title: "OIN Manager: Submit an integration",
                guideName: "submit-app",
              },
            ]
          },
          {
            title: "Monitor integration performance",
            path: "/docs/guides/oin-monitor-integration-performance/",
          },
        ],
      },
      {
        title: "API Security",
        subLinks: [
          {
            title: "Configure Demonstrating Proof-of-Possession",
            guideName: "dpop",
          },
          {
            title: "Implement OAuth for Okta",
            guideName: "implement-oauth-for-okta",
          },
          {
            title: "Implement OAuth for Okta: Service App",
            guideName: "implement-oauth-for-okta-serviceapp",
          },
          {
            title: "Protect your API endpoints",
            guideName: "protect-your-api",
          },
          {
            title: "Secure OAuth API between orgs",
            guideName: "secure-oauth-between-orgs",
          },
          {
            title: "Set up step-up authn with ACR values",
            guideName: "step-up-authentication"
          },
          {
            title: "Set up Okta for OAuth API access",
            guideName: "set-up-oauth-api",
          },
          {
            title: "Create an API token",
            guideName: "create-an-api-token",
          },
        ],
      },
      {
        title: "Org Security",
        subLinks: [
          {
            title: "Configure an SSF receiver and publish a SET",
            guideName: "configure-ssf-receiver",
          },
          {
            title: "Create an authorization server",
            guideName: "customize-authz-server",
          },
          {
            title: "Manage org recovery with Enhanced DR",
            guideName: "manage-orgs-okta-edr",
          }
        ],
      },
      {
        title: "User management",
        subLinks: [
          {
            title: "Anything-as-a-Source integration",
            path: "/docs/guides/anything-as-a-source/",
          },
          {
            title: "Set up an app provisioning connection",
            guideName: "app-provisioning-connection"
          },
          {
            title: "Migrate users",
          subLinks: [
              {
                title: "Plan your user migration to Okta",
                path: "/docs/guides/migrate-to-okta-plan/main/",
              },
              {
                title: "Test your migration plan",
                path: "/docs/guides/test-your-migration-plan/main/",
              },
              {
                title: "Script your user migration with the Okta Users API",
                path: "/docs/guides/migrate-to-okta-with-scripts/main/",
              },
            ],
          },
        ],
      },
      {
        title: "Multi-org management",
        subLinks: [
          {
            title: "Manage orgs with Okta Aerial",
            guideName: "manage-orgs-okta-aerial",
          }
        ],
      },
      {
        title: "Access Gateway",
        subLinks: [
          {
            title: "Configure offline mode",
            guideName: "oag-offline-mode"
          },
          {
            title: "Add apps for offline mode",
            guideName: "oag-configure-apps-offline-mode"
          },
          {
            title: "Configure Smart Card authenticator and access policies",
            guideName: "oag-configure-authenticator-access-policy"
          }
        ]
      },
      {
        title: "Identity Governance",
        subLinks: [
          {
            title: "Launch a security access review",
            guideName: "iga-security-access-review"
          },
          {
            title: "Manage and customize open-access requests",
            guideName: "iga-ar-tasks"
          },
          {
            title: "Manage delegates for governance",
            guideName: "iga-delegates"
          },
          {
            title: "Manage governance labels",
            guideName: "iga-labels"
          },
        ]
      },
      {
        title: "Okta Identity Engine upgrade",
        guideName: "oie-upgrade-overview/main",
        subLinks: [
          {
            title: "Authn enrollment policy changes",
            guideName: "oie-upgrade-mfa-enroll-policy"
          },
          {
            title: "Identify integrations and customizations",
            guideName: "oie-upgrade-identify-integrations",
          },
          {
            title: "Audit your Classic API dependencies",
            guideName: "oie-upgrade-audit-classic-api-dependencies",
          },
          {
            title: "Plan embedded app upgrades",
            guideName: "oie-upgrade-plan-embedded-upgrades",
          },
          {
            title: "Identity Engine auth modernization approach",
            guideName: "oie-choose-signin-deploy",
          },
          {
            title: "Manage the identifier-first sign-in transition",
            guideName: "oie-manage-id-first-signin",
          },
          {
            title: "Okta API changes for Identity Engine",
            guideName: "oie-upgrade-api-changes",
          },
          {
            title: "Plan embedded app upgrades",
            guideName: "oie-upgrade-plan-embedded-upgrades",
          },
          {
            title: "Plan upgrade rollout",
            guideName: "oie-upgrade-rollout-plan",
          },
          {
            title: "Update your event hooks for Identity Engine",
            guideName: "oie-upgrade-event-hooks",
          },
          {
            title: "Upgrade registration inline hooks to Identity Engine",
            guideName: "oie-upgrade-registration-inline-hook",
          },
          {
            title: "Okta Sign-In Widget upgrade",
            subLinks: [
              {
                title: "Upgrade your widget",
                guideName: "oie-upgrade-sign-in-widget",
              },
              {
                title: "Deprecated widget JS methods",
                guideName: "oie-upgrade-sign-in-widget-deprecated-methods",
              },
              {
                title: "Updates to widget styling",
                guideName: "oie-upgrade-sign-in-widget-styling",
              },
              {
                title: "Updates to widget i18n",
                guideName: "oie-upgrade-sign-in-widget-i18n",
              },
              {
                title: "Test widget customizations",
                guideName: "oie-upgrade-test-widget-custom",
              },
            ],
          },
          {
            title: "Identity Engine SDK upgrade",
            subLinks: [
              {
                title: "Add the SDK to your app",
                guideName: "oie-upgrade-add-sdk-to-your-app",
              },
              {
                title: "Upgrade your app SDK",
                guideName: "oie-upgrade-api-sdk-to-oie-sdk",
              },
              {
                title: "Session changes",
                guideName: "oie-upgrade-sessions-api",
              },
            ],
          },
          {
            title: "App-level upgrade",
            subLinks: [
              {
                title: "Switch an app to the Identity Engine pipeline",
                guideName: "oie-upgrade-app-pipeline",
              },
              {
                title: "Manage app branding during the Identity Engine upgrade",
                guideName: "oie-upgrade-app-branding",
              },
            ],
          }
        ]
      },
      {
        title: "Deploy to Production",
        subLinks: [
          {
            title: "Deployment checklists",
            path: "/docs/guides/deployment-checklist/main/",
          },
          { title: "Deploy your app", guideName: "deploy-your-app" },
        ],
      },
      {
        title: "Automate org management with Terraform",
        subLinks: [
          {
            title: "Essentials",
            subLinks: [
              {
                title: "Terraform overview",
                guideName: "terraform-overview",
              },
              {
                title: "Enable Terraform access",
                guideName: "terraform-enable-org-access",
              },
              {
                title: "Control Terraform access",
                guideName: "terraform-design-access-security",
              },
            ],
          },
          {
            title: "Create and manage resources",
            subLinks: [
              {
                title: "Import existing resources",
                guideName: "terraform-import-existing-resources"
              },
              {
                title: "Manage groups",
                guideName: "terraform-manage-groups",
              },
              {
                title: "Manage user access",
                guideName: "terraform-manage-user-access",
              },
              {
                title: "Manage authentication services",
                guideName: "terraform-manage-external-authenticators",
              },
              {
                title: "Manage device requirements",
                guideName: "terraform-configure-device-signin-standards"
              },
              {
                title: "Manage authorization servers",
                guideName: "terraform-create-custom-auth-server"
              },
              {
                title: "Manage branding",
                guideName: "terraform-manage-end-user-experience",
              },
              {
                title: "Manage custom domains",
                guideName: "terraform-manage-multiple-domains"
              },
              {
                title: "Migrate to consolidated app sign-on policy rules",
                guideName: "terraform-migrate-consolidated-app-sign-on-policy-rules"
              },
              {
                title: "Manage Okta Identity Governance resources",
                guideName: "terraform-oig-resources",
              },
              {
                title: "Manage Identity Threat Protection resources",
                guideName: "terraform-manage-itp",
              },
              {
                title: "Manage identity source",
                guideName: "terraform-manage-id-source",
              },
            ],
          },
          {
            title: "Optimize your configuration",
            subLinks: [
              {
                title: "Optimize Terraform access",
                guideName: "terraform-design-rate-limits"
              },
              {
                title: "Organize your configuration",
                guideName: "terraform-organize-configuration"
              },
              {
                title: "Terraform syntax tips",
                guideName: "terraform-syntax-tips"
              },
            ],
          },
        ],
      },
      {
        title: "Hooks",
        subLinks: [
          {
            title: "Secure your hooks",
            guideName: "secure-hooks",
          },
          {
            title: "Hooks best practices",
            path: "/docs/guides/hooks-best-practices/",
          },
          {
            title: "Event hook",
            guideName: "event-hook-implementation",
          },
          {
            title: "Event hooks with ngrok",
            guideName: "event-hook-ngrok",
          },
          {
            title: "Event hooks with Hookdeck",
            guideName: "event-hook-hookdeck",
          },
          {
            title: "Event hooks with filters",
            guideName: "event-hook-filtering",
          },
          {
            title: "Password import inline hook",
            guideName: "password-import-inline-hook",
          },
          {
            title: "Registration inline hook",
            guideName: "registration-inline-hook",
          },
          {
            title: "SAML assertion inline hook",
            guideName: "saml-inline-hook"
          },
          {
            title: "Telephony inline hook",
            guideName: "telephony-inline-hook",
          },
          {
            title: "Token inline hook",
            guideName: "token-inline-hook",
          },
        ],
      },
      {
        title: "Okta Classic Engine",
        path: "/docs/guides/archive-overview/main/",
        subLinks: [
          {
            title: "Auth JS fundamentals",
            guideName: "archive-auth-js",
          },
          {
            title: "Configure sign-on policies",
            guideName: "archive-configure-signon-policy",
          },
          {
            title: "Embedded widget fundamentals",
            guideName: "archive-embedded-siw",
          },
          {
            title: "Sign in to SPA: Auth JS",
            guideName: "archive-sign-in-to-spa-authjs",
            description: true
          },
          { title: "Sign users out", guideName: "sign-users-out" },
          {
            title: "Add multifactor authentication",
            guideName: "mfa",
          },
          {
            title: "Registration inline hook",
            guideName: "archive-registration-inline-hook"
          },
          {
            title: "Set up self-service registration",
            guideName: "archive-set-up-self-service-registration",
          },
          {
            title: "Mobile apps",
            subLinks: [
              {
                title: "Build a custom sign-in UI",
                guideName: "build-custom-ui-mobile"
              },
              {
                title: "Unlock with biometrics",
                guideName: "unlock-mobile-app-with-biometrics"
              },
              {
                title: "Share a sign-in session",
                guideName: "shared-sso-android-ios"
              }
            ]
          }
        ]
      }
    ]
  }
];

export const journeys = [
  {
    title: "Journeys",
    path: "/docs/journeys/",
    subLinks: [
      {
        title: "Secure my customer portal",
        subLinks: [
          {
            title: "Secure your first web app",
            journeyName: "OCI-secure-your-first-web-app"
          },
          {
            title: "Sign users in through your web app",
            journeyName: "OCI-web-sign-in"
          },
          {
            title: "Apply your brand to the Okta user experience",
            journeyName: "OCI-branding"
          },
          {
            title: "Add a sign-in form to your mobile app",
            journeyName: "OCI-mobile"
          },
          {
            title: "Add a sign-up form to your web app",
            journeyName: "OCI-web-sign-up"
          },
          {
            title: "Migrate users to Universal Directory",
            journeyName: "OCI-migrate-users"
          },
        ]
      },
      {
        title: "Upgrade to Okta Identity Engine",
        subLinks: [
          {
            title: "Prepare to upgrade to Okta Identity Engine",
            journeyName: "OCI-prepare-upgrade-oie"
          },
          {
            title: "Replace Classic Engine auth flows with Identity Engine",
            journeyName: "OCI-replace-ce-auth-flows"
          },
        ]
      },
      {
        title: "Build your integration",
        subLinks: [
          {
            title: "Build an XAA requesting app",
            journeyName: "XAA-requesting-app"
          },
          {
            title: "Build an XAA resource app",
            journeyName: "XAA-resource-app"
          },
        ]
      }
    ],
  }
];

export const languagesSdk = [
  {
    title: "SDKs",
    path: "/code/",
    subLinks: [
      { title: "Recommended SDKs", path: "/code/" },
      { title: "Alternate Sign-in SDKs", path: "/code/alternate-sign-in-sdks/" },
      { title: "Contributing to Python Management SDK 3.0", path: "/code/contribute-sdk/" },
      { title: "Versioning", path: "/code/library-versions/" },
    ],
  },
];

export const reference = [
  {
    title: "References",
    path: "/docs/reference/",
    subLinks: [
      {
        title: 'Classic Engine Content',
        path: "/docs/reference/classic-engine/",
        subLinks: [
          { title: "Authentication API", path: "/docs/reference/api/authn/" },
          { title: "WebFinger API", path: "/docs/reference/api/webfinger/" },
        ]
      },
      { title: "Error Codes", path: "/docs/reference/error-codes/" },
      { title: "Event Types", path: "/docs/reference/api/event-types/" },
      {
        title: "Okta Expression Language",
        path: "/docs/reference/okta-expression-language/",
      },
      {
        title: "Expression Language in Identity Engine",
        path: "/docs/reference/okta-expression-language-in-identity-engine/",
      },
      {
        title: "Integrator Free Plan Org Configurations",
        path: "/docs/reference/org-defaults/",
      },
      {
        title: "Rate Limits",
        path: "/docs/reference/rate-limits/",
        subLinks: [
          {
            title: "Token and OAuth 2.0 app rate limits",
            path: "/docs/reference/rl2-token-oauth/",
          },
          {
            title: "Client-based rate limits",
            path: "/docs/reference/rl2-client-based/",
          },
          {
            title: "Burst rate limits",
            path: "/docs/reference/rl2-burst/",
          },
          {
            title: "Concurrency limits",
            path: "/docs/reference/rl2-concurrency/",
          },
          {
            title: "Monitor and troubleshoot rate limits",
            path: "/docs/reference/rl2-monitor/",
          },
          {
            title: "System Log events for rate limits",
            path: "/docs/reference/rl-system-log-events/",
          },
          {
            title: "Increase your rate limits",
            path: "/docs/reference/rl2-increase/",
          },
          {
            title: "Additional Rate limits",
            path: "/docs/reference/rl2-limits/",
          }
        ]
      },
      { title: "SSF Transmitter SET payload structures", path: "/docs/reference/ssf-transmitter-sets/" },
      { title: "System Log query", path: "/docs/reference/system-log-query/" },
      {
        title: "Test APIs with Postman",
        path: "/docs/reference/rest/",
      },
    ],
  },
];

export const releaseNotes = [
  {
    title: "Release Notes",
    path: "/docs/release-notes/",
    subLinks: [
      {
        title: "2026 - Identity Engine",
        path: "/docs/release-notes/2026-okta-identity-engine/",
      },
      {
        title: "2026 - Classic Engine",
        path: "/docs/release-notes/2026/"
      },
      {
        title: "2026 - Identity Governance",
        path: "/docs/release-notes/2026-okta-identity-governance/",
      },
      {
        title: "2026 - Privileged Access",
        path: "/docs/release-notes/2026-okta-privileged-access/",
      },
      {
        title: "2026 - Access Gateway",
        path: "/docs/release-notes/2026-okta-access-gateway/",
      },
      {
        title: "2026 - Aerial",
        path: "/docs/release-notes/2026-okta-aerial/",
      },
      {
        title: "2026 - Okta Open Source MCP Server",
        path: "/docs/release-notes/2026-okta-mcp-server/",
      },
      {
        title: "2026 - Developer Tools",
        path: "/docs/release-notes/2026-okta-dev-tools/",
      },
      {
        title: "Archive",
        path: "/docs/release-notes/archive",
        subLinks: [
          {
            title: "2025 - Classic Engine",
            path: "/docs/release-notes/2025/"
          },
          {
            title: "2025 - Identity Engine",
            path: "/docs/release-notes/2025-okta-identity-engine/",
          },
          {
            title: "2025 - Identity Governance",
            path: "/docs/release-notes/2025-okta-identity-governance/"
          },
          {
            title: "2025 - Privileged Access",
            path: "/docs/release-notes/2025-okta-privileged-access/",
          },
          {
            title: "2025 - Access Gateway",
            path: "/docs/release-notes/2025-okta-access-gateway/",
          }, 
          {
            title: "2025 - Aerial",
            path: "/docs/release-notes/2025-okta-aerial/",
          },
        ]
      },
    ],
  },
];
