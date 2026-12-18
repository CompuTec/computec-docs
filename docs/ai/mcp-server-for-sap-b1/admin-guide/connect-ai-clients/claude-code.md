---
sidebar_position: 3
---

# Connect Claude Code to CompuTec MCP Server

**Claude Code** is the Anthropic AI assistant that works in the terminal. Developers use it to build and test **CompuTec AppEngine** plugins. You connect Claude Code to **CompuTec MCP Server** with one command.

## Before you start

Before you begin, make sure that:

- **CompuTec MCP Server** is enabled for the company, and the **MCP** tab shows the **Client ID** and the **Client Secret**. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server)
- **Claude Code** is installed on your computer.
- Your computer can reach the CompuTec AppEngine address and the SAP Business One Authentication Server. [Read more](/docs/ai/mcp-server-for-sap-b1/requirements#extension-file-configuration-file-github-copilot-cursor-and-claude-code)
- CompuTec AppEngine uses a valid HTTPS certificate that your computer trusts. Claude Code checks the certificate and doesn't connect if it's self-signed or expired. [Read more](/docs/appengine/administrators-guide/configuration-and-administration/https-configuration)
- You have an SAP Business One user account.

## Add CompuTec MCP Server to Claude Code

To connect Claude Code, follow these steps:

1. In the CompuTec AppEngine Administration Panel, open the **MCP** tab. Keep the **Client ID** and the **Client Secret** at hand.
2. Open a terminal, for example **Windows Terminal** or **PowerShell**.
3. Enter this command:

   ```bash
   claude mcp add --transport http --client-id <ClientID> --client-secret --callback-port 3334 appengine https://<AEAddress>:54001/mcp
   ```

   Replace:

   - `<ClientID>` with the **Client ID** from the **MCP** tab.
   - `<AEAddress>` with the address of your CompuTec AppEngine, for example `ae.example.com`.

   :::warning[Important]
   Don't type the angle brackets `< >`. Enter only the values. PowerShell shows an error if the command contains `<` or `>`.
   :::

4. When the terminal shows **Enter OAuth client secret**, paste the **Client Secret** from the **MCP** tab, and then press **Enter**. The secret isn't visible when you paste it.

   The terminal shows a message that the **appengine** server is added.

   ![PowerShell with the claude mcp add command, the Enter OAuth client secret prompt, and the message that the appengine server is added](./media/mcp-claude-code11.png)

5. Start Claude Code with the command `claude`.
6. Enter `/mcp`.

   ![Claude Code with the /mcp command typed in the prompt and Manage MCP servers in the list of commands](./media/mcp-claude-code2.png)

7. In the list of MCP servers, select **appengine**. Its status is **needs sign-in**.

   ![MCP servers list in Claude Code with appengine in Local MCPs and the status needs sign-in](./media/mcp-claude-code12.png)

8. Select **Authenticate**.

   ![Details of the appengine MCP server in Claude Code with the status needs sign-in and Authenticate selected](./media/mcp-claude-code13.png)

9. The browser opens. If the SAP Business One sign-in page appears, log in with your SAP Business One user name and password. If you're already logged in to CompuTec AppEngine in this browser, you don't need to log in again: the browser shows a confirmation page for a moment, and Claude Code continues by itself.
10. Done! Claude Code shows **Signed in and connected to appengine**.

    ![Claude Code with the message Signed in and connected to appengine](./media/mcp-claude-code14.png)

<!-- TODO: confirm with developers which callback port Claude Code should use. Port 3334 worked in the test on localhost. -->

## Verify the connection

To check the connection, follow these steps:

1. In Claude Code, enter this prompt:

   ```text
   Which SAP Business One companies can you connect to?
   ```

2. Check that the answer lists your company.

   ![Claude Code terminal in a Windows desktop window. The prompt asks Which SAP Business One companies can you connect to? The response says Called AppEngine-local and Through your local AppEngine connection, I can reach one SAP Business One company: a table with Company name, Company ID, Database, and Status Online, active.](media/mcp-claude-code15.png)

If the answer doesn't list your company, see [**Troubleshoot CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/troubleshooting#an-ai-client-doesnt-see-computec-mcp-server).

## Next steps

To add your own tools for AI clients, see [**Create Custom MCP Tools for CompuTec AppEngine**](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/ae-mcp-tool).
