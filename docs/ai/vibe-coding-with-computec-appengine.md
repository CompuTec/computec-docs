---
sidebar_position: 3
---

# Vibe Coding with CompuTec AppEngine

Vibe coding means building software by describing what you want to an AI tool in everyday words and letting the AI tool write the code. You try the result, say what to change, and repeat. This article explains where vibe coding helps, which risks it creates for SAP Business One, and how to build the result as a **CompuTec AppEngine** plugin, so that it runs under clear rules.

:::note[Info]

This article is for consultants, key users, and developers who plan to use AI tools to build extensions for SAP Business One. If you only want to ask questions about your data, see [**Introduction to CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/introduction).

:::

## What vibe coding is

In vibe coding, you focus on the idea and the AI tool focuses on the code. You describe the result, for example "a page that shows the open Production Orders of this week", and the AI tool writes a first version. You test it, ask for changes, and repeat until it fits.

The AI researcher Andrej Karpathy introduced the term in early 2025. A simple comparison: you tell a builder "I want a bright kitchen with an island" instead of drawing the plans yourself. It is fast, but someone must still check the electrical wiring before anyone moves in.

## Where vibe coding helps

- **Speed** – A working first version can exist in minutes or hours instead of weeks.
- **More people can build** – Consultants and key users can turn an idea into something that they can click, without being programmers.
- **Fast testing of ideas** – You can try several ideas and keep only the ones that work.
- **Better requirements** – A working prototype shows what you need better than a long specification.
- **More time for difficult problems** – The AI tool writes routine code, so developers spend their time on design, review, and the difficult parts.

## Where vibe coding creates risk

The same speed creates risks when the result works with business data:

- **Nobody understands the code** – If nobody reads the code, nobody can correct or change it safely later.
- **Security problems** – Code written by AI can contain saved passwords, open access, or other weak points that are easy to miss.
- **SAP Business One rules are skipped** – A quick solution can write directly to the database. SAP doesn't support this, and it skips the checks that keep the data correct.
- **Works in the demo, fails in real use** – A prototype can fail with real data, more users, or unusual cases.
- **Applications outside the view of IT** – Applications appear without an owner, a change history, or an update plan.
- **Data in public AI tools** – If you paste customer or company data into a public AI tool, you can share information that must stay private.

:::warning[Important]

Don't give an AI tool the passwords of your production system, and don't paste real customer or company data into a public AI tool. Build and test with test data only.

:::

## How CompuTec AppEngine adds control

**CompuTec AppEngine** gives extensions built with AI a defined place to run. You keep the speed of building with AI, and the result runs on a platform with rules for who can use it, what it can change, and how it is managed.

| Area | Vibe coding on its own | Built with CompuTec AppEngine |
| --- | --- | --- |
| Log in | Often its own login, or none. | Users log in with their SAP Business One account and see only what their SAP Business One authorizations allow. |
| Access to data | Can write directly to the database. | Works through the supported SAP Business One interfaces, so the standard business rules and checks apply. |
| Structure of the code | Different every time, depending on the prompt. | Follows the standard structure of CompuTec AppEngine plugins, so any developer can continue the work. |
| Installation and updates | Installed by hand, in different ways. | Installed, updated, and removed in one place: the **CompuTec AppEngine Administration Panel**. |
| AI access to data | AI tools connect in any way. | **CompuTec MCP Server** lets the AI tool change data only for users who have the permission. |
| Monitoring | Nobody knows if the application is used or fails. | Monitoring with OpenTelemetry shows how applications and the system perform. [Read more](/docs/appengine/administrators-guide/setup-telemetry) |

<!-- TODO: confirm with developers that OpenTelemetry monitoring covers plugins built this way. -->

## Tools for developers

CompuTec gives you these tools free of charge:

- **Visual Studio Code extension and project templates** – Start a plugin with the standard CompuTec AppEngine structure.
- **CompuTec plugin for Claude** – A set of skills that an AI coding agent, such as Claude Code, uses on its own. The skills describe how a CompuTec AppEngine plugin is structured, how to add tables, business objects, and endpoints, how to build Launchpad screens, and how to build, install, and check the result. The plugin also contains checklists for good practice and for releases.

<!-- TODO: add the links to the Visual Studio Code extension and to the project templates for CompuTec AppEngine 3.0 (only 2.0 template pages were found on the site). -->

<!-- TODO (after CompuTec AppEngine 3.1 is released): add the installation steps of the CompuTec plugin for Claude Code:
/plugin marketplace add CompuTec/ct-b1-claude
/plugin install sap-business-one@CompuTec -->

## Build safely in eight steps

Use these steps for every extension that you build with AI.

### Step 1: Write a specification

Before the AI tool writes any code, describe the tool in the words of the business: its purpose, users, data sources, rules, screens, authorizations, and open questions. You can give the AI tool a rough description and ask it to turn it into a specification with these sections. Then every new plugin has a specification with the same structure.

