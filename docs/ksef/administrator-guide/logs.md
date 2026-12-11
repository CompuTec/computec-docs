---
sidebar_position: 3
---

# CompuTec KSeF Logs

CompuTec KSeF records error details in several places: in the KSeF session and invoice details, in the background job executions, and in the CompuTec AppEngine log file on the server. This article describes where to find each of them and what information each one gives you. Use it when an invoice, a session, or a background job does not complete, or when CompuTec Support asks you for logs.

:::info[Note]

CompuTec KSeF does not have a separate log file. It writes its entries to the **CompuTec AppEngine** log file, together with the other plugins that run on the same CompuTec AppEngine instance.

:::

## Before you start

Before you begin, make sure that:

- **CompuTec KSeF** is installed and configured. [Read more](/docs/ksef/administrator-guide/configuration/)
- To open the log file, you can log in to the server where **CompuTec AppEngine** runs, with permission to read files in `C:\ProgramData`.
- To check background jobs and logging profiles, you have access to the **CompuTec AppEngine Administration Panel**.

## Where CompuTec KSeF records information

| Place | What you find there | Who usually checks it |
| --- | --- | --- |
| KSeF session details | Session status, stage, and the error description returned during sending | Key users, administrators |
| Outgoing invoice details | Invoice status and the sessions in which the invoice was sent | Key users |
| Background job executions | When each KSeF job ran, whether it finished, and how many exceptions occurred | Administrators |
| CompuTec AppEngine log file | Technical error messages with date, time, and the CompuTec KSeF component that reported them | Administrators, CompuTec Support |
| XML directories | Copies of the XML files that CompuTec KSeF sent or retrieved | Administrators, CompuTec Support |

Start with the session and invoice details. Open the log file when they do not explain the problem, or when the problem is not related to one invoice (for example, incoming invoices are not downloaded at all).

## Check errors in CompuTec KSeF

To check the error information for an outgoing invoice, follow these steps:

