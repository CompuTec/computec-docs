---
sidebar_position: 1
---

# Enable CompuTec MCP Server for a Company

To let AI clients use the data of an SAP Business One company, you enable **CompuTec MCP Server** for that company in the **CompuTec AppEngine Administration Panel**. After you enable it, CompuTec AppEngine shows the **Client ID** and the **Client Secret** that AI clients use to connect.

The setup consists of three steps:

1. **Check the SAP Business One sign-in service** – Makes sure that users can log in with their SAP Business One user name and password.
2. **Enable CompuTec MCP Server for the company** – Enables CompuTec MCP Server for one company.
3. **Check the MCP status** – Confirms that CompuTec MCP Server is active and that the connection details are available.

:::info[Note]

You enable CompuTec MCP Server for each company separately. Repeat Step 2 for every company that AI clients must use.

:::

## Before you start

Before you begin, make sure that:

- **CompuTec AppEngine** 3.2509.1 or later is installed. [Read more](/docs/appengine/administrators-guide/configuration-and-administration/installation)
- The company is active in CompuTec AppEngine. [Read more](/docs/appengine/administrators-guide/configuration-and-administration/installation#step-5-activate-a-company-in-computec-appengine)
- You have administrator access to the **CompuTec AppEngine Administration Panel**.
- You have access to the **System Landscape Directory (SLD)** of SAP Business One.

:::note[Info]

We recommend that you enable CompuTec MCP Server on a demo or test company first. Enable it on the production company after you have tested the results.

:::

## Step 1: Check the SAP Business One sign-in service

Users log in to CompuTec MCP Server with their SAP Business One user name and password. For this, the **SAP Business One Authentication Server** (OpenID Connect, OIDC) must be active.

To check the sign-in service, follow these steps:

1. Open the **System Landscape Directory (SLD)**.
2. Go to the **Identity Providers** tab.
3. Check that the status of **SAP Business One Authentication Server** is **Active**.

   ![Identity Providers tab in the System Landscape Directory with the SAP Business One Authentication Server row showing the status Active](./media/mcp-sld-identity-providers.png)

4. Done! Users can log in to CompuTec MCP Server with their SAP Business One user name and password.

:::warning[Important]

If the SAP Business One Authentication Server is not active, CompuTec MCP Server doesn't work. Activate it in the SLD first. <!-- TODO: add a link to the SAP Help article about activating the SAP Business One Authentication Server. -->

:::

## Step 2: Enable CompuTec MCP Server for the company

To enable CompuTec MCP Server, follow these steps:

1. Log in to the **CompuTec AppEngine Administration Panel**.
2. Go to **Configuration**.
3. Make sure that the company is active, and then click the company to open its details.

   ![Configuration page in the CompuTec AppEngine Administration Panel with the Companies list and the Active toggle switched on for the company](./media/mcp-admin-configuration-companies.png)

4. Click **Settings**.

   ![Company details page in the CompuTec AppEngine Administration Panel with the Settings button highlighted](./media/mcp-admin-company-settings-button.png)

5. Set **EnableMcpServer** to **Yes**.

   ![Settings window of the company with EnableMcpServer set to Yes](./media/mcp-admin-enablemcpserver-yes.png)

6. Click **Save & Close**.
7. Done! CompuTec MCP Server is enabled for the company.

## Step 3: Check the MCP status

To check that CompuTec MCP Server is active, follow these steps:

1. In the **CompuTec AppEngine Administration Panel**, go to **Configuration** > **Advanced Configuration**.
2. Select the **MCP** tab.
3. Check that the **MCP Server Enabled** toggle is switched on.
4. Check that the **Client Information** section shows a **Client ID** and a **Client Secret**.

   ![MCP tab in Advanced Configuration with MCP Server Enabled switched on and the Client ID and Client Secret fields filled in](./media/mcp-admin-mcp-tab-client-information.png)

5. Done! CompuTec MCP Server is active.

The **MCP** tab also contains the **JSON Configuration** section. It contains the ready-to-copy configuration for each AI client and, from CompuTec AppEngine 3.2612.4, the **Download Claude Desktop extension** button. You use them when you connect an AI client.

:::warning[Important]

All users use the same Client ID and Client Secret. Each user still logs in with their own SAP Business One account. The configuration text and the Claude Desktop extension file also contain the Client Secret. Keep them private, and give them only to people who use CompuTec MCP Server.

:::

If the toggle is off, see [**Troubleshoot CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/troubleshooting#mcp-server-is-not-active).

## Verify the installation

- On the **MCP** tab, the **MCP Server Enabled** toggle is switched on.
- The **Client Information** section shows a **Client ID** and a **Client Secret**.
- After you connect an AI client, the prompt `Which SAP Business One companies can you connect to?` lists the company.

## Next steps

Decide who can read data and who can change data. See [**Security and Authorizations for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/security-and-authorizations).

Then connect an AI client. See [**Connect AI Clients to CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/).
