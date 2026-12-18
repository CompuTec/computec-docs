---
sidebar_position: 2
---

# Connect GitHub Copilot to CompuTec MCP Server

**GitHub Copilot** in **Visual Studio Code** can use **CompuTec MCP Server** to work with SAP Business One data. You connect it by pasting the configuration from CompuTec AppEngine into the `mcp.json` file of Visual Studio Code. This client suits consultants and developers who already work in Visual Studio Code.

## Before you start

Before you begin, make sure that:

- **CompuTec MCP Server** is enabled for the company. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server)
- **Visual Studio Code** and **GitHub Copilot** are installed.
- **Node.js** is installed on your computer. [Read more](/docs/ai/mcp-server-for-sap-b1/requirements#ai-clients)
- You have an SAP Business One user account.
- If your company uses a GitHub Copilot Business or Enterprise plan, a GitHub administrator allowed MCP servers in the Copilot policies of your organization.

<!-- TODO: confirm the exact name of the GitHub Copilot policy that allows MCP servers. -->

## Add CompuTec MCP Server to Visual Studio Code

To connect GitHub Copilot, follow these steps:

1. In **Visual Studio Code**, open the `mcp.json` file of your user profile. On Windows, the file is in `C:\Users\<USERNAME>\AppData\Roaming\Code\User\mcp.json`. If the file doesn't exist, create it.
2. In the **CompuTec AppEngine Administration Panel**, go to **Configuration** > **Advanced Configuration**, and then select the **MCP** tab.

   ![Advanced Configuration page in the CompuTec AppEngine Administration Panel with the MCP tab highlighted](./media/mcp-admin-mcp-tab.png)

3. In the **JSON Configuration** section, select **Copilot**.
4. Click **Copy to Clipboard**.

   ![JSON Configuration section on the MCP tab with Copilot selected and its configuration text shown](./media/mcp-admin-json-configuration-copilot.png)

5. Add the copied text to `mcp.json`. The copied text doesn't contain the `"servers"` section, so add it if the file doesn't have one:
   - **The file is empty or new** – Type `{ "servers": `, paste the text, and then type `}`.
   - **The file contains other settings, but no `"servers"` section** – Go to the last closing brace `}` at the end of the file. Before it, type a comma after the last setting, then type `"servers": `, and then paste the text.
   - **The file already contains a `"servers"` section** – Paste the text inside this section without the first `{` and the last `}` of the copied text. Separate it from the other servers with a comma.

   <!-- TODO: remove this note when the double-escaping bug in the Cursor and Copilot configuration is fixed in CompuTec AppEngine. -->

   :::warning[Important]
   In the current version of CompuTec AppEngine, the copied text for Copilot contains extra backslashes, and CompuTec MCP Server doesn't start. Correct the text before you save the file:

   1. Press **Ctrl+H** to open **Replace**.
   2. In the first field, enter `\\\"`.
   3. In the second field, enter `\"`.
   4. Click **Replace All**.

   After the change, the line after `"--static-oauth-client-info"` starts with `"{\"client_id\":`.
   :::

   Save the file.
6. Close Visual Studio Code completely, and then open it again.
7. Open **Copilot Chat**.
8. Select **Agent** mode.

   ![Copilot Chat input box in Visual Studio Code with the Agent mode selector highlighted](./media/mcp-vscode-copilot-agent-mode.png)

9. When the browser opens, log in with your SAP Business One user name and password.
10. Done! GitHub Copilot is connected to CompuTec MCP Server.

<!-- TODO: verify that the browser sign-in also happens for GitHub Copilot, and when (after the restart or after the first prompt). -->

:::warning[Important]

The copied configuration contains the setting `"NODE_TLS_REJECT_UNAUTHORIZED": "0"`. This setting turns off the check of the security certificate of CompuTec AppEngine. Use it only on a trusted network, for example with a local test system.

:::

<!-- TODO: confirm with developers the recommended setup for production (trusted certificate). -->

## Verify the connection

To check the connection, follow these steps:

1. In **Copilot Chat**, make sure that **Agent** mode is selected.
2. Enter this prompt:

   ```text
   Which SAP Business One companies can you connect to?
   ```

3. Check that the answer lists your company. Copilot Chat shows each CompuTec MCP Server tool that it uses, for example **GetCompanies** and **SetCompany**.

   ![Copilot Chat in Visual Studio Code showing the CompuTec MCP Server tools that were used and a list of the last 5 sales orders](./media/mcp-vscode-copilot-result.png)

## If the connection doesn't work

Check these items:

- You copied the **Copilot** configuration, not the **Claude Desktop** configuration. They are different.
- You copied the configuration from the **CompuTec AppEngine Administration Panel** without changes.
- You closed Visual Studio Code completely before you opened it again.
- In company plans of GitHub Copilot, a GitHub administrator allowed MCP servers for your organization.

For more help, see [**Troubleshoot CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/troubleshooting#an-ai-client-doesnt-see-computec-mcp-server).

## Next steps

See [**Example Prompts for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/user-guide/example-prompts) for questions to ask.
