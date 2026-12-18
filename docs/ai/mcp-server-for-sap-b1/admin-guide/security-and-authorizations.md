---
sidebar_position: 2
---

# Security and Authorizations for CompuTec MCP Server

**CompuTec MCP Server** uses the security rules of SAP Business One. Users log in with their own SAP Business One account, and they can access only the data that their SAP Business One authorizations allow. This article explains how the security works and how to allow selected users to create and change data.

## How security works

Four checks protect your data. All of them apply at the same time.

- **Log in** – Users log in through the SAP Business One Authentication Server with their own SAP Business One user name and password. CompuTec MCP Server doesn't use separate user accounts.
- **SAP Business One authorizations** – A user can read and change only the data that their SAP Business One authorizations allow. This is the same as in SAP Business One.
- **Permission to change data** – Only users who have the **Allow MCP Server to execute modification commands** authorization can create or change data with the built-in tools. Users without this authorization can only read data. Tools that control the SAP Business One client of the user, for example to open a document in it, use a separate authorization: **Allow external control of this user's SAP client**.
- **Approval in the AI client** – Most AI clients, for example Claude Desktop, show each change and ask the user to approve it before it runs. Whether the AI client asks depends on the AI client and on its settings, so check how your AI client does it, and don't rely on this check alone.

In addition, CompuTec MCP Server works only for the companies for which an administrator enabled it. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server)

:::warning[Important]

An AI client works with the authorizations of the user who is logged in. Assign the modification authorization only to users who are allowed to create or change documents and master data in SAP Business One.

:::

## Your data

- **CompuTec doesn't receive your business data.** CompuTec MCP Server runs in your own CompuTec AppEngine. Your prompts, the tool calls, and your business data go only between the AI client, your CompuTec AppEngine, and your SAP Business One system. CompuTec AppEngine sends only license information (system ID, version, and hardware fingerprint) to the CompuTec license service.
- **No users or passwords are stored.** CompuTec AppEngine doesn't store SAP Business One users or passwords. Users enter their password only on the sign-in page of SAP Business One, never in the AI client or in a configuration file. CompuTec AppEngine checks the sign-in token with each request and doesn't save it. The AI client stores the token.
- **The AI vendor processes the answers.** What the AI client does with the data that it reads depends on the AI client, its settings, and your agreement with the AI vendor. Use AI clients that your company approved, with company accounts, not personal accounts.

## Session length

After a user logs in, the session stays active for a set time. Most AI clients renew the session by themselves. When the renewal period ends, the user must log in again.

The session length doesn't depend on CompuTec AppEngine. It is set in the **SAP Business One Authentication Server**, the identity provider that is registered in the System Landscape Directory (SLD).

<!-- TODO: add the default session and renewal length of the SAP Business One Authentication Server, and a link to SAP Help. Developers couldn't confirm it from the code – check with SAP or on a test system. -->

## Track changes made through AI clients

You can always find out who changed what:

- Changes made through an AI client are saved under the name of the SAP Business One user who asked for them, in the same way as other changes of this user. You see them in the change log of SAP Business One.
- The calls of CompuTec MCP Server tools are recorded in the logs and traces of CompuTec AppEngine. The logs show the operation, the address of the object, and the company. They don't show the data that was sent. To collect the logs, export them with OpenTelemetry to your own monitoring system. [Read more](/docs/appengine/administrators-guide/setup-telemetry)

:::info[Note]

CompuTec AppEngine has no screen that shows these logs. You view them in the monitoring system that you set in the OpenTelemetry settings, for example Grafana, Seq, or Elastic. The log level must include **Information**.

:::

## Before you start

Before you begin, make sure that:

- **CompuTec MCP Server** is enabled for the company. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server)
- You can open **Authorizations** in SAP Business One.

:::note[Info]

We recommend the following approach:

- Create a dedicated SAP Business One user for working with the AI client, or use a user who has only the authorizations that the task needs.
- Start with read-only users. Don't assign the modification authorization during the first tests.
- Test on a demo or test company before you assign the modification authorization on the production company.

:::

## Allow users to change data

By default, users can only read data. To allow a user or a user group to create and change data through CompuTec MCP Server, follow these steps:

1. In SAP Business One, go to **Menu** > **Administration** > **System Initialization** > **Authorizations** > **General Authorizations**.

   ![SAP Business One Administration menu with General Authorizations selected under System Initialization and Authorizations](./media/mcp-b1-general-authorizations.png)

2. Select the user or the user group.
3. Click **Find Next** and enter `Allow MCP Server` to find **Allow MCP Server to execute modification commands**. It is under **User Authorization** > **CompuTec AppEngine**.

   ![Authorizations window with Allow MCP Server to execute modification commands found under User Authorization and CompuTec AppEngine](./media/mcp-b1-modification-authorization.png)

4. Set the authorization to **Full Authorization**.
5. Click **Update**, and then click **OK**.
6. Done! The selected users can create and change data through CompuTec MCP Server.

The authorization has only two values: **Full Authorization** and **No Authorization**.

<!-- TODO: verify the button labels (Update, OK) in the Authorizations window. -->

### Check that the authorization works

Before users rely on the authorization, test it on a test company with two users:

1. Prepare two users: one without the **Allow MCP Server to execute modification commands** authorization and one with it.
2. Each user logs in to the AI client and asks it to create a purchase order on the test company.
3. Check the result:
   - The user without the authorization gets an error, and no purchase order is created.
   - The user with the authorization creates the purchase order.
4. Done! The authorization works as expected.

## Remove the permission to change data

To make a user read-only again, follow these steps:

1. Go to **Menu** > **Administration** > **System Initialization** > **Authorizations** > **General Authorizations**.
2. Select the user or the user group.
3. Find **Allow MCP Server to execute modification commands**.
4. Set the authorization to **No Authorization**.
5. Click **Update**, and then click **OK**.
6. Done! The user can only read data through CompuTec MCP Server.

## Custom tools

Developers can add custom MCP tools in a CompuTec AppEngine plugin. Custom tools run with the SAP Business One account of the user who is logged in.

:::warning[Important]

The **Allow MCP Server to execute modification commands** authorization doesn't apply to custom tools automatically. A custom tool can change data even for users who don't have this authorization, unless the developer checks the authorization in the tool. Before you install a plugin with custom tools on a production company, ask the developer what each tool can change and whether it checks the authorization, and test it on a test company.

:::

For more information, see [**Create Custom MCP Tools for CompuTec AppEngine**](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/ae-mcp-tool).

## Next steps

See [**Connect AI Clients to CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/) to connect the first AI client.
