---
sidebar_position: 7
description: Open the CompuTec WebUp Command Palette with the "." key in SAP Business One Web Client and add your own Commands that run Smart Actions.
---

# Command Palette

**CompuTec WebUp** adds a **Command Palette** to **SAP Business One Web Client**. Users press the **.** (dot or full stop) key to open it. The **Command Palette** lists the navigation and standard actions of the current screen. **Commands** add your own actions to this list. Each **Command** runs a **Smart Action**, so users can start it from the keyboard without leaving the document.

![CompuTec WebUp Command Palette opened with the dot key in SAP Business One Web Client, showing available actions for the current screen.](media/dot-actions/dot-actions0.png)

You create Commands in the **Commands** tab of **CompuTec WebUp Manager**.

## Key functions of Commands

With Commands, you can:

- Run a **Smart Action** from the **Command Palette**
- Choose the name, icon, and category of the action
- Place the action in the correct group of the **Command Palette**
- Enter values for the **Action Parameters** of the **Smart Action** once, when you create the **Command**

## Before you start

Before you begin, make sure that:

- You created the **Smart Action** that the **Command** runs. [Read more](/docs/webup/components/smart-actions)
- The screen supports **CompuTec WebUp** extensions.
- You are in edit mode. If the view is **Active**, click **Edit** first.

    ![CompuTec WebUp Manager beside a SAP Business One sales order, with the Edit button highlighted for switching the active view to edit mode.](media/parameters/edit-mode.png)

:::info[Note]

**Global Commands** are available only on views that support **CompuTec WebUp** extensions.

:::

## Add a Command

To add a Command, follow these steps:

1. Open your screen in **SAP Business One Web Client**, and then go to the **Commands** tab in the **CompuTec WebUp Manager** side panel.
2. Click **Add Command**.

    ![CompuTec WebUp Manager with the Commands tab open and the Add Command button available.](media/dot-actions/dot-actions1.png)

3. In **Smart Action**, select the **Smart Action** that the Command runs.

    ![Add Command form with the Smart Action selector open.](media/dot-actions/dot-actions2a.png)

4. Select the **Scope**. You can choose from:

    - **Global** : Available across all views and all document types, for example, a reusable validation used in **Sales Orders**, **Purchase Orders**, and **Business Partners**.
    - **Object**: Available for all **CompuTec WebUp** views (e.g., **Sales Order**), across all its view versions.
    - **Local**: Available only in the current view version. Use **Local** for temporary or highly customized behavior.

    ![Add Command form showing the Scope selection options.](media/dot-actions/dot-actions2b.png)

5. In **Display Name**, enter the name that users see in the **Command Palette**.
6. In **Icon**, choose an icon from the list of predefined icons.

    ![Add Command form with the predefined icon picker open.](media/dot-actions/dot-actions3b.png)

7. In **Category**, choose the group in which the action appears. **CompuTec WebUp** suggests categories that you saved before.
8. (Optional) In **Description**, enter a description.
9. If the **Smart Action** has an **Action Parameter** with **Default** set to **None**, enter a value for it.
    ![Add Command form showing the field for entering a value for a Smart Action parameter.](media/dot-actions/dot-actions3b.png)

10. Click **Add & Preview**.
11. If you like the results, click **Activate**.
12. Done! **CompuTec WebUp** adds the Command to the **Command Palette**.

:::note[Info]

If you select **Required** for an **Action Parameter** and the **Action Parameter** has no value, **CompuTec WebUp** doesn't activate the **Smart Action**. For more information, see [Create a new Smart Action](/docs/webup/components/smart-actions#step-1-create-a-new-smart-action).

:::

## Run a Command

To run a Command, follow these steps:

1. Click anywhere on the **SAP Business One Web Client** page, outside the **CompuTec WebUp Manager** side panel.
2. Press the **.** key (dot or full stop).

    The **Command Palette** opens.

        ![CompuTec WebUp Command Palette opened with the dot key in SAP Business One Web Client, showing available actions for the current screen.](media/dot-actions/dot-actions0.png)

3. Find your Command in its category.
4. Select the Command.
5. Done! The **Smart Action** runs.

## Commands best practices

- Give each Command a short name that describes the result, because users find it by name in the **Command Palette**
- Use categories to group related actions
- Always test using **Preview** before activation

## Next steps

See [**Smart Actions**](/docs/webup/components/smart-actions) to create the logic that a Command runs, and [**Parameters**](/docs/webup/components/parameters) to share values between controls and Smart Actions.
