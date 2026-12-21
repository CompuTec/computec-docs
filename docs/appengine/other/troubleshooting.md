---
sidebar_position: 2
---

# Troubleshooting

## Problem: CompuTec AppEngine restarts during long-running operations

In some environments, AppEngine may restart while processing long-running operations such as plugin installation, database setup, or other tasks that keep the SAP connection locked for an extended period.

This can happen when the operation takes longer than the configured `MaxConnectLockTime` value in the `AppEngineLockDetectAndRestartOptions` configuration section.

CompuTec AppEngine periodically checks how long the SAP connection has been locked. If the lock duration exceeds the configured `MaxConnectLockTime`, CompuTec AppEngine assumes the connection is stuck and automatically restarts the service.

As a result, legitimate long-running operations may be interrupted before they can finish.

:::note[info]
This procedure must be performed by a system administrator or consultant with access to the CompuTec AppEngine server, configuration files, and Windows services.
:::

### Solution

Increase the `MaxConnectLockTime` value in the `AppEngineLockDetectAndRestartOptions` section of the AppEngine configuration file.

Example:

```json
"AppEngineLockDetectAndRestartOptions": {
  "CheckInterval": "00:00:30",
  "MaxConnectLockTime": "00:20:00",
  "Disabled": false
}
```

After updating the configuration restart the CompuTec AppEngine service.

:::info[note]

By default, CompuTec AppEngine uses the following values:

```json
"AppEngineLockDetectAndRestartOptions": {
  "CheckInterval": "00:00:30",
  "MaxConnectLockTime": "00:10:00",
  "Disabled": false
}
```

Increase `MaxConnectLockTime` only when legitimate operations require more time to complete. The value should be greater than the expected duration of the longest operation performed in your environment.
:::

## Problem: SAP Business One services can't be opened when they use the same host name as CompuTec AppEngine

CompuTec AppEngine and SAP Business One services use the same host name, for example `b1server.company.com`. After users open CompuTec AppEngine in the browser, they can't open **CompuTec WebClient Start** or other SAP Business One services on that host name. A different port isn't enough: the problem also occurs when each application uses its own port.

The browser shows one of these errors:

| SAP Business One service | Error |
| --- | --- |
| SAP Business One Web Client | `HTTP 431` |
| System Landscape Directory (SLD) | `HTTP 400` |
| Keycloak (SAP Business One authentication) | `HTTP 431` or a certificate error |
| Service Layer | `The request is rejected.` |

This happens because browsers keep cookies and security policies for each host name, not for each port:

- **Cookies**: the browser sends CompuTec AppEngine authentication cookies with every request to the host name, also with requests to SAP Business One services. SAP Business One limits the size of HTTP request headers and rejects requests that are too large.
- **HSTS**: CompuTec AppEngine sends an HTTP Strict Transport Security (HSTS) header, which is valid for 30 days. After the browser trusts the CompuTec AppEngine certificate, it applies this policy to the whole host name. When an SAP Business One service on the same host name uses a certificate that the browser doesn't trust, the browser shows a certificate error without the option to proceed to the page.

:::warning
CompuTec AppEngine must not use the same host name as SAP Business One services. This is a requirement of a supported configuration. CompuTec AppEngine doesn't change this behavior.
:::

### Solution

To fix this problem, follow these steps:

1. Configure CompuTec AppEngine to use a host name that no SAP Business One service uses. For example:

    - **CompuTec AppEngine**: `appengine.company.com`
    - **SAP Business One services**: `b1server.company.com`

2. Add the new host name to the CompuTec AppEngine certificate. You can add it when you click **Generate self-signed certificate** in the **CompuTec AppEngine Administration Panel** > **AppEngine Servers** > **Certificates**. If you use your own certificate, make sure that it includes the new host name.

    ![CompuTec AppEngine Administration Panel screenshot showing the Certificates configuration section with options to generate a self-signed certificate or upload a certificate.](media/cert-ae-troubleshooting.png)

3. On every computer that opened CompuTec AppEngine on the shared host name, remove the browser data for that host name:

    - Delete the HSTS policy of the host name. In Google Chrome or Microsoft Edge, open `chrome://net-internals/#hsts` (in Microsoft Edge, `edge://net-internals/#hsts`), enter the host name in **Delete domain security policies**, and click **Delete**. If you don't delete the policy, it expires after 30 days.
    - Delete the cookies of the host name. You don't need to delete all cookies, only the cookies of this host name.

        :::info[note]
        Clearing the browser cache and cookies doesn't remove the HSTS policy.
        :::

4. Log in to **CompuTec AppEngine** with the new host name, and log in to **SAP Business One** again.
5. Done! **CompuTec WebClient Start** and the other SAP Business One services open correctly.

:::tip
Until you change the host name, you can use a temporary workaround on the CompuTec AppEngine server: open CompuTec AppEngine at `https://localhost:<CompuTec AppEngine port>`. The browser keeps cookies and the HSTS policy for `localhost` apart from the shared host name, so SAP Business One services on that host name stay available.
:::

