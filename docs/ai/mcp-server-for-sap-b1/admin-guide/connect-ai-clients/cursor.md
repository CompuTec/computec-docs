---
sidebar_position: 4
---

# Connect Cursor to CompuTec MCP Server

**Cursor** can use **CompuTec MCP Server** to work with SAP Business One data. You connect it by pasting the configuration from CompuTec AppEngine into the `mcp.json` file of Cursor. This client suits developers who already work in Cursor.

## Before you start

Before you begin, make sure that:

- **CompuTec MCP Server** is enabled for the company. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server)
- **Cursor** is installed.
- **Node.js** is installed on your computer. [Read more](/docs/ai/mcp-server-for-sap-b1/requirements#ai-clients)
- You have an SAP Business One user account.

## Add CompuTec MCP Server to Cursor

To connect Cursor, follow these steps:

1. In **Cursor**, select **Customize** in the left menu.

   ![Cursor with Customize highlighted in the left menu](./media/mcp-cursor-setup1.png)

2. Click **Manage**.

   ![Customize page in Cursor with the Manage button highlighted](./media/mcp-cursor-setup2.png)

3. Select **MCPs**, and then click **New MCP Server**.

   ![MCPs tab on the Customize page in Cursor with New MCP Server highlighted](./media/mcp-cursor2.png)

   You can also open the **MCPs** tab from the settings: click the settings icon in the lower-left corner, enter `mcp` in the search field, and select **Open MCPs**.

   Cursor opens the `mcp.json` file. On Windows, the file is in `C:\Users\<USERNAME>\.cursor\mcp.json`. A new file contains an empty `"mcpServers"` section.

   ![mcp.json file open in Cursor with an empty mcpServers section](./media/mcp-cursor3.png)

4. In the **CompuTec AppEngine Administration Panel**, go to **Configuration** > **Advanced Configuration**, and then select the **MCP** tab.
5. In the **JSON Configuration** section, select **Cursor**, and then click **Copy to Clipboard**.

   ![JSON Configuration section on the MCP tab with Cursor selected and the Copy to Clipboard button highlighted](./media/mcp-cursor4.png)

6. In `mcp.json`, paste the text inside the `"mcpServers"` section, between its braces `{ }`. Don't paste the first `{` and the last `}` of the copied text. If the section already contains other servers, separate them with a comma.

   ![mcp.json file in Cursor with the CompuTec AppEngine configuration pasted in the mcpServers section](./media/mcp-cursor5.png)

   <!-- TODO: remove this note when the double-escaping bug in the Cursor and Copilot configuration is fixed in CompuTec AppEngine. -->

   :::warning[Important]
   In the current version of CompuTec AppEngine, the copied text for Cursor contains extra backslashes, and CompuTec MCP Server doesn't start. Correct the text before you save the file:

   1. Press **Ctrl+H** to open **Replace**.
   2. In the first field, enter `\\\"`.
   3. In the second field, enter `\"`.
   4. Click **Replace All**.

   After the change, the line after `"--static-oauth-client-info"` starts with `"{\"client_id\":`.
   :::

7. Save the file: press **Ctrl+S**, or click **...** and then **Save File**.

   ![mcp.json file in Cursor with the menu open and Save File highlighted](./media/mcp-cursor6.png)

8. Done! **computecAppengine** is on the **MCPs** tab, under **Connected**, with the number of enabled tools and resources. You don't need to log in separately in Cursor.

   ![MCPs tab in Cursor with computecAppengine under Connected and the number of enabled tools and resources](./media/mcp-cursor7.png)

## Manage the tools of CompuTec MCP Server

In the server settings, you can check the connection and turn individual tools on or off.

To open the server settings, follow these steps:

1. On the **MCPs** tab, click **computecAppengine**.

   ![MCPs tab in Cursor with computecAppengine highlighted](./media/mcp-cursor8.png)

2. In the **Configure computecAppengine** window, check the connection. Under **Source**, the status of `~/.cursor/mcp.json` is **Connected**.
3. Under **Tools**, turn individual tools on or off, or select **Allow all**.

   ![Configure computecAppengine window in Cursor with the connected source and the list of tools](./media/mcp-cursor9.png)

4. Click **Done**.

If you change `mcp.json`, click **Reload** in this window to load the new configuration.

## Verify the connection

To check the connection, follow these steps:

1. In Cursor, start a new chat.
2. Enter this prompt:

   ```text
   Which SAP Business One companies can you connect to?
   ```

3. Check that the answer lists your company. Cursor shows that it used a CompuTec MCP Server tool.

   ![Chat in Cursor with the answer to the question about SAP Business One companies, which lists the company and its status](./media/mcp-cursor10.png)

## If the connection doesn't work

Check these items:

- You copied the **Cursor** configuration from the **MCP** tab without changes.
- You pasted the text inside the `"mcpServers"` section, and the file has no extra or missing braces or commas.
- **Node.js** is installed on your computer.

For more help, see [**Troubleshoot CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/troubleshooting#an-ai-client-doesnt-see-computec-mcp-server).

## Next steps

See [**Example Prompts for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/user-guide/example-prompts) for questions to ask.