Write down every business rule. If you don't write a rule, the AI tool decides it for you. For example, in a downtime report, say how to tell planned downtime from unplanned downtime, and what to do when a downtime reason has no group. Don't let the AI tool use a default value that hides missing data.

You can also ask the AI tool to find unusual cases that the specification doesn't cover, for example a downtime that continues past midnight, or a record that was never closed.

### Step 2: Show mockups to the users

Ask the AI tool to turn the specification into mockups of the screens. Show them to the people who will use the tool. Correct the specification and the mockups until the users agree that the screens are right. A correction in a mockup costs much less than a correction in the code.

### Step 3: Build it as a CompuTec AppEngine plugin

Use the standard CompuTec AppEngine project structure, not a separate script. For the options, see [**Plugin Types**](/docs/appengine/developers-guide/basic-and-business-logic/plugin-types) and [**Develop CompuTec AppEngine Plugins**](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/overview). Start from a CompuTec project template, and use the [tools for developers](#tools-for-developers), so that the AI tool follows the same structure. Build and test with test data only.

If the users will ask the AI client questions about the data of the plugin, also add MCP tools to the plugin. They are installed and updated together with the plugin. [Read more](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/ae-mcp-tool)

### Step 4: Check the numbers

An AI tool can make a screen look correct before the data behind it is correct. Compare the results with data that you already trust, for example SAP Business One reports or the manual counts of the users. Check in particular the rules from the specification. Correct the problems in the master data at the source.

### Step 5: Review the code

A developer or a partner reviews the code before it goes to production. Check these items:

- **Security** – The plugin uses the company connection of CompuTec AppEngine and the SAP Business One authorizations of the user, not a shared user with full rights. The code doesn't contain passwords and doesn't write directly to the database.
- **Performance** – Queries stay fast when the amount of data grows.
- **Maintenance** – The code follows the CompuTec AppEngine conventions, so that another developer or a partner can continue the work.
- **Upgrades** – The plugin is linked to the correct CompuTec AppEngine version and installs without problems on a new test company.

An AI tool can do much of this review with the checklists of the CompuTec plugin for Claude, but a person gives the final approval.

### Step 6: Decide who owns the plugin

Each plugin needs an owner after its builder moves on to other work. Decide who changes its settings, who approves changes to its rules, and who takes over when this person leaves. Decide this before the plugin goes to production.

### Step 7: Test on a test company, then install on production

A plugin built with AI never goes directly to the production company. To move it to production, follow these steps:

1. Build the plugin. The build creates a CompuTec AppEngine plugin package with a version number. The same package goes through every environment.
2. Install the package on a test company. Use a recent copy of the production company, so that the data is realistic. During the installation, CompuTec AppEngine creates the tables, fields, and settings of the plugin.
3. Key users test the plugin with realistic data, and IT runs the code review from step 5.
4. Correct the problems. Each correction creates a new package version, which you install on the test company again.
5. Approve one specific version number, not "the latest build".
6. Install the same package on the production company at a planned time in the **CompuTec AppEngine Administration Panel**, and give access only to the users who need it. For the steps, see [**Plugin Installation**](/docs/appengine/plugins-user-guide/install-plugin).
7. Done! The package that you tested is on the production company.

Keep the test company. Every later change goes the same way.

### Step 8: Start small, monitor, and update

Start with one team, line, or department. Collect the comments of the users, because they find problems that no test company shows. Then roll out the plugin to more users.

Add new features in the same controlled way: change the specification first, ask who needs the feature, group the changes into versions, and keep a list of ideas for later. This stops the plugin from growing into a tool that is hard to test and support.

## Build AI tools with vibe coding

You can use the same approach to extend what AI clients can do with SAP Business One. A developer creates a custom MCP tool in a CompuTec AppEngine plugin. See [**Create Custom MCP Tools for CompuTec AppEngine**](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/ae-mcp-tool).

:::warning[Important]

Review MCP tools written by AI with the same care as any other code. The **Allow MCP Server to execute modification commands** authorization doesn't apply to custom tools automatically. A tool that runs any database query can damage the company database, and it skips the SAP Business One business rules.

:::

## Move an SAP Business One SDK solution to the Web Client

If you have an extension built with the SAP Business One SDK and you need it in the SAP Business One Web Client, you can use the same approach. Describe what the extension does, and build it again as a CompuTec AppEngine plugin, which runs in the Web Client.

## Next steps

- [**Develop CompuTec AppEngine Plugins**](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/overview) – Find the guides for building plugins.
- [**Create Custom MCP Tools for CompuTec AppEngine**](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/ae-mcp-tool) – Add your own tools for AI clients.
- [**Introduction to CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/introduction) – Learn how AI clients work with SAP Business One data.
