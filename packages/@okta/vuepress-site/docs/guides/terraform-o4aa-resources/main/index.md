---
title: Manage Okta for AI Agents resources using Terraform
meta:
  - name: description
    content: Learn how to create, import, retrieve, and modify Okta for AI Agents resources using Terraform.
layout: Guides
---

Learn how to create, import, retrieve, and modify Okta for AI Agents resources using Terraform.

#### Learning outcomes

- Create Okta for AI Agents resources using Terraform.
- Import existing Okta for AI Agents objects into Terraform.
- Retrieve Okta for AI Agents resources using data sources.
- Modify Okta for AI Agents resources using Terraform.
- Register an AI agent, add a credential, and connect it to a Model Context Protocol (MCP) server and an API server.

#### What you need

- Familiarity with Terraform terms, such as configuration, resources, state, and commands.
- An Okta org that's subscribed to Okta for AI Agents.
- A Terraform configuration that can access your Okta org. See [Okta provider configuration](#okta-provider-configuration).
- Terraform 1.8.5 or later.
- Okta Terraform provider 9.1.0 or later.

### Overview

Using Terraform, you can manage Okta for AI Agents resources. These include AI agents and their credentials, resource servers, Agent Gateway, and resource connections. You can review agent access changes before you apply them. You can also promote the same configuration from one org to another, such as from a preview org to a production org.

**Note:** You can manage only Generally Available (GA) Okta for AI Agents resources using Terraform.

#### Supported resources

| Resource area | API | Terraform resources or data sources |
| --- | --- | --- |
| AI agents | AI Agent Registration | `okta_ai_agent` |
| AI agents | AI Agent Credentials | `okta_ai_agents_credentials_jwk_rsa`, `okta_ai_agents_credentials_jwk_ec`, `okta_ai_agents_credentials_jwks_uri`, `okta_ai_agents_credentials_public_key_mode`, `okta_ai_agents_credentials_secret` |
| AI agents | AI Agent Schema | `okta_ai_agents_schema_default` |
| AI agents | AI Agent Providers | `okta_ai_agent_provider` |
| AI agents | Delegation Links | `okta_delegation_link` |
| Resource servers | MCP Server Registrations | `okta_mcp_server`, `okta_mcp_servers_authorization_server` |
| Resource servers | MCP Server Capabilities | `okta_mcp_servers_metadata_discovery`, `okta_mcp_servers_tool` |
| Resource servers | API Server Registrations | `okta_api_server` |
| Resource servers | Agent-to-Agent (A2A) Server Registrations | `okta_a2a_servers_authorization_server` |
| Resource servers | Client Authentication Settings | `okta_client_auth_setting` |
| Agent Gateway | Virtual MCP Server Registrations (Agent Gateway) | `okta_agent_gateway` |
| Agent Gateway | Virtual MCP Servers (Resource Server) | `okta_agent_gateways_authorization_server`, `okta_agent_gateways_tool` |
| Connections | AI Agent Connections (Resource Connections) and Virtual MCP Connections | `okta_connection` |

Terraform doesn't support the following APIs: Security Token Service (STS) Authorization, Workload Principal Operations, Resource Server Operations, and Potential Connections.

### Set up your Terraform files

For guidance on organizing your files, see [Configure a basic Okta Terraform configuration](/docs/guides/terraform-organize-configuration/main/#configure-a-basic-okta-terraform-configuration). Group related resources. For example, create a file called `ai-agents.tf` that contains your AI agents, their credentials, and your resource servers.

#### Add or confirm the API scopes

Your Terraform integration requires the OAuth 2.0 scopes for each resource that it manages. See [Okta for AI Agents API](https://developer.okta.com/docs/api/secures-ai/).

| Resource area | Scopes |
| --- | --- |
| AI agents, credentials, schema, providers, and delegation links | `okta.aiAgents.read`, `okta.aiAgents.manage` (also `okta.apps.manage` to bind an AI agent to an existing app) |
| MCP server registrations and capabilities | `okta.resourceServers.mcpServers.read`, `okta.resourceServers.mcpServers.manage` |
| API server registrations | `okta.resourceServers.apiServers.read`, `okta.resourceServers.apiServers.manage` |
| A2A server registrations | `okta.aiAgents.read`, `okta.aiAgents.manage`, `okta.authorizationServers.read` |
| Client authentication settings | `okta.resourceServers.clientAuthSettings.read`, `okta.resourceServers.clientAuthSettings.manage` |
| Agent Gateway (virtual MCP servers) | `okta.resourceServers.virtualMcpServers.read`, `okta.resourceServers.virtualMcpServers.manage` |
| Resource connections | `okta.aiAgents.read`, `okta.aiAgents.manage`, plus the read and manage scopes for the connected resource server type |

**Note:** To grant scopes in the Admin Console and include them in your Terraform code, see [Enable Terraform access for your Okta org](/docs/guides/terraform-enable-org-access/main/) and [Organize your Terraform configuration](/docs/guides/terraform-organize-configuration/main/).

### Okta provider configuration

Configure the Okta Terraform provider in your configuration files. Set up credentials with the scopes that you need to manage Okta for AI Agents resources in your Okta org.

```hcl
terraform {
  required_providers {
    okta = {
      source  = "okta/okta"
      version = "9.1.0"
    }
  }
}

provider "okta" {
  org_name    = "{org_name}"
  base_url    = "okta.com"
  client_id   = "{client_id}"
  private_key = var.private_key
  scopes = [
    "okta.aiAgents.read",
    "okta.aiAgents.manage",
    "okta.resourceServers.mcpServers.read",
    "okta.resourceServers.mcpServers.manage",
    "okta.resourceServers.apiServers.read",
    "okta.resourceServers.apiServers.manage"
  ]
}
```

### Manage resources

The following sections describe how to use resource arguments, create resources, and import existing objects.

#### Resource arguments

Each resource has a schema that lists its arguments. See the **Schema** section for each resource in the [Okta Terraform provider documentation](https://registry.terraform.io/providers/okta/okta/latest).

#### Create a resource

1. Create a resource block in your Terraform configuration file. The following sample registers an AI agent.

    ```hcl
    resource "okta_ai_agent" "example" {
      profile {
        name        = "test-ai-agent"
        description = "Test AI Agent"
      }
      resource_url = "https://testacc-ai-agent-replace_with_uuid.example.com/api"
    }
    ```

1. Run `terraform plan` to preview the changes.
1. Run `terraform apply` to create the resource.
1. When prompted, enter `yes`.

#### Import existing objects to Terraform

You can import Okta for AI Agents objects into Terraform using the `import` command. See [Import existing Okta objects into Terraform](/docs/guides/terraform-import-existing-resources/main/).

**Note:** Make sure that you have the ID of the object that you want to import. Get the ID from the Admin Console or [Okta for AI Agents API](https://developer.okta.com/docs/api/secures-ai/).

1. Create a resource block in your Terraform configuration file for the object that you want to import. The configuration must match the state of the object in Okta.
1. Open the resource page in the [Okta Terraform provider documentation](https://registry.terraform.io/providers/okta/okta/latest) and go to the **Import** section. Run the command that it provides.
1. Run `terraform plan` to verify the import, and then run `terraform apply` to update your state file.

### Retrieve existing resources

To view a resource that Terraform manages, or any Okta for AI Agents resource in your org, use a data source. For example, to retrieve an AI agent, use the `okta_ai_agent` data source. See the [Okta Terraform provider documentation](https://registry.terraform.io/providers/okta/okta/latest).

### Modify existing resources

To modify a resource that Terraform manages:

1. Update the code in your `.tf` configuration file.
1. Run `terraform plan` to preview the changes.
1. Run `terraform apply` to update your Okta org.

### Example: Connect an AI agent to MCP and API servers

This example connects an AI agent to an MCP server and an API server.

1. Register an AI agent.
1. Add a credential to the AI agent.
1. Register an MCP server.
1. Register an API server.
1. Connect the MCP server and the API server to the AI agent.
1. Run `terraform plan`, and then run `terraform apply`.

```hcl
# 1. Register an AI agent
resource "okta_ai_agent" "agent" {
  profile {
    name        = "orders-assistant"
    description = "AI agent that reads orders through MCP and the Orders API"
  }
  resource_url = "https://orders-assistant.example.com/api"
  sign_on_provider {
    type = "NEW_OIDC_APP"
  }
}

# 2. Add a credential to the AI agent
resource "okta_ai_agents_credentials_secret" "agent" {
  agent_id = okta_ai_agent.agent.id
  status   = "ACTIVE"
}

# 3. Register an MCP server, protected by an Okta custom authorization server
resource "okta_auth_server" "mcp" {
  name        = "orders-mcp-as"
  description = "Authorization server for the Orders MCP server"
  audiences   = ["https://mcp.orders.example.com/mcp"]
}

locals {
  # okta_auth_server exposes no ORN, so build it from the org ID and the auth server ID.
  mcp_auth_server_orn = "orn:okta:idp:${data.okta_org_metadata.this.id}:authorization_servers:${okta_auth_server.mcp.id}"
}

resource "okta_mcp_server" "orders" {
  resource_url = "https://mcp.orders.example.com/mcp"
  metadata {
    display_name = "Orders MCP server"
    description  = "MCP server exposing order tools"
  }
}

resource "okta_mcp_servers_authorization_server" "orders" {
  mcp_server_id = okta_mcp_server.orders.id
  orn           = local.mcp_auth_server_orn
  protocol_configurations {
    identity_assertion {
      enabled = true
    }
  }
}

# 4. Register an API server, protected by an external authorization server
resource "okta_api_server" "orders" {
  resource_url = "https://api.orders.example.com"
  metadata {
    display_name     = "Orders API"
    description      = "REST API for orders"
    scopes_supported = ["orders:read"]
  }
}

resource "okta_api_servers_authorization_server" "orders" {
  api_server_id = okta_api_server.orders.id
  orn           = var.external_authorization_server_orn
}

# 5. Connect the MCP server and the API server to the AI agent
resource "okta_connection" "agent_to_mcp" {
  actor {
    wlp_id = okta_ai_agent.agent.id
  }
  authorization_server {
    orn = local.mcp_auth_server_orn
  }
  protocol {
    protocol_type   = "IDENTITY_ASSERTION"
    scope_condition = "INCLUDE_ONLY"
    scopes          = ["openid", "profile"]
  }
  resource {
    resource_type = "MCP_SERVER"
    orn           = okta_mcp_server.orders.orn
  }
  depends_on = [okta_mcp_servers_authorization_server.orders]
}

resource "okta_connection" "agent_to_api" {
  actor {
    wlp_id = okta_ai_agent.agent.id
  }
  authorization_server {
    orn = var.external_authorization_server_orn
  }
  protocol {
    protocol_type         = "IDENTITY_ASSERTION"
    scope_condition       = "INCLUDE_ONLY"
    scopes                = ["orders:read"]
    client_id_at_resource = var.client_id_at_external_server
  }
  resource {
    resource_type = "API_SERVER"
    orn           = okta_api_server.orders.orn
  }
  # Required for API-server connections: the audience the agent requests tokens for.
  resource_identifier = okta_api_server.orders.resource_url
  depends_on          = [okta_api_servers_authorization_server.orders]
}
```
