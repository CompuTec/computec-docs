---
sidebar_position: 3
---

# System Requirements for CompuTec MCP Server

**CompuTec MCP Server** is part of **CompuTec AppEngine**. It connects AI clients, such as Claude Desktop and GitHub Copilot, to SAP Business One. This article lists what must be in place before you enable CompuTec MCP Server and connect an AI client.

## Software requirements

### SAP Business One

- **Minimum supported version**: SAP Business One 10.0 FP2408 (or higher), on SAP HANA or Microsoft SQL Server. Earlier versions don't have the sign-in service that CompuTec MCP Server uses. We recommend the latest version of SAP Business One.
- **SAP Business One sign-in service**: Users log in to CompuTec MCP Server with their SAP Business One user name and password. For this, the **SAP Business One Authentication Server** must be active on the **Identity Providers** tab of the **System Landscape Directory (SLD)**. This sign-in method is called OpenID Connect (OIDC).

  ![Identity Providers tab in the System Landscape Directory with the SAP Business One Authentication Server row showing the status Active](./media/mcp-sld-identity-providers.png)

<!-- TODO: add a link to the SAP Help article that describes how to activate the SAP Business One Authentication Server. -->

### CompuTec AppEngine

- **Minimum supported version**: 3.2509.1. Download the official release package from the [**Download**](/docs/appengine/releases/appengine/download) section, and then follow the [**CompuTec AppEngine installation guide**](/docs/appengine/administrators-guide/configuration-and-administration/installation).

### AI clients

You need at least one supported AI client. The requirements depend on the client:

| AI client | Requirements |
| --- | --- |
| Claude Desktop with the extension file (recommended) | Claude Desktop is installed. CompuTec AppEngine 3.2612.4 or later. Extensions are allowed in your Claude organization. Node.js is not required, because Claude Desktop uses its own built-in copy. |
| Claude Desktop with a custom connector | Claude Desktop with the Team plan or Claude for Work is installed. You have permission to add a custom connector in your Claude organization. CompuTec AppEngine can be reached from the internet (see [Network requirements for a custom connector](#custom-connector-team-plan-or-claude-for-work)). |
| Claude Desktop with the configuration file | Claude Desktop is installed. **Node.js** is installed on the computer. |
| GitHub Copilot in Visual Studio Code | Visual Studio Code with GitHub Copilot is installed. **Node.js** is installed on the computer. |
| Claude Code | Claude Code is installed on the computer. |
| Cursor | Cursor is installed on the computer. **Node.js** is installed on the computer. |
| ChatGPT | A ChatGPT plan that allows MCP servers, and a workspace administrator or owner who can add the server. CompuTec AppEngine can be reached from the internet over HTTPS, or through the secure tunnel option of OpenAI (see [Network requirements for ChatGPT](#chatgpt)). |

**Node.js** is a free program that runs the small connection program that CompuTec AppEngine gives you for the Claude Desktop configuration file, GitHub Copilot, and Cursor. You can download it from [nodejs.org](https://nodejs.org/).

:::note[Info]

The requirements and plans of AI clients can change. Check the official documentation of the vendor before you start.

:::

## Hardware requirements

For server and client hardware requirements, read [**CompuTec AppEngine requirements**](/docs/appengine/administrators-guide/requirements).

## Network and security requirements

- Each user needs an SAP Business One user account. The AI client logs in with the SAP Business One user name and password of the user.
- The address that you give to the AI client is the CompuTec AppEngine address in this format: `https://<AEAddress>:54001/mcp`. Replace `<AEAddress>` with the address of your CompuTec AppEngine server, for example `ae.example.com`.
- Use a trusted certificate for CompuTec AppEngine and the SAP Business One Authentication Server, whichever AI client and connection method you use.

<!-- TODO: add or link the steps to set up a trusted certificate for CompuTec AppEngine in production. -->

### Custom connector (Team plan or Claude for Work)

With a custom connector, the servers of Anthropic (the company that makes Claude) connect to your CompuTec AppEngine. They don't connect from your computer. For this reason:

- `<AEAddress>` must be reachable from the internet. An address such as `localhost` doesn't work.
- Your firewall must allow incoming connections from the Anthropic IP range `160.79.104.0/21` to the addresses in the table below.

| Address | Paths that must respond | Used by |
| --- | --- | --- |
| CompuTec AppEngine, for example `ae.example.com`, port `54001` | `/mcp` and `/.well-known/oauth-protected-resource` | Anthropic servers |
| SAP Business One Authentication Server, for example `id.example.com` | `/auth/realms/sapb1/.well-known/openid-configuration`, `/protocol/openid-connect/token`, and `/certs` | Anthropic servers |
| SAP Business One Authentication Server, for example `id.example.com` | `/protocol/openid-connect/auth` (the sign-in page) | The browser of the user, not Anthropic |

<!-- TODO: verify with developers the full paths of the Authentication Server (with or without the prefix /auth/realms/sapb1), its port, and the example host names. -->

:::info[Note]

Anthropic can change its IP range. Before you configure the firewall, check the current range in the [Anthropic IP addresses documentation](https://docs.claude.com/en/api/ip-addresses).

:::

### ChatGPT

ChatGPT also connects from the servers of its vendor (OpenAI), not from the computer of the user. For this reason, CompuTec MCP Server needs one of the following:

- A public HTTPS address.
- The secure tunnel option of OpenAI, if CompuTec AppEngine runs in a private network.

For the steps on the ChatGPT side, see the [OpenAI help article about MCP apps in ChatGPT](https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-apps-in-chatgpt).

<!-- TODO: confirm with developers which addresses and paths must be reachable for ChatGPT (as in the custom connector table above), and whether the SAP Business One Authentication Server must also be public. -->

### Extension file, configuration file, GitHub Copilot, Cursor, and Claude Code

With the Claude Desktop extension file, the Claude Desktop configuration file, GitHub Copilot, Cursor, and Claude Code, the connection starts on the computer of the user. The computer must reach the CompuTec AppEngine address and the SAP Business One Authentication Server. The servers don't need to be reachable from the internet.

## Next steps

See [**Enable CompuTec MCP Server for a Company**](/docs/ai/mcp-server-for-sap-b1/admin-guide/enable-mcp-server) to enable CompuTec MCP Server.