## Problem: CompuTec WebClient Start can't be opened after the CompuTec AppEngine update

In some environments, the **CompuTec WebClient Start** application may fail to open after updating or installing **CompuTec AppEngine**.

The following error message may appear in **SAP Business One Web Client**: ``App could not be opened because the SAP UI5 component of the application could not be loaded.``

This issue can occur when the company configuration was not fully refreshed after the update.

### Solution

One of the workable solutions is to reinitialize the company in the **CompuTec AppEngine Administration Panel**.

:::info[note]
Reinitializing a company refreshes the company configuration while keeping existing settings. During the process, the company may be temporarily unavailable for users.
:::

To reinitialize the company, follow these steps:

1. Log in to the **CompuTec AppEngine Administration Panel**.
2. Go to **Configuration**.
3. In the **Companies** section, locate the company you want to reinitialize.
4. Click the **Active** toggle next to the selected company.

    ![alt text](media/reinitialize1.png)

5. In the confirmation window, click **Reinitialize**.

    ![alt text](media/reinitialize2.png)

6. Enter the SLD Server user password, and click **OK**.

    ![alt text](media/reinitialize3.png)

7. Wait until the **Company Activation Progress** window shows all steps completed successfully, and click **Close**.

    ![alt text](media/reinitialize4.png)

After the process is completed, open **CompuTec WebClient Start** again and verify that the application loads correctly.

## Problem: Background processing can't be activated in CompuTec AppEngine

In some **CompuTec AppEngine** installations, administrators may encounter an issue where **Background Processing** cannot be activated for a company. When attempting to enable it, the activation fails and you can see an error.

    ![System error](../media/troubleshooting/2026-03-11_13-15-52.png)

You may also see that the **CompuTec AppEngine log file** contains an error similar to: ``Invalid number: not a valid number string '###_SEVTVALIDCK####'``

This issue is usually caused by incorrect custom code in ``SBO_SP_POSTTRANSACTIONNOTICE``, which blocks the CompuTec AppEngine configuration process.

### Solution

One of the workable solutions is to check and correct the **Post Transaction Notification** procedure in the **SAP Business One company database**.

:::warning[important]
Custom logic in **Post Transaction Notification** can affect multiple system processes.
Any changes should be reviewed and approved by your SAP Business One administrator or database administrator before proceeding.
:::

