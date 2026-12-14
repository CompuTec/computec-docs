---
sidebar_position: 2
title: Log Barcode Scanning Details
description: Enable barcode logging on the CompuTec WMS Server to see how a scanned barcode was decoded, for example when the scanner shows "Invalid barcode".
---

# Log Barcode Scanning Details

Use this logging when scanning a barcode in **CompuTec WMS** gives an unexpected result, for example the warning "Invalid barcode", and you need to see how the **WMS Server** decoded the barcode. CompuTec Support can ask you to enable it and send the log file. This logging is available in **CompuTec WMS 3.0**.

:::info[Note]

Before you begin, make sure that:

- You have administrator access to the **WMS Server** machine.
- You know which barcode and which transaction cause the issue, so you can reproduce it.

:::

## Enable barcode logging

To enable barcode logging, follow these steps:

1. On the **WMS Server** machine, go to `C:\Program Files\CompuTec\WMS Server`.
2. Create a backup copy of `NLog.config`.
3. Open `NLog.config` in a text editor running as Administrator.
4. In the `<targets>` section, add a target for the barcode log file:

   ```xml
   <target xsi:type="File" name="barcode" fileName="${specialfolder:folder=CommonApplicationData}\CompuTec\CompuTec WMS\Server\Logs\Barcode ${shortdate}.log" layout="${longdate} ${uppercase:${level}} ${message} ${exception:format=ToString,StackTrace}" keepFileOpen="true" />
   ```

5. In the `<rules>` section, add the logger:

   ```xml
   <logger name="BarcodeDecoder" minlevel="Trace" writeTo="barcode" />
   ```

6. Save the file.
7. If the change is not picked up, restart the **WMS Server** service.
8. Reproduce the issue: scan the same barcode in the same transaction.
9. Done! The log is written to `C:\ProgramData\CompuTec\CompuTec WMS\Server\Logs\Barcode <date>.log`. Send this file to CompuTec Support.

:::note[Info]

You can choose another file name or folder in the `fileName` attribute of the target. To write the barcode details into the standard server log instead of a separate file, use an existing target, for example `writeTo="f"`.

:::

## Disable barcode logging

After the tests, remove the two added lines from `NLog.config` or restore the backup copy of `NLog.config`.

:::warning[Important]

`Trace` logging writes a lot of data. Don't leave barcode logging enabled after the tests.

:::

## Related articles

- [**Log Files**](/docs/wms/log-files) – log file locations and other diagnostics for **CompuTec WMS**.
