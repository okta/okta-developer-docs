---
title: Okta Identity Governance API release notes 2026
---

# Okta Identity Governance API release notes (2026)

<a href="/rss/identity-governance.xml">
  <img src="/img/icons/Feed-icon.svg" alt="RSS" width="20" height="20" />
  Subscribe to RSS
</a><br><br>

Okta Identity Governance is available for both Okta Classic Engine and Okta Identity Engine.

## December

### Version 2026.50.1
<!-- Published on: 2026-12-09T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [AI Insights for access request approvals is self-service EA](#ai-insights-for-access-request-approvals-is-self-service-ea) | December 9, 2026 |
| [Stage certification campaigns before launch is GA in Production](#stage-certification-campaigns-before-launch-is-ga-in-production) | September 16, 2026 |
| [Submit individual entitlement requests is self-service EA](#submit-individual-entitlement-requests-is-self-service-ea) | December 9, 2026 |

#### AI Insights for access request approvals is self-service EA

Okta Identity Governance now provides Access Request approvers with AI-powered insights and recommendations to streamline and strengthen access decision-making. When a request created from a Request Condition for an app, group, or entitlement bundle reaches its first approval step, approvers receive an automated recommendation to either approve the request or review it more closely, accompanied by explanatory context. These insights analyze key risk and behavioral signals, including the user's request history, app usage, separation-of-duties conflicts, recent profile changes, and resource sensitivity, and are surfaced directly where approvers work, across the Access Requests web app, email, Slack, and Microsoft Teams.

To generate AI insights for access request approvals through the API, see the [Generate the request approval insights](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/requests/generaterequestapprovalinsightsv2) operation. To review requests with AI insights generated, see `approvalInsights` in a [Retrieve a request](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/requests/getrequestv2) response.

This is an Early Access release. See [Enable self-service features](https://help.okta.com/en-us/content/topics/security/manage-ea-and-beta-features.htm) for **Access Requests - AI Insights for Approvals**.
<!-- OKTA-1239034 ACCESS_REQUESTS_APPROVAL_RECOMMENDATIONS Preview: Dec 9, 2026 -->

#### Stage certification campaigns before launch is GA in Production

Staging a campaign lets you preview target users, resources, and reviewer assignments in advance to ensure accurate scope, fix configuration errors, and guarantee that requests reach the correct reviewers from day one. See [Generate a staged campaign](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/generatecampaignstaging).
<!-- OKTA-1268371 IGA_ACCESS_CERT_CAMPAIGN_STAGING, Preview: Sept 16, 2026 -->

#### Submit individual entitlement requests is self-service EA

Okta Identity Governance now supports submitting individual entitlement requests, allowing employees to request specific, fine-grained app permissions directly from the Access Request catalog without needing pre-configured entitlement bundles. Previously, granting granular permissions for complex apps such as Salesforce or SAP required admins to create and maintain separate bundles for every permission combination, resulting in significant administrative overhead. With this update, users can select and request the exact entitlements they need. Each entitlement request is routed automatically through existing approval workflows, so admins can grant precise access without bundle sprawl.

For creating requestable entitlements, see `accessScopeSettings.type` in [Create a request condition](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-conditions/createresourcerequestconditionv2) and [Update the request condition](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-conditions/updateresourcerequestconditionv2).

For entitlement value resources in [catalog entries](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/catalogs/getcatalogentryv2), see `relatedEntity` and `childRelatedEntityTypes` properties.

This is an Early Access release. See [Enable self-service features](https://help.okta.com/en-us/content/topics/security/manage-ea-and-beta-features.htm) for **Access Request - Individual Entitlement Requests**.
<!-- OKTA-1341602 OKTA-1341582 ACCESS_REQUESTS_ENTITLEMENTS Preview: Dec 9, 2026 -->

### Version 2026.48.0
<!-- Published on: 2026-12-02T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Automate access request management with Tasks APIs is GA in Production](#automate-access-request-management-with-tasks-apis-is-ga-in-production) | May 20, 2026 |
| [Cancel request APIs are GA in Production](#cancel-request-apis-are-ga-in-production) | September 10, 2026 |
| [Unified requester experience is GA in Production](#unified-requester-experience-is-ga-in-production) | July 16, 2025 |

#### Automate access request management with Tasks APIs is GA in Production

The Tasks APIs allow admins to automate the management of in-flight access requests and build custom approval logic using tools like Okta Workflows. These APIs enable the integration of the access request lifecycle into custom portals, IT Service Management (ITSM) tools, custom CLIs, or chatbots.

These APIs are only available for access requests managed by conditions:

* **Management APIs** > **Access Request - V2** > [Tasks](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/tasks)
* **End user APIs** > [My Tasks](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-tasks)

See [Manage and customize open-access requests](/docs/guides/iga-ar-tasks/main/).
<!-- OKTA-1328920 OKTA-1162968 IN_FLIGHT_REQUEST_API -->

#### Cancel request APIs are GA in Production

Okta Identity Governance (OIG) has added three new cancel-request API endpoints to give orgs improved control over the lifecycles of active and pending access requests. These endpoints allow admins and end users to programmatically cancel unnecessary requests. They enable the integration of access request lifecycle management into custom portals, IT Service Management (ITSM) tools, custom CLIs, or chatbots.

These new cancel request endpoints support canceling both requests built with Request Types (V1 APIs) and those built with Request Conditions (V2 APIs). See

* **Management APIs** > **Access Request - V2** > **Requests** > [Update a request](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/requests/updaterequestv2)
* **Management APIs** > **Access Request - V1** > **Requests** > [Update a request](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v1-reference/requests/updaterequest)
* **End user APIs** > **My requests** > [Update my request](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-requests/updatemyrequestv2)
<!-- OKTA-1328920 OKTA-1263857 IN_FLIGHT_REQUEST_API -->

#### Unified requester experience is GA in Production

Use this feature to create a consistent and unified experience for initiating requests in End-User Dashboard, Slack, and Microsoft Teams regardless of whether the request is managed by conditions or request types. This gives you the flexibility to use either or both methods together to manage resource access without altering the requester experience.

* Request types now appear as tiles in the End-User Dashboard's resource catalog alongside other resources. Your settings for a request type's audience continue to govern which users can view the request type on their dashboard and request access.
* In Slack and Microsoft Teams, users can now request access to resources that are governed by access request conditions, and the user experience for requesting resources that are managed by request types has also been changed. Additionally, in the Okta Access Requests app, the **Access requests** page has been renamed to **Resource catalog**, and clicking it redirects requesters to the resource catalog on the End-User Dashboard. The **Request types** section in the web app is only visible to admins and team members who own the request type. See [Create requests](https://help.okta.com/okta_help.htm?type=oie&id=ext-ar-create-manage-reqs).

The following Access Request API updates have been made to support the unified requester experience:

* New `REQUEST_TYPE` option for [accessScopeType](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/requests/listallrequestsv2#requests/listallrequestsv2/t=response&c=200&path=data/requested/accessscopetype) in the Requests API
* New [validRequestOnBehalfOfSettings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/getrequestsettingsv2#request-settings/getrequestsettingsv2/t=response&c=200&path=validrequestonbehalfofsettings) property for the Request Settings API
* [Related entry link updates for catalog entry responses](/docs/release-notes/2025-okta-identity-governance/#related-entity-link-updates-for-catalog-entry-responses)
* [List all access request catalog entries for a user](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/catalogs/listalldefaultuserentriesv2)
<!-- OKTA-968620 ACCESS_REQUESTS_UNIFIED_CATALOG -->

## November

### Version 2026.47.1
<!-- Published on: 2026-11-18T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Certify unmanaged accounts for AD and Entra ID groups is EA](#certify-unmanaged-accounts-for-ad-and-entra-id-groups-is-ea) | November 18, 2026 |
| [Certify intra-app group based separation of duties violations is self-service EA](#certify-intra-app-group-based-separation-of-duties-violations-is-self-service-ea) | November 18, 2026 |

#### Certify unmanaged accounts for AD and Entra ID groups is EA

Certify unmanaged accounts associated with AD and Entra ID groups using campaigns to reduce drifts in access between Okta and Active Directory or Entra ID. This feature gives you more control over accounts to meet your security and governance needs. See [Certify unmanaged accounts](https://help.okta.com/okta_help.htm?type=oie&id=csh-certify-unmanaged-accounts) in the product documentation.

To [create a campaign](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign) for unmanaged accounts with AD and Entra ID groups, set `principalScopeSettings.groupMemberScopeSettings` when `resourceSettings.type` is `GROUP` and `userScopeSettings.type` is `UNMANAGED`.
<!-- OKTA-1318722 IGA_ACCESS_CERT_CERTIFY_UNMANAGED_AD_OFFICE365_APP_GROUP_MEMBERS -->

#### Certify intra-app group based separation of duties violations is self-service EA

Run campaigns to review and remediate existing user access if they have an intra-app group separation of duties (SOD) rule conflict. When you create a resource campaign that reviews groups, select **Predefined user scope** on the **Identities** page, and then select **Have separation of duties (SOD) conflicts**. This feature is available for groups associated with apps that don't have **Entitlement Management** enabled. See [Create resource campaigns](https://help.okta.com/okta_help.htm?type=oie&id=ext-create-campaigns) in the product documentation.

To [create a campaign](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign) for users with intra-app group separation of duties (SOD) rule conflict, set `principalScopeSettings.onlyIncludeUsersWithSODConflicts` to true, `resourceSettings.targetTypes` to `GROUP`, and specify the specific target groups.

To see group conflicts on reviews, check for `data.riskRuleConflicts.type` of `GROUP_SEPARATION_OF_DUTIES` in the [Reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/reviews/listreviews) API.

This is an Early Access release. See [Enable self-service features](https://help.okta.com/en-us/content/topics/security/manage-ea-and-beta-features.htm).
<!-- OKTA-1321266 IGA_ACCESS_CERT_GROUP_SEPARATION_OF_DUTIES -->

### Version 2026.46.0
<!-- Published on: 2026-11-11T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Resource collections with Okta groups, Okta push groups, and non-Entitlement Management apps is GA in Production](#resource-collections-with-okta-groups-okta-push-groups-and-non-entitlement-management-apps-is-ga-in-production) | July 29, 2026 |
| [Increased Access Request task assignee limit](#increased-access-request-task-assignee-limit) | November 11, 2026 |
| [Certify resource collections - User campaigns is GA in Production](#certify-resource-collections-user-campaigns-is-ga-in-production) | March 11, 2026 |
| [Certify resource collections - Resource campaigns is GA in Production](#certify-resource-collections-resource-campaigns-is-ga-in-production) | January 28, 2026 |

#### Resource collections with Okta groups, Okta push groups, and non-Entitlement Management apps is GA in Production

The new [Collections - V2](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/collections-v2) API supports resource collections that include Okta groups, push groups, and apps, with or without entitlements (without requiring an opt-in to Entitlement Management). With this API, you can manage resource collections and directly assign a collection to a principal user. You can also create access certification campaigns to review and remediate collection access or streamline user access requests by configuring access request conditions. To learn more, see [Resource collection](https://help.okta.com/okta_help.htm?type=oie&id=csh-rc) in the product documentation.

<!-- OKTA-1227983, OKTA-1219090 IGA_COLLECTIONS_PHASE_TWO Prod date: Nov 12, 2025 -->
<!-- OKTA-1227983, OKTA-1219090 IGA_COLLECTIONS_PHASE_TWO Preview date: July 29, 2026 -->
<!-- OKTA-1313744,  IGA_COLLECTIONS_PHASE_TWO Flag GA Prod Prod date: Nov 11, 2026 -->

#### Increased Access Request task assignee limit

The maximum number of assigned users per task or question has been increased to 50 (previously 25).
<!-- OKTA-1256450, Preview: Nov 11, 2026 -->

#### Certify resource collections - User campaigns is GA in Production

Use access certification identity campaigns (previously called user campaigns) to certify user access to resource collections. Running identity campaigns for resource collections helps you reduce the volume of review items for reviewers and provide them with the context they need to make informed decisions. See [Create identity campaigns](https://help.okta.com/okta_help.htm?type=oie&id=csh-ac-uc-resource-scope) in the product documentation.

You can now run identity campaigns to certify more than just app and group resources. A new property (`targetTypes`) is now used in the [Create a campaign](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign) API request to specify the target resource for either identity or resource campaigns:

* The [`resourceSettings.targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) property replaces the previous [`resourcSettings.type`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/type) property. `resourceSettings.type` is still supported, but Okta recommends that you use `resourceSettings.targetTypes` for all future resource or identity campaigns.
* For `USER` campaigns, you can select multiple resources (`APPLICATION`, `GROUP`, `AI_AGENT_CONNECTION`, or `COLLECTION`) to target in the [`targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) array.
* For `RESOURCE` campaigns, you can only specify one resource (`APPLICATION`, `GROUP`, `COLLECTION`, `APP_SERVICE_ACCOUNT`, or `OKTA_SERVICE_ACCOUNT`) to target in the [`targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) array.
<!-- OKTA-1095098 IGA_ACCESS_CERT_CERTIFYING_COLLECTIONS_USER_CAMPAIGNS Prod date: Nov 12, 2026 -->
<!-- OKTA-1116762 IGA_ACCESS_CERT_CERTIFYING_COLLECTIONS_USER_CAMPAIGNS, Preview: March 11, 2026 -->

#### Certify resource collections - Resource campaigns is GA in Production

Use access certification resource campaigns to certify user access to resource collections. Rather than reviewing individual apps, entitlements, or bundles separately, running resource campaigns for resource collections helps you reduce the volume of review items for reviewers and provide them with the necessary context to make informed decisions.

A new `COLLECTION` resource option in the campaign [`resourceSettings.targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) property has been added to support resource collection campaigns.
<!-- OKTA-1095098 IGA_ACCESS_CERT_CERTIFYING_COLLECTIONS Prod date: Nov 12, 2026 -->
<!-- OKTA-1095098 IGA_ACCESS_CERT_CERTIFYING_COLLECTIONS Preview date: Jan 28, 2026 -->

## October

### Version 2026.44.0
<!-- Published on: 2026-10-28T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Unified requester experience is GA in Preview](#unified-requester-experience-is-ga-in-preview) | July 16, 2025 |
| [Certify resource collections - Resource campaigns is GA in Preview](#certify-resource-collections-resource-campaigns-is-ga-in-preview) | January 28, 2026 |
| [Certify resource collections - User campaigns is GA in Preview](#certify-resource-collections-user-campaigns-is-ga-in-preview) | March 11, 2026 |
| [Stage certification campaigns before launch is GA in Preview](#stage-certification-campaigns-before-launch-is-ga-in-preview) | September 16, 2026 |
| [Access Request email notification settings](#access-request-email-notification-settings) | October 28, 2026 |

#### Unified requester experience is GA in Preview

Use this feature to create a consistent and unified experience for initiating requests in End-User Dashboard, Slack, and Microsoft Teams regardless of whether the request is managed by conditions or request types. This gives you the flexibility to use either or both methods together to manage resource access without altering the requester experience.

* Request types now appear as tiles in the End-User Dashboard's resource catalog alongside other resources. Your settings for a request type's audience continue to govern which users can view the request type on their dashboard and request access.
* In Slack and Microsoft Teams, users can now request access to resources that are governed by access request conditions, and the user experience for requesting resources that are managed by request types has also been changed.
Additionally, in the Okta Access Requests app, the **Access requests** page has been renamed to **Resource catalog**, and clicking it redirects requesters to the resource catalog on the End-User Dashboard. The **Request types** section in the web app is only visible to admins and team members who own the request type. See [Create requests](https://help.okta.com/okta_help.htm?type=oie&id=ext-ar-create-manage-reqs).

The following Access Request API updates have been made to support the unified requester experience:

* New `REQUEST_TYPE` option for [accessScopeType](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/requests/listallrequestsv2#requests/listallrequestsv2/t=response&c=200&path=data/requested/accessscopetype) in the Requests API
* New [validRequestOnBehalfOfSettings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/getrequestsettingsv2#request-settings/getrequestsettingsv2/t=response&c=200&path=validrequestonbehalfofsettings) property for the Request Settings API
* [Related entry link updates for catalog entry responses](/docs/release-notes/2025-okta-identity-governance/#related-entity-link-updates-for-catalog-entry-responses)
* [List all access request catalog entries for a user](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/catalogs/listalldefaultuserentriesv2)
<!-- OKTA-968620 ACCESS_REQUESTS_UNIFIED_CATALOG -->

#### Certify resource collections - Resource campaigns is GA in Preview

Use access certification resource campaigns to certify user access to resource collections. Rather than reviewing individual apps, entitlements, or bundles separately, running resource campaigns for resource collections helps you reduce the volume of review items for reviewers and provide them with the necessary context to make informed decisions.

A new `COLLECTION` resource option in the campaign [`resourceSettings.targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) property has been added to support resource collection campaigns.
<!-- OKTA-1095098 IGA_ACCESS_CERT_CERTIFYING_COLLECTIONS -->

#### Certify resource collections - User campaigns is GA in Preview

Use access certification identity campaigns (previously called user campaigns) to certify user access to resource collections. Running identity campaigns for resource collections helps you reduce the volume of review items for reviewers and provide them with the context they need to make informed decisions. See [Create identity campaigns](https://help.okta.com/okta_help.htm?type=oie&id=csh-ac-uc-resource-scope) in the product documentation.

You can now run identity campaigns to certify more than just app and group resources. A new property (`targetTypes`) is now used in the [Create a campaign](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign) API request to specify the target resource for either identity or resource campaigns:

* The [`resourceSettings.targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) property replaces the previous [`resourcSettings.type`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/type) property. `resourceSettings.type` is still supported, but Okta recommends that you use `resourceSettings.targetTypes` for all future resource or identity campaigns.
* For `USER` campaigns, you can select multiple resources (`APPLICATION`, `GROUP`, `AI_AGENT_CONNECTION`, or `COLLECTION`) to target in the [`targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) array.
* For `RESOURCE` campaigns, you can only specify one resource (`APPLICATION`, `GROUP`, `COLLECTION`, `APP_SERVICE_ACCOUNT`, or `OKTA_SERVICE_ACCOUNT`) to target in the [`targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) array.
<!-- OKTA-1116762 IGA_ACCESS_CERT_CERTIFYING_COLLECTIONS_USER_CAMPAIGNS -->

#### Stage certification campaigns before launch is GA in Preview

Staging a campaign lets you preview target users, resources, and reviewer assignments in advance to ensure accurate scope, fix configuration errors, and guarantee that requests reach the correct reviewers from day one. See [Generate a staged campaign](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/generatecampaignstaging).
<!-- OKTA-1268371 IGA_ACCESS_CERT_CAMPAIGN_STAGING Preview: Sept 16, 2026 -->

#### Access Request email notification settings

Admins can now turn off Access Request email notifications at the org level. This is useful for orgs that want to build their own custom-branded email notification instead of using the default Okta emails.

See the [`email.settings`](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/getorgrequestsettingsv2#request-settings/getorgrequestsettingsv2/t=response&c=200&path=email/settings) property in the [Update the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/updateorgrequestsettingsv2) request.
<!-- OKTA-1281756 OKTA-1209983 ACCESS_REQUESTS_EMAIL_NOTIFICATION_SETTINGS -->

### Version 2026.42.1
<!-- Published on: 2026-10-14T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Certify unmanaged accounts is EA](#certify-unmanaged-accounts-is-ea) | October 13, 2026 |

#### Certify unmanaged accounts is EA

Certify unmanaged accounts using access certification campaigns to help reduce drifts in access between Okta and the downstream app. See [Certify unmanaged accounts](https://help.okta.com/okta_help.htm?type=oie&id=csh-certify-unmanaged-accounts).

After this feature is enabled in your org, you can use imported app user attributes to further refine the campaign scope (managed or unmanaged resources) for resource campaigns. This gives you more visibility and control. See [Okta Expression Language examples](https://help.okta.com/okta_help.htm?type=oie&id=csh-el-eg-imported-users).

See [`principalScopeSettings`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=principalscopesettings) for `principalScopeSettings.userScopeSettings.type: UNMANAGED` in the APIs.
<!-- OKTA-1287199 IGA_ACCESS_CERT_CERTIFY_UNMANAGED_USERS_AND_SCOPE_BY_APP_USER, Preview: Oct 13, 2026 -->

### Version 2026.41.0
<!-- Published on: 2026-10-07T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Configure access to the resource catalog is GA in Production](#configure-access-to-the-resource-catalog-is-ga-in-production) | September 10, 2026 |
| [New System Log events for staging Access Certification campaigns is EA](#new-system-log-events-for-staging-access-certification-campaigns-is-ea) | October 7, 2026 |
| [Resource collections with Okta groups, Okta push groups, and non-Entitlement Management apps is GA in Preview](#resource-collections-with-okta-groups-okta-push-groups-and-non-entitlement-management-apps-is-ga-in-preview) | October 7, 2026 |
| [Developer documentation update in 2026.41.0](#developer-documentation-update-in-2026-41-0) | October 7, 2026 |
| [Bugs fixed in 2026.41.0](#bugs-fixed-in-2026-41-0)| October 7, 2026 |

#### Configure access to the resource catalog is GA in Production

Previously, the ability to view resource catalog entry points, such as the **Request Access** button in the End-User Dashboard, was available to all users in an org by default. Now, admins can configure this visibility to allow all members of an org to view the entry points, no users to view them, or restrict entry point visibility to a specific set of Okta groups. For the Unified requester experience, this configuration also controls the **Resource Catalog** links and search options from the Okta Access Request app, Slack, and Microsoft Teams. See [Configure resource catalog entry point visibility](https://help.okta.com/okta_help.htm?type=oie&id=ar-configure-catalog-visibility).

See `resourceCatalogVisibility` in [Update the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/updateorgrequestsettingsv2) to configure this setting through the API.


#### New System Log events for staging Access Certification campaigns is EA

The System Log now logs the following events for staging Access Certification campaigns:

* `certification.campaign.stage.start`: This event is logged when the staging process starts for a campaign.
* `certification.campaign.stage.end`: This event is logged when the campaign staging process ends. The `outcome.result` field reports `SUCCESS` if the campaign snapshot is created successfully, or `FAILURE` if there were errors during the staging process.

See [Event Types](https://developer.okta.com/docs/reference/api/event-types/?q=campaign.stage).
<!-- OKTA-1282649 Preview Oct. 7, 2026 -->

#### Resource collections with Okta groups, Okta push groups, and non-Entitlement Management apps is GA in Preview

The new [Collections - V2](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/collections-v2) API supports resource collections that include Okta groups, push groups, and apps, with or without entitlements (without requiring an opt-in to Entitlement Management). With this API, you can manage resource collections and directly assign a collection to a principal user. To learn more, see [Resource collection](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/collections-v2) in the product documentation.

#### Developer documentation update in 2026.41.0
Beginning in October, Okta release version notations are changing from year.month to year.week. For example, 2026.10.0 will become 2026.41.0, where 41 indicates the week of the year that the deployment occurs. More information is available in this [knowledge base article](https://support.okta.com/help/s/article/okta-update-to-delivery-release-cadence-and-deployment-version-naming-in-october-2026).

#### Bugs fixed in 2026.41.0

* The `certification.campaign.launch` System Log was triggered in error when the staging process started for an Access Certification campaign. (OKTA-1268484)

* Campaigns within seven days of a scheduled launch aren’t visible in orgs that disabled the **Stage certification campaigns before launch** Early Access (EA) feature. (OKTA-1245618)

## September

### Weekly release 2026.09.1
<!-- Published on: 2026-09-16T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Stage certification campaigns before launch is EA](#stage-certification-campaigns-before-launch-is-ea) | September 16, 2026 |
| [Bug fixed in 2026.09.1](#bug-fixed-in-2026-09-1)|  September 16, 2026 |

#### Stage certification campaigns before launch is EA

Staging a campaign lets you preview target users, resources, and reviewer assignments in advance to ensure accurate scope, fix configuration errors, and guarantee that requests reach the correct reviewers from day one. See [Generate a staged campaign](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/generatecampaignstaging).
<!-- OKTA-1268371 IGA_ACCESS_CERT_CAMPAIGN_STAGING, Preview: Sept 16, 2026 -->

#### Bug fixed in 2026.09.1

Admins could set campaign inactivity periods to more than 90 days, which wasn’t aligned with the System Log retention period. (OKTA-1254593)

### Monthly release 2026.09.0
<!-- Published on: 2026-09-10T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Cancel request APIs are Beta](#cancel-request-apis-are-beta) | September 10, 2026 |
| [Configure access to the resource catalog is GA in Preview](#configure-access-to-the-resource-catalog-is-ga-in-preview) | September 10, 2026 |
| [Increased Access Request limits](#increased-access-request-limits) | September 10, 2026 |
| [API support for Access Certification campaign decisions is GA in Production](#api-support-for-access-certification-campaign-decisions-is-ga-in-production) | June 24, 2026 |
| [Certify AI agent resource connections is GA in Production](#certify-ai-agent-resource-connections-is-ga-in-production) | July 1, 2026 |
| [Bug fixed in 2026.09.0](#bug-fixed-in-2026-09-0)| September 10, 2026 |

#### Cancel request APIs are Beta

<ApiLifecycle access="beta" />

Okta Identity Governance (OIG) has added three new cancel-request API endpoints to give orgs improved control over the lifecycles of active and pending access requests. These endpoints allow admins and end users to programmatically cancel unnecessary requests. They enable the integration of access request lifecycle management into custom portals, IT Service Management (ITSM) tools, custom CLIs, or chatbots.

These new cancel request endpoints support canceling both requests built with Request Types (V1 APIs) and those built with Request Conditions (V2 APIs). See
* **Management APIs** > **Access Request - V2** > **Requests** > [Update a request](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/requests/updaterequestv2)
* **Management APIs** > **Access Request - V1** > **Requests** > [Update a request](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v1-reference/requests/updaterequest)
* **End user APIs** > **My requests** > [Update my request](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-requests/updatemyrequestv2)
<!-- OKTA-1263857 IN_FLIGHT_REQUEST_API Preview: Sept 9, 2026 -->

#### Configure access to the resource catalog is GA in Preview

Previously, the ability to view resource catalog entry points, such as the **Request Access** button in the End-User Dashboard, was available to all users in an org by default. Now, admins can configure this visibility to allow all members of an org to view the entry points, no users to view them, or restrict entry point visibility to a specific set of Okta groups. For the Unified requester experience, this configuration also controls the **Resource Catalog** links and search options from the Okta Access Request app, Slack, and Microsoft Teams. See [Configure resource catalog entry point visibility](https://help.okta.com/okta_help.htm?type=oie&id=ar-configure-catalog-visibility).

See `resourceCatalogVisibility` in [Update the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/updateorgrequestsettingsv2) to configure this setting through the API.

#### Increased Access Request limits

The following Access Request limits have been increased:
* Users per task or question: 25 (previously 10)
* Entitlement bundles in an access level condition: 1,000 (previously 100)
* Groups in an access level condition: 1,000 (previously 500)
* Request type configuration lists per org: 250 (previously 100)
* Request types per org: 750 (previously 500)

<!-- OKTA-1205008, OKTA-1249788, OKTA-1256597, OKTA-1256604, Preview: Sept 9, 2026 -->

#### API support for Access Certification campaign decisions is GA in Production

The [My Access Certification Reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews) APIs allow developers to programmatically manage review actions for end users. Using the [GET my reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/listcampaignreviews) and [POST my review actions](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/submitmycampaignreviewactions) methods, users can retrieve reviews and submit decisions (APPROVE, REVOKE, REASSIGN). This adds the flexibility to power custom portals, integrate decision-making into proprietary UIs, or implement unique reassignment logic.
<!-- OKTA-1202116 IGA_ACCESS_CERT_REVIEW_ITEMS_ENDUSER_API EA Preview June 24, 2026 -->

#### Certify AI agent resource connections is GA in Production

You can review and certify AI agent resource connections using identity campaigns (formerly, `USER` campaign types). This helps you maintain visibility and control as AI agents' access changes over time. See the [Campaigns](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns) API.

#### Bug fixed in 2026.09.0

Admins could set campaign inactivity periods to more than 90 days, which wasn’t aligned with the System Log retention period. (OKTA-1254593)

## August

### Weekly release 2026.08.4
<!-- Published on: 2026-09-02T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Configure access to the resource catalog is EA](#configure-access-to-the-resource-catalog-is-ea) | September 2, 2026 |

#### Configure access to the resource catalog is EA

Previously, the ability to view resource catalog entry points, such as the **Request Access** button in the End-User Dashboard, was available to all users in an org by default. Now, admins can configure this visibility to allow all members of an org to view the entry points, no users to view them, or restrict entry point visibility to a specific set of Okta groups. For the Unified requester experience, this configuration also controls the **Resource Catalog** links and search options from the Okta Access Request app, Slack, and Microsoft Teams. See [Configure resource catalog entry point visibility](https://help.okta.com/okta_help.htm?type=oie&id=ar-configure-catalog-visibility).

See `resourceCatalogVisibility` in [Update the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/updateorgrequestsettingsv2) to configure this setting through the API.

### Weekly release 2026.08.2
<!-- Published on: 2026-08-19T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.08.2](#bug-fixed-in-2026-08-2) | August 19, 2026 |

#### Bug fixed in 2026.08.2

The following endpoints weren't visible in the Rate limit report:
  * `/governance/api/v1/my/campaigns/{campaignId}/reviews`
  * `/governance/api/v1/my/campaigns/{campaignId}/reviews/actions`
  * `/governance/api/v1/my/campaigns/{campaignId}/reviews/bulk-decisions`
  * `/governance/api/v1/my/campaigns/{campaignId}/reviews/bulk-decisions/jobs/{jobId}` (OKTA-1211609)

### Weekly release 2026.08.1
<!-- Published on: 2026-08-12T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.08.1](#bug-fixed-in-2026-08-1) | August 12, 2026 |

#### Bug fixed in 2026.08.1

Developers couldn't delete push groups after an app was added to a collection because the Collections API didn't return the resource identifier required for deletion. (OKTA-1233410)

### Monthly release 2026.08.0
<!-- Published on: 2026-08-05T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Increased maximum for unique groups in requester audience](#increased-maximum-for-unique-groups-in-requester-audience) | August 5, 2026 |
| [API support for Access Certification campaign decisions is GA in Preview](#api-support-for-access-certification-campaign-decisions-is-ga-in-preview) | June 24, 2026 |
| [Certify AI agent resource connections is GA in Preview](#certify-ai-agent-resource-connections-is-ga-in-preview) | July 1, 2026 |
| [Governance Analyzer is GA in Production](#governance-analyzer-is-ga-in-production) | May 6, 2026 |
| [Certify service accounts is GA in Production](#certify-service-accounts-is-ga-in-production) | Dec 10, 2025  |
| [Bugs fixed in 2026.08.0](#bugs-fixed-in-2026-08-0)| August 5, 2026 |

#### Increased maximum for unique groups in requester audience

You can now specify a maximum of 500 unique groups across all conditions in your org to define the requester scope. See the [requesterSettings.groups](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-conditions/createresourcerequestconditionv2#request-conditions/createresourcerequestconditionv2/t=request&path=requestersettings&d=1/groups) array, which has a maximum of 500 group items now.
<!-- OKTA-1231120 Preview: Aug 5, 2026 -->

#### API support for Access Certification campaign decisions is GA in Preview

The [My Access Certification Reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews) APIs allow developers to programmatically manage review actions for end users. Using the [GET my reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/listcampaignreviews) and [POST my review actions](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/submitmycampaignreviewactions) methods, users can retrieve reviews and submit decisions (APPROVE, REVOKE, REASSIGN). This adds the flexibility to power custom portals, integrate decision-making into proprietary UIs, or implement unique reassignment logic.
<!-- OKTA-1202116 IGA_ACCESS_CERT_REVIEW_ITEMS_ENDUSER_API EA Preview June 24, 2026 -->

#### Certify AI agent resource connections is GA in Preview

You can review and certify AI agent resource connections using identity campaigns (formerly, `USER` campaign types). This helps you maintain visibility and control as AI agents' access changes over time. See the [Campaigns](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns) API.

<!-- OKTA-1199955 IGA_ACCESS_CERT_CERTIFYING_AI_AGENTS_AS_PRINCIPAL Preview: July 1, 2026 -->

#### Governance Analyzer is GA in Production

Governance Analyzer provides access certification campaign reviewers with insights and recommendations to make more informed decisions when approving or revoking user access. See [Governance Analyzer](https://help.okta.com/okta_help.htm?type=oie&id=csh-gov-analyzer) in the product documentation.

The following [My Access Certification Reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews) end-user operations are now available to support the Governance Analyzer feature:
* [Submit a bulk-review decision](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/submitcampaignbulkdecisions)
* [Retrieve the status of a bulk-review submission](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/getcampaignbulkdecisionsjobstatus)

<!-- OKTA-1168162 IGA_REVIEW_ML_RECOMMENDATIONS Preview: May 6, 2026 -->

#### Certify service accounts is GA in Production

You can now create resource campaigns to review and certify access for both SaaS apps and Okta service accounts. This feature extends your governance strategy to non-human identities, ensuring you maintain visibility and control over critical service account access. See [Certify service accounts](https://help.okta.com/okta_help.htm?type=oie&id=csh-certify-service-accounts) in Okta Privilege Access documentation.

The following API updates have been made to support service account campaigns:
* New OKTA_SERVICE_ACCOUNT and APP_SERVICE_ACCOUNT options in the [resourceSettings.type](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/type) property of a campaign.
* New [`resourceSettings.includeAllOktaServiceAccounts`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/includealloktaserviceaccounts) property for `resourceSettings.type` of `OKTA_SERVICE_ACCOUNT` in a campaign.
* New [`resourceSettings.targetResources.includeAllAppServiceAccounts`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targetresources/includeallappserviceaccounts) property for `resourceSettings.type` of `APP_SERVICE_ACCOUNT` in a campaign.

<!-- OKTA-1047480 IGA_ACCESS_CERT_SERVICE_ACCOUNTS Preview: Dec 10, 2025 -->

#### Bugs fixed in 2026.08.0

* Push groups couldn't be deleted after an app was added to a collection because the Collections API didn't return the resource identifier required for deletion. (OKTA-1233410)

## July

### Weekly release 2026.07.3
<!-- Published on: 2026-07-29T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Resource collections with Okta groups, Okta push groups, and non-Entitlement Management apps is Beta](#resource-collections-with-okta-groups-okta-push-groups-and-non-entitlement-management-apps-is-beta) | July 29, 2026 |
| [Entitlement ID added to entitlement history](#entitlement-id-added-to-entitlement-history) | July 29, 2026 |

#### Resource collections with Okta groups, Okta push groups, and non-Entitlement Management apps is Beta

<ApiLifecycle access="beta" />

The new [Collections - V2](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/collections-v2) API supports resource collections that include Okta groups, push groups, and apps, with or without entitlements (without requiring an opt-in to Entitlement Management). With this API, you can manage resource collections and directly assign a collection to a principal user. You can also create access certification campaigns to review and remediate collection access or streamline user access requests by configuring access request conditions. To learn more, see [Resource collection](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/collections-v2) in the product documentation.

To use the [Collections - V2](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/collections-v2) API, enable the **Extend resource collections with Okta groups, Okta push groups, and non-Entitlement Management apps** setting in the Admin Console. See [Manage Early Access and Beta features](https://help.okta.com/okta_help.htm?id=ext_Manage_Early_Access_features).

<!-- OKTA-1227983, OKTA-1219090 IGA_COLLECTIONS_PHASE_TWO Preview date: July 29, 2025 -->

#### Entitlement ID added to entitlement history

The `id` property is now returned for each entitlement listed in entitlement history from the [Retrieve an entitlement history](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/principal-entitlements/getprincipalentitlementshistory) operation (see `entitlementHistory[].entitlements[].id`).
<!-- OKTA-1197425 Preview date: July 29, 2026 -->

### Monthly release 2026.07.0
<!-- Published on: 2026-07-01T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Customize Justification Requirements is GA in Production](#customize-justification-requirements-is-ga-in-production) | May 13, 2026 |
| [Self-review for Okta admin roles is GA in Production](#self-review-for-okta-admin-roles-is-ga-in-production) | May 6, 2026 |
| [Certify service accounts is GA in Preview](#certify-service-accounts-is-ga-in-preview) | December 10, 2025 |
| [Certify AI agent resource connections is EA](#certify-ai-agent-resource-connections-is-ea) | July 1, 2026 |
| [Developer documentation updates in 2026.07.0](#developer-documentation-updates-in-2026-07-0) | July 1, 2026 |

#### Customize Justification Requirements is GA in Production

When you create or edit a campaign, configure [Justification Settings](https://help.okta.com/okta_help.htm?type=oie&id=csh-bp-create-campaign) to provide granular control over how campaign reviewers justify their access decisions. This includes requiring the reviewer to provide a reason for revoking or approving access. This helps you better align the reviewer experience with your org's specific compliance needs.

The [`reviewerSettings.justificationRequirement`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=reviewersettings/justificationrequirement) campaign API property has been added to support configuring review justification settings. Use this new property instead of `reviewerSettings.justificationRequired` for granular control over review justification settings.
<!-- OKTA-1169635 IGA_ACCESS_CERT_JUSTIFICATION_CONTROLS, Preview date: May 13, 2026 -->

#### Self-review for Okta admin roles is GA in Production

Allow or block campaign reviewers from approving or revoking their own access to Okta admin roles. While Okta prevents self-reviews in campaigns that govern Okta admin roles by default, this feature gives you the option to allow self-reviews. See [Create campaigns to review admin roles](https://help.okta.com/okta_help.htm?type=oie&id=csh-campaign-admin-roles).

As a result, the [`reviewerSettings.selfReviewDisabled`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=reviewersettings/selfreviewdisabled) and the [reviewerSettings.reviewerLevels[].selfReviewDisabled](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=reviewersettings/reviewerlevels/selfreviewdisabled) properties aren't required to be `true` for campaigns that include the Admin Console as a resource.
<!-- OKTA-1163396 IGA_ACCESS_CERT_ALLOW_SELF_REVIEW_GOFAR, Preview date: May 6, 2026 -->

#### Certify service accounts is GA in Preview

You can now create resource campaigns to review and certify access for both SaaS apps and Okta service accounts. This feature extends your governance strategy to non-human identities, ensuring you maintain visibility and control over critical service account access. See [Okta Privilege Access with Access Certification](https://help.okta.com/okta_help.htm?type=oie&id=csh-certify-service-accounts).

The following API updates have been made to support service account campaigns:
* New OKTA_SERVICE_ACCOUNT and APP_SERVICE_ACCOUNT options in the [resourceSettings.type](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/type) property of a campaign.
* New [`resourceSettings.includeAllOktaServiceAccounts`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/includealloktaserviceaccounts) property for `resourceSettings.type` of `OKTA_SERVICE_ACCOUNT` in a campaign.
* New [`resourceSettings.targetResources.includeAllAppServiceAccounts`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targetresources/includeallappserviceaccounts) property for `resourceSettings.type` of `APP_SERVICE_ACCOUNT` in a campaign.

<!-- OKTA-1047480 IGA_ACCESS_CERT_SERVICE_ACCOUNTS Preview: Dec 10, 2025 -->

#### Certify AI agent resource connections is EA

After you enable the **Resource Access Certifications for AI Agents** feature, you can review and certify AI agent resource connections using identity campaigns (formerly, `USER` campaign types). This helps you maintain visibility and control as AI agents' access changes over time. See the [Campaigns](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=campaigntype) API. <!-- OKTA-1199955 IGA_ACCESS_CERT_CERTIFYING_AI_AGENTS_AS_PRINCIPAL Preview: July 1, 2026 -->

#### Developer documentation updates in 2026.07.0

* The Okta Developer landing page now features new sections for Journeys and release notes. A Journey is a curated, expert-driven, end-to-end guide built around a small-to-medium-sized development project. This update delivers streamlined access to both Journeys and the latest platform updates. See [Okta Developer landing page](https://developer.okta.com/). <!-- OKTA-1169801 -->

## June

### Weekly release 2026.06.3
<!-- Published on: 2026-06-24T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [API support for Access Certification campaign decisions is EA](#api-support-for-access-certification-campaign-decisions-is-ea) | June 24, 2026 |

#### API support for Access Certification campaign decisions is EA

The [My Access Certification Reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews) APIs allow developers to programmatically manage review actions for end users. Using the [GET my reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/listcampaignreviews) and [POST my review actions](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/submitmycampaignreviewactions) methods, users can retrieve reviews and submit decisions (APPROVE, REVOKE, REASSIGN). This adds the flexibility to power custom portals, integrate decision-making into proprietary UIs, or implement unique reassignment logic.
<!-- OKTA-1202116 IGA_ACCESS_CERT_REVIEW_ITEMS_ENDUSER_API EA Preview June 24, 2026 -->

### Monthly release 2026.06.0
<!-- Published on: 2026-06-03T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Governance Analyzer is GA in Preview](#governance-analyzer-is-ga-in-preview) | June 3, 2026 |
| [Increased maximum for groups in access scope settings](#increased-maximum-for-groups-in-access-scope-settings) | June 3, 2026 |
| [Customize justification requirements is GA in Preview](#customize-justification-requirements-is-ga-in-preview) | May 13, 2026 |
| [Self-review for Okta admin roles is GA in Preview](#self-review-for-okta-admin-roles-is-ga-in-preview) | May 6, 2026 |
| [Automate access request management with Tasks APIs is Beta in Production](#automate-access-request-management-with-tasks-apis-is-beta-in-production) | May 20, 2026 |

#### Governance Analyzer is GA in Preview

Governance Analyzer provides access certification campaign reviewers with insights and recommendations to make more informed decisions when approving or revoking user access. See [Governance Analyzer](https://help.okta.com/okta_help.htm?type=oie&id=csh-gov-analyzer) in the product documentation.

The following [My Access Certification Reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews) end-user operations are now available to support the Governance Analyzer feature:

* [Submit a bulk-review decision](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/submitcampaignbulkdecisions)
* [Retrieve the status of a bulk-review submission](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/getcampaignbulkdecisionsjobstatus)
<!-- OKTA-1168162 IGA_REVIEW_ML_RECOMMENDATIONS GA Preview: June 3, 2026 -->

#### Increased maximum for groups in access scope settings

You can now specify a maximum of 500 unique groups when you define the `accessScopeSettings` parameter for an access request condition.

#### Customize justification requirements is GA in Preview

When you create or edit a campaign, configure [Justification Settings](https://help.okta.com/okta_help.htm?type=oie&id=csh-bp-create-campaign) to provide granular control over how campaign reviewers justify their access decisions. This includes requiring the reviewer to provide a reason for revoking or approving access. This helps you better align the reviewer experience with your org’s specific compliance needs.

The [`reviewerSettings.justificationRequirement`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=reviewersettings/justificationrequirement) campaign API property has been added to support configuring review justification settings. Use this new property instead of `reviewerSettings.justificationRequired` for granular control over review justification settings.
<!-- OKTA-1169635 IGA_ACCESS_CERT_JUSTIFICATION_CONTROLS, Preview date: May 13, 2026 -->

#### Self-review for Okta admin roles is GA in Preview

Allow or block campaign reviewers from approving or revoking their own access to Okta admin roles. While Okta prevents self-reviews in campaigns that govern Okta admin roles by default, this feature gives you the option to allow self-reviews. See [Create campaigns to review admin roles](https://help.okta.com/okta_help.htm?type=oie&id=csh-campaign-admin-roles).

As a result, the [`reviewerSettings.selfReviewDisabled`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=reviewersettings/selfreviewdisabled) and the [reviewerSettings.reviewerLevels.selfReviewDisabled](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=reviewersettings/reviewerlevels/selfreviewdisabled) properties aren't required to be `true` for campaigns that include the Admin Console as a resource.
<!--  OKTA-1163396 IGA_ACCESS_CERT_ALLOW_SELF_REVIEW_GOFAR, Preview date: May 6, 2026 -->

#### Automate access request management with Tasks APIs is Beta in Production

<ApiLifecycle access="beta" />

The Tasks APIs allow admins to automate the management of in-flight access requests and build custom approval logic using tools like Okta Workflows. These APIs enable the integration of the access request lifecycle into custom portals, IT Service Management (ITSM) tools, custom CLIs, or chatbots.

These APIs are only available for access requests managed by conditions:
* **Management APIs** > **Access Request - V2** > [Tasks](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/tasks)
* **End user APIs** > [My Tasks](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-tasks)
<!-- OKTA-1162968 IN_FLIGHT_REQUEST_API Preview: May 20, 2026 -->

## May

### Weekly release 2026.05.2
<!-- Published on: 2026-05-20T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Automate access request management with Tasks APIs is Beta in Preview](#automate-access-request-management-with-tasks-apis-is-beta-in-preview) | May 20, 2026 |
| [New System Log event](#new-system-log-event) | May 20, 2026 |

#### Automate access request management with Tasks APIs is Beta in Preview

<ApiLifecycle access="beta" />

The Tasks APIs allow admins to automate the management of in-flight access requests and build custom approval logic using tools like Okta Workflows. These APIs enable the integration of the access request lifecycle into custom portals, IT Service Management (ITSM) tools, custom CLIs, or chatbots.

These APIs are only available for access requests managed by conditions:
* **Management APIs** > **Access Request - V2** > [Tasks](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/tasks)
* **End user APIs** > [My Tasks](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-tasks)
<!-- OKTA-1162968 IN_FLIGHT_REQUEST_API Preview: May 20, 2026 -->

#### New System Log event

The `access.request.update` event is fired when an update is made to the tasks in a request, such as task assignment or completion. See [Event types](/docs/reference/api/event-types/?q=access%20request%20updated).

<!-- OKTA-1138057 -->

### Weekly release 2026.05.1
<!-- Published on: 2026-05-13T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Customized justification requirements is EA](#customize-justification-requirements-is-ea) | May 13, 2026 |

#### Customize justification requirements is EA

When you create or edit a campaign, configure [Justification Settings](https://help.okta.com/okta_help.htm?type=oie&id=csh-bp-create-campaign) to provide granular control over how campaign reviewers justify their access decisions. This includes requiring the reviewer to provide a reason for revoking or approving access. This helps you better align the reviewer experience with your org’s specific compliance needs.

The [`reviewerSettings.justificationRequirement`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=reviewersettings/justificationrequirement) campaign API property has been added to support configuring review justification settings. Use this new property instead of `reviewerSettings.justificationRequired` for granular control over review justification settings.

<!-- OKTA-1169635 IGA_ACCESS_CERT_JUSTIFICATION_CONTROLS, Preview date: May 13, 2026 -->

### Monthly release 2026.05.0
<!-- Published on: 2026-05-06T12:00:00Z -->

 Change | Expected in Preview Orgs |
| ------| ------------------------ |
| [Self-review for Okta admin roles is EA](#self-review-for-okta-admin-roles-is-ea) | May 6, 2026|
| [Governance Analyzer is EA](#governance-analyzer-is-ea) | May 6, 2026 |

#### Self-review for Okta admin roles is EA

Allow or block campaign reviewers from approving or revoking their own access to Okta admin roles. While Okta prevents self-reviews in campaigns that govern Okta admin roles by default, this feature gives you the option to allow self reviews. See [Create campaigns to review admin roles](https://help.okta.com/okta_help.htm?type=oie&id=csh-campaign-admin-roles).

As a result, the [`reviewerSettings.selfReviewDisabled`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=reviewersettings/selfreviewdisabled) and the [`reviewerSettings.reviewerLevels[].selfReviewDisabled`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=reviewersettings/reviewerlevels/selfreviewdisabled) properties aren't required to be `true` for campaigns that include the Admin Console as a resource.
<!--  OKTA-1163396 IGA_ACCESS_CERT_ALLOW_SELF_REVIEW_GOFAR, Preview date: May 6, 2026 -->

#### Governance Analyzer is EA

Governance Analyzer provides access certification campaign reviewers with insights and recommendations to make more informed decisions when approving or revoking user access. See [Governance Analyzer](https://help.okta.com/okta_help.htm?type=oie&id=csh-gov-analyzer) in the product documentation.

The following [My Access Certification Reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews) end-user operations are now available to support the Governance Analyzer feature:

* [Submit a bulk-review decision](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/submitcampaignbulkdecisions)
* [Retrieve the status of a bulk-review submission](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/getcampaignbulkdecisionsjobstatus)
<!-- OKTA-1168162 IGA_REVIEW_ML_RECOMMENDATIONS Preview: May 6, 2026 -->

## April

### Weekly release 2026.04.3
<!-- Published on: 2026-04-29T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Entitlement value response updates](#entitlement-value-response-updates) | April 29, 2026 |

#### Entitlement value response updates

The response for the [List all reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/reviews/listreviews), [Reassign the review](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/reviews/reassignreviews), and [Retrieve the review](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/reviews/getreview ) operations now return the following additional properties for [`entitlementValue`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/reviews/listreviews#reviews/listreviews/t=response&c=200&path=data/entitlementvalue):
* [`externalValue`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/reviews/listreviews#reviews/listreviews/t=response&c=200&path=data/entitlementvalue/externalvalue): The external value string
* [`entitlement`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/reviews/listreviews#reviews/listreviews/t=response&c=200&path=data/entitlementvalue/entitlement): The entitlement object that the entitlement value belongs to
<!-- OKTA-1146477 April 29, 2026 -->

### Weekly release 2026.04.2
<!-- Published on: 2026-04-15T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Bug fixed in 2026.04.2](#bug-fixed-in-2026-04-2)| April 15, 2026 |

#### Bug fixed in 2026.04.2

Searching for campaigns with a `filter` query parameter failed when the filter expression contained the `startDate` or `endDate` attributes. (OKTA-1143386)

### Monthly release 2026.04.0
<!-- Published on: 2026-04-02T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Improvements access request experience for Slack is Beta](#improvements-access-request-experience-for-slack-is-beta) | April 1, 2026 |
| [Updated access certification campaign filter](#updated-access-certification-campaign-filter) |  April 1, 2026 |
| [Slack integration for Identity Governance](#slack-integration-for-identity-governance) | February 18, 2026 |
| [Increase to the maximum access duration limit ](#increase-to-the-maximum-access-duration-limit) | April 1, 2026 |
| [Developer documentation update in 2026.04.0](#developer-documentation-update-in-2026-04-0) |  |

#### Improvements access request experience for Slack is Beta

<ApiLifecycle access="beta" />

If you've enabled the Unified Requester Experience feature, you can now configure whether users can submit and approve requests in Slack without being redirected to the End-user Dashboard. This applies to access requests that are managed by request types and to conditions. Additionally, when the `canApproveRequest` setting is enabled, users can approve Okta admin role bundle access requests from Slack. See [Configure settings for Slack](https://help.okta.com/okta_help.htm?type=oie&id=csh-ar-integrate-slack).

The following settings have been updated to support the improved Slack integration, and are available as Beta:

* **Access Request - V2** > **Request Settings** > [Update the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/updateorgrequestsettingsv2) > `integrations.settings.caninitiateRequest`: indicates that users can initiate a request from Slack
* **Access Request - V2** > **Request Settings** > [Update the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/updateorgrequestsettingsv2) > `integrations.settings.canApproveRequest`: indicates that reviewers can approve a request from Slack
<!-- OKTA-1143017, OKTA-1094247, Preview: April 1, 2026 -->

#### Updated access certification campaign filter

The `filter` query parameter in the [List all campaigns](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/listcampaigns) API operation now supports `startDate` and `endDate` attributes. <!-- OKTA-1143387 Preview: April 1, 2026 -->

#### Slack integration for Identity Governance

Okta for Government Moderate and Government High customers who use commercial Slack instances can now integrate Slack with their org to streamline access management in Access Requests and Access Certifications. Users can now submit and approve requests in Slack, as well as receive Slack notifications for access requests and certification campaigns. Feature availability varies depending on whether the Unified requester experience feature is enabled. See [Okta Identity Governance Limitations for Public Sector Service](https://support.okta.com/help/s/article/okta-identity-governance-compatibility-limitations-for-public-sector-service?language=en_US ) and [Integrate Slack](https://help.okta.com/okta_help.htm?type=oie&id=csh-ar-integrate-slack).

The following APIs support governance Slack integration settings and are available as Beta:

* Org Slack integration setting: **Org Governance Settings** > [Create an org integration](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/createorgintegration)
* Access Certification Slack integration setting: **Org Governance Settings** > [Update the org certification settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/updateorgcertificationsettings)
* Access Request Slack integration setting: **Access Request - V2** > **Request Settings** > [Update the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/updateorgrequestsettingsv2)<!-- OKTA-1138055 preview date: February 18, 2026 -->

#### Increase to the maximum access duration limit

When you create or edit access request conditions, you can now set `accessDurationSettings.duration` or `accessDurationSettings.maximumDuration` to a maximum of 365 days or 52 weeks. <!-- OKTA-1081978 -->

#### Developer documentation update in 2026.04.0

The new [Manage delegates for governance](/docs/guides/iga-delegates/main/) guide describes how to manage governance delegate assignments and settings using the Okta Identity Governance (OIG) APIs.

## March

### Weekly release 2026.03.3
<!-- Published on: 2026-03-25T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bug fixed in 2026.03.3](#bug-fixed-in-2026-03-3)| March 25, 2026 |

#### Bug fixed in 2026.03.3

* The response for `GET /governance/api/v1/requests` with a `lastUpdated` value for the `filter` query parameter, and without the `orderBy` parameter, was sorted by `createdAt` instead of `updatedAt`. (OKTA-1140026)

### Weekly release 2026.03.1
<!-- Published on: 2026-10-28T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Certify resource collections - User campaigns is EA](#certify-resource-collections---user-campaigns-is-ea) | March 11, 2026 |

#### Certify resource collections - User campaigns is EA

Use access certification user campaigns to certify user access to resource collections. Running user campaigns for resource collections helps you reduce the volume of review items for reviewers and provide them with the context they need to make informed decisions. See [Create identity campaigns](https://help.okta.com/okta_help.htm?type=oie&id=csh-ac-uc-resource-scope) in the product documentation.

You can now run identity campaigns to certify more than just app and group resources. A new property (`targetTypes`) is now used in the [Create a campaign](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign) API request to specify the target resource for either identity or resource campaigns:

* The [`resourceSettings.targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) property replaces the previous [`resourcSettings.type`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/type) property. `resourceSettings.type` is still supported, but Okta recommends that you use `resourceSettings.targetTypes` for all future resource or user campaigns.

* For `USER` campaigns, you can select multiple resources (`APPLICATION`, `GROUP`, or `COLLECTION`) to target in the [`targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) array.

* For `RESOURCE` campaigns, you can only specify one resource (`APPLICATION`, `GROUP`, `COLLECTION`, `APP_SERVICE_ACCOUNT`, or `OKTA_SERVICE_ACCOUNT`) to target in the [`targetTypes`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/targettypes) array.
<!-- OKTA-1116762 IGA_ACCESS_CERT_CERTIFYING_COLLECTIONS_USER_CAMPAIGNS, Preview: March 11, 2026 -->

### Monthly release 2026.03.0
<!-- Published on: 2026-03-04T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Resource Owners API is GA](#resource-owners-api-is-ga) | September 10, 2025 |
| [Governance Labels API is GA](#governance-labels-api-is-ga) | September 10, 2025 |
| [Restrict delegates is Beta](#restrict-delegates-is-beta) | March 4, 2026 |
| [Operations API is Beta](#operations-api-is-beta) | March 4, 2026 |
| [Slack integration for Access Certifications and Access Requests is Beta](#slack-integration-for-access-certifications-and-access-requests-is-beta) | February 18, 2026 |
| [Developer documentation update in 2026.03.0](#developer-documentation-update-in-2026-03-0) | March 4, 2026 |

#### Resource Owners API is GA

Assign owners to groups, apps, entitlements, and entitlement bundles. This feature allows you to automatically route access request steps and access certification campaign reviews to the correct stakeholder, improving the efficiency and accuracy of your governance processes. It also helps ensure that the right stakeholder is always involved in access decisions without requiring manual updates to your configurations.

* Access Requests: When configuring approval sequences in access request conditions, you can now assign approvals, tasks, or questions directly to resource owners. See [Configure an approval sequence](https://help.okta.com/okta_help.htm?type=oie&id=csh-rcar-approval-sequences).
* Access Certifications: When creating certification campaigns, you can now select the **Resource Owner** as the designated reviewer. See [Certification campaign reviews](https://help.okta.com/okta_help.htm?type=oie&id=csh-about-reviewing).

See the [Resource Owners](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/resource-owners) API and [Resource Owners](https://help.okta.com/okta_help.htm?type=oie&id=resource-owners) in the product documentation to manage assigning owners to resources in your OIG org.
<!-- OKTA-998871 IGA_RESOURCE_OWNERS Preview date: Sept 10, 2025 -->

#### Governance Labels API is GA

The Labels API enables you to categorize and organize resources such as apps, groups, entitlements, and collections. You can create, update, and assign key-value labels to resources to support automation, streamline configuration, and simplify the management of access reviews and requests. See the [Labels](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/labels) API and [Manage governance labels](https://developer.okta.com/docs/guides/iga-labels/main/).
<!-- OKTA-998873 IGA_RESOURCE_LABELS Preview date: Sept 10, 2025 -->

#### Restrict delegates is Beta

<ApiLifecycle access="beta" />

Restrict who users can select as a delegate to ensure that tasks are assigned only to authorized individuals. Configure settings to limit delegate selection to a user's direct manager, their colleagues (peers with the same manager), or allow them to select anyone in the org. This helps you strengthen org security, improve compliance, and gives you more control over task delegation. See [Enable end users to assign delegates](https://help.okta.com/okta_help.htm?type=oie&id=csh-user-assign-delegate).

The Org Governance Settings API has been updated to support restricting delegates for end users. See the `delegates.enduser.onlyFor` property in [Retrieve the org settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/getorgsettings) and [Update the org settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/updateorgsettings) requests.
<!-- OKTA-1116424 March 4, 2026 -->

#### Operations API is Beta

<ApiLifecycle access="beta" />

Admins can now track the status of asynchronous tasks initiated by governance requests, such as enabling entitlement management on a resource. See the [Operations](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/operations) API.
<!-- OKTA-1114195 Preview date: March 4, 2026 -->

#### Slack integration for Access Certifications and Access Requests is Beta

<ApiLifecycle access="beta" />

The Identity Governance - Slack notifications feature lets you send Access Certification campaign notifications to reviewers and admins through Slack. You can send notifications for new campaigns, reminders for campaigns closing soon, and reassigned review items, among others. Slack notifications for campaigns help reduce the need for additional manual follow-ups for campaign owners. It also helps increase the completion rate of reviews before the campaign's end date.

Once enabled, super admins (`SUPER_ADMIN`) can integrate Slack with their Okta org. Access certifications admins (`ACCESS_CERTIFICATIONS_ADMIN`) can configure Slack notifications for Access Certifications, and access requests admins (`ACCESS_REQUESTS_ADMIN`) can configure Slack notifications for Access Requests.

The following new APIs support governance Slack integration settings and are available as Beta:

* Org Governance Settings > [List all org integrations](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/listorgintegrations) (`GET /governance/api/v1/settings/integrations`)
* Org Governance Settings >  [Create an org integration](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/createorgintegration) (`POST /governance/api/v1/settings/integrations`)
* Org Governance Settings > [Delete an org integration](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/deleteorgintegration) (`DELETE /governance/api/v1/settings/integrations`)
* Org Governance Settings > [Retrieve the org certification settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/getorgcertificationsettings) (`GET /governance/api/v1/settings/certification`)
* Org Governance Settings > [Update the org certification settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/updateorgcertificationsettings) (`PATCH /governance/api/v1/settings/certification`)

The `integrations` property has been added to the following governance APIs to support Slack integration:
* Access Request - V2 > Request Settings > [Retrieve the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/getorgrequestsettingsv2) (`GET /governance/api/v2/request-settings`)
* Access Request - V2 > Request Settings > [Update the org request settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-settings/updateorgrequestsettingsv2) (`PATCH /governance/api/v2/request-settings`)
* Org Governance Settings > [Retrieve the org settings](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/org-governance-settings/getorgsettings) (`GET /governance/api/v1/settings`)
<!-- OKTA-1111025 GOVERNANCE_SLACK_NOTIFICATIONS Preview date: Feb 18, 2026 -->

#### Developer documentation update in 2026.03.0

Okta's [API reference pages](https://developer.okta.com/docs/api/) are undergoing a migration, which started on February 24. While the look and feel may vary across pages during this time, all technical documentation remains accurate and up to date.

## February

### Weekly release 2026.02.2
<!-- Published on: 2026-02-20T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Bug fixed in 2026.02.2](#bug-fixed-in-2026-02-2)| February 19, 2026 |

#### Bug fixed in 2026.02.2

Entitlements API responses didn't include the `createdBy`, `created`, `lastUpdated`, and `lastUpdatedBy` properties, and weren't sorted by `orderBy`. (OKTA-1095762)

### Monthly release 2026.02.0
<!-- Published on: 2026-02-04T12:00:00Z -->

| Change | Expected in Preview Orgs |
| ------ | ------------------------ |
| [Permalink ID in V2 access request](#permalink-id-in-v2-access-request) | February 4, 2026 |
| [Certify resource collections - Resource campaigns is EA](#certify-resource-collections-resource-campaigns-is-ea) | January 28, 2026 |
| [Additive entitlements is Beta](#additive-entitlements-is-beta) | February 4, 2026 |
| [Developer documentation updates in 2026.02.0](#developer-documentation-updates-in-2026-02-0) | February 4, 2026 |

#### Permalink ID in V2 access request

A new `permalinkId` property is returned in [V2 access request](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/requests/getrequestv2) responses. This property is a user-friendly, immutable identifier that resolves to the request. The identifier (in the form of a permalink) helps users navigate back to the request on the web page.

See [`requestApprovals.permalinkId`](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/requests/getrequestv2#requests/getrequestv2/t=response&c=200&path=requestapproval/permalinkid).
<!-- OKTA-1089085 Preview date: Feb. 4, 2026-->

#### Certify resource collections - Resource campaigns is EA

Use access certification resource campaigns to certify user access to resource collections. Rather than reviewing individual apps, entitlements, or bundles separately, running resource campaigns for resource collections helps you reduce the volume of review items for reviewers and provide them with the necessary context to make informed decisions.

A new `COLLECTION` resource option in the campaign [`resourceSettings.type`](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/campaigns/createcampaign#campaigns/createcampaign/t=request&path=resourcesettings/type) property has been added to support resource collection campaigns.
<!-- OKTA-1095098 IGA_ACCESS_CERT_CERTIFYING_COLLECTIONS Preview date: Jan 28, 2026 -->

#### Additive entitlements is Beta

<ApiLifecycle access="beta" />

Admins can now grant specific, time-bound entitlements to individual users without creating entitlement bundles for requests. These individual entitlement grants are additive in nature to the existing policy or custom grants. Admins can revoke an individual entitlement, which is removed across custom and entitlement grants. They can also perform risk assessments on multiple entitlements for the user.

The following API updates have been made to support individual entitlements:
* Admins can grant individual entitlements to a user, which can be time-boxed. See [Create a grant](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/grants/creategrant) and the `ENTITLEMENT` option in `grantType`.
* The granted individual entitlements can be revoked by an admin or expire if they're time-boxed. See [Revoke a principal's access](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/principal-access-v2/revokeprincipalaccess).
* Admins can generate risk assessments for multiple entitlements. See [Generate a risk assessment](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference/Risk-Rules/generatePotentialRiskAssessments) and use the `resourceOrnList` parameter.
* In security access review items, the `assignmentType` property is set to `ENTITLEMENT` if the entitlement resource was assigned through an individual entitlement grant.

<!-- OKTA-1098916 IGA_ADDITIVE_ENTITLEMENTS  Preview date: February 4, 2026 -->

#### Developer documentation updates in 2026.02.0

The Okta developer portal search results now include the API references.

## January

### Monthly release 2026.01.0
<!-- Published on: 2026-01-08T12:00:00Z -->

| Change | Expected in Preview Orgs |
|--------|--------------------------|
| [Security access reviews API is GA in Production](#security-access-reviews-api-is-ga-in-production) | September 10, 2025 |
| [Permalink ID in V1 access request is Beta](#permalink-id-in-v1-access-request-is-beta) | January 8, 2026 |
| [AD group support in Access Requests is GA in Production](#ad-group-support-in-access-requests-is-ga-in-production) | December 10, 2025 |
| [My Access Certification Reviews API is Beta](#my-access-certification-reviews-api-is-beta) | January 8, 2026 |
| [Developer documentation updates in 2026.01.0](#developer-documentation-update-in-2026-01-0) | January 7, 2026 |

#### Security access reviews API is GA in Production

Security access reviews are a new, security-focused type of access review that can be automatically triggered by events. These reviews provide a unified view of a user's access and contextual information about their access history. Also included is an AI-generated access summary, allowing you to investigate and take immediate remediation actions, such as revoking access.
See [Security Access Reviews](https://help.okta.com/okta_help.htm?type=oie&id=csh-sar) in the product documentation.

See the [Security Access Reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-reference//tag/Security-Access-Reviews/) API and [Launch a security access review](/docs/guides/iga-security-access-review/main/) guide for details on how to trigger security access reviews through the API.

<!-- OKTA-1002587 IGA_SECURITY_ACCESS_REVIEW Preview date: Sept 10, 2025 -->

#### Permalink ID in V1 access request is Beta

<ApiLifecycle access="beta" />

A new `permalinkId` property is returned in [V1 access request](https://developer.okta.com/docs/api/iga/openapi/governance.requests.admin.v1/tag/Requests/) responses. This property is a user-friendly, immutable identifier that resolves to the request. Users can use this identifier (in the form of a permalink) to navigate back to the request on the web page. See [`permalinkId`](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-requests/getmyrequestv2#my-requests/getmyrequestv2/t=response&c=200&path=requestapproval/permalinkid).
<!-- OKTA-1060094 Preview date: Jan 8, 2026 -->

#### AD group support in Access Requests is GA in Production

Users can now request access to Active Directory (AD)-sourced groups directly within Access Requests. This enhancement enables seamless governance and automatically fulfills and revokes (if time-bound) access in AD, strengthening your security posture and eliminating the need for duplicate groups or custom Workflows.

You must have [Bidirectional Group Management with Active Directory](https://help.okta.com/okta_help.htm?type=oie&id=ad-bidirectional-group-mgmt) configured in your org to have governance AD group support. See [Access governance for AD groups](https://help.okta.com/okta_help.htm?type=oie&id=ad-bidirectional-group-mgt-configure).

For users to request access to AD groups, admins must first create a request condition with an AD-sourced group access scope. Use the [Create a request condition](https://developer.okta.com/docs/api/iga/openapi/governance-production-requests-admin-v2-reference/request-conditions/createresourcerequestconditionv2) request and set `accessScopeSettings.type` to `GROUP`. In the `accessScopeSettings.group` list, specify your AD-sourced group IDs that are requestable.
<!-- OKTA-1059727, OKTA-1036354 ACCESS_REQUEST_AD_GROUPS Preview date: Dec 10, 2025 -->

#### My Access Certification Reviews API is Beta

<ApiLifecycle access="beta" />

The [My Access Certification Reviews](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews) API enables end users to retrieve reviews and associated details assigned to them. The responses from this API are specifically for the authenticated user (the end user) making the request. See [List all managed connections for my review](https://developer.okta.com/docs/api/iga/openapi/governance-production-enduser-reference/my-access-certification-reviews/listmymanagedconnections).
<!-- OKTA-1057908 Preview date: Jan 8, 2026 -->

#### Developer documentation updates in 2026.01.0

* The new [Manage Okta Identity Governance resources using Terraform](/docs/guides/terraform-oig-resources/main/) guide explains how to manage Okta Identity Governance (OIG) resources with Terraform. It details how to create, import, and modify OIG resources using your Terraform configuration.
* The Okta API release notes now provide an RSS feed for each API release note category: [Classic Engine](/docs/release-notes/2026/), [Identity Engine](/docs/release-notes/2026-okta-identity-engine/), [Identity Governance](/docs/release-notes/2026-okta-identity-governance/), [Privileged Access](/docs/release-notes/2026-okta-privileged-access/), [Access Gateway](/docs/release-notes/2026-okta-access-gateway/), and [Aerial](/docs/release-notes/2026-okta-aerial/). Click the RSS icon to subscribe.
