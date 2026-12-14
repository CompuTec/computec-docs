---
sidebar_position: 1
title: Enable Detailed Query Logging
description: Enable additional query logging on the CompuTec WMS Server when you need more detailed database execution information.
---

# Enable Detailed Query Logging

Use additional query logging when you need more detailed database execution information from **CompuTec WMS**. CompuTec Support can ask you to enable it and send the log file.

## Enable query logging

To log additional execution details by CompuTec WMS, follow these steps:

1. Go to `C:\Program Files\CompuTec\CompuTec WMS Server` or `C:\Program Files (x86)\CompuTec\CompuTec WMS Server`.
2. Open the configuration file.

   ![Log Files](../media/log-files/logs-05.png)

3. Add the following configuration to the `<target>` and `<logger>` sections:

   ```xml
   <target xsi:type="File" name="fileEventLogForQueries" fileName="${specialfolder:folder=CommonApplicationData}\CompuTec\Computec WMS\Server\Logs\queries ${shortdate}.log" layout=" ${time} ${message} ${stacktrace:format=DetailedFlat:topFrames=5}" />
   ```

   WMS 2.0:

   ```xml
   <logger name="QueryNLogger" minlevel="Trace" writeTo="fileEventLogForQueries" />
   ```

   WMS 3.0:

   ```xml
   <logger name="CompuTec.Core2.DI.Database.*" minlevel="Trace" writeTo="fileEventLogForQueries" />
   ```

   ![Log Files](../media/log-files/logs-03.png)

4. Save the file and reproduce the issue.
5. The generated query log file will be created here: `C:\ProgramData\CompuTec\CompuTec WMS\Server\Logs\queries`. Upload this file when requested by CompuTec Support.

   ![Log Files](../media/log-files/logs-06.png)

## Related articles

- [**Log Files**](/docs/wms/log-files) – log file locations and other diagnostics for **CompuTec WMS**.
