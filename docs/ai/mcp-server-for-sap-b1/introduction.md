---
sidebar_position: 1
---

# Introduction to CompuTec MCP Server

**CompuTec MCP Server** connects AI assistants to **SAP Business One**. After you enable it, users can ask questions about their SAP Business One data in everyday language, for example "Which Production Orders are late this week?", and the AI assistant answers from the current data in the company. Users with the required authorization can also ask the AI assistant to create documents and update master data.

**CompuTec MCP Server** is part of **CompuTec AppEngine**. You don't need to install anything extra on the server or build your own integration.

:::note[Info]

MCP stands for Model Context Protocol. It is an open standard that lets AI assistants connect to business systems in one common way. In this documentation, the application in which you ask questions, for example Claude Desktop, is called an **AI client**.

:::

## Who does what

Three roles work with CompuTec MCP Server. Each role has its own task and its own articles.

| Role | What this role does | Where to start |
| --- | --- | --- |
| Administrator | Enables CompuTec MCP Server for a company, assigns SAP Business One authorizations, and gives users the connection details. | [Enable CompuTec MCP Server for a Company](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server) |
| Consultant or key user | Connects an AI client, such as Claude Desktop, and asks questions about SAP Business One data. | [Get Started with CompuTec MCP Server](/docs/ai/mcp-server-for-sap-b1/getting-started) |
| Developer | Builds custom MCP tools in a CompuTec AppEngine plugin for tasks that the built-in tools don't cover. | [Create Custom MCP Tools for CompuTec AppEngine](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/ae-mcp-tool) |

## How it works

You ask a question in an AI client. The AI client sends the request to **CompuTec MCP Server**. CompuTec MCP Server reads or changes the data in SAP Business One and in the CompuTec applications, and sends the result back. The AI client then shows you the answer.

![Flow from left to right: you ask a question in an AI client, CompuTec MCP Server gets the data from SAP Business One, and you see the answer](./media/mcp-how-it-works.png)

<!-- TODO: confirm with developers whether to name the SAP Business One interfaces used (Service Layer, DI API). Kept out for business readers. -->

## What you can do

With **CompuTec MCP Server**, you can:

- **Read SAP Business One data** – Ask about any SAP Business One object that is available in the SAP Business One Service Layer, for example business partners, items, orders, invoices, Production Orders, and batches.
- **Work with CompuTec applications** – Read the objects of the applications that run in CompuTec AppEngine, for example **CompuTec ProcessForce**. Users with the required authorization can also create and change them.
- **Combine data from several areas** – Ask one question that uses sales, purchasing, production, and finance data together.
- **Create and update data** – Create documents and update master data. This works only for users who have the required authorization.
- **Open records in SAP Business One** – Ask the AI client to open a document or a master data record in SAP Business One or in the SAP Business One Web Client.
- **Check stock and approvals** – Get the current stock of items and the status of approval procedures.
- **Add your own tools** – A developer can build custom MCP tools for your business tasks in a CompuTec AppEngine plugin.

For the complete list, see [**Built-in Tools of CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/built-in-tools).

## Security and authorizations

**CompuTec MCP Server** uses the same security rules as SAP Business One:

- Users log in with their own SAP Business One user name and password.
- Users see only the data that their SAP Business One authorizations allow.
- Only users who have the **Allow MCP Server to execute modification commands** authorization can create or change data with the built-in tools. Without it, a user can only read data.
- Many AI clients, for example Claude Desktop, ask you to approve a tool before it runs. This depends on the AI client and its settings.
- CompuTec doesn't receive your business data, and CompuTec AppEngine doesn't store users or passwords.
- Changes made through an AI client are saved under the name of the user who asked for them.

:::warning[Important]

Start with read-only users and a test company. Assign the modification authorization only after you have checked the results on test data.

:::

For details, read [**Security and Authorizations for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/security-and-authorizations).

## Supported AI clients

You can use **CompuTec MCP Server** with these AI clients:

- **Claude Desktop** – We recommend it for business users. It is the easiest to configure.
- **GitHub Copilot** in **Visual Studio Code** – For consultants and developers who already work in Visual Studio Code.
- **Claude Code** – For developers who build and test CompuTec AppEngine plugins.
- **Cursor** – For developers who work in Cursor.
- **ChatGPT** – For business users whose company uses ChatGPT.

CompuTec tested CompuTec MCP Server with these AI clients. Other AI clients that support MCP should also work. Because MCP is an open standard, you can change the AI client without changing anything in SAP Business One.

To choose a client and find its setup steps, read [**Connect AI Clients to CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/).

## Before you start

Before you begin, make sure that:

- **CompuTec AppEngine** 3.2509.1 or later is installed. [Read more](/docs/appengine/administrators-guide/configuration-and-administration/installation)
- **SAP Business One** 10.0 FP2408 or later is installed, on SAP HANA or Microsoft SQL Server.
- The SAP Business One sign-in service is active. [Read more](/docs/ai/mcp-server-for-sap-b1/requirements)

For the full list, see [**System Requirements for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/requirements).

:::note[Info]

We recommend that you configure and test CompuTec MCP Server on a demo or test company first. Configure the production company only after the tests are complete.

:::

## Next steps

- [**Get Started with CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/getting-started) – Get your first answer from SAP Business One data in a test company.
- [**Enable CompuTec MCP Server for a Company**](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server) – Administrators: enable CompuTec MCP Server and check the connection details.

:::note[Info]

Need help? Contact [CompuTec Support](https://support.computec.pl/).

:::