1. Log in to the **CompuTec AppEngine Launchpad**.
2. Open the outgoing invoice details. For details, read [**View Outgoing Invoices**](/docs/ksef/user-guide/outgoing-invoices/view-outgoing-invo).
3. In **Session History**, find the session in which the invoice was sent.
4. Open the session and review **Error Description**. For details, read [**KSeF Sessions**](/docs/ksef/user-guide/view-ksef-sessions#view-session-details).
5. Done! You see the error information that CompuTec KSeF recorded for this invoice and session.

## Find the CompuTec AppEngine log file

CompuTec AppEngine creates one log file per day on the server where it runs. By default, the files are stored in:

    ```

    C:\ProgramData\CompuTec\AppEngine\Logs

    ```

The location is defined in the `NLog` section of `App.config.json` as the common application data folder (`C:\ProgramData` on a standard Windows installation).

To find CompuTec KSeF entries in the log file, follow these steps:

1. Log in to the server where **CompuTec AppEngine** runs.
2. Open **File Explorer** and go to `C:\ProgramData\CompuTec\AppEngine\Logs`.

   :::info[Note]

   `C:\ProgramData` is a hidden folder. If you don't see it, enter the full path in the **File Explorer** address bar.

   You can also open **View** settings and click **Show** > **Hidden items**.

   ![Windows 11 File Explorer open to the Local Disk C: view, with folders such as OneDriveTemp, PerfLogs, ProcLogs, Program Files, ProgramData, Scripts, temp, Users, and Windows. The View menu is open, and the Show submenu has Hidden items selected, demonstrating how to display hidden folders such as C:\ProgramData](installation/media/logs-sessions3.png)

   :::

3. Open the file for the day when the problem occurred. The file name contains the date: `AppEngine-YYYY-MM-DD.log`, for example, `AppEngine-2026-12-10.log`.

       ![File Explorer showing the CompuTec AppEngine Logs folder with daily AppEngine log files named by date](installation/media/01-ksef-logs-folder.png)

4. Search the file for `KSeF`.

   Each entry starts with one line in this format: date and time, level, the component that reported the entry, and the message. The lines below it show technical details for CompuTec Support. For example:

        ```

        2026-12-10 09:13:27.0868|ERROR|CompuTec.KSeF.Core.Services.InputInvoices.KsefInputCommunicationService|Failed to process HWM invoices for QueryCode: PURCHASE_SERVICE|System.InvalidOperationException: Company NIP is not configured
        
        ```

   In this example, CompuTec KSeF could not download incoming invoices for the `PURCHASE_SERVICE` category, because **CompanyNip** is not set in the **CompuTec.KSeF.Core** configuration.

5. Done! You found the CompuTec KSeF entries for the selected day.

:::note[Info]

Problems that occur while CompuTec KSeF is installed for a company are recorded in a separate file in the same folder: `CompuTec.AppEngine.DatabaseSetup.YYYY-MM-DD.log`.

:::

## Check background job executions

CompuTec KSeF sends, retrieves, and recovers documents with background jobs. If documents are not processed at all, check whether the jobs run and whether they report exceptions.

To check the executions of a CompuTec KSeF background job, follow these steps:

1. Log in to the **CompuTec AppEngine Administration Panel**.
2. Go to **Jobs statistics**.

    ![alt text](installation/media/logs-sessions4.png)

3. Select the statistic of a CompuTec KSeF job for your company, for example, **CT Ksef Send Documents To KSeF**.
4. Review **Number of executions** and **Number of exceptions**.
5. Open **Executions** to see when the job ran and whether each execution finished.
6. Done! You can see whether the job runs and whether it reports exceptions.

If the **CompuTec AppEngine Launchpad** shows only a general message, for example that the task no longer exists, check the job executions and the log file for the actual error.

For a list of CompuTec KSeF jobs, read [**Configure Background Processing**](/docs/ksef/administrator-guide/configuration/background-processing).
For more information about job assignments and executions, read [**Background Processing**](/docs/appengine/administrators-guide/configuration-and-administration/background-processing).

## Keep XML files for analysis

When you analyze a rejected or incorrect invoice, the XML file is often needed. The following settings in the **CompuTec.KSeF.Core** configuration control where CompuTec KSeF keeps XML files:

| Setting | What it keeps |
| --- | --- |
| **KsefSucessInvoicesDirectoryPath** | XML files of successfully processed outgoing invoices |
| **KsefFailureInvoicesDirectoryPath** | XML files of outgoing invoices that failed processing or validation |
| **KeepXmlInSessionLog** | The generated XML in the session log |
| **SaveIncomingXmlDocument** and **IncomingXmlDocumentPath** | XML files of incoming invoices retrieved from KSeF |

For details, read [**Configure CompuTec KSeF Core**](/docs/ksef/administrator-guide/configuration/config-core#configure-file-storage).

## (optional) Record more details in the log file

By default, CompuTec AppEngine writes only errors to the log file. If the errors don't explain the problem, you can record more details for CompuTec KSeF only. The other plugins keep logging errors only.

The log settings are stored in the `App.config.json` file in the CompuTec AppEngine installation folder, for example `C:\Program Files\CompuTec\AppEngine\App.config.json`. The `Logging` and `NLog` sections define the log level and the location of the log file.

:::warning[Important]

Changing `App.config.json` requires administrator rights on the server and a restart of the **CompuTec AppEngine** service. Connected users are disconnected during the restart. Make a copy of the file before you change it.

:::

To record debug-level entries for CompuTec KSeF, follow these steps:

1. Log in to the server where **CompuTec AppEngine** runs.
2. Make a copy of `App.config.json`.
3. Open `App.config.json` in a text editor as an administrator.
4. In the `Logging` > `LogLevel` section, add the `CompuTec.KSeF` entry:

   ```json
   "LogLevel": {
     "Default": "Error",
     "CompuTec.KSeF": "Debug"
   }
   ```

5. In the `NLog` > `rules` section, add a rule for CompuTec KSeF before the existing rule for all loggers (`"logger": "*"`):

   ```json
   "rules": [
     {
       "logger": "CompuTec.KSeF.*",
       "minLevel": "Debug",
       "writeTo": "logfile",
       "final": true
     },
     {
       "logger": "*",
       "minLevel": "Error",
       "writeTo": "logfile"
     }
   ]
   ```

   The `final` setting makes sure that CompuTec KSeF entries are not written twice.

6. Save the file.
7. Restart the **CompuTec AppEngine** service.
8. Reproduce the problem.
9. Open the log file for the current day and search for `KSeF`.
10. Done! The log file contains debug-level entries for CompuTec KSeF, for example the steps of downloading incoming invoices.

When you finish the analysis, restore the copy of `App.config.json` and restart the **CompuTec AppEngine** service again.

## Send logs to CompuTec Support

When you report a CompuTec KSeF problem to CompuTec Support, include:

- the CompuTec KSeF version, as shown in **Plugins** > **Downloaded**,
- the date and approximate time when the problem occurred,
- the KSeF reference number or SAP Business One document number of the affected invoice, if the problem concerns one invoice,
- the error description from the session or invoice details,
- the CompuTec AppEngine log file for that day,
- the XML file of the affected invoice, if available.

:::warning[Important]

Log files and XML files can contain company and invoice data, for example NIP numbers and amounts. The log file can also contain the subject of the KSeF certificate, which can include the name of a person. Send these files only through the channel agreed with CompuTec Support.

:::

## Next steps

If the logs point to a known problem, see [**Troubleshoot CompuTec KSeF**](/docs/ksef/administrator-guide/troubleshooting) for causes and solutions.
