---
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Get Started with CompuTec MCP Server

In this tutorial, you enable **CompuTec MCP Server** for a test company, connect **Claude Desktop**, and ask Claude questions about your SAP Business One data. You only read data, so nothing changes in the company. It takes about 30 minutes.

<!-- TODO: confirm the time with a test run. -->

## Before you start

Before you begin, make sure that:

- **CompuTec AppEngine** 3.2509.1 or later is installed and activated. [Read more](/docs/appengine/administrators-guide/configuration-and-administration/installation)
- The **SAP Business One Authentication Server** is active on the **Identity Providers** tab of the System Landscape Directory (SLD). [Read more](/docs/ai/mcp-server-for-sap-b1/requirements)
- You have a test or demo company, and it is active in CompuTec AppEngine. [Read more](/docs/appengine/administrators-guide/configuration-and-administration/installation#step-5-activate-a-company-in-computec-appengine)
- You have administrator access to the **CompuTec AppEngine Administration Panel**.
- **Claude Desktop** is installed. The extra requirements depend on how you connect it in Stage 3:
  - **Extension file (recommended)**: CompuTec AppEngine 3.2612.4 or later. Extensions are allowed in your Claude organization.
  - **Custom connector**: Team plan or Claude for Work, permission to add a custom connector, and CompuTec AppEngine can be reached from the internet.
  - **Configuration file**: **Node.js** is installed on your computer. [Read more](/docs/ai/mcp-server-for-sap-b1/requirements#ai-clients)

:::info[Note]

Use a test or demo company. Don't use a production company until you have tested CompuTec MCP Server and checked the results.

:::

To use a different AI client, read [**Connect AI Clients to CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/).

## How it works

You ask Claude a question. Claude sends the request to **CompuTec MCP Server**, which gets the data from SAP Business One and the CompuTec applications. Claude then shows you the answer.

## Stage 1: Enable CompuTec MCP Server for the test company

To enable CompuTec MCP Server, follow these steps:

1. Log in to the **CompuTec AppEngine Administration Panel**.
2. Go to **Configuration**.
3. Make sure that the test company is active, and then click the company to open its details.

   ![Configuration page in the CompuTec AppEngine Administration Panel with the Companies list and the Active toggle switched on for the test company](./media/mcp-admin-configuration-companies.png)

4. Click **Settings**.

   ![Company details page in the CompuTec AppEngine Administration Panel with the Settings button highlighted](./media/mcp-admin-company-settings-button.png)

5. Set **EnableMcpServer** to **Yes**.

   ![Settings window of the company with EnableMcpServer set to Yes](./media/mcp-admin-enablemcpserver-yes.png)

6. Click **Save & Close**.
7. Go to **Configuration** > **Advanced Configuration**, and then select the **MCP** tab.

You now see the **MCP Server Enabled** toggle switched on. The **Client Information** section shows a **Client ID** and a **Client Secret**.

![MCP tab in Advanced Configuration with MCP Server Enabled switched on and the Client ID and Client Secret fields filled in](./media/mcp-admin-mcp-tab-client-information.png)

Keep this page open – you need the connection details in Stage 3.

## Stage 2: Check that your SAP Business One user can only read data

By default, a user can only read data through CompuTec MCP Server. Only users with the **Allow MCP Server to execute modification commands** authorization can create or change data. In this tutorial, you only read data, so you don't assign this authorization.

To check that your user can only read data, follow these steps:

1. In **SAP Business One**, go to **Menu** > **Administration** > **System Initialization** > **Authorizations** > **General Authorizations**.

   ![SAP Business One Administration menu with General Authorizations selected under System Initialization and Authorizations](./media/mcp-b1-general-authorizations.png)

2. Select the user that you use in this tutorial.
3. Click **Find Next** and enter `Allow MCP Server` to find **Allow MCP Server to execute modification commands**.

   ![Authorizations window with Allow MCP Server to execute modification commands found under User Authorization and CompuTec AppEngine, set to No Authorization](./media/mcp-b1-modification-authorization.png)

4. Make sure that the authorization is set to **No Authorization**.

You now know that Claude can only read data when you log in with this user.

## Stage 3: Connect Claude Desktop

You can connect Claude Desktop in three ways. We recommend the extension file. Select your method:

<Tabs groupId="claude-method" queryString>
<TabItem value="extension" label="Extension file (recommended)">

Use this method with CompuTec AppEngine 3.2612.4 or later. You don't need Node.js, and you don't edit any files.

To download and install the extension, follow these steps:

1. In the **CompuTec AppEngine Administration Panel**, on the **MCP** tab, select **Claude Desktop** in the **JSON Configuration** list.
2. Click **Download Claude Desktop extension**. The browser saves the file `computec-appengine-<server address>.mcpb`.

   ![MCP tab in the CompuTec AppEngine Administration Panel with Claude Desktop selected and the Download Claude Desktop extension button highlighted](media/mcp-downloads.png)

3. Open **Claude Desktop**. Click your name in the lower-left corner, and then select **Settings**.

   ![Claude Desktop menu opened from the user name in the lower-left corner, with Settings highlighted](media/mcp-downloads2.png)

4. In the left menu, select **Desktop app**. Next to **Extensions**, click **Manage**.

   ![Desktop app page in Claude Desktop settings with the Manage button next to Extensions highlighted](media/mcp-downloads3.png)
5. Click **Advanced settings**, and then in the **Extension developer** section, click **Install extension**.

   ![Advanced settings page in Claude Desktop with the Extension developer section and the Install extension button](media/mcp-downloads5.png)

6. Select the downloaded `.mcpb` file, and then click **Preview**.
7. Click **Install**, and then in the **Install Extension?** window, click **Install** again. The extension **CompuTec AppEngine (\<server address\>)** is installed and enabled.

   ![Installed CompuTec AppEngine extension in Claude Desktop with the Enabled switch turned on](media/mcp-downloads9.png)

8. The browser opens the sign-in page. Log in with your SAP Business One user name and password. The **You're connected** page opens.
9. In Claude Desktop, start a new chat and enter `List the SAP Business One companies.`

For details, read [**Connect Claude Desktop to CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-desktop#method-1-install-the-computec-appengine-extension-recommended).

</TabItem>
<TabItem value="connector" label="Custom connector">

:::info[Note]

Use this method with the Team plan or Claude for Work. The servers of Anthropic connect to CompuTec AppEngine, not your computer, so your CompuTec AppEngine must be reachable from the internet. An address such as `localhost` doesn't work. [Read more](/docs/ai/mcp-server-for-sap-b1/requirements#custom-connector-team-plan-or-claude-for-work)

:::

To add CompuTec MCP Server as a custom connector, follow these steps:

1. In **Claude Desktop**, open **Settings**, and then select **Plugins**.
2. Select **Connectors**, and then click **Find and add more plugins**.
3. On the **Plugins** page, click **Add**, and then select **Add custom connector**. If the option is unavailable, ask the owner of your Claude organization to add the connector.

   ![Plugins page in Claude Desktop with the Add menu open and the Add custom connector option](./media/mcp-connectors5.png)

4. In **Name**, enter a name, for example `SAP Business One - Test`.
5. In the server address field, enter `https://<AEAddress>:54001/mcp`. Replace `<AEAddress>` with the address of your CompuTec AppEngine, for example `ae.example.com`.
6. Open **Advanced settings**.
7. In **OAuth Client ID**, enter the **Client ID** from the **MCP** tab in the CompuTec AppEngine Administration Panel.
8. In **OAuth Client Secret**, enter the **Client Secret** from the same tab. To copy it, click the copy icon next to the field.
9. Click **Add**.
10. Click **Connect** next to the new connector.
11. When the browser opens, log in with your SAP Business One user name and password.

<!-- TODO: verify the labels in the Claude Desktop Add custom connector window (server address field, Advanced settings, Add, Connect). -->

</TabItem>
<TabItem value="config" label="Configuration file">

Use this method if your organization doesn't allow extensions in Claude Desktop, or if your CompuTec AppEngine version is earlier than 3.2612.4. **Node.js** must be installed on your computer.

To add CompuTec MCP Server to the configuration file of Claude Desktop, follow these steps:

1. In **Claude Desktop**, open **Settings**.
2. Select **Desktop app**. Next to **Extensions**, click **Manage**.
3. In the **Local MCP servers** section, click **Edit config**. Claude Desktop opens the folder that contains the `claude_desktop_config.json` file.
4. Open `claude_desktop_config.json` in a text editor, for example **Notepad**.
5. In the CompuTec AppEngine Administration Panel, on the **MCP** tab, select **Claude Desktop** in the **JSON Configuration** section.
6. Click **Copy to Clipboard**.

   ![JSON Configuration section on the MCP tab with Claude Desktop selected and the Copy to Clipboard button](./media/mcp-admin-json-configuration-claude-desktop.png)

7. Paste the text into the `"mcpServers"` section of `claude_desktop_config.json`, and then save the file. The copied text doesn't contain this section. If the file doesn't have it, add it as described in [Edit the configuration file](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-desktop#method-3-edit-the-configuration-file).
8. Close Claude Desktop completely. Closing the window is not enough: right-click the Claude icon in the system tray, and then select **Quit**.
9. Open Claude Desktop again.
10. When the browser opens, log in with your SAP Business One user name and password.

</TabItem>
</Tabs>

You now see the **You're connected** page in the browser. You can close the browser tab and go back to Claude Desktop.

![CompuTec page in the browser with the message You're connected and Authorization completed](./media/mcp-sign-in-connected.png)

If the sign-in fails or Claude Desktop shows a session error, see [**Troubleshoot CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/troubleshooting#sign-in-or-session-problems-in-claude-desktop).

## Stage 4: Ask your first questions

To check the connection and read data, follow these steps:

1. In Claude Desktop, start a new chat.
2. Enter this prompt:

   ```text
   Which SAP Business One companies can you connect to?
   ```

3. Check that the answer lists your test company. If Claude asks for your approval before it uses a CompuTec MCP Server tool, approve it.
4. Enter this prompt. Replace `<your test company>` with the name of your test company:

   ```text
   Connect to <your test company> and show me the 10 items with the highest quantity in stock.
   ```

   You now see a list of 10 items from your test company with their stock quantities.

5. Ask a question that you already know the answer to, for example:

   ```text
   How many open sales orders do we have for customer C20000, and what is their total value?
   ```

6. Ask Claude to open the record that it found, and check the value in SAP Business One.
7. Done! You know how Claude works with your data, and you can see where your data needs attention.

<!-- TODO: confirm the example customer code (C20000) on the demo company. -->

:::note[Info]

Claude doesn't always give the same answer twice. If an answer is not what you expected, make the question more specific: add item codes, customer codes, or date ranges.

:::

## What you've learned

- You enabled **CompuTec MCP Server** for a company.
- You checked that a user can only read data.
- You connected **Claude Desktop** to **SAP Business One**.
- You asked Claude questions about current SAP Business One data.

## Next steps

- [**Example Prompts for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/user-guide/example-prompts) – Copy ready-to-use prompts for production, purchasing, inventory, finance, and sales.
- [**Security and Authorizations for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/security-and-authorizations) – Allow selected users to create and change data.
- [**Connect AI Clients to CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/) – Use GitHub Copilot or Claude Code instead of Claude Desktop.
- [**Troubleshoot CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/troubleshooting) – Fix activation and sign-in problems.
