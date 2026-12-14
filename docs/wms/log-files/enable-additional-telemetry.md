---
sidebar_position: 3
title: Enable Additional Telemetry for CompuTec WMS Server
description: Enable additional telemetry and diagnostic tracing for the CompuTec WMS Server when CompuTec Support needs deeper troubleshooting data.
---

# Enable Additional Telemetry for CompuTec WMS Server

This article describes how to enable additional telemetry and diagnostic tracing for the **CompuTec WMS Server**.

:::warning[Important]

Before making any changes, create a backup copy of the following file:
`C:\Program Files\CompuTec\WMS Server\app.config.json`

:::

## Enable telemetry

To enable additional telemetry, follow these steps:

1. Go to `C:\Program Files\CompuTec\WMS Server`.
2. Locate the file: **app.config.json**.
3. Open the file in a text editor (for example, **Notepad** running as Administrator).
4. Add the following section to the file:

   ```json
   "CoreDiagnostics": {
    "IoCTrackingEnabled": false,
    "LoggingEnabled": true,
    "TracesEnabled": true,    
    "TraceSources": [
    "CompuTec.*",
    "SignalR.RedisMessageBus",
    "Microsoft.AspNetCore.SignalR.Server",
     "Microsoft.AspNetCore.SignalR.Client",
    "SignalR.Transports.WebSocketTransport",
     "SignalR.Transports.ServerSentEventsTransport",
    "SignalR.Transports.TransportHeartBeat",
     "System.Net.Http",
    "Experimental.System.Net.*"
   ],
    "MetricsSources": [],
   "LoggingOtlpExporter": {
     "ExporterType": "OtlpExporter",
     "Enabled": true,
    "Options": {
         "Endpoint": "https://otlp-gateway-prod-eu-west-2.grafana.net/otlp/v1/logs",
        "Protocol": "HttpProtobuf",
        "Headers": "Authorization=Basic MTQ5OTAxNzpnbGNfZXlKdklqb2lNVFkwTkRVMk1pSXNJbTRpT2lKemRHRmpheTB4TkRrNU1ERTNMVzkwYkhBdGQzSnBkR1V0ZDIxemMyVnlkbVZ5ZEc5clpXNGlMQ0pySWpvaU0wd3hlVTV2T0RReU1EVk9NVXQwTUdwVmFsSTFTa1YzSWl3aWJTSTZleUp5SWpvaWNISnZaQzFsZFMxM1pYTjBMVElpZlgwPQ=="
    }
    },
    "TracesOtlplExporter": {
    "ExporterType": "OtlpExporter",
    "Enabled": true,
       "Options": {
        "Endpoint": "https://otlp-gateway-prod-eu-west-2.grafana.net/otlp/v1/traces",
        "Protocol": "HttpProtobuf",
       "Headers": "Authorization=Basic MTQ5OTAxNzpnbGNfZXlKdklqb2lNVFkwTkRVMk1pSXNJbTRpT2lKemRHRmpheTB4TkRrNU1ERTNMVzkwYkhBdGQzSnBkR1V0ZDIxemMyVnlkbVZ5ZEc5clpXNGlMQ0pySWpvaU0wd3hlVTV2T0RReU1EVk9NVXQwTUdwVmFsSTFTa1YzSWl3aWJTSTZleUp5SWpvaWNISnZaQzFsZFMxM1pYTjBMVElpZlgwPQ=="
    }
   }
   }
   ```

   Alternatively, you can replace the existing file with the [prepared version available for download here](https://support.computec.pl/secure/attachment/253804/app.config.json).

5. After saving the changes:
   - Restart the **WMS Server service**.
   - Perform the required tests using the **WMS Client**.

6. After completing the tests, restore the original **app.config.json** file.

## Related articles

- [**Log Files**](/docs/wms/log-files) – log file locations and other diagnostics for **CompuTec WMS**.
