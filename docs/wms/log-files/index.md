---
sidebar_position: 6
---

# Log Files

This guide explains how to collect diagnostic information for **CompuTec WMS**.

You can use the sections below to:

- find **CompuTec WMS** log file locations
- collect server, client, and **Service Manager** logs
- enable additional query logging
- log barcode scanning details
- use **Microsoft Event Viewer**
- enable advanced telemetry and diagnostics for deeper troubleshooting

## Find Standard Logs

### Server Logs

The **WMS Server** stores standard logs and performance timing logs.

#### Logs

``C:\ProgramData\CompuTec\CompuTec WMS\Server\Logs``

#### TimeLog

``C:\ProgramData\CompuTec\CompuTec WMS\Server\TimeLog``

### Service Manager Logs

**Service Manager** stores logs related to installation and deployment of **CompuTec WMS** objects.

#### Logs

``C:\ProgramData\CompuTec\ServiceManager\Logs``

### Client Logs

#### Client (legacy)

Legacy client logs are stored locally for each Windows user.

##### Logs

``C:\Users\[USER_NAME]\AppData\Local\CompuTec\CompuTec WMS\Client\Logs``

##### TimeLog

``C:\Users\[USER_NAME]\AppData\Local\CompuTec\CompuTec WMS\Client\TimeLog``

#### Desktop Client or Android Client Logs

You can send logs directly from the client to the server.

    ![Log Files](../media/log-files/logs-new1.png)

##### Client Logs on Server

``C:\ProgramData\CompuTec\CompuTec WMS\Server\Logs\ClientLogs``

    ![Log Files](../media/log-files/logs-new2.png)

:::info[note]
This option is not available for the Legacy Client.
:::

## Collect Additional Diagnostics

Use these procedures when CompuTec Support asks you for more detailed diagnostic information.

### Enable Detailed Query Logging

Use additional query logging when you need more detailed database execution information.

For the steps, read [**Enable Detailed Query Logging**](./enable-detailed-query-logging.md).

### Log Barcode Scanning Details

Use barcode logging when scanning a barcode gives an unexpected result, for example the warning "Invalid barcode". This logging is available in **CompuTec WMS 3.0**.

For the steps, read [**Log Barcode Scanning Details**](./log-barcode-scanning-details.md).

### Microsoft Event Viewer Logs

You can also review logs using **Microsoft Event Viewer**.

**MS Event Viewer** may provide additional system-level information that is not available in standard CompuTec WMS logs.

### Enable Additional Telemetry for CompuTec WMS Server

Use additional telemetry and diagnostic tracing for the **CompuTec WMS Server** when deeper troubleshooting is needed.

For the steps, read [**Enable Additional Telemetry for CompuTec WMS Server**](./enable-additional-telemetry.md).
