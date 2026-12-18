---
sidebar_position: 5
---

# Troubleshoot CompuTec MCP Server

This guide describes common problems with **CompuTec MCP Server**, possible causes, and recommended solutions.

If your issue is not listed here, contact your administrator or [CompuTec Support](https://support.computec.pl/).

## MCP Server is not active

### Symptoms

- On the **MCP** tab in the **CompuTec AppEngine Administration Panel**, the **MCP Server Enabled** toggle is switched off.
- The **Client Information** section doesn't show the **Client ID** and the **Client Secret**.

### Possible causes

- CompuTec MCP Server is not enabled for the company.
- A requirement is not met: the CompuTec AppEngine version is too old, or the SAP Business One Authentication Server is not active.
- CompuTec AppEngine hasn't detected the change yet.

### Solution

To fix this problem, follow these steps:

1. In the **CompuTec AppEngine Administration Panel**, go to **Configuration**, open the company, and click **Settings**.
2. Check that **EnableMcpServer** is set to **Yes**. If it isn't, set it to **Yes** and click **Save & Close**. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server)
3. Check that all requirements are met. See [**System Requirements for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/requirements).
4. Go to **Configuration** and click **Discover**.
5. Go to **Configuration** > **Advanced Configuration** > **MCP**, and check the **MCP Server Enabled** toggle again.

## Sign-in or session problems in Claude Desktop

### Symptoms

- Claude Desktop shows a sign-in (authentication) or session error.
- The browser doesn't open for sign-in, or the sign-in doesn't finish.
- The connection worked before and doesn't work now.

### Possible causes

- The session expired, and the user must log in again. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/security-and-authorizations#session-length)
- Claude Desktop is still running in the background, so it didn't load the new configuration.
- The saved sign-in data is outdated or damaged.

### Solution

To fix this problem, follow these steps:

1. Close Claude Desktop completely. Closing the window is not enough, because the application keeps running in the system tray. Right-click the Claude icon in the system tray, and then select **Quit**.
2. If you connected Claude Desktop with the configuration file, open the folder `C:\Users\<USERNAME>\.mcp-auth`. Replace `<USERNAME>` with your Windows user name. If you use the extension file, see [The CompuTec AppEngine extension doesn't work in Claude Desktop](#the-computec-appengine-extension-doesnt-work-in-claude-desktop).
3. Delete all files in this folder. This removes the saved sign-in data.
4. Open Claude Desktop again.
5. When the browser opens, log in with your SAP Business One user name and password.

## An AI client doesn't see CompuTec MCP Server

### Symptoms

- Claude Desktop, GitHub Copilot, Cursor, or Claude Code doesn't list your company or the CompuTec MCP Server tools.
- The AI client answers that it has no access to SAP Business One data.

### Possible causes

- The wrong configuration was used. The configuration for Claude Desktop is different from the configuration for GitHub Copilot.
- The configuration wasn't copied correctly from the CompuTec AppEngine Administration Panel.
- The AI client wasn't closed completely after you changed the configuration.
- In company plans of GitHub Copilot, MCP servers are not allowed for the organization.

### Solution

To fix this problem, follow these steps:

1. Check that you used the correct configuration: **Claude Desktop** for Claude Desktop, **Copilot** for GitHub Copilot in Visual Studio Code, and **Cursor** for Cursor.
2. For GitHub Copilot with a Business or Enterprise plan, ask your GitHub administrator to allow MCP servers for your organization.
3. Copy the configuration again from **Configuration** > **Advanced Configuration** > **MCP** in the CompuTec AppEngine Administration Panel, and replace the old text.
4. Close the AI client completely, including its icon in the system tray, and then open it again.
5. Ask the AI client: `Which SAP Business One companies can you connect to?`

For setup steps, see [**Connect AI Clients to CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/).

## The AI client lists only some companies

### Symptoms

- The AI client is connected and answers, but it lists only one company or only some of your companies.
- The **Configuration** page in the CompuTec AppEngine Administration Panel shows more active companies than the AI client lists.

### Possible causes

- CompuTec MCP Server is enabled only for some companies. You enable it for each company separately. The **Active** toggle on the **Configuration** page doesn't enable it.
- Your SAP Business One user has no access to the company. The AI client lists only the companies that you can log in to.

### Solution

To fix this problem, follow these steps:

1. In the **CompuTec AppEngine Administration Panel**, go to **Configuration**.
2. Click the company that is missing to open its details.
3. Click **Settings**.
4. Set **EnableMcpServer** to **Yes**, and then click **Save & Close**.
5. Repeat steps 2–4 for each company that is missing.
6. Ask the AI client again: `Which SAP Business One companies can you connect to?` In Claude Desktop, start a new chat.
7. If a company is still missing, check that your SAP Business One user has access to that company.

For details, see [**Enable CompuTec MCP Server for a Company**](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server#step-2-enable-computec-mcp-server-for-the-company).

## Claude Desktop can't connect with a custom connector

### Symptoms

- You can't add the custom connector, or Claude Desktop shows a connection error after you add it.
- The sign-in page opens in the browser, but the connector doesn't finish connecting.

### Possible causes

- The address is `localhost` or an internal address. With a custom connector, the servers of Anthropic connect to CompuTec AppEngine, so the address must be reachable from the internet.
- The firewall blocks connections from the Anthropic IP range `160.79.104.0/21` to CompuTec AppEngine or to the SAP Business One Authentication Server.
- The address doesn't have the format `https://<AEAddress>:54001/mcp`.

### Solution

To fix this problem, follow these steps:

1. Check that the address of the connector has the format `https://<AEAddress>:54001/mcp`, and that `<AEAddress>` is reachable from the internet.
2. Ask your network administrator to check that connections from `160.79.104.0/21` reach the addresses listed in [**System Requirements for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/requirements#custom-connector-team-plan-or-claude-for-work).
3. Check that the sign-in page of the SAP Business One Authentication Server opens in your browser.
4. Remove the connector and add it again.

If your system can't be reached from the internet, connect Claude Desktop with the extension file or the configuration file. With these methods, the connection starts on the computer of the user. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-desktop)

## The Download Claude Desktop extension button is unavailable

### Symptoms

- The **Download Claude Desktop extension** button is not visible on the **MCP** tab.
- The button is visible, but you can't click it.

### Possible causes

- **Claude Desktop** is not selected in the **JSON Configuration** list. The button is visible only for Claude Desktop.
- CompuTec MCP Server is not enabled.
- The sign-in client of CompuTec MCP Server (OIDC client) is not registered yet.
- Your CompuTec AppEngine version is earlier than 3.2612.4.

### Solution

To fix this problem, follow these steps:

1. On the **MCP** tab, select **Claude Desktop** in the **JSON Configuration** list.
2. Check that the **MCP Server Enabled** toggle is switched on. If it isn't, see [MCP Server is not active](#mcp-server-is-not-active).
3. Go to **Configuration** and click **Discover**. This registers the sign-in client.
4. Go back to **Configuration** > **Advanced Configuration** > **MCP**, and check the button again.

If your CompuTec AppEngine version is earlier than 3.2612.4, connect Claude Desktop with the configuration file. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-desktop#method-3-edit-the-configuration-file)

## The CompuTec AppEngine extension doesn't work in Claude Desktop

### Symptoms

- Claude Desktop doesn't use the CompuTec AppEngine extension, or it shows a connection error.
- The extension worked before and doesn't work now.
- You can't install the extension.
- There is no **Extensions** page in the Claude Desktop settings.

### Possible causes

- You use Claude in the browser (claude.ai), not the Claude Desktop application. Extensions work only in Claude Desktop.
- Your version of Claude Desktop is outdated.
- CompuTec AppEngine wasn't running when Claude Desktop started. The extension doesn't connect again by itself.
- The external address of CompuTec AppEngine was changed, or the sign-in client (OIDC client) was registered again. The old extension file no longer works.
- The owner of your Claude organization turned off extensions in Claude Desktop, or allowed only selected extensions.

### Solution

To fix this problem, follow these steps:

1. If you can't find the **Extensions** page, go to **Settings** > **Desktop app**, and then click **Manage** next to **Extensions**. If the page is not there, check that you use the Claude Desktop application, and update it to the latest version. If the page is still missing, ask the owner of your Claude organization whether extensions are allowed.
2. Check that CompuTec AppEngine is running.
3. In Claude Desktop, go to **Settings** > **Desktop app**, click **Manage** next to **Extensions**, turn off the **CompuTec AppEngine** extension, and then turn it on again. You can also restart Claude Desktop: right-click the Claude icon in the system tray, select **Quit**, and then open Claude Desktop again. Closing the window is not enough.
4. If the address of CompuTec AppEngine or the sign-in client was changed, ask your administrator for a new extension file, and install it over the old one. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-desktop#update-or-reinstall-the-extension)

If your organization doesn't allow extensions, connect Claude Desktop with the configuration file. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-desktop#method-3-edit-the-configuration-file)

## Claude Code can't connect to CompuTec MCP Server

### Symptoms

In Claude Code, `/mcp` shows **appengine** with the status **failed** and one of these messages:

- **unable to verify the first certificate**
- **certificate has expired**
- **This service doesn't accept sign-ins from Claude Code**

### Possible causes

- CompuTec AppEngine uses a self-signed certificate, for example the default certificate. Claude Code doesn't trust it.
- The HTTPS certificate of CompuTec AppEngine has expired. The default certificate is valid for one year.
- The server was added without the **Client ID** and the **Client Secret**.

### Solution

To fix this problem, follow these steps:

1. For a certificate message, ask your administrator to install a valid HTTPS certificate on CompuTec AppEngine that your computer trusts. If the certificate has expired, the administrator can also generate a new default certificate. [Read more](/docs/appengine/administrators-guide/configuration-and-administration/https-configuration#regenerate-default-certificate)
2. For **This service doesn't accept sign-ins from Claude Code**, exit Claude Code with `/exit`, and remove the server:

   ```bash
   claude mcp remove appengine
   ```

3. Add the server again with the **Client ID** and the **Client Secret**. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-code#add-computec-mcp-server-to-claude-code)

## A user can't create or change data

### Symptoms

- The AI client can read data, but it can't create or change documents or master data.
- The AI client reports that the operation is not allowed.

### Possible causes

- The user doesn't have the **Allow MCP Server to execute modification commands** authorization.
- The user doesn't have the SAP Business One authorization for the document or master data.

### Solution

To fix this problem, follow these steps:

1. In SAP Business One, go to **Menu** > **Administration** > **System Initialization** > **Authorizations** > **General Authorizations**.
2. Select the user or the user group.
3. Find **Allow MCP Server to execute modification commands**, and set it to **Full Authorization**.
4. Check that the user also has the SAP Business One authorization for the document or master data.
5. Click **Update**, and then ask the user to repeat the request.

:::warning[Important]

Assign this authorization only to users who are allowed to create or change data in SAP Business One. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/security-and-authorizations)

:::

## A custom tool is not available

### Symptoms

- The AI client doesn't list a custom tool whose name starts with `CT_CustomTool_`.

### Possible causes

- The plugin with the tool is not installed.
- The AI client loaded the tool list before the tool was available.
- Your CompuTec AppEngine version is earlier than 3.2612.4. Earlier versions load new tools only after a restart.

### Solution

To fix this problem, follow these steps:

1. In the **CompuTec AppEngine Administration Panel**, go to **Plugins** and check that the plugin is installed for the company.
2. Close the AI client completely, and then open it again.
3. If your CompuTec AppEngine version is earlier than 3.2612.4, restart CompuTec AppEngine, and then open the AI client again.

For more information, see [**Create Custom MCP Tools for CompuTec AppEngine**](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/ae-mcp-tool).

## Still having problems?

If the issue persists:

- verify all prerequisites,
- review the setup steps for your AI client,
- collect logs,
- contact [CompuTec Support](https://support.computec.pl/).

Include the following information when reporting the issue:

- CompuTec AppEngine version,
- SAP Business One version,
- database type,
- AI client and plan (for example, Claude Desktop with the Team plan),
- error message,
- screenshots,
- logs (if available).
