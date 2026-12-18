---
sidebar_position: 1
---

# Connect Claude Desktop to CompuTec MCP Server

**Claude Desktop** is the AI client that we recommend for business users. You can connect it to **CompuTec MCP Server** in three ways. We recommend the extension file: users don't install additional programs and don't edit any files.

## Choose a connection method

| Method | Best for | What users do |
| --- | --- | --- |
| [Extension file](#method-1-install-the-computec-appengine-extension-recommended) (recommended) | All Claude plans, from CompuTec AppEngine 3.2612.4 | Install one file that the administrator gives them. No Node.js and no file editing. |
| [Custom connector](#method-2-add-a-custom-connector) | Team plan or Claude for Work, when CompuTec AppEngine can be reached from the internet | Add a connector in the Claude Desktop settings. |
| [Configuration file](#method-3-edit-the-configuration-file) | Organizations that don't allow extensions in Claude Desktop, and CompuTec AppEngine versions earlier than 3.2612.4 | Install Node.js and paste text into the Claude Desktop configuration file. |

## Before you start

Before you begin, make sure that:

- **CompuTec MCP Server** is enabled for the company, and the **MCP** tab shows the **Client ID** and the **Client Secret**. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server)
- **Claude Desktop** is installed.
- You have an SAP Business One user account.
- The requirements of the method that you choose are met. [Read more](/docs/ai/mcp-server-for-sap-b1/requirements#ai-clients)

## Method 1: Install the CompuTec AppEngine extension (recommended)

The extension is a ready-made file (`.mcpb`) that you download from the **CompuTec AppEngine Administration Panel**. The file is built for your CompuTec AppEngine: it already contains the address and the connection details. Each user installs the file in Claude Desktop and logs in once.

:::info[Note]

This method is available from **CompuTec AppEngine** 3.2612.4. If your organization doesn't allow extensions in Claude Desktop (the owner of the Claude organization can turn them off or allow only selected extensions), use the [configuration file](#method-3-edit-the-configuration-file) instead.

:::

### Step 1: Download the extension file (administrator)

To download the extension file, follow these steps:

1. Log in to the **CompuTec AppEngine Administration Panel**.
2. Go to **Configuration** > **Advanced Configuration**, and then select the **MCP** tab.
3. In the **JSON Configuration** list, select **Claude Desktop**.
4. Click **Download Claude Desktop extension**. The button is above the configuration text, on the right.

   ![MCP tab in the CompuTec AppEngine Administration Panel with Claude Desktop selected and the Download Claude Desktop extension button highlighted](./media/mcp-downloads.png)

5. The browser saves the file `computec-appengine-<server address>.mcpb`, for example `computec-appengine-ae-example-com.mcpb`. If CompuTec AppEngine doesn't use the default port, the name also contains the port number.
6. Give the file to the users who must connect Claude Desktop to this CompuTec AppEngine.
7. Done! The extension file is ready to install.

The **Download Claude Desktop extension** button is visible only when **Claude Desktop** is selected in the list. If the button is unavailable, see [**Troubleshoot CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/troubleshooting#the-download-claude-desktop-extension-button-is-unavailable).

:::warning[Important]

The extension file contains the Client Secret of this CompuTec AppEngine. Give the file only to users of this CompuTec AppEngine, in the same way as the configuration text.

:::

### Step 2: Install the extension in Claude Desktop (each user)

To install the extension, follow these steps:

1. Open **Claude Desktop**.
2. Open **Settings**: click your name in the lower-left corner, and then select **Settings**. You can also use the menu **File** > **Settings**.

   ![Claude Desktop menu opened from the user name in the lower-left corner, with Settings highlighted](./media/mcp-downloads2.png)
3. In the left menu, select **Desktop app**. Next to **Extensions**, click **Manage**.

   ![Desktop app page in Claude Desktop settings with the Manage button next to Extensions highlighted](./media/mcp-downloads3.png)

4. Click **Advanced settings**.

   ![Extensions page in Claude Desktop settings with Advanced settings, the hint to drag .MCPB files here, and the Local MCP servers section with Edit config](./media/mcp-downloads4.png)

5. In the **Extension developer** section, click **Install extension**.

   ![Advanced settings page in Claude Desktop with the Extension developer section and the Install extension button](./media/mcp-downloads5.png)

6. Double-click the file `computec-appengine-<server address>.mcpb` that you received.

   ![Select extension window with the computec-appengine .mcpb file in the Downloads folder](./media/mcp-downloads6.png)

7. Check the details of the extension, and then click **Install**.

   ![Details of the CompuTec AppEngine extension in Claude Desktop with the Install button](./media/mcp-downloads7.png)

8. In the **Install Extension?** window, click **Install**.

   ![Install Extension window in Claude Desktop with the Install option](./media/mcp-downloads8.png)

   The extension **CompuTec AppEngine (\<server address\>)** is installed and enabled.

   ![Installed CompuTec AppEngine extension in Claude Desktop with the Enabled switch turned on](./media/mcp-downloads9.png)

9. The browser opens the sign-in page. Log in with your SAP Business One user name and password.

   ![SAP Business One sign-in page with the Log into your account form](./media/mcp-downloads10.png)

10. Done! The **You're connected** page opens. The tab closes by itself, or you can close it and go back to Claude Desktop.

    ![CompuTec page in the browser with the message You're connected and Authorization completed](./media/mcp-downloads11.png)

:::info[Note]

You can also drag the `.mcpb` file to the **Extensions** page instead of steps 4–6.

:::

Each CompuTec AppEngine has its own extension, and the name of the extension contains the server address. For this reason, you can install the extensions for a test and a production CompuTec AppEngine at the same time.

You need to log in only once. Claude Desktop stays connected, also after you restart it.

### Step 3: Check the connection

To check the connection, follow these steps:

1. In Claude Desktop, start a new chat.
2. Ask for something from CompuTec AppEngine, for example `List the SAP Business One companies.`
3. Done! The answer comes from CompuTec AppEngine.

   ![Claude Desktop chat titled SAP Business One companies. The user asks List the SAP Business One companies.](media/mcp-downloads12.png)

If the sign-in page doesn't open after the installation, it opens when you ask the first question. Log in with your SAP Business One user name and password.

### Update or reinstall the extension

Download the extension file again and install it over the old one in these cases:

- **After you upgrade CompuTec AppEngine** – The extension file contains a fixed version of the connection component. The new file contains the newer version.
- **After you change the external address of CompuTec AppEngine or register the sign-in client (OIDC client) again** – The old extension stops working.

To install the new file, repeat [Step 1](#step-1-download-the-extension-file-administrator) and [Step 2](#step-2-install-the-extension-in-claude-desktop-each-user).

### Uninstall the extension

To uninstall the extension, follow these steps:

1. In Claude Desktop, go to **Settings** > **Desktop app**, and then click **Manage** next to **Extensions**.
2. Select the **CompuTec AppEngine** extension.
3. Click **Uninstall**.

## Method 2: Add a custom connector

Use this method with the Team plan or Claude for Work.

:::info[Note]

With a custom connector, the servers of Anthropic connect to CompuTec AppEngine, not your computer. CompuTec AppEngine must be reachable from the internet, and an address such as `localhost` doesn't work. [Read more](/docs/ai/mcp-server-for-sap-b1/requirements#custom-connector-team-plan-or-claude-for-work)

:::

To add CompuTec MCP Server as a custom connector, follow these steps:

1. In the **CompuTec AppEngine Administration Panel**, go to **Configuration** > **Advanced Configuration** > **MCP**. Keep this page open.
2. In **Claude Desktop**, open **Settings**, and then select **Plugins**.

   ![Plugins page in Claude Desktop settings with the Connectors filter highlighted](./media/mcp-connectors.png)

3. Select **Connectors**, and then click **Find and add more plugins**.

   ![Plugins page in Claude Desktop settings with Connectors selected and the Find and add more plugins link highlighted](./media/mcp-connectors3.png)

4. On the **Plugins** page, click **Add**, and then select **Add custom connector**.

   ![Plugins page in Claude Desktop with the Add menu open and the Add custom connector option](./media/mcp-connectors5.png)

   :::info[Note]

   If **Add custom connector** is unavailable (grayed out), you don't have permission to add connectors. Ask the owner of your Claude organization to add the connector, or use the [extension file](#method-1-install-the-computec-appengine-extension-recommended).

   :::

   <!-- TODO: screenshots of the Add custom connector window. Take them with an account that is allowed to add connectors, and verify the steps below. -->

5. In **Name**, enter a name for the connector, for example `SAP Business One`.
6. In the server address field, enter `https://<AEAddress>:54001/mcp`. Replace `<AEAddress>` with the address of your CompuTec AppEngine, for example `ae.example.com`.
7. Open **Advanced settings**.
8. In **OAuth Client ID**, enter the **Client ID** from the **MCP** tab.
9. In **OAuth Client Secret**, enter the **Client Secret** from the **MCP** tab. To copy it, click the copy icon next to the field.
10. Click **Add**.
11. Click **Connect** next to the new connector.
12. When the browser opens, log in with your SAP Business One user name and password.
13. Done! The **You're connected** page opens in the browser. You can close the tab and go back to Claude Desktop.

    ![CompuTec page in the browser with the message You're connected and Authorization completed](./media/mcp-sign-in-connected.png)

<!-- TODO: verify the labels in the Claude Desktop Add custom connector window (server address field, Advanced settings, Add, Connect). -->

## Method 3: Edit the configuration file

Use this method when your organization doesn't allow extensions in Claude Desktop, or when your CompuTec AppEngine version is earlier than 3.2612.4. **Node.js** must be installed on your computer. [Read more](/docs/ai/mcp-server-for-sap-b1/requirements#ai-clients)

To add CompuTec MCP Server to the configuration file, follow these steps:

1. In **Claude Desktop**, go to **Settings** > **Desktop app**, and then click **Manage** next to **Extensions**.

   ![Desktop app page in Claude Desktop settings with the Manage button next to Extensions highlighted](./media/mcp-manage-extensions1.png)

2. In the **Local MCP servers** section, click **Edit config**.

   ![Local MCP servers section in Claude Desktop settings with the Edit config button highlighted](./media/mcp-manage-extensions2.png)

   Claude Desktop opens the folder that contains the `claude_desktop_config.json` file.

   ![Claude folder in File Explorer with the claude_desktop_config.json file selected](./media/mcp-manage-extensions3.png)

3. Open `claude_desktop_config.json` in a text editor, for example **Notepad**.

   ![claude_desktop_config.json file open in Notepad](./media/mcp-manage-extensions4.png)

   The file can already contain other settings of Claude Desktop, for example `preferences`. Don't delete them.

4. In the **CompuTec AppEngine Administration Panel**, go to **Configuration** > **Advanced Configuration** > **MCP**.
5. In the **JSON Configuration** section, select **Claude Desktop**, and then click **Copy to Clipboard**.

   ![JSON Configuration section on the MCP tab with Claude Desktop selected and the Copy to Clipboard button](./media/mcp-admin-json-configuration-claude-desktop.png)

6. Add the copied text to `claude_desktop_config.json`. The copied text doesn't contain the `"mcpServers"` section, so add it if the file doesn't have one:
   - **The file is empty** – Type `{ "mcpServers": `, paste the text, and then type `}`.
   - **The file contains other settings, but no `"mcpServers"` section** – Go to the last closing brace `}` at the end of the file. Before it, type a comma after the last setting, then type `"mcpServers": `, and then paste the text.
   - **The file already contains a `"mcpServers"` section** – Paste the text inside this section without the first `{` and the last `}` of the copied text. Separate it from the other servers with a comma.
7. Save the file.
8. Close Claude Desktop completely. Closing the window is not enough, because the application stays in the system tray. Right-click the Claude icon in the system tray, and then select **Quit**.
9. Open Claude Desktop again.
10. When the browser opens, log in with your SAP Business One user name and password.
11. Done! The **You're connected** page opens in the browser. You can close the tab and go back to Claude Desktop.

:::warning[Important]

The copied configuration contains the setting `"NODE_TLS_REJECT_UNAUTHORIZED": "0"`. This setting turns off the check of the security certificate of CompuTec AppEngine. Use it only on a trusted network, for example with a local test system.

:::

<!-- TODO: confirm with developers the recommended setup for production, for example a trusted certificate on the CompuTec AppEngine address. -->

## Verify the connection

To check the connection, follow these steps:

1. In Claude Desktop, start a new chat.
2. Enter this prompt:

   ```text
   Which SAP Business One companies can you connect to?
   ```

3. Check that the answer lists your company. If Claude asks for your approval before it uses a CompuTec MCP Server tool, approve it.

If Claude Desktop doesn't list your company, see [**Troubleshoot CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/troubleshooting).

## Next steps

See [**Example Prompts for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/user-guide/example-prompts) for questions to ask. For sign-in and connection problems, see [**Troubleshoot CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/troubleshooting#sign-in-or-session-problems-in-claude-desktop).
