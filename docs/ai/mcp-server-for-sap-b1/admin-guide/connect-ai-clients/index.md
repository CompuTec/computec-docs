---
sidebar_position: 3
---

# Connect AI Clients to CompuTec MCP Server

An AI client is the application in which users ask questions, for example Claude Desktop. After you enable **CompuTec MCP Server**, you connect an AI client to it. This article helps you choose a client and links to the setup steps for each client.

:::note[Info]

The configuration for each client is on the **MCP** tab in the **CompuTec AppEngine Administration Panel** (**Configuration** > **Advanced Configuration** > **MCP**). Copy it from there, so that it always contains the correct values for your system.

:::

## Before you start

Before you begin, make sure that:

- **CompuTec MCP Server** is enabled for the company. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server)
- The users have SAP Business One accounts with the authorizations they need. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/security-and-authorizations)
- The requirements of the AI client are met. [Read more](/docs/ai/mcp-server-for-sap-b1/requirements#ai-clients)

## Choose an AI client

| AI client | Best for | How you connect | Setup steps |
| --- | --- | --- | --- |
| Claude Desktop – extension file (recommended) | Business users, all Claude plans, CompuTec AppEngine 3.2612.4 or later | Install the extension file that the administrator downloads from the CompuTec AppEngine Administration Panel. No Node.js and no file editing. | [Connect Claude Desktop](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-desktop#method-1-install-the-computec-appengine-extension-recommended) |
| Claude Desktop – custom connector | Business users with the Team plan or Claude for Work | Add a custom connector in the Claude Desktop settings. CompuTec AppEngine must be reachable from the internet. | [Connect Claude Desktop](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-desktop#method-2-add-a-custom-connector) |
| Claude Desktop – configuration file | Organizations that don't allow Claude Desktop extensions, or CompuTec AppEngine earlier than 3.2612.4 | Paste the configuration into the Claude Desktop configuration file. Requires Node.js. | [Connect Claude Desktop](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-desktop#method-3-edit-the-configuration-file) |
| GitHub Copilot in Visual Studio Code | Consultants and developers who work in Visual Studio Code | Paste the configuration into the `mcp.json` file. Requires Node.js. | [Connect GitHub Copilot](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/github-copilot) |
| Claude Code | Developers who build and test CompuTec AppEngine plugins | Run one command in the terminal. | [Connect Claude Code](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-code) |
| Cursor | Developers who work in Cursor | Paste the configuration into the `mcp.json` file of Cursor. Requires Node.js. | [Connect Cursor](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/cursor) |
| ChatGPT | Business users whose company uses ChatGPT | A workspace administrator or owner adds CompuTec MCP Server in ChatGPT. CompuTec AppEngine must be reachable from the internet over HTTPS, or through the secure tunnel option of OpenAI. | [Requirements for ChatGPT](/docs/ai/mcp-server-for-sap-b1/requirements#chatgpt) |

<!-- TODO: add a step-by-step page for ChatGPT (with screenshots) after the steps are tested. -->

CompuTec tested CompuTec MCP Server with Claude Desktop, Claude Code, ChatGPT, GitHub Copilot, and Cursor. Other AI clients that support MCP should also work, but CompuTec didn't test them.

We recommend **Claude Desktop** with the extension file for business users. It is the easiest to configure: users install one file and log in. Cursor and GitHub Copilot still use the configuration text from the **JSON Configuration** section. Choose **GitHub Copilot**, **Cursor**, or **Claude Code** if you already work with these tools.

Because MCP is an open standard, the connection to SAP Business One stays the same for every AI client. You can change the AI client, or use different AI clients in different teams, without changing anything in SAP Business One.

:::info[Note]

AI vendors change their applications and plans often. Check the official documentation of the vendor for the current requirements and steps.

:::

## Next steps

After you connect an AI client, see [**Example Prompts for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/user-guide/example-prompts) for questions to ask. If the connection doesn't work, see [**Troubleshoot CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/troubleshooting).