First, make sure the SAP environment configuration step was completed correctly: Follow the instructions in [our documentation](/docs/appengine/administrators-guide/configuration-and-administration/installation/#step-6-configure-background-processing-within-the-sap-environment) to configure background processing within the SAP environment.

If the issue still occurs:

- Check the ``SBO_SP_POSTTRANSACTIONNOTICE`` procedure in the company database.
- Review any custom queries or validations added to the procedure.
- Temporarily disable or correct the problematic customization.
- Activate the CompuTec AppEngine company again.

After resolving the issue, you will be able to activate **Background Processing** without problems.

## Problem: CompuTec AppEngine fails to start – Event ID 7000 or 7009

On some Windows systems, **CompuTec AppEngine** may fail to start and **Windows Event Viewer** logs ``Event ID 7000`` or ``Event ID 7009``. These errors usually indicate that the **Windows Service Control Manager** stopped waiting for the service to start because it exceeded the allowed startup time.

You may see one or more of the following symptoms:

- CompuTec AppEngine does not start automatically after a system reboot.
- The service fails shortly after startup.
- You can find the following logs in **Windows Event Viewer**:
  - **Event ID 7000**: ``The service failed to start.``

    ![System error](../media/troubleshooting/tr-ae-e1.png)

  - **Event ID 7009**: ``A timeout was reached while waiting for the service to connect.``

    ![System error](../media/troubleshooting/tr-ae-e2.png)

### Solution

One of the workable solutions is to increase **Windows Service Startup Timeout**.  

:::warning[important]
This change affects how Windows handles **all services during startup**. You must discuss and approve it with your system administrator before proceeding. Apply this solution **at your own risk**.
:::

Windows uses a registry value called **ServicesPipeTimeout** to determine how long it waits for a service to start. Increasing this timeout can allow **CompuTec AppEngine** enough time to initialize successfully.  

Here’s a step-by-step guide on how to do it:

1. Run **Registry Editor** as an administrator.

    ![System error](../media/troubleshooting/tr0-ae.png)

2. Navigate to: ``HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control``

    ![System error](../media/troubleshooting/tr01-ae.png)

3. Look for a **DWORD** value named: **ServicesPipeTimeout**.

4. (optional) If **ServicesPipeTimeout** doesn't exist, create it:

    - **Right-click** > **New** > **DWORD (32-bit) Value**.
        ![System error](../media/troubleshooting/tr02-ae.png)
    - Name it ``ServicesPipeTimeout``.

5. Double-click **ServicesPipeTimeout**.
6. Enter the value: ``120000`` for 2 minutes, or ``180000`` for 3 minutes, and select **Decimal**.

    ![System error](../media/troubleshooting/tr03-ae.png)

7. Click **OK** and close **Registry Editor**.
8. Restart the system to apply the change.
9. Done! Now you can start **CompuTec AppEngine** again.

## Problem: Hyper-V reserving CompuTec AppEngine default port 54001

On some Windows systems, **Hyper-V** networking may reserve **TCP ports** that **CompuTec AppEngine** needs to start. When this happens, CompuTec AppEngine can't use its default **port 54001**, and the service doesn't start.

When Hyper-V is turned on, the **Windows NAT (WinNAT)** service may automatically reserve certain port ranges for virtual networking. If **port 54001** is included in one of these ranges, CompuTec AppEngine cannot bind to it, even though nothing else seems to be using it.

You may see one or more of the following symptoms:

- The **CompuTec AppEngine service** doesn't start or stops immediately after starting.
- **Log files** or **Windows Event Viewer** show messages such as: `Address already in use or Failed to bind to port 54001.`
- No other visible application appears to be using **port 54001**.

### Solution

:::info[note]

- You must run these steps as a local administrator.
- Stopping **WinNAT** may temporarily interrupt networking for virtual machines, for example, Docker.

:::

1. Close **CompuTec AppEngine** and any related admin tools. If **CompuTec AppEngine** runs as a **Windows service**, stop it from **Services**.
2. Find **Command Prompt** in your **Start menu**, right-click on it and select **Run as administrator**.
3. Run the following command: `net stop winnat` to stop the WinNAT service.
4. Wait until Windows confirms that the service has stopped.
5. Run the following command: `net start winnat` to start the WinNAT service again.
6. Once restarted, Windows recalculates the reserved port ranges. In many cases, this frees port 54001 so CompuTec AppEngine can start normally.
7. Done! Now you can start **CompuTec AppEngine** again.

#### If the problem persists

If AppEngine still cannot start **after restarting WinNAT**:

- Confirm that no other service is configured to use **port 54001**.
- Check with your system administrator whether other network tools (Docker, WSL2, additional Hyper-V setups) are reserving the same port range.
- Consider changing the CompuTec AppEngine port (if supported in your configuration) to a port outside the reserved range.

:::note[info]
If you need help, or have any questions, contact us via the [CompuTec Support Portal](https://support.computec.pl/servicedesk/customer/portals?q=webUp).
:::

## Problem: CompuTec AppEngine couldn't connect to the database

CompuTec AppEngine fails to connect to the SAP HANA database, and the following error is displayed:

`Could not load file or assembly 'Sap.Data.Hana.Core.v2.1, Version=2.7.26.0, Culture=neutral, PublicKeyToken=0326b8ea63db4bc4'. Could not find or load a specific file. (0x80131621).`

### Solution

You have to ensure that the **SAP HANA Database (HDB) Client** installed on the system where CompuTec AppEngine runs matches the **SAP HANA server revision**. It's important that the environment variable path is correctly pointing to the installation directory.

To check the environment variable path, follow these steps:

1. Go to **Windows** > **System Properties** > **Environment Variables...**.

    ![System Variable](../media/troubleshooting/01-ae-troubleshooting.png)

2. Locate the variable named **HDBDOTNETCORE** and note the path. In our example, it's `C:\Program Files\hdbclient\dotnetcore`.

    ![screen showing how to locate the path to the file](../media/troubleshooting/02-ae-troubleshooting.png)

3. If both the 64-bit and the 32-bit SAP HANA Database Client 2.28.20 are installed on the server, make sure **HDBDOTNETCORE** points to the 64-bit client. 

    In our example, the 64-bit client is installed in `C:\Program Files`, and the 32-bit client is installed in `C:\Program Files (x86)`. If the path points to `C:\Program Files (x86)`, we need to select **HDBDOTNETCORE**, click **Edit...**, and enter the path to the `dotnetcore` folder of the 64-bit client.

4. Open the folder that **HDBDOTNETCORE** points to.

5. Right-click **libadonetHDB.dll**, and then select **Properties**.

6. Check its **Product version**. It must match the [**HANA Server Revision**](https://help.sap.com/docs/SAP_BUSINESS_ONE_ADMIN_GUIDE_HANA/1a2fc202f7f64336abf9fbc957d9b9ba/13c43452877d4feaad4dbd661d15d9bb.html).

    ![Product Version](../media/troubleshooting/03-ae-troubleshooting.png)

7. If the versions match, **HDBDOTNETCORE** points to the correct installation folder.

    :::warning[Important]

    After you change **HDBDOTNETCORE**, restart CompuTec AppEngine so that it reads the new value.

    :::

8. Done! Now you know if the environment variable path is correctly pointing to the installation directory.

## Problem: Some features are disabled after CompuTec AppEngine upgrade

After upgrading CompuTec AppEngine, some or all CompuTec AppEngine features appear disabled or unavailable.

### Solution

To resolve this issue, follow these steps:

1. Log in to **CompuTec AppEngine Administration Panel**.

2. Navigate to **Configuration**.

3. Review the list of your companies.

4. Click the **Update required** label and complete the guided steps to finish the company update process.

    ![Update Company](../media/troubleshooting/update-company.png)

5. Done! Now all features are active.
