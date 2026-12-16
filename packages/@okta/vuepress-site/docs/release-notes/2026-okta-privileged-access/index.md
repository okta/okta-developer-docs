---
title: Okta Privileged Access API release notes 2026
---

# Okta Privileged Access API release notes (2026)

<a href="/rss/privileged-access.xml">
  <img src="/img/icons/Feed-icon.svg" alt="RSS" width="20" height="20" />
  Subscribe to RSS
</a><br><br>

Okta Privileged Access (OPA) is available for both Okta Classic Engine and Okta Identity Engine.

## December

### Version 2026.51.0
<!-- Published on: 2026-12-16T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [Updates to the pam.security_policy.evaluate System Log event](#updates-to-the-pam-security-policy-evaluate-system-log-event) | December 16, 2026 | December 16, 2026 |

#### Updates to the pam.security_policy.evaluate System Log event

The`pam.security_policy.evaluate` System Log event now records allowed requests as well as denied ones, and shows which security policies and rules applied. You can use these details to audit how a user got access to a resource and to troubleshoot why a user can or can't reach it. The event covers secret and secret folder operations, Active Directory accounts, database accounts, and SaaS app account password operations, but not server access. See [Event Types](https://developer.okta.com/docs/reference/api/event-types/?q=pam.security_policy.evaluate). <!--OKTA-1258226 -->

### Version 2026.50.1
<!-- Published on: 2026-12-09T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [Assignments support for servers and server accounts is EA in Preview](#assignments-support-for-servers-and-server-accounts-is-ea-in-preview) | December 10, 2026 | |
| [Sync Now for SaaS app accounts is GA in Preview](#sync-now-for-saas-app-accounts-is-ga-in-preview) | December 10, 2026 | |
| [Searchable secrets by template field values](#searchable-secrets-by-template-field-values) | November 20, 2026 |December 4, 2026 |

#### Assignments support for servers and server accounts is EA in Preview

Assignments now supports servers and server accounts. Use Assignments to manage access to vaulted server accounts and just-in-time (JIT) individual server accounts, and to manage the sudo entitlements on those accounts. See the [Assignments API](https://developer.okta.com/docs/api/openapi/opa/opa/assignments). <!--OKTA-1230476 EA Preview Dec 10, 2026 -->

#### Sync Now for SaaS app accounts is GA in Preview

You can now apply a password that you set for a managed SaaS app account to the account's app. Set the sync_downstream parameter to true when you update an account password or when an admin sets a project account password. See the [Projects API](https://developer.okta.com/docs/api/openapi/opa/opa/projects) and the [SaaS Application Accounts API](https://developer.okta.com/docs/api/openapi/opa/opa/saas-app-accounts). <!-- OKTA-1307635, FF: pam_saas_sync_now, GA preview Dec 10, 2026 -->

#### Searchable secrets by template field values

The Secrets API now supports searching secrets by searchable secrets template field values, in addition to name and description, using the search query parameter. Okta never searches confidential values, such as passwords, and returns a field-value match only if you can reveal the secret. The new read-only searchable_field_values property returns those field values, keyed by field key name. See the [Secrets API](https://developer.okta.com/docs/api/openapi/opa/opa/secrets).<!-- OKTA-1307635, GA preview: Nov 20,2026 GA prod Dec 4, 2026 -->

## November

### Version 2026.47.1
<!-- Published on: 2026-11-18T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [Secrets by path APIs are GA](#secrets-by-path-apis-are-ga) | November 19, 2026 | |

#### Secrets by path APIs are GA

You can now manage secrets and secret folders by their path instead of by UUID. The new by-path endpoints identify a secret or folder by resource group name, project name, parent folder path, and name. You can create, retrieve, update, delete, and reveal secrets, and create, retrieve, update, and delete secret folders. See the [Secrets API](https://developer.okta.com/docs/api/openapi/opa/opa/secrets).
<!-- OKTA-1302859, OKTA-1251720 -->

### Version 2026.46.0
<!-- Published on: 2026-11-13T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [OPA Active Directory API resources are GA](#opa-active-directory-api-resources-are-ga) | May 26, 2025 | December 10, 2026 |

#### OPA Active Directory API resources are GA

You can now manage Okta Privileged Access (OPA) Active Directory (AD) integrations through the API. To enable this Early Access feature, contact Okta Support. See the [Manage Active Directory accounts](https://help.okta.com/okta_help.htm?type=oie&id=pam-ad-accounts) product documentation. The following OPA AD API resources are available:

* [Active Directory Accounts API](https://developer.okta.com/docs/api/openapi/opa/opa/tag/active-directory-accounts/)
* [Active Directory Connections API](https://developer.okta.com/docs/api/openapi/opa/opa/tag/active-directory-connections/)
* [Active Directory resources through the Projects API](https://developer.okta.com/docs/api/openapi/opa/opa/tag/projects/#tag/projects/operation/ListResourceGroupProjectActiveDirectoryAccounts)
<!--OKTA-928117 - EA, OKTA-1293838 - GA PAMActiveDirectoryEnabled -->

### Version 2026.45.1
<!-- Published on: 2026-11-04T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [Resource group and project in SaaS app account API responses](#resource-group-and-project-in-saas-app-account-api-responses) | November 3, 2026 | November 6, 2026 |

#### Resource group and project in SaaS app account API responses

The [List all SaaS app accounts](https://developer.okta.com/docs/api/openapi/opa/opa/saas-app-accounts/listallsaasappaccountsforsecurityadmin) `(GET /v1/teams/{team_name}/all_saas_app_accounts)` API response now includes the `resource_group` and `project` properties for each SaaS app account. See [SaaS Application Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/saas-app-accounts). <!-- OKTA-1299206, GA date: Nov 3, 2026 -->

## October

### Version 2026.44.0
<!-- Published on: 2026-10-28T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [Credential versioning for Okta Privileged Access database accounts is GA](#credential-versioning-for-okta-privileged-access-database-accounts-is-ga) | October 19, 2026 | October 23, 2026 |

#### Credential versioning for Okta Privileged Access database accounts is GA

Database account credentials in Okta Privileged Access now keep a version history. The new List credential versions for a database account (https://developer.okta.com/docs/api/openapi/opa/opa/database-accounts/listdatabaseaccountcredentialversions) endpoint returns version metadata without credential values. The [Reveal the credentials for a database account](https://developer.okta.com/docs/api/openapi/opa/opa/database-accounts/revealdatabaseaccountcredentials) endpoint accepts the `version_id` and `version_status` query parameters to reveal a specific version. See [Database Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/database-accounts). <!-- OKTA-1253479, FF: database_account_credential_versioning, Preview date: Oct 19, 2027 (EA) , Prod date: Oct 23, 2026 (GA) -->


### Version 2026.41.0
<!-- Published on: 2026-10-07T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [New exclude_rules query parameter for the Security Policies API is GA](#new-exclude-rules-query-parameter-for-the-security-policies-api-is-ga) | October 7, 2026 |
| [Developer documentation update in 2026.41.0](#developer-documentation-update-in-2026-41-0) | October 7, 2026 |

#### New exclude_rules query parameter for the Security Policies API is GA

You can now reduce the response size of the [List all security policies](https://developer.okta.com/docs/api/openapi/opa/opa/security-policy/listsecuritypolicies) endpoint by using the new `exclude_rules` query parameter. When set to `true`, the response returns an empty rules array for each security policy instead of the full array. If omitted or set to `false`, the full `rules` array is returned as before.
See the [Security Policy](https://developer.okta.com/docs/api/openapi/opa/opa/security-policy) API.


#### Developer documentation update in 2026.41.0

Beginning in October, Okta release version notations are changing from year.month to year.week. For example, 2026.10.0 will become 2026.41.0, where 41 indicates the week of the year that the deployment occurs. More information is available in this [knowledge base article](https://support.okta.com/help/s/article/okta-update-to-delivery-release-cadence-and-deployment-version-naming-in-october-2026)

## September

### Weekly release 2026.09.2
<!-- Published on: 2026-09-30T12:00:00Z -->
| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [Database privileged access management is GA](#database-privileged-access-management-is-ga) | May 29, 2026 | September 28, 2026 |
| [New properties for Assignments API is EA](#new-properties-for-assignments-api-is-ea) | September 28, 2026 | |

#### Database privileged access management is GA

Okta Privileged Access for databases helps minimize security risks by automatically discovering database user accounts, rotating and vaulting credentials, and enforcing policy-based multifactor authentication or manual approvals for access. The newly introduced APIs let you discover accounts, manage connections to PostgreSQL and MySQL databases, and configure secure gateway orchestrator connectivity.
See the [Database Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/database-accounts), [Database Connections](https://developer.okta.com/docs/api/openapi/opa/opa/database-connections), and [Infrastructure Orchestrators](https://developer.okta.com/docs/api/openapi/opa/opa/infrastructure-orchestrators) APIs.
<!-- OKTA-1101128, FF: pam_databases, preview date: May 29, 2026, prod date: Sep 28, 2026 -->

#### New properties for Assignments API is EA

The Assignments API now returns `created_by` and `updated_by` properties on assignment list and detail responses, so you can see who created and last updated each assignment. See [Assignments](https://developer.okta.com/docs/api/openapi/opa/opa/assignments) API.

### Weekly release 2026.09.1
<!-- Published on: 2026-09-17T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [Plain-text secrets is GA](#plain-text-secrets-is-ga) | September 17, 2026 | September 17, 2026 |

#### Plain-text secrets is GA

You can now create, update, and reveal Okta Privileged Access (OPA) secrets using plain text instead of client-side envelope encryption. Use the new `plain_text` parameter on create and update requests, and `use_plain_text` on reveal requests. See the [Secrets](https://developer.okta.com/docs/api/openapi/opa/opa/tag/secrets/) API.

## August

### Weekly release 2026.08.4
<!-- Published on: 2026-09-03T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [Simplified privileged access management with Assignments](#simplified-privileged-access-management-with-assignments) | August 31, 2026 | |
| [Manual password configuration for resource credentials](#manual-password-configuration-for-resource-credentials) | August 31, 2026 | |
| [Workload access control for secrets](#workload-access-control-for-secrets) | September 3, 2026 | |
| [Bulk password rotation for Active Directory accounts](#bulk-password-rotation-for-active-directory-accounts) | August 31, 2026 | |

#### Simplified privileged access management with Assignments

Security admins can now use Assignments in Okta Privileged Access to streamline and manage access to privileged resources at scale. This relationship-aware model reduces redundant permission records by replacing thousands of static assignments with dynamic policies. See [Assignments](https://developer.okta.com/docs/api/openapi/opa/opa/assignments) API and [Relationships](https://developer.okta.com/docs/api/openapi/opa/opa/relationships) API.

#### Manual password configuration for resource credentials

You can now set passwords for Active Directory, SaaS, and Okta Universal Directory service accounts without triggering target system synchronization. This enhancement simplifies account migration and onboarding workflows while preserving continuous access to connected accounts. See [Projects](https://developer.okta.com/docs/api/openapi/opa/opa/projects) API.

#### Workload access control for secrets

Security admins can now extend least-privilege access controls to machine identities by assigning workload roles to secret policies. This allows workloads to perform operations on secrets while generating individual workload audit logs for tracking. See [Secrets](https://developer.okta.com/docs/api/openapi/opa/opa/secrets) API.

#### Bulk password rotation for Active Directory accounts

Admins can now force password rotation for up to 100 Active Directory accounts simultaneously within a project. This enhancement streamlines daily administrative workflows by eliminating the need to rotate individual account passwords manually. See [Active Directory Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/active-directory-accounts) API.

### Weekly release 2026.08.2
<!-- Published on: 2026-08-20T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [SaaS Application Accounts APIs now support workload_end_user role is GA](#saas-application-accounts-apis-now-support-workload_end_user-role-is-ga) | August 20, 2026 | |
| [API keys for workload connections is GA](#api-keys-for-workload-connections-is-ga) | August 20, 2026 | |
| [Static JWKS content for workload connections is GA](#static-jwks-content-for-workload-connections-is-ga) | August 20, 2026 | |

#### SaaS Application Accounts APIs now support workload_end_user role is GA

The SaaS Application Accounts APIs now support workload principals (non-human identity) through the workload_end_user role. In addition, you can now filter end-user SaaS app instances and SaaS app service accounts using the new app_instance_name, account_name, and username query parameters. See the [SaaS Application Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/saas-app-accounts) API and [Available roles](https://developer.okta.com/docs/api/openapi/opa#available-roles). <!-- OKTA-1103325, FF: cedar_pam_saas_nhi, Preview Aug 20, 2026 -->

#### API keys for workload connections is GA

Okta Privileged Access now supports API keys as an authentication method for workload connections. See [Workload Connections](https://developer.okta.com/docs/api/openapi/opa/opa/workload-connections).  <! --- FF: nhi_api_key, Preview Aug 20, 2026 -->

#### Static JWKS content for workload connections is GA

You can now configure Non-Human Identity workload connections to verify JWTs using static JWKS content. This enables workload authentication for high-security on-premises systems without requiring public key discovery endpoints. See [Workload Connections](https://developer.okta.com/docs/api/openapi/opa/opa/workload-connections).
<!-- OKTA-1156336, FF : nhi_static_jwks, Preview Aug 20, 2026 -->

### Monthly release 2026.08.0
<!-- Published on: 2026-08-03T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ----------------------- |
| [Credential version history is GA](#credential-version-history-is-ga) | August 5, 2026 | August 12, 2026 |
| [Okta Privileged Access automated app provisioning is GA](#okta-privileged-access-automated-app-provisioning-is-ga) | August 5, 2026 | September 14, 2026 |

#### Credential version history is GA

Okta Privileged Access users can now retrieve a credential's version history and reveal credential versions for secrets, Active Directory accounts, SaaS app accounts, and Okta Universal Directory accounts. See [Secrets](https://developer.okta.com/docs/api/openapi/opa/opa/secrets), [Active Directory Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/active-directory-accounts), [SaaS Application Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/saas-app-accounts), and [Okta Universal Directory Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/okta-universal-directory-accounts).
<!-- OKTA-1171394, FF: active_directory_credential_versioning updates, generic_secrets_versioning, app_and_okta_account_credential_versioning  -->

#### Okta Privileged Access automated app provisioning is GA

Okta Privileged Access is now automatically provisioned in your org when your subscription becomes active. You no longer need to manually add the app from the OIN catalog or configure SCIM provisioning. See [Set up Okta Privileged Access](https://help.okta.com/okta_help.htm?type=oie&id=ext-pam-setup).

## July

### Weekly release 2026.07.2
<!-- Published on: 2026-07-15T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Move secrets is GA](#move-secrets-is-ga) | July 9, 2026 | July 15, 2026 |

#### Move secrets is GA

You can now move a secret to a different folder to better align with your team's organizational structure or security policies. You can move the secrets to a different folder within the same project, across projects within a resource group, or across resource groups. See [Secrets](https://developer.okta.com/docs/api/openapi/opa/opa/secrets) API. <!-- OKTA-972048, FF: pam_move_secret, Preview date: July 9, 2026, GA Prod date: July 15, 2026-->

### Weekly release 2026.07.1
<!-- Published on: 2026-07-09T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Move secrets is EA](#move-secrets-is-ea) | July 9, 2026 |

#### Move secrets is EA

You can now move a secret to a different folder to better align with your team's organizational structure or security policies. You can move the secrets to a different folder within the same project, across projects within a resource group, or across resource groups. See [Secrets](https://developer.okta.com/docs/api/openapi/opa/opa/secrets) API. <!-- OKTA-972048, FF: pam_move_secret, Preview date: July 9, 2026 -->

## June

### Weekly release 2026.06.3
<!-- Published on: 2026-06-24T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [New configuration option for password generation is GA](#new-configuration-option-for-password-generation-is-ga) | June 24, 2026 |

#### New configuration option for password generation is GA

The new `exclude_certain_characters` parameter in the [Projects API](https://developer.okta.com/docs/api/openapi/opa/opa/projects) allows you to exclude any combination of letters, digits, and punctuation characters from generated passwords.

### Weekly release 2026.06.2
<!-- Published on: 2026-06-17T12:00:00Z -->
 Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | -----------------------|
| [Bug fixed in 2026.06.2](#bug-fixed-in-2026-06-2)| June 17, 2026 | June 17, 2026 |

#### Bug fixed in 2026.06.2

When an end user with only the `reveal_password` privilege attempted to rotate or update a password for a managed SaaS app account, the request returned the `HTTP 204` status code. (OKTA-1198356)

### Monthly release 2026.06.0
<!-- Published on: 2026-06-03T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | -----------------------|
| [Service accounts is GA in Production](#service-accounts-is-ga-in-production) | May 6, 2026 | June 3, 2026 |

#### Service accounts is GA in Production

The new Okta Managed User Accounts API is now available for Okta Privileged Access-enabled orgs. Okta Privileged Access secures SaaS service accounts that allows customers to monitor, manage, and control access to service accounts in their SaaS apps. Okta users designated with privileged access are treated as service accounts that resource admins can assign to resource groups and projects, and security admins can create policies to configure which users can access them. The Okta Managed User Accounts API provides operations to manage these user accounts in Okta Universal Directory with OPA.
This feature is available only if you're subscribed to Okta Privileged Access. Ensure that you've set up the Okta Privileged Access app before creating app accounts through the API.

See [Okta Managed User Accounts](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/oktamanageduseraccount), [Service Accounts](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/serviceaccount), and [Manage service accounts](https://help.okta.com/okta_help.htm?type=oie&id=ud-privileged-acnt).

<!-- OKTA-1165876, OKTA-955102 FF: SERVICE_ACCOUNTS and CUSTOM_ADMIN_ROLE_SERVICE_ACCOUNTS preview date: May 6, 2026 -->

## May

### Weekly release 2026.05.3
<!-- Published on: 2026-05-27T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | -----------------------|
| [On-demand password rotation for server accounts is GA](#on-demand-password-rotation-for-server-accounts-is-ga) | May 14, 2026 | May 27, 2026 |
| [Database privileged access management is EA](#database-privileged-access-management-is-ea) | May 29, 2026 | |


#### On-demand password rotation for server accounts is GA

You can now rotate passwords for server accounts on-demand instead of waiting for the scheduled rotation interval. Use the new [Rotate the password for a server account]( https://developer.okta.com/docs/api/openapi/opa/opa/server-accounts/rotateserveraccountpassword) endpoint to initiate rotation, grant access to end users through the new `rotate_password` security policy privilege, and track the password sync status through the `secret_sync_status` field on the server account. You can also enable or disable initial password rotation for newly discovered managed accounts through the `enable_initial_server_account_password_rotation` password policy setting.
See [Server Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/server-accounts), [Projects](https://developer.okta.com/docs/api/openapi/opa/opa/projects), and [Security Policy](https://developer.okta.com/docs/api/openapi/opa/opa/security-policy).

<!-- OKTA-963826 FF: pam_server_account_rotate_now preview date: May 14, 2026, prod date: May 28, 2026 -->

#### Database privileged access management is EA

Okta Privileged Access for databases helps minimize security risks by automatically discovering database user accounts, rotating and vaulting credentials, and enforcing policy-based multifactor authentication or manual approvals for access.The newly introduced APIs lets you discover accounts, manage connections to PostgreSQL and MySQL databases, and configure secure gateway orchestrator connectivity.
See [Database Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/database-accounts), [Database Connections](https://developer.okta.com/docs/api/openapi/opa/opa/database-connections), and [Infrastructure Orchestrators](https://developer.okta.com/docs/api/openapi/opa/opa/infrastructure-orchestrators) APIs.
<!-- OKTA-1101128, FF: pam_databases, preview date: May 29, 2026 -->

### Weekly release 2026.05.1
<!-- Published on: 2026-05-14T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [On-demand password rotation for server accounts is EA](#on-demand-password-rotation-for-server-accounts-is-ea) | May 14, 2026 |

#### On-demand password rotation for server accounts is EA

You can now rotate passwords for server accounts on-demand instead of waiting for the scheduled rotation interval. Use the new [Rotate the password for a server account]( https://developer.okta.com/docs/api/openapi/opa/opa/server-accounts/rotateserveraccountpassword) endpoint to initiate rotation, grant access to end users through the new `rotate_password` security policy privilege, and track the password sync status through the `secret_sync_status` field on the server account. You can also enable or disable initial password rotation for newly discovered managed accounts through the `enable_initial_server_account_password_rotation` password policy setting.
See [Server Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/server-accounts), [Projects](https://developer.okta.com/docs/api/openapi/opa/opa/projects), and [Security Policy](https://developer.okta.com/docs/api/openapi/opa/opa/security-policy).

<!-- OKTA-963826 FF: pam_server_account_rotate_now preview date: May 14, 2026 -->


### Monthly release 2026.05.0
<!-- Published on: 2026-05-06T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Service accounts is GA](#service-accounts-is-ga)| May 6, 2026 |

#### Service accounts is GA

The new Okta Managed User Accounts API is now available for Okta Privileged Access-enabled orgs. Okta Privileged Access secures SaaS service accounts that allows customers to monitor, manage, and control access to service accounts in their SaaS apps. Okta users designated with privileged access are treated as service accounts that resource admins can assign to resource groups and projects, and security admins can create policies to configure which users can access them. The Okta Managed User Accounts API provides operations to manage these user accounts in Okta Universal Directory with OPA.

This feature is available only if you're subscribed to Okta Privileged Access. Ensure that you've set up the Okta Privileged Access app before creating app accounts through the API.

See [Okta Managed User Accounts](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/oktamanageduseraccount), [Service Accounts](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/serviceaccount) and [Manage service accounts](https://help.okta.com/okta_help.htm?type=oie&id=ud-privileged-acnt).

<!-- OKTA-1165876, OKTA-955102 FF: SERVICE_ACCOUNTS and CUSTOM_ADMIN_ROLE_SERVICE_ACCOUNTS preview date: May 6, 2026 -->

## April

### Weekly release 2026.04.2
<!-- Published on: 2026-04-15T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.04.2](#bug-fixed-in-2026-04-2)| April 15, 2026 |

#### Bugs fixed in 2026.04.2

The Rotate Password endpoint (`POST v1/teams/{team_name}/active_directory/{ad_connection_id}/accounts/{ad_account_id}/rotate_password`) for Okta user account credentials returned a success status even when the password rotation failed at the Active Directory level. (OKTA-1140010)


### Monthly release 2026.04.0
<!-- Published on: 2026-04-02T12:00:00Z -->
| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Workload identity for automation is now available in Okta Privileged Access](#workload-identity-for-automation-is-now-available-in-okta-privileged-access)  | March 30, 2026 |

#### Workload identity for automation is now available in Okta Privileged Access

Workload identity for automation eliminates the need for hardcoded API keys or service account secrets. It does this by using a workload's native platform identity and a runtime OIDC token to securely authenticate automated workloads. This works with platforms like GitHub Actions, GitLab CI, Google Cloud Platform, and Azure Managed Identity. See [Workload Connections](https://developer.okta.com/docs/api/openapi/opa/opa/workload-connections) and [Workload Roles](https://developer.okta.com/docs/api/openapi/opa/opa/workload-roles).<!-- OKTA-1067447, FF: NHI, Preview release: March 30, 2026 -->

## March

### Weekly release 2026.03.3
<!-- Published on: 2026-03-26T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
|--------|--------------------------|-----------------------|
| [Enhancements for SSH connectivity for Active Directory domains](#enhancements-for-ssh-connectivity-for-active-directory-domains) | March 26, 2026 | April 8, 2026 |

#### Enhancements for SSH connectivity for Active Directory domains

Security policies now support SSH session connectivity for Linux servers joined to an Active Directory domain. This feature allows you to enable server authentication using Active Directory accounts. See [Security Policy API](https://developer.okta.com/docs/api/openapi/opa/opa/security-policy).
<!--OKTA-1003207, FF: pam_active_directory_server_ssh., GA Preview date: 26 March -->

### Weekly release 2026.03.2
<!-- Published on: 2026-03-18T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
|--------|--------------------------| -----------------------|
| [New password management options for on-premises SaaS app accounts is GA](#new-password-management-options-for-on-premises-saas-app-accounts-is-ga) | February 25, 2026 | March 18, 2026 |

#### New password management options for on-premises SaaS app accounts is GA

You can now configure password rotation for managed on-premises app accounts that require a current password to rotate. This enhancement also allows authorized users to manually override stored passwords in Okta Privileged Access to resolve out-of-sync credentials. New API endpoints allow you to list, retrieve, and update these strategies:

* `GET /v1/teams/{team_name}/connections/saas_apps`
* `GET /v1/teams/{team_name}/connections/saas_apps/{saas_app_instance_id}`
* `PATCH /v1/teams/{team_name}/connections/saas_apps/{saas_app_instance_id}`

See the [SaaS Application Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/tag/saas-app-accounts/#tag/saas-app-accounts) API.
<!-- OKTA-1010336, FF: rotate_saas_pwd_with_last_pwd , Prod date: March 18 -->

### Weekly release 2026.03.1
<!-- Published on: 2026-03-11T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
|--------|--------------------------| -----------------------|
| [Enhanced filtering for end-user resource APIs](#enhanced-filtering-for-end-user-resource-apis) | March 4, 2026 | March 9, 2026 |

#### Enhanced filtering for end-user resource APIs

You can now use the contains query parameter to filter results by name when listing Universal Directory service accounts, SaaS app instances, and SaaS app service accounts. See [List all accessible Universal Directory service accounts](https://developer.okta.com/docs/api/openapi/opa/opa/okta-universal-directory-accounts/listoktaudserviceaccountsenduser), [List the end user SaaS app instances](https://developer.okta.com/docs/api/openapi/opa/opa/saas-app-accounts/listsaasapplicationsaccessiblebyuser), and [List all end user SaaS app service accounts](https://developer.okta.com/docs/api/openapi/opa/opa/saas-app-accounts/listsaasapplicationserviceaccountsenduser).
<!-- OKTA-953339, FF: pam_saas_app_enduser_contains_filter -->

### Monthly release 2026.03.0
<!-- Published on: 2026-03-04T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Developer documentation update in 2026.03.0](#developer-documentation-update-in-2026-03-0) | March 4, 2026 |

#### Developer documentation update in 2026.03.0

Okta's [API reference pages](https://developer.okta.com/docs/api/) are undergoing a migration, which started on February 24. While the look and feel may vary across pages during this time, all technical documentation remains accurate and up to date.

## February

### Weekly release 2026.02.3
<!-- Published on: 2026-02-25T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
|--------|--------------------------| -----------------------|
|[New System Log event for password rotation changes](#new-system-log-event-for-password-rotation-changes)| February 25, 2026| |
|[New password management options for on-premises SaaS app accounts is EA](#new-password-management-options-for-on-premises-saas-app-accounts-is-ea)|February 25, 2026| |

#### New System Log event for password rotation changes

A new System Log event (`pam.app.update`) has been added to track changes to the password rotation strategy for apps connected to Okta Privileged Access. You can use this event to track configuration changes that impact the management of credentials for connected app accounts. See [Event Types](/docs/reference/api/event-types/).

#### New password management options for on-premises SaaS app accounts is EA

You can now configure password rotation for managed on-premises app accounts that require a current password to rotate. This enhancement also allows authorized users to manually override stored passwords in Okta Privileged Access to resolve out-of-sync credentials.
New API endpoints allow you to list, retrieve, and update these strategies:

 - `GET /v1/teams/{team_name}/connections/saas_apps`

 - `GET /v1/teams/{team_name}/connections/saas_apps/{saas_app_instance_id}`

 - `PATCH /v1/teams/{team_name}/connections/saas_apps/{saas_app_instance_id}`

See [SaaS Application Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/tag/saas-app-accounts/#tag/saas-app-accounts).

### Weekly release 2026.02.2
<!-- Published on: 2026-02-20T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
|--------|--------------------------| -----------------------|
| [Enhanced filtering for Sudo Commands API](#enhanced-filtering-for-the-sudo-commands-api) | February 12, 2026 | February 17, 2026 |
| [New List Secret Templates endpoint is GA](#new-list-secret-templates-endpoint-is-ga)| February 11, 2026 | February 18, 2026 |
| [Server Account reveal password configuration is GA](#server-account-reveal-password-configuration-is-ga) | February 19, 2026 | February 25, 2026  |

#### Enhanced filtering for the Sudo Commands API

You can now filter the [List all sudo command bundles](https://developer.okta.com/docs/api/openapi/opa/opa/tag/sudo-commands/#tag/sudo-commands/operation/ListSudoCommandBundles) operation using the new `contains` parameter. This parameter filters and limits the results to sudo command bundles where the name matches the provided search string. <!-- OKTA-953347, FF: table_migration_sudo_commands -->

#### New List Secret Templates endpoint is GA

Okta Privileged Access now provides a new [List Secret Templates](https://developer.okta.com/docs/api/openapi/opa/opa/tag/secrets/#tag/secrets/operation/ListSecretTemplates) endpoint in the [Secrets](https://developer.okta.com/docs/api/openapi/opa/opa/tag/secrets/) API. This endpoint allows teams to list and discover available secret templates. <!-- OKTA-971893, FF: pam_secret_templates -->

#### Server Account reveal password configuration is GA

Authorized end users can now retrieve managed server account passwords through the Server Accounts API. See the [Server Account API](https://developer.okta.com/docs/api/openapi/opa/opa/tag/server-accounts/#tag/server-accounts ). <!-- OKTA-963820 Server Accounts for Reveal preview date: Feb 19, 2025, FF: pam_server_account_reveal_password-->

### Monthly release 2026.02.0
<!-- Published on: 2026-02-11T12:00:00Z -->

| Change | Expected in Preview Orgs | Expected in Production |
| ------ | ------------------------ | ---------------------- |
| [Enhanced filtering for Active Directory domains API is EA](#enhanced-filtering-for-active-directory-domains-api-is-ea) | February 4, 2026 | February 11, 2026 |
| [Enhanced filtering for Active Directory accounts API is EA](#enhanced-filtering-for-active-directory-accounts-api-is-ea) | February 4, 2026 | February 10, 2026 |
| [New List Secret Templates endpoint is EA](#new-list-secret-templates-endpoint-is-ea) | February 5, 2026 |
| [Developer documentation updates in 2026.02.0](#developer-documentation-updates-in-2026-02-0) | February 4, 2026 |

#### Enhanced filtering for Active Directory domains API is EA

You can now filter the [List all Active Directory domains](https://developer.okta.com/docs/api/openapi/opa/opa/tag/active-directory-accounts/#tag/active-directory-accounts/operation/ListActiveDirectoryDomains) operation using the new parameter `contains`. This parameter filters and limits the results to domains where the name matches the provided search string. <!-- OKTA-953408, FF: pam_active_directory_enduser_domain_contains_filter -->

#### Enhanced filtering for Active Directory accounts API is EA

You can now filter the [List all discovered Active Directory accounts](https://developer.okta.com/docs/api/openapi/opa/opa/tag/active-directory-accounts/#tag/active-directory-accounts/operation/listActiveDirectoryAccounts) operation using the new `contains_account_name_or_assigned_opa_user` parameter. This parameter filters and limits the results to AD accounts where the User Principal Name (UPN), Security Account Manager (SAM) name, or assigned user name that matches the provided search string. <!-- OKTA-977735, FF: pam_active_directory_account_search-->

#### New List Secret Templates endpoint is EA

Okta Privileged Access now provides a new [List Secret Templates](https://developer.okta.com/docs/api/openapi/opa/opa/tag/secrets/#tag/secrets/operation/ListSecretTemplates) endpoint in the [Secrets](https://developer.okta.com/docs/api/openapi/opa/opa/tag/secrets/) API. This endpoint allows teams to list and discover available secret templates. <!-- OKTA-971893, FF: pam_secret_templates-->

#### Developer documentation updates in 2026.02.0

The Okta developer portal search results now include the API references.

## January

### Weekly release 2026.01.2
<!-- Published on: 2026-01-29T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Service account password rotation](#service-account-password-rotation)| January 28, 2026 |

#### Service account password rotation

The [Okta Universal Directory Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/tag/okta-universal-directory-accounts/#tag/okta-universal-directory-accounts/operation/oktaUDAccountRotatePassword) and [SaaS Application Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/tag/saas-app-accounts/#tag/saas-app-accounts/operation/saasAppAccountRotatePassword) APIs now support password rotation for Service and SaaS accounts. Additionally, the new `skipRotation` parameter in the [Staged Service Accounts](https://developer.okta.com/docs/api/openapi/opa/opa/tag/staged-service-accounts/#tag/staged-service-accounts/operation/AssignStagedServiceAccount) API allows you to control whether a password rotates immediately upon assignment.

### Monthly release 2026.01.0
<!-- Published on: 2026-01-08T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Developer documentation update in 2026.01.0](#developer-documentation-update-in-2026-01-0) | January 7, 2026 |

#### Developer documentation update in 2026.01.0

The Okta API release notes now provide an RSS feed for each API release note category: [Classic Engine](/docs/release-notes/2026/), [Identity Engine](/docs/release-notes/2026-okta-identity-engine/), [Identity Governance](/docs/release-notes/2026-okta-identity-governance/), [Privileged Access](/docs/release-notes/2026-okta-privileged-access/), [Access Gateway](/docs/release-notes/2026-okta-access-gateway/), and [Aerial](/docs/release-notes/2026-okta-aerial/). Click the RSS icon to subscribe.