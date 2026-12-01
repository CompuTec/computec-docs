---
sidebar_position: 2
toc_min_heading_level: 2
toc_max_heading_level: 2
---

# CompuTec WMS 2.0 Requirements

Use this page to choose a server, check software compatibility, and prepare SAP Business One before installing CompuTec WMS 2.0. If you’re upgrading from an earlier version, review [Upgrade from an earlier version](#upgrade-from-an-earlier-version) before running the installer.

## Server requirements

### Where to install CompuTec WMS Server

:::warning[Important]

Don't install CompuTec WMS Server on a Remote Desktop Protocol (RDP) server, or on any server that hosts other applications that access the SAP Business One Data Interface API (DI API).

The DI API handles only one request at a time. When several applications access it at the same time, it can become unstable. For example, the SAP Business One desktop client uses the DI API. We recommend not installing CompuTec WMS Server on the same computer as the SAP Business One desktop client.

:::

### .NET Framework

CompuTec WMS requires .NET Framework 4.7 or later. To check your .NET Framework version:

1. Open Command Prompt, enter the following command, and press **Enter**:

    ```text
    reg query "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\NET Framework Setup\NDP\v4\full" /v version
    ```

        ![.Net version](./media/dotnet-framework-01.png)

2. Read the version number in the result:

    ![Result](./media/dotnet-framework.png)

We recommend updating to the latest version of .NET Framework with Windows Update. You can also download the installer from Microsoft:

- [Microsoft .NET Framework 4.7 (Web Installer)](https://support.microsoft.com/en-us/servicing/dotnetframework/2017/05/the-net-framework-4-7-web-installer-for-windows)
- [Microsoft .NET Framework 4.7 (Offline Installer)](https://support.microsoft.com/en-us/servicing/dotnetframework/2017/06/the-net-framework-4-7-offline-installer-for-windows)

### SAP Business One DI API

Install the SAP Business One Data Interface API (DI API) on the computer that will host CompuTec WMS Server. Install it after the ODBC driver for your database and before installing CompuTec WMS Server.

## Database requirements

### Supported database servers

Use a database version that SAP supports for your SAP Business One version.

| Database | Supported versions |
| --- | --- |
| SAP HANA | 2.0 |
| Microsoft SQL Server | 2022, 2019, 2017, 2016 |

### ODBC drivers

Install the ODBC driver for your database before installing the SAP Business One DI API.

| Database | Required driver |
| --- | --- |
| SAP HANA | SAP HANA ODBC Driver |
| Microsoft SQL Server | Microsoft ODBC Driver 13 for SQL Server |

For Microsoft SQL Server, download the **x64** installer from the [Driver 13 section of the Microsoft ODBC release notes](https://learn.microsoft.com/en-us/sql/connect/odbc/windows/release-notes-odbc-sql-server-windows?view=sql-server-2017#13). Use the **x86** installer only on a 32-bit version of Windows.

## SAP Business One setup

### Prepare the SAP Business One user

Sign in to SAP Business One with the account you’ll use in CompuTec WMS. If the **SAP Business One Improvement Programme** prompt appears, accept or decline it.

    ![obtn](./media/prerequisites/sap-message.png)

### CompuTec ProcessForce license requirements

When you use **CompuTec ProcessForce**, the SAP Business One user must have a CompuTec ProcessForce license that matches their SAP Business One license. For example, the user has a Limited Logistics license or an Indirect Access license in both SAP Business One and CompuTec ProcessForce.

### Enforce unique serial numbers

To prevent duplicate serial numbers, set the **Serial Number** option in SAP Business One **General Settings**. Go to the **Inventory** tab, and then select **Serial Number** under **Unique Serial Numbers**.

    ![General Settings](./media/general-settings.png)

## CompuTec ProcessForce prerequisites

### CompuTec ProcessForce API

Install the version of CompuTec ProcessForce API that exactly matches the CompuTec ProcessForce version installed for your company database.

### User licenses

The SAP Business One user must have a CompuTec ProcessForce license of the same type as their SAP Business One license. For example, a user with a **Limited Logistics** license in SAP Business One also needs a **Limited Logistics** license in CompuTec ProcessForce. The same applies to **Indirect Access**.

### Data restore

If you install CompuTec ProcessForce for the first time on an existing company database, run [Item Details Restore](./sap-business-one-settings/item-details-restore.md) after installing CompuTec ProcessForce. If you skip this step, CompuTec WMS may fail to create documents that contain items with missing Item Details.

## Windows Firewall and anti-malware

### Allow inbound connections to CompuTec WMS Server

On the computer that hosts CompuTec WMS Server, create an inbound Windows Firewall rule for TCP port `31002`.

<details>
<summary>Show the steps for creating the firewall rule</summary>
<div>
    1. Go to **Control Panel** > **Windows Defender Firewall**.

        ![Firewall](./media/control-panel.png)

    2. Click **Advanced settings**.

        ![Firewall - settings](./media/advanced-settings.png)

    3. Select **Inbound Rules**. In the **Actions** pane, click **New Rule...**. The **New Inbound Rule Wizard** opens.

        ![Inbound rule](./media/inbound-rule.png)

    4. Select **Port** as the rule type, and click **Next**.

        ![Port](./media/port.png)

    5. Select **TCP**, enter `31002` as the local port, and click **Next**.

        ![TCP](./media/protocol-port.png)

    6. Select **Allow the connection**, and click **Next**.

        ![Allow the connection](./media/action-allow-connection.png)

    7. Select all profiles (**Domain**, **Private**, and **Public**), and click **Next**.

        ![All Profiles](./media/profiles.png)

    8. Enter a name for the rule, and click **Finish**.

        ![CompuTec License Server](./media/computec-wms.png)
</div>
</details>

### Handle anti-malware blocks

If your anti-malware software blocks the installation, add an exception for the blocked installer.

## Installation order

:::warning[Important]

Follow the installation order below. Installing components in a different order can cause problems when running CompuTec WMS.

:::

1. Install the [ODBC driver for your database](#odbc-drivers).
2. Install the [SAP Business One DI API](#sap-business-one-di-api).
3. If you use CompuTec ProcessForce, install it and the matching [CompuTec ProcessForce API](#computec-processforce-api). If you’re adding CompuTec ProcessForce to an existing company database for the first time, run [Item Details Restore](#data-restore).
4. Install CompuTec WMS Server.
5. Install CompuTec WMS Client.

## Upgrade from an earlier version

### Before installing CompuTec WMS 2.0

Manually uninstall the previous version of **CompuTec WMS Server** in Windows **Programs and Features**. Then install CompuTec WMS 2.0.

### After installing CompuTec WMS 2.0

Transfer your previous **Server Settings** and **Custom Config** values manually.

1. Find your previous settings in the default folder:

    ```text
    `C:\Program Files\CompuTec\CompuTec WMS Server\WMSSettings_Old`
    ```

2. Open the subfolders, and run the old Settings and the old Custom Config:

    ![Custom Config](./media/cc-run.webp)

3. Copy the values from the old settings into the matching fields in the current installation:

    ![Settings](./media/wms-settings.webp)

    :::note[Info]

    The old settings have a **License Server** field. The new form has an **SAP Business One SLD Server** field instead. The values in these fields can be different in some cases.

    :::

4. Repeat these steps for the **Custom Config** options, so that all settings are transferred:

    ![Custom Change](./media/custom-change.webp)
