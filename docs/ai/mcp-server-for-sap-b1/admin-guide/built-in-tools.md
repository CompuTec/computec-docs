---
sidebar_position: 4
---

# Built-in Tools of CompuTec MCP Server

A tool is an action that an AI client can perform through **CompuTec MCP Server**, for example "list the companies" or "get the stock of an item". You don't select the tools yourself: the AI client decides which tool to use when it answers your question. CompuTec MCP Server includes built-in tools, so you can start without writing code.

## Built-in tools

| Group | What the tools do |
| --- | --- |
| Session | List the available companies, connect to a company, and show information about the SAP Business One user who is logged in. |
| SAP Business One objects | Read, create, and change SAP Business One objects, for example business partners, items, and documents, and read how these objects are built (which fields they have). |
| CompuTec AppEngine plugins | List the installed plugins and work with their objects. This includes the CompuTec applications that run in CompuTec AppEngine, for example **CompuTec ProcessForce**. |
| Open records | Open documents and master data records in SAP Business One or in the SAP Business One Web Client. |
| Inventory | Get the stock levels of items. |
| Approval procedures | Show the pending approvals, the documents that wait for your approval, and your approval permissions. These tools only read data. They don't approve or reject documents. |

<!-- TODO: get from developers the full list of tool names, a one-sentence description, and whether each tool reads or changes data. Then replace the table above with: Tool name | What it does | Reads or changes data.
Names seen in the GitHub Copilot screenshot: GetCompanies, SetCompany, GetCurrentUserInformation, "Retrieve SAP Business One entities via Service Layer OData API", "Get SAP Service Layer metadata with collection discovery", "Execute HTTP Method on SAP Service Layer". -->

For example, when you ask for your latest sales orders, the AI client first lists the companies, selects your company, and then reads the sales orders. Most AI clients show the name of each tool that they use.

:::note[Info]

Tools that create or change data work only for users who have the **Allow MCP Server to execute modification commands** authorization. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/security-and-authorizations)

:::

## What you can ask

With the built-in tools, an AI client can answer questions about any SAP Business One object that is available in the SAP Business One Service Layer (the standard way for other applications to work with SAP Business One data). For example, you can ask about:

- business partners, items, orders, invoices, Production Orders, and batches,
- objects of the CompuTec applications that run in CompuTec AppEngine, for example Bills of Materials, resources, and production issues and receipts in **CompuTec ProcessForce**,
- data from several areas in one question, for example production cost and sales price.

For ready-to-use questions, see [**Example Prompts for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/user-guide/example-prompts).

## Add your own tools

If the built-in tools don't cover a task, a developer can create a custom tool in a CompuTec AppEngine plugin. The names of custom tools start with `CT_CustomTool_`. See [**Create Custom MCP Tools for CompuTec AppEngine**](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/ae-mcp-tool).

:::note[Info]

Do you have an idea for a new built-in tool? Send it to [CompuTec Support](https://support.computec.pl/), and we will consider it.

:::

## Next steps

See [**Example Prompts for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/user-guide/example-prompts) to try the tools.
