---
sidebar_position: 1
---

# Release Notes

## CompuTec AppEngine 3.2612.4

**Release Date: 17 December 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | MCP – Claude Desktop | **You can now connect Claude Desktop to CompuTec MCP Server with a ready-made extension file.** On the **MCP** tab of the **CompuTec AppEngine Administration Panel**, select **Claude Desktop**, and then select **Download Claude Desktop extension**. The `.mcpb` file already contains the CompuTec AppEngine address, so users don't need to add a custom connector. If the download fails, the panel shows the reason. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/claude-desktop#method-1-install-the-computec-appengine-extension-recommended) |
| Fixed | AppEngine Installation | **A failed or cancelled upgrade no longer removes CompuTec AppEngine from the server.** If the service can't start, the installation still completes, and the last dialog shows where to find the logs. The installer also no longer creates two installation folders and leaves the **CompuTec AppEngine** folder empty. [Read more](/docs/appengine/administrators-guide/configuration-and-administration/installation) |
| Fixed | Translations | The installer now includes all non-English UI translations, for example the Polish labels on the login page. Duplicate entries were removed from the translation files, so each text is always shown with the same translation. |
| Fixed | Language Support | The login page now selects the correct session language for Norwegian (Bokmål and Nynorsk), Traditional Chinese, and Hebrew browser settings. |
| Fixed | Launchpad – Master Data | Changes you make in SAP Business One to items, warehouses, numbering series, and other master data now appear in the **CompuTec AppEngine Launchpad** without waiting for the next CompuTec AppEngine deployment. |
| Fixed | Analytics – Filters | Analytics reports opened from a URL with filters now apply the filter values correctly, including list operators. For example, this applies to a report opened from a WebUp Smart Action that passes the **CardCode** of the current form. |
| Fixed | Analytics – Grouped Reports | Grouped Analytics reports now open when their saved sort uses columns other than the first group column. The sort is applied to the first grouped level. Applying view settings to grouped reports is also more reliable. |
| Fixed | View Variants | Applying a view variant to a list no longer resets its columns, sorting, or record count. The list now loads once, in the correct order, and with the correct number of records. |

## CompuTec AppEngine 3.2612.3

**Release Date: 15 December 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Improved | ProcessForce – Formulas | **CompuTec AppEngine now supports more of the formula syntax used in CompuTec ProcessForce 10.0**, so fewer formulas need to be rewritten when you upgrade from CompuTec ProcessForce 10.0 to 3.x. |
| Fixed | API / OData | **CompuTec AppEngine no longer crashes when you try to delete an object that cannot be deleted**, such as a Manufacturing Order deleted through the REST API or OData. CompuTec AppEngine now rejects the request and keeps running. |
| Fixed | PDC – Downtime | You can now add downtime in CompuTec PDC without an error when multiple numbering series are defined for documents. |
| Fixed | ProcessForce – Bill of Materials | When you paste a new line into a Bill of Materials, CompuTec ProcessForce now finds the warehouse correctly. You no longer need to restart SAP Business One. |
| Fixed | Analytics – Variants | **Enabling permissions for an Analytics variant no longer overwrites the variant owner's existing permission.** CompuTec AppEngine also saves the permission correctly when you add a new variant. |
| Fixed | ProcessForce – Forms | When a CompuTec ProcessForce form is opened from another document (for example, a Manufacturing Order opened from a Sales Order), third-party plugins can now react to the loaded document. |
| Fixed | Developer Tools – Translations | The `ct weblate` tool now handles repeated message IDs in plugin translation files. |

## CompuTec AppEngine 3.2611.6

**Release Date: 23 November 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | Data Selection | Multiple selection in data selection windows now works correctly when using **Ctrl+click** or **Shift+click** directly on table cells. Previously selected rows are no longer lost when selecting additional rows. |

## CompuTec AppEngine 3.2611.5

**Release Date: 19 November 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Improved | Analytics – Report Navigation | **Report and variant descriptions are now available directly from the navigation breadcrumb.** Hover over a report or variant name to see its description, or click the current breadcrumb item to display the full description. Descriptions are no longer repeated in the report header. |
| Improved | Analytics – Variants | Analytics variants provided by a plugin are now correctly associated with that plugin. This ensures that variants are managed under the appropriate plugin in **Source Manager** and retain the correct authorization settings when saved. |
| Improved | Analytics – Tables | Table columns can now be excluded from variant sorting, allowing users to control which columns are available for sorting. |
| Improved | Item and Revision Selection | Item and revision selection now works correctly with item codes containing underscores (`_`). Selecting a revision also retrieves its complete details. |
| Improved | SAP Business One Integration | Additional SAP Business One object types are now available in object selection lists, including Blanket Agreements and Additional Batch Details. |
| Fixed | Analytics – Variants | **Existing Analytics variants can now be updated using Save instead of requiring Save As.** Users also retain their access permissions after saving, and temporary authorization lookup errors no longer prevent variants from being saved. |
| Fixed | Analytics – Value Help | **Clearing selections in a multi-select value-help dialog now works correctly.** Previously selected values no longer reappear when users click **Select** after clearing them. |
| Fixed | OData | OData batch requests no longer fail with an HTTP 500 error when the browser includes cookies containing special characters, such as quotation marks or commas. |
| Fixed | MRP 2.5 – Order Recommendations | The **MO Series** selection list now displays the available numbering series correctly at both the document header and line levels. |
| Fixed | PFI – Data Import | **Failed imports now display the relevant error message** when users click **Failure**, making it easier to identify why an import was unsuccessful. |
| Fixed | WebUp – Validation | Validation queries in the SAP Business One Web Client now work correctly when adding a new document, even if a referenced field has not yet been filled in. Previously, this could cause an `invalid column name` error. |
| Fixed | WebUp – Code Editor | **Code suggestions, tooltips, and parameter hints are now displayed correctly** without being cut off at the edge of the editor. This applies to the WebUp **Smart Action Script** and **SQL Validation** editors, as well as the Analytics SQL editor. |
| Fixed | Language Support | **Improved language recognition for SAP Business One and browser settings.** Ukrainian and English (Singapore) are now supported, and additional regional language codes are mapped correctly, including Chinese, Norwegian, Spanish, and English variants. |
| Fixed | Analytics – SQL Editor | Invalid SQL statements now display clearer validation messages that identify the error location. SQL statements ending with a line comment are also handled correctly. |
| Fixed | PDC – Label Printing | **Label printing for Pick Receipts now works correctly in PDC.** Print requests are passed to CompuTec Labels as expected. |
| Fixed | API / OData | Error messages now identify the relevant entity correctly instead of displaying an incorrect placeholder. |

## CompuTec AppEngine 3.2611.2

**Release Date: 10 November 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Improved | OData | **Document lists now load faster**, particularly for documents with many lines, such as Forecasts. Child collection data is loaded only when explicitly requested, reducing the amount of data retrieved. |
| Fixed | Master Data | **Saving multiple new master data records in a single batch now works correctly**, including when using **Restore Item Details** under **Help → Support Desk**. Duplicate codes within a batch now display a clear error message instead of leaving the progress bar stuck. |
| Fixed | API / OData | Creating master data records through the API or OData now preserves the supplied **Code** and **Name** values instead of replacing them with automatically generated keys. |
| Fixed | Data Management | Deleting the last row of a child collection now correctly removes it from the database. This includes deleting the only business partner relation in **Item Details**. |
| Fixed | OData | Updating a field that clears related child records using an OData PATCH request no longer fails with an `HTTP 500` error. This includes clearing the routing code of a Manufacturing Order. |
| Fixed | Analytics – Date Filters | Filtering reports by generated date parts, such as **Day of Week**, **Month**, or **Year**, no longer fails with an `invalid column name` error. |
| Fixed | Data Management | Save operations now correctly report unsuccessful record creation or updates instead of incorrectly indicating that the records were saved successfully. |

## CompuTec AppEngine 3.2611.1

**Release Date: 4 November 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Analytics – Drill-Downs | **Drill-down reports now open as additional levels on the same page**, below the source report. Selecting rows updates subsequent levels, multiple values can be passed to drill-downs, and the drill-down hierarchy is preserved after refreshing the page. |
| Added | Analytics – Actions | **Analytics actions can now prompt users to enter or select parameter values** when an action runs. Supported inputs include value help and dictionary selection lists, allowing actions such as assigning an inspector or changing a status without creating separate buttons for each value. |
| Added | Analytics – Printing | **Print layouts can now be linked directly to Analytics reports**, including the option to define a default layout. Users can print documents from a report and provide additional parameter values when prompted. |
| Added | Analytics – Actions | Analytics actions can now request confirmation before execution. This also supports bulk actions such as locking all impacted batches, with individual success or failure results for each batch. |
| Added | Analytics – Field Descriptions | Field descriptions are now available as column header tooltips and in **View Settings**, making it easier to understand the information displayed in reports. |
| Added | Analytics – Visual Filters | Visual-filter tiles and chart tabs can now display descriptions, helping users understand what a KPI measures or how it is calculated. |
| Improved | Analytics – Tables | Columns configured with the Percent field type now display a percentage sign (%), making percentage values easier to identify. |
| Improved | Analytics – Drill-Downs | Drill-down targets that require a plugin that is not installed are now disabled or display a message identifying the missing plugin. |
| Improved | Analytics – Visual Filters | Visual-filter tiles now support up to five elements and remain visible when their associated dimension filter is hidden. Tile widths can also be configured, with automatic widths filling the available filter bar space. |
| Improved | Plugin Settings | Properties with predefined values in collection rows now use a selection list instead of a free-text field, making configuration easier and reducing invalid entries. |
| Improved | Analytics – Variants | Custom variants can now be created using the definition of the currently selected variant. |
| Improved | Analytics – Date Filters | Date-part generation now suggests a date range based on the report data, respects the dialog limits, and prevents repeated generation requests. |
| Improved | Analytics – SAP Menu Integration | The **Add to SAP Menu** wizard has been simplified, making it easier to configure Analytics reports in the SAP Business One menu. |
| Fixed | Plugin Installation | Plugin installation no longer fails with the `Unable to end SQL transaction` error when configuring authorizations. |
| Fixed | Company Management | **The Update Company operation no longer fails with the `Company cannot be activated. Validation failed` error.** |
| Fixed | AppEngine Installation | AppEngine can now be upgraded using winget. Previously, the MSI installer was incorrectly registered as an executable installer. |
| Fixed | MO360 | Searching and selecting records on the assignment board now work correctly. MO360 Analytics context menus also work when AppEngine is installed on a non-default port. |
| Fixed | Analytics – Value Help | Selecting a value from value help no longer displays duplicate tokens in selection fields. |
| Fixed | QC360 | The **QC Reporting** menu now opens the correct form on the first attempt instead of displaying an empty form. |
| Fixed | BT360 | The **Back** button is now available when BT360 is opened from SAP Business One. |
| Fixed | WebUp Client | WebUp Client now works correctly in Firefox without the `chrome is not defined` error. |
| Fixed | WebUp – Smart Actions | Event bindings now display the updated name after a Smart Action is renamed. |
| Fixed | Plugin Settings | The **+** button now works correctly when adding values to a list of strings in the Administration plugin settings dialog. |
| Fixed | Data Formatting | Price, Amount, Quantity, and Unit fields now display correctly when the thousands separator is empty, instead of failing or showing `null`. |
| Fixed | Analytics – SAP Menu Integration | Filters created through **Add to SAP Menu** are now applied correctly when the bound column is a collection. |
| Fixed | Crystal Reports | The MANOrderPL, ManOrderEN, and Quality Control Test Crystal layouts now render correctly on SAP HANA. |
| Fixed | Analytics – Printing | **Printing from Analytics now handles parameters and errors more reliably.** Users are prompted for required layout parameters that cannot be supplied by the report, failed print requests display readable error messages, and merged printing passes field values instead of field names. |
| Fixed | Analytics – Actions | **Analytics actions now handle missing configuration and parameter values correctly**, preventing report errors and incorrect values in documents. Actions that create documents also display a confirmation to help prevent duplicate submissions. |
| Fixed | Analytics – Data Loading and Export | **Analytics reports now load rows beyond the first batch, and Excel exports are no longer limited to 500 rows.** |
| Fixed | Analytics – Variants | **Analytics variants can now be saved and managed more reliably.** This resolves errors when saving variants, prevents empty user filters from disrupting the variants list, and fixes duplicate variants that could not be deleted. The sharing indicator is also displayed correctly. |
| Fixed | Analytics – Import and Export | Analytics data sources now retain their correct types after export and import instead of being converted to Custom View sources. |
| Fixed | Analytics – Data Sources | Table and View sources now retain and support their configured parameters. |
| Fixed | Analytics – Configuration | Invalid configurations now display appropriate validation messages, and selection lists in the source and variant editors match the supported values. |
| Fixed | Analytics – SQL Editor | The SQL editor no longer reloads unexpectedly and overwrites entered text, allowing SQL-based data sources to be created correctly. |
| Fixed | Analytics – Dictionary Filters | **Dictionary filters now display and select values correctly.** Value help searches the server, allowing users to find values beyond the first 500 results. Selecting a value from an OData-bound dictionary no longer causes an error or leaves the filter empty. |
| Fixed | Analytics – Date Filters | **Date filters now display the correct available values and apply them reliably.** This resolves missing month and weekday values, incorrect date-part identification, errors when filtering by generated date parts, and filters being ignored when an unrecognized date value is entered. |
| Fixed | Analytics – Translations | Corrected the Polish translation of **Day of Week** and improved month and weekday names in date-part dictionaries. |
| Fixed | Analytics – Filters | Numeric filter values passed through a report URL no longer prevent filters from being configured. Configured labels for empty values are also displayed correctly in filters and visual-filter tiles. |
| Fixed | Analytics – Visual Filters | **Visual-filter tiles now display available data correctly**, including values that were previously missing. Empty (NULL) groups no longer appear as unlabeled bars. |
| Fixed | Analytics – Visual Filters | Bar tiles with more than four elements now filter reports correctly. The **Average** visual filter can also be saved without errors. |
| Fixed | Analytics – Charts | **Charts now apply the configured sorting correctly**, including ascending order for measures. The **Sort** dropdown also displays **Without Sort** when no sorting is selected. |
| Fixed | Analytics – Charts | Donut charts now work correctly with count-only data, and the **Donut** chart type is preserved when editing variants. |
| Fixed | Analytics – Grouped Tables | Grouped tables now preserve row selection, colors, and automatic expansion while scrolling. Grouped drill-down tables are also readable in dark mode, and grouped variants retain their row navigation. |
| Fixed | Analytics – Navigation | The row navigation counter now matches the list displayed under the navigation arrow. |
| Fixed | Analytics – Drill-Downs | **Drill-down reports now display the correct data based on the source report's filters and selected rows.** Text keys use exact matching, and drill-downs with multiple keys work even when only one key is available. |
| Fixed | Analytics – Drill-Downs | Drill-down panels now display available table data correctly. Clearing a parent selection shows **Waiting for a selection**, while records excluded by a target report's default filter display an explanatory message instead of **No data**. |
| Fixed | Analytics – Printing | The hint in the **Print & Preview** layout picker is now displayed correctly. |
| Fixed | Analytics – Charts | Chart export errors are now displayed to users, and the chart's empty state updates correctly when the view changes. |
| Fixed | Manufacturing Orders | Improved the reliability of ProcessForce operations executed through AppEngine, reducing timeouts, update conflicts, and connection errors. |
| Fixed | Manufacturing Orders | **Updating large Manufacturing Orders is now faster**, and document numbering works correctly when the document date changes. |
| Fixed | Document Numbering | **Document numbering on SAP HANA now respects the configured numbering series**, preventing duplicate document numbers. |

## CompuTec AppEngine 3.2610.2

**Release Date: 15 October 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | Search and Filtering | Searches and filters now work correctly with values containing apostrophes, such as `O'Brien`, so matching records are returned without errors. For developers, the new `FilterHelper.prepareStringForFilter` helper handles apostrophes in manually constructed OData `$filter` expressions. Existing workarounds that double apostrophes must be removed to avoid incorrect search results. |
| Fixed | Analytics | Missing **Analytics Sources** now return a clear error identifying the source instead of an `HTTP 500` error, making configuration problems easier to diagnose. The API returns `HTTP 404` when a source cannot be found. |
| Fixed | Plugin Administration | You can now download the **CompuTec ProcessForce API** installer from the plugin details page and the plugin store in **CompuTec AppEngine Administration Panel**, restoring access to the installer. |
| Fixed | Installation | Silent CompuTec AppEngine installations now handle missing .NET 8 prerequisites correctly, preventing installation failures with errors `1920` or `1603` on machines without the required runtime. This improves reliability when deploying AppEngine through `msiexec /qn`, SCCM, or Group Policy. |
| Fixed | Pick Receipt | You can now create a **Goods Receipt** from a **Pick Receipt** containing two **Manufacturing Orders** with serial-managed items without the previously reported error. |
| Fixed | Report Layouts | Missing **Crystal Reports** (`.rpt`) files no longer interrupt installation or leave incomplete layout records, improving installation reliability. |
| Fixed | Report Layouts | New document layouts are now assigned to the correct report types, preventing duplicate report types and making the layouts available from the corresponding add-on forms. |
| Fixed | Translations | Newly added form text is now included in translation updates, ensuring translations added after the initial import are available in subsequent builds. |
| Improved | Item Details | **Default Distribution Rules** and **Project** values can now be configured for **Item Details revision lines** through **General Settings**, helping maintain consistent accounting information. |
| Added | Revision Statuses | You can now define **custom descriptions for revision statuses** using a new translation overrides form, allowing status labels to better match your organization's terminology. |

## CompuTec AppEngine 3.2610.1

**Release Date: 13 October 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Improved | Administration | When you change the **external address** in **Advanced Configuration**, the related settings, including **CORS** and **Content Security Policy (CSP)**, are now updated automatically, helping keep the configuration consistent. |
| Fixed | SQL Editor | SQL column suggestions now insert quotation marks correctly, preventing duplicate quotes when you accept a suggestion after typing an opening quotation mark. |
| Fixed | Error Messages | **Error dialogs** now display the actual server error message instead of appearing empty, making it easier to understand and troubleshoot problems, including errors in **CompuTec ProcessForce General Settings** and **Stock Counting**. |
| Fixed | Analytics Creator | When you use **Create automatically** to add an **Analytics Source**, the first **Standard** variant is now set as the default, allowing subsequent variant configurations to be saved correctly. |
| Fixed | Analytics Creator | Saving an analytics variant now preserves its actions and visual filter order, preventing unintended changes to your configuration. |
| Fixed | Analytics | Invalid analytics configuration inputs now produce clearer validation messages instead of a generic `Unhandled exception` error, making configuration problems easier to resolve. |
| Fixed | Analytics | Analytics context menus remain available when one plugin contains an invalid menu definition. The affected definition is also identified in the logs to help administrators troubleshoot the problem. |
| Fixed | Assignment Board / Gantt Chart | Filtering resources by name now works correctly with all search characters, helping you find the resources you need. |
| Fixed | Selection Dialogs | Selecting multiple records from a filtered table now respects the active filter, preventing unnecessary loading of unrelated records and improving responsiveness. |
| Fixed | Background Jobs | Scheduled jobs can no longer start overlapping runs for the same company when you trigger a job manually while its scheduled execution is still in progress, helping prevent duplicate processing. |
| Fixed | Background Jobs | Job statistics are now consistent between **Job Assignment** and **Job Statistics**, and jobs that are still running are no longer incorrectly counted as exceptions. |
| Fixed | Plugin Configuration | Temporary database read errors no longer reset saved plugin configurations to their default values, helping protect existing settings. |
| Fixed | Plugin Installation | Plugin installation errors now provide more detailed information about what went wrong, making failed installations easier to troubleshoot. |
| Fixed | Plugin Installation | Reinstalling a **CompuTec AppEngine** plugin no longer fails when multiple parent variants reference the same view. |
| Fixed | Plugin Information | The **About CompuTec** window now opens correctly instead of displaying a `Can't retrieve plugins data` error, allowing you to review plugin information and installation history. |
| Fixed | CompuTec.Start | **CompuTec.Start** now retries the**SAP Business One DI API connection** if the initial connection fails because another DI API add-on is starting at the same time, improving startup reliability. |

## CompuTec AppEngine 3.2609.2

**Release Date: 23 September 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Smart Actions | Navigation **Smart Actions** can now open links in the current window or a new browser tab, giving you more control over how users navigate between pages. |
| Added | Web Client | SAP Business One Web Client extensions can now respond automatically when field values change and access the variants available on the current list view. |
| Improved | Plugin Actions | Plugin actions now display their result in the interface, so you can immediately see whether an action was completed successfully. |
| Improved | Background Processing | Invalid job schedules are now detected when a job is activated or its schedule is changed, helping you identify configuration errors before the job runs. |
| Fixed | Logging | Trace and debug logs are now recorded correctly when enabled for a company or CompuTec AppEngine server. AppEngine also notifies you when a restart is required after changing a telemetry profile. |
| Fixed | Stability | Fixed an issue that could cause timeouts and connection failures after AppEngine had been running for an extended period. Database connections are now released correctly, improving long-running system stability. |
| Fixed | Stability | Improved the reliability of long-running API integrations, reducing unexpected AppEngine interruptions during communication with SAP Business One. |
| Fixed | Web Client | **Yellow arrow icons** used from plugins in the SAP Business One Web Client now correctly open the related SAP Business One object. |
| Fixed | Web Client | Changes to bound field values are now detected automatically, including values recalculated by SAP Business One, such as document totals. |
| Fixed | Language Settings | The **language mismatch notification** now appears correctly when your session language differs from your SAP Business One profile language. Your selected login language is also retained after reloading. |
| Fixed | Administration | You can now activate multiple **background processing jobs** without being unexpectedly logged out of CompuTec AppEngine. |
| Fixed | Authentication | Login is prevented when required credentials are missing, and authentication problems during company discovery now display an appropriate error instead of **Company not found**. |
| Fixed | Certificates | Custom certificates are now loaded correctly from their configured location. Existing custom certificate configurations may need to be entered again. |
| Fixed | AE Analytics | Analytics reports, including **MOR_Transactions**, now load their filters, charts, and results correctly instead of remaining on the loading screen. |
| Fixed | AE Analytics | Analytics totals now match the data currently displayed after you apply a chart or visual filter. |
| Fixed | AE Analytics | Improved variant management so only one variant can be set as the default. You can also manage the **Default** and **Public** settings directly from the variants list. |
| Fixed | AE Analytics | When an Analytics action cannot be completed, you now receive a clear **error message** instead of the action failing without feedback. |
| Fixed | AE Analytics | Unavailable **Analytics actions** are now correctly disabled, including when only one action is available. |
| Fixed | AE Analytics | Analytics configuration problems now display **clearer validation messages**, making issues such as invalid SQL easier to identify and correct. |
| Fixed | MRP | When you leave the **Vendor Lead Time** screen with unsaved changes, you are now prompted to save them, preventing accidental loss of your changes. |
| Fixed | Plugins | CompuTec AppEngine plugins can now be installed on **additional company databases** after the first installation without requiring an uninstall and reinstall. |
| Fixed | Plugins | Plugins can now be reinstalled correctly when multiple parent variants exist for the same view. |
| Fixed | WebUp | When you delete a **CompuTec WebUp View**, its customizations are removed immediately without requiring Computec AppEngine restart. |
| Fixed | Authorization | The **CT_AE_Custom** authorization group is now named **Custom Variants**, making its purpose easier to understand. |
| Fixed | SAP Business One Integration | **About CompuTec** is available again from the SAP Business One Help menu. |
| Fixed | Reporting | Plugin upgrades no longer create duplicate report types when report names change, and the correct document layouts remain available. |
| Fixed | ProcessForce | Replacing a phantom item or revision in a **Manufacturing Order** no longer results in a `Not found` API error. |

## CompuTec AppEngine 3.2608.10

**Release Date: 31 August 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | AE Analytics | You can now assign layouts to Analytics objects and views and choose a default layout for each object. Layout assignments can be easily managed from the new **Object Type Layouts** view. |
| Added | AE Analytics | Writing SQL queries is now easier with **IntelliSense** in the Analytics source editor. As you type, the editor suggests available tables, views, and columns from your SAP Business One company database. This is supported for both **Microsoft SQL Server** and **SAP HANA**. |
| Improved | AE Analytics | You can now add descriptions to visual filter tiles and chart tabs, making it easier for users to understand what a KPI represents or how it is calculated. |
| Improved | AE Analytics | Analytics columns now show the field description when you hover over the column header, helping users understand the displayed data. Descriptions are also available when choosing which columns to display in **View Settings**. |
| Improved | AE Analytics | Creating and editing SQL sources is now easier with improved SQL syntax highlighting and code completion in the source editor. |
| Fixed | AE Analytics | Fixed an issue where text entered in the SQL editor could be lost, preventing RawSql sources from being created. |
| Fixed | AE Analytics | **Golden arrows** in Analytics now correctly open the related SAP Business One form when Analytics is used from within the SAP Business One client. |
| Fixed | Administration | Restarting **CompuTec AppEngine** from the **Administration Panel** no longer causes the service to terminate unexpectedly. |
| Fixed | AE Analytics | Visual filter tiles now remain visible and clearly indicate when no data is available for the selected filters. |
| Fixed | AE Analytics | Dynamic collection columns now display the expected value. You can also choose whether a column should display its value or description. |
| Fixed | AE Analytics | Fixed an issue when printing the **QC Test Crystal** layout through the **SAP Business One API Gateway**. The Analytics printing experience has also been improved with clearer layout selection, print prompts, and PDF preview. |
| Fixed | WebUp | Fixed an issue that could cause **CompuTec WebUp** actions to be triggered multiple times during the same session. |
| Fixed | AE Analytics | Values in **golden-arrow columns** now remain visible after opening an action from an Analytics report and returning to the report. |
| Fixed | ProcessForce | Fixed an error that could occur when replacing multiple items at once. |

## CompuTec AppEngine 3.2608.9

**Release Date: 12 August 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Improved | Analytics | **Analytics variants** can now use **CustomView** as a data source, allowing views based on custom views to be displayed and handled correctly in the **CompuTec AppEngine Launchpad**. |

## CompuTec AppEngine 3.2608.7

**Release Date: 7 August 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | WebUp | Fixed an issue where the **CompuTec WebUp Manager** side panel could occasionally appear blank when opening a plugin from the **CompuTec AppEngine Launchpad**. Plugins now open correctly without requiring a page refresh. |

## CompuTec AppEngine 3.2608.6

**Release Date: 4 August 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | Analytics | Fixed an issue where values in **golden-arrow** columns disappeared from custom Analytics reports after performing an action and returning to the report using the **Back** button. |

## CompuTec AppEngine 3.2608.1

**Release Date: 3 August 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | AE UI | Fixed an issue where the **CompuTec AppEngine** login screen and launchpad were displayed in the light theme instead of the selected dark theme when opened from the **SAP Business One Web Client**. |
| Fixed | AE Core | Fixed an issue that prevented users with limited logistics authorizations from creating **Manufacturing Orders** from **Sales Orders** using the **Scheduling Board**. |
| Improved | AE Core | Installation errors detected when **Enable query validation** is enabled now identify the table that caused the validation failure, making installation issues easier to troubleshoot. |

## CompuTec AppEngine 3.2607.5

**Release Date: 16 July 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Improved | OData API | Improved the way the **OData API** processes incoming requests, making integrations more reliable when working with string values. |
| Fixed | OData API | Fixed an issue where the **OData API** returned the generic ``The input was not valid`` message. Validation errors now provide clearer information, making it easier to identify and resolve invalid requests. |

## CompuTec AppEngine 3.2607.4

**Release Date: 15 July 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | AE Analytics | Fixed an issue that prevented **Analytics reports** from being generated. Users can now create and view reports successfully. |

## CompuTec AppEngine 3.2607.2

**Release Date: 14 July 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | Plugins | Fixed an issue that prevented plugins from being added manually. The **plugin upload** dialog now opens correctly, allowing administrators to upload and install plugins as expected. |

## CompuTec AppEngine 3.2607.1

**Release Date: 9 July 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| New | AE Administration Panel | Added an **Additional settings** section to the **SLD Discovery** and **Company Activation** dialogs. Administrators can now optionally use **Force Old Authentication** and choose between ``Named User`` and ``System User`` legacy logon methods when connecting to an SLD server. |
| New | AE Analytics | Added support for the **Time** data type, making it possible to use time values independently of dates in **Analytics** reports. |
| Improved | AE Analytics | Improved error handling for dynamic lists and **Analytics** data sources. Errors are now displayed directly in the application instead of failing silently. |
| Improved | AE Authentication | Improved **OpenID Connect (OIDC)** authentication diagnostics. Login failures now display the detailed error returned by the identity provider, helping administrators troubleshoot authentication issues more quickly. |
| Improved | AE Analytics | **Visual Filters** now display a message when a chart contains no data instead of disappearing without explanation. |
| Improved | AE Analytics | Added Super User permission checks for **Source Creator** variant management. |
| Improved | Common Functions | Added the ability to copy version information for all installed plugins directly from the **About** window. |
| Fixed | AE Authentication | Fixed an issue that prevented users from signing in to the **Launchpad** in **SAP Cloud Control Center (CCC)** environments. |
| Fixed | AE Analytics | Fixed action execution for data sources that expose only a single available action. |
| Fixed | AE Analytics | Fixed the **QC Test Status** action so it now correctly applies the selected status (``Start``, ``Hold``, or ``Resume``) instead of always closing the test. |
| Fixed | WebUp | Fixed the **Script Editor** so it is correctly displayed as read-only for active (non-draft) views. |
| Fixed | AE Common Library | Fixed an issue where empty ``SapLink`` fields displayed an unnecessary yellow chevron. |
| Fixed | WMS Plugin | Fixed **Storage Categories** so SAP weight units (such as **kg**) are recognized and converted correctly. |
| Fixed | AE Core | Improved API validation messages. Invalid requests now return clear validation errors instead of the generic ``The input was not valid`` message. |
| Fixed | Common Functions | Fixed the ``Ref count for this object is higher than 0`` error that could occur while activating a company in **CompuTec AppEngine**. |
| Fixed | AE Core | Fixed a transaction handling issue that could incorrectly trigger ``Concurrent update conflict detected`` errors when updating the same object within a transaction. |
| Fixed | PFI | Improved **Bill of Materials (BOM)** import validation. If an invalid sequence number is detected, **CompuTec PFI** now identifies the exact line containing the error instead of returning a generic save failure. |
| Fixed | Gantt Chart | Fixed the ``Data Table - invalid column Unique Id [66000-135]`` error that occurred when **Enable Query Validation** was turned on in **SAP Business One**. |

## CompuTec AppEngine 3.2606.1

**Release Date: 10 June 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Improved | AE Core | Added a restart notification after company updates. Users are now prompted to restart **CompuTec AppEngine** to ensure newly installed or updated plugins are activated correctly. |
| Improved | AE Analytics | Added column display names alongside database field names in **Column Positioning**, **Filter Positioning**, **Sorting**, and **Chart Dimensions** settings, making report configuration easier and more intuitive. |
| Improved | AE Background Processing | Added more detailed logging during company activation and **Background Processing** setup, helping administrators identify configuration issues more quickly. |
| Improved | AE Background Processing | Added a direct link to the relevant [troubleshooting guide](/docs/appengine/other/troubleshooting) when background processing activation fails, simplifying issue resolution. |
| Improved | QC360 | Added support for saving and managing filter variants in **QC360**, allowing users to quickly switch between frequently used filter configurations. |
| Improved | AE MCP | Updated the **MCP Remote Client** installation configuration to use the latest published npm package version. |
| Fixed | MRP | Fixed an issue where the address list was not displayed in **Vendor Lead Time**. Vendor addresses are now loaded correctly when selecting a business partner and shipping type. |
| Fixed | AE Administration Panel | Fixed an error that could occur when removing an **CompuTec AppEngine Server** instance from the **CompuTec AppEngine Administration Panel**. |
| Fixed | AE Analytics | Fixed an issue where the scrollbar size was not updated dynamically for reports containing large numbers of rows, improving navigation through report results. |
| Fixed | AE Common Library | Fixed alignment of the **SAP Business One** object navigation chevron (yellow arrow icon) in form headers and layouts. The icon is now displayed correctly next to linked values across supported themes. |
| Fixed | AE Analytics | Fixed object navigation for **CT_PF_AdditionalBatch** links in analytics reports. Clicking the yellow arrow now opens the related **Batch Master Data** window correctly. |
| Fixed | AE Analytics | Fixed collection value display in analytics reports. Fields configured with custom collections now display user-friendly descriptions instead of internal codes. |

:::warning[Important for developers]
Starting with **CompuTec AppEngine 3.1.0**, the `@computec/uicore`, `@computec/common`, and `@computec/templating` npm packages are distributed as TypeScript declaration packages (`.d.ts`) only.  

If your development environment uses custom TypeScript path mappings, additional configuration changes may be required. [Read more](/docs/appengine/developers-guide/basic-and-business-logic/appengine-plugin/ae-ui#typescript-definitions-computec-appengine-310-and-higher)
:::

## CompuTec AppEngine 3.2605.1

**Release Date: 7 May 2026**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| New | AE Analytics | Added **Preview & Print** for Analytics sources, enabling users to generate, preview, download, and print report PDFs directly from selected Analytics records. Administrators can configure multiple print options, map report parameters to Analytics data, and generate either separate or combined PDFs for multiple selected records. [Read more](/docs/appengine/appengine-users-guide/analytical-page/preview-print/) |
| New | AE Analytics, Gateway | Added **API Gateway** action type support for Analytics, allowing layouts to be passed as action arguments. |
| Improved | AE Analytics | Renamed the custom Analytics authorization group to **Custom Variants**, making permissions easier to identify in **SAP Business One**. |
| Improved | AE Core | Improved error messages when **SAP DI API** is missing or configured incorrectly, helping administrators identify configuration issues faster. |
| Improved | AE Analytics | Added support for three **Drill Down** filter types: ``table field``, ``constant``, and ``top filter``. |
| Improved | UI | **System Details** now shows the full **CompuTec AppEngine** build version and related **CompuTec Core** version. |
| Improved | AE Analytics | Analytics actions can now be assigned multiple times with different parameters, giving more flexibility when configuring variants. |
| Improved | WebUpApp | Improved switching performance between **Basic** and **Dynamic** modes. |
| Improved | AE Analytics | Improved print parameter dialog handling for ``required``, ``optional``, ``empty``, and ``mapped`` values. |
| Improved | Planning | Improved scheduling performance by using bulk insert, reducing processing time when creating **Manufacturing Orders** from **Sales Orders**. |
| Improved | Manufacturing Order | Improved orderless production processing to reduce locking and better support transaction/post-transaction notification logic. |
| Improved | Manufacturing Order | Improved transaction handling for **Manufacturing Orders** to reduce locks and deadlocks during journal entry creation, cost updates, time booking cost updates, and dynamic receipt costing. |
| Fixed | AE Analytics | Users with read-only access can no longer delete **Analytics** variants, improving permission control and preventing accidental changes. |
| Fixed | AE Administration Panel | Fixed trace level configuration so selected telemetry settings are correctly applied and logs are created as expected. |
| Fixed | AE WebClient | Added required **SignalR** configuration support for **CompuTec WebClient** communication. |
| Fixed | AE Core | Fixed ``groupby`` support for **OData** endpoints, allowing grouped data queries to work correctly. |
| Fixed | AE Architecture | Fixed refresh token re-authentication for **API Gateway** and **Service Layer** when **OIDC** is enabled, preventing users from losing selections after token refresh. |
| Fixed | AE Core | Fixed progress bar task handling so repeated requests no longer fail because of missing task IDs. |
| Fixed | AE Core | Fixed company plugin validation so companies can be validated without errors. |
| Fixed | AE Analytics | Fixed CSV and Excel export so downloaded files use the correct format and open correctly. |
| Fixed | AE Launchpad | Fixed an **OIDC** logout issue where users could not log in to **CompuTec AppEngine Launchpad** after logging out from **Administration Panel**. |
| Fixed | AE Analytics | Fixed an error when saving changes for an existing Analytics variant. |
| Fixed | AE Configuration | Fixed telemetry profile assignment on the **CompuTec AppEngine** server details page. |
| Fixed | Price Management | Fixed price export so Excel files include all expected rows, currency values, and complete price data. |
| Fixed | AE Administration Panel, AE Configuration | Fixed validation and CORS configuration issues, including support for empty values where allowed. |
| Fixed | AE Analytics | Fixed **Generate DateParts** so generated date parts correctly appear in reports. |
| Fixed | SAP UI5 | Fixed incorrect ``timestamp`` display in **KSeF Output Invoice Details**. |
| Fixed | WebUpApp | Fixed **B1SiteUser** login handling so incorrect credentials no longer require restarting server tools. |
| Fixed | AE Common Library | Fixed custom validation triggering so validation events fire correctly. |
| Fixed | Common Functions | Corrected spelling in the **Gantt** installation pop-up. |
| Fixed | Core | Fixed incorrect ``WebClientEnabled`` naming in **SLD Server** configuration. |
| Fixed | Bill of Materials | Fixed warehouse selection in BOM definitions so valid warehouse codes are accepted correctly. |
| Fixed | WMS Server | Fixed ``Cannot add row`` errors in **Pick and Pack** scenarios. |
| Fixed | AE WebClient | Fixed an issue where **CompuTec WebClient Start** could not be opened because the **SAP UI5** component failed to load. **Important**: In some environments, company reinitialization may be required after the update to apply the fix correctly. [Read more](/docs/appengine/other/troubleshooting) |

## CompuTec AppEngine 3.2603.1

**Release Date: 31 March 2026**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improved | AE Analytics | You can now edit predefined sources in **Debug** mode, giving developers more flexibility when testing and adjusting reports. |
| Fixed | AE Analytics | Fixed an issue with **Form Definitions** without **Parameters**, preventing incorrect URLs and errors in production environments. |
| Fixed | AE Core | Fixed an issue where Time-based filtering (**TimeSpan**) did not work correctly, ensuring accurate data filtering. |
| Improved | AE Core | Improved variant installation process, ensuring correct structure and preventing issues with parent-child relationships. |
| Improved | AE Core | Added support for nullable data types in **Query Manager**, improving stability when working with incomplete or optional data. |
| Fixed | AE Core | Fixed an issue where failed plugin installations left incomplete folders, which could prevent **CompuTec AppEngine** from starting. System now cleans up properly after failed installations. |
| Fixed | AE Analytics | Users with read-only access can no longer delete variants, improving data security and preventing accidental changes. |
| Fixed | AE Authentication | Fixed an issue where API login using **B1SiteUser** failed with a system error. Authentication now works correctly for all supported users. |
| Improved | AE Background Processing | Improved background job configuration and handling, ensuring more reliable execution and visibility. |
| Improved | AE Administration Panel | Improved initial system setup and SLD registration, preventing endless loading when incorrect credentials are provided. |
| Improved | AE Analytics | Improved column and filter management, making it easier to organize and adjust report layouts. |
| Fixed | AE Analytics | Fixed issues with grouping and sorting in **Source Creator**, ensuring consistent report configuration. |
| Fixed | AE Common | Improved handling of numeric types, ensuring better compatibility across components. |
| Fixed | MRP | Fixed issues with selecting values in filters (e.g., scenario or item code), ensuring correct data selection. |
| Fixed | AE Administration Panel | Removed non-existing background jobs from statistics, improving clarity and accuracy of job monitoring. |
| Fixed | WebUp | Improved validation in **SelectInput** controls, preventing incorrect manual input and ensuring proper selection behavior. |
| New | CLI | Introduced a new **CompuTec AppEngine CLI tool**, allowing administrators to manage companies, plugins, and jobs more efficiently (e.g., activate companies, install plugins, enable jobs). |
| Improved | AE Core | Updated **CompuTec AppEngine icon**, improving visual consistency. |
| Improved | Architecture | Added support for both 5-parameter and 6-parameter versions of **SBO_SP_TransactionNotification**, ensuring compatibility with newer **SAP Business One** versions and smoother installations. |

## CompuTec AppEngine 3.2602.1

**Release Date: 26 February 2026**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| New | AE Analytics | Added **Collections** in **Source Manager**. You can now select predefined data collections (**Table/View**, **Custom**, **Dynamic**) instead of manually defining filters or remembering values. This makes report configuration faster and easier. |
| New | AE Analytics | Introduced enhanced **Drill Down** navigation. You can now move between reports or variants, map filters automatically, and drill deeper into data with full control. |
| New | AE Common Library | Added a new **Weight** input control that connects to physical scales. Users can select weight from a popup (similar to a date picker), reducing manual entry errors. |
| New | MO360 | Added a new **Multiple Material Shortages** report built on **Manufacturing Order** data. This report gives planners a consolidated view of shortages across multiple production orders in one screen, helping them identify risks faster and prioritize actions more efficiently. |
| New | MO360 | Added a new **Material Shortages** report that provides detailed shortage analysis for a single **Item**, including warehouse-level availability and simulation support, allowing planners to evaluate impact before applying changes. |
| Improved | AE Core | Added a search field in **Administration** > **Configuration** > **Companies**, allowing administrators to quickly find databases or companies. |
| Improved | AE Configuration | CompuTec AppEngine now automatically cleans up old installation and DB setup files after upgrades, reducing server disk usage and improving performance. |
| Improved | AE Plugin Generator | Fixed errors in the plugin generator tool, allowing developers to generate plugins reliably without crashes. |
| Improved | AE Core | It is now possible to install multiple variants per source, giving plugin developers more flexibility. |
| Improved | AE Analytics | You can now duplicate existing variants and rename them, making report customization much faster. |
| Improved | AE Analytics | Filters can now be reordered, giving a better control over report layout and usability. |
| Improved | AE Analytics | Column headers automatically adjust to screen size, improving readability. |
| Improved | AE Analytics | Number-based columns (**Amount**, **Price**, **Quantity**, **Percent**) are now right-aligned for better readability. |
| Improved | AE Analytics | Added new **Time and Date** picker in filtering, and improved **Date** picker behavior. |
| Improved | AE Analytics | Improved column positioning, filter behavior, text wrapping, and freeze column functionality for a smoother reporting experience. |
| Fixed | AE Analytics | Fixed issue where hidden columns could appear after duplicating variants. |
| Fixed | AE Analytics | Fixed error when saving changes after preview refresh. |
| Fixed | AE Analytics | Fixed error when updating a variant name. |
| Fixed | AE Analytics | Fixed issue where **Analytics** button was not working in SAP UI windows. |
| Fixed | AE Administration Panel | Manual background jobs are now visible correctly in the statistics view. |
| Fixed | AE Background Processing | CompuTec AppEngine now validates **JobId** during job creation, preventing service crashes after restart. |
| Fixed | AE Installer | Fixed error during CompuTec AppEngine setup when saving configuration changes. |
| Fixed | AE Other | The message ``A new version of AppEngine is available`` now appears only when an update is actually available. |
| Improved | WebUp Manager | Increased timeout handling for slow connections, improving stability when working over slower networks. |
| Fixed | MRP | Fixed issue where **Planning Horizon** dates could shift by one day. |
| Fixed | MRP | Fixed ``Internal error (-2040)`` during MRP scenario execution, ensuring smooth planning runs. |
| Fixed | MRP | **Vendor Lead Time** now correctly displays addresses. |
| Improved | MRP 2.5 | Forecast documents now provide clearer error messages, preserve data after errors, and support proper warehouse, revision, and branch selection. |
| Fixed | Manufacturing Order | Fixed calculation issues when using formulas in **Yield** fields. |
| Fixed | Quality Control | System now correctly checks CompuTec AppEngine job status before triggering QC document creation, preventing missing QC documents. |

## CompuTec AppEngine 3.2601.4

**Release Date: 28 January 2026**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Fixed | Core | Fixed an issue where updating the **ViewVariant** name using API not always save changes. Now the changes to a variant name are saved correctly and no longer revert. |
| Fixed | Common Functions | **Form Settings** now open the correct section when working with batch-managed items, saving time and avoiding confusion. |
| Improved | AE Analytics | Analytics labels were updated to be clearer and easier to understand, improving overall usability. |
| Improved | MOWizard | You can now show, hide, and freeze columns in **Adjustment and Scheduling** screens for easier data review. |
| Improved | PFI | Added a dedicated authorization to restrict import functionality, allowing some users to load samples only. |
| Improved | AE Analytics | Added a **Refresh** button that lets you quickly reload analytics data without reopening the report. |
| Improved | PDC | **Quantity and Time Registration** is easier to configure, with better scanner behavior options and cleaner filters. |
| Fixed | AE Administration Panel | **Background jobs** are now reliable, with correct filters, accurate job status, and up-to-date information. |
| Improved | AE Analytics | You can now turn analytics filters on or off, giving you more control over report behavior. |
| Improved | AE Analytics | Analytics actions can now preview image and PDF results, so you can see files instantly without downloading them. |
| Fixed | AE Configuration | Fixed a HANA configuration error that could block system checks, improving system stability. |
| Improved | AE Analytics | You can now sort reports instantly by clicking column headers. |
| Fixed | AE Analytics | Actions no longer auto-assign supported entities, giving you full control over action setup. |
| Fixed | AE Analytics | Chart settings in variants now save and behave correctly, avoiding repeated reconfiguration. |
| Improved | AE Analytics | Added support for filtering analytics data using the ``CURRENT_USER`` variable. |
| Fixed | AE Analytics | You can now freely control aggregation settings for numeric fields without forced selections. |
| Fixed | AE Analytics | All numeric field types (**Amount**, **Quantity**, **Percent**, etc.) now work correctly in analytics sources. |
| Fixed | AE Configuration | Fixed an issue where refreshing the **Plugin Store** page resulted in a white screen and required re-login. |
| Changed | AE Launchpad | Fixed issues where new features or updates weren't visible immediately after Computec AppEngine or plugin update. Changes now refresh automatically, so you no longer need to clear your browser's cache. |
| Improved | AE Analytics | Redesigned the analytics reports list and added **Description**, **Created Date**, and **Updated Date** columns. |
| Improved | AE Analytics, CTLabel | **Printing actions** now use clearer names and descriptions, so it’s easier to choose the right action. |
| Improved | AE Analytics | **Date filters*** now support both date and time, enabling more precise reporting. |
| Fixed | AE Analytics | Translations from plugins are now handled correctly in analytics actions, improving multi-language support. |
| Improved | AE Analytics | A new **Source Plugin** column helps you quickly see where each action originates. |
| Improved | AE Analytics | Added support for filtering by the ``CURRENT_DATE`` variable in **Source Manager**. |
| Fixed | BT360 | Returning from **Trace Analysis** now refreshes the list automatically, so you always see current data. |
| Fixed | AE Analytics | Fixed an issue where the CompuTec AppEngine logo button did not work correctly in form mode. |
| Improved | AE Analytics | Improved drill-down navigation, including better filter mapping, variant handling, and navigation behavior. |
| Improved | AE Analytics | Variants can now be displayed as a list, making it easier to compare and select views. |
| Fixed | AE Core | When activating a company, clear error messages are now shown if database credentials are incorrect. |
| Fixed | AE Core | Fixed an issue preventing deletion of companies that were active but no longer available in configuration. |
| Improved | AE Analytics | Filters now suggest values based on available data, helping you build reports faster and more accurately. |
| Fixed | AE Analytics | The **Back** button in **Analytics** now returns you to the previous screen, instead of sending you to **Computec AppEngine Launchpad**. |
| Fixed | AE Core | Fixed a login issue that could prevent users from signing in during high system activity. |
| Fixed | AE Analytics | Saving a **View** now correctly stores all related settings, including variants and drill-downs. |
| Improved | AE Analytics | You can now reorder filters, making complex reports easier to use. |
| Fixed | AE Administration Panel | Fixed an error during system discovery, improving overall platform reliability. |
| Fixed | AE Analytics | Fixed an error preventing variant name updates from being saved correctly. |

## CompuTec AppEngine 3.2601.3

**Release Date: 21 January 2026**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Fixed | AE Analytics | Fixed an issue where analytics content originating from SAP Business One did not switch to the user’s selected language. |
| Fixed | AE UAA | Fixed an authentication issue affecting CompuTec AppEngine plugins accessed from the SAP Business One Web Client. The CompuTec WebUp browser extension now opens consistently without authentication errors. |

## CompuTec AppEngine 3.2601.2

**Release Date: 19 January 2026**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improved | AE Analytics | Analytics now correctly use the language defined in the SAP Business One Web Client. Previously, the browser language was used instead, which caused inconsistent localization. |
| Fixed | AE Analytics | Translation IDs provided by plugins are now correctly handled in Analytics actions. Previously, some translations were not resolved properly, resulting in incorrect or missing labels. |
| Fixed | AE Analytics, AE Core | Updating a plugin with variants no longer fails when the variant source file does not contain a GUID. The system now correctly updates the existing variant instead of attempting to create a duplicate. |
| Fixed | AE Installer | CompuTec AppEngine now starts correctly even when more than one CompuTec AppEngine menu is defined in a plugin. Previously, this configuration could prevent the system from starting. |
| Fixed | Common functions | Company activation in CompuTec AppEngine no longer fails with the error `Ref count for this object is higher than 0`. Activation now completes successfully without errors. |
| Fixed | Common functions | A post transaction notification error caused by null values is no longer reported in monitoring tools. Proper null handling has been implemented to prevent unnecessary exceptions. |
| Fixed | AE UAA | Redirecting to `backUrl=uaa#authenticated` after authentication now works as expected. Users are correctly redirected to the login page instead of the launchpad. |

## CompuTec AppEngine 3.2601.1

**Release Date: 8 January 2026**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improved | AE Core | CompuTec AppEngine now checks the installed version correctly. You'll only see a `New version is available` message when a newer version is available, eliminating unnecessary alerts. |
| Improved | .netCore | Document series determination has been improved to correctly respect the posting date and posting period. You can now select and use series from previous years, for example, from 2024, without problems. |
| Fixed | AE Analytics, AE Core | Analytics screens now open without errors. Previously, some users seen an unexpected system error `NullReferenceException` that blocked access. |
| Fixed | AE UAA | After logging out of the **Administration Panel** and returning to the **Launchpad**, the **Login using SAP** option is now shown as expected. |
| Fixed | AE Analytics | Refreshing the preview no longer causes configuration settings to disappear. Now, your setup remains intact after a refresh. |

## CompuTec AppEngine 3.2512.1

**Release Date - 18 December 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | AE Analytics | Cannot open a new view after activating the Date Parts feature. |
| Bug | AE Core | Cannot load unmanaged native library when this one is referenced by the plugin. |
| Bug | AE Plugin Generator | Filtering does not work when a fully annotated enum is provided. |
| Bug | .netCore | In 2025, the system does not allow using 2024 series with a period indicator. |
| Bug | Manufacturing Order | Issues with scrap and coproduct in Orderless Production. |
| Bug | Formulas | Result/quantity is not recalculated automatically and only updates when the header quantity is changed. |
| Bug | .netCore | Error occurs while creating Pick Receipt. |
| Bug | Routings | Invalid records exist in the @CT_PF_RTG3 and @CT_PF_BOM16 tables. |
| Bug | Core | GetDataFromDbDataSource causes System.InvalidCastException: invalid cast from System.String to System.Nullable. |
| Bug | Bill of Materials, Common Functions | Issues occur when using Show History in the Production Process, preventing proper display of historical data. |
| Bug | Core | Error in UDF initialization while retrieving valid values for linked table UDF U_MOR_LT |
| Bug | AE Common Library | Error occurs in View Variant when ui.table.Column includes a label property. |
| Bug | AE Analytics | Defining a Custom Collection does not work. |
| Bug | .netCore | Stale configuration entries in the JSON configuration file prevent AppEngine from starting the service or cause it to re-run configuration. |
| Bug | AE Administration Panel | SAP user is unexpectedly prompted to be selected or added during the process. |
| Bug | AE Administration | Company activation authentication error message is unclear and should clearly indicate whether Manager or B1SiteUser credentials are required. |
| Bug | AE UAA | Company Select does not work correctly when a large number of companies are available. |
| Bug | AE Administration Panel | When loading a plugin, the message “Some plugin failed to load” is displayed initially even though the plugin loads correctly afterward. |
| Bug | MRP | In MRP Planning Horizon, entering a start or end date and leaving the field causes the system to replace it with an invalid -1 date. |
| Bug | AE Analytics | Data export to Excel and CSV does not work in AE Analytics. |
| Bug | WebUpManager | Two properties of the ChooseFromList control type are not translated: `WebClientControl_Property_multiSelection` and `WebClientControl_Property_showLinkButton` |
| Bug | AE Analytics | Problem with adding authorization to variant. |
| Bug | PFI | PFI is empty with no errors displayed. |
| Bug | AE Core | Action refresh does not work. |
| Bug | AE OData | BarFilter does not correctly serialize the EnumType filter property. |
| Bug | AE Analytics | Empty filter does not work. |

## CompuTec AppEngine 3.2511.1

**Release Date - 26 November 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | Infrastructure | AppEngine supports SAP HANA version SPS 08 (Service Pack Stack 08) as of this release. |
| Bug | AE Core | The PFI menu is not visible when logging in again with a different user. |
| Bug | AE Administration | CompuTec AppEngine prompts to download the .rc version even when the official version is already installed. |
| Bug | WebUpClient | Deactivate Action exhibits unexpected or inconsistent behavior. |
| Bug | WebUpManager | In CompuTec WebUp, the view version always remains at 1.0.0.10 and does not update. |
| Bug | AE Core | In Core, the Fake Schema Provider does not work for auto-increment objects, preventing proper testing. |
| Bug | Manufacturing Order | TransNotification fails to block items in Revision Engineering, preventing the creation of Manufacturing Orders |
| Bug | Manufacturing Order | Decimal quantities are not recognized correctly. |
| Bug | Manufacturing Order | The DocNum is incorrect on multi-level Manufacturing Orders created from the Scheduling Board. |
| Bug | Manufacturing Order | In Goods Receipt, an “Object reference” error occurs when there are set restrictions for Bin Location. |
| Bug | AE Architecture | The header is not frozen, making it difficult to identify the meaning of each column. |
| Bug | .netCore , AE Architecture | Swagger displays incorrect information when multiple objects or endpoints have the same name. |
| Bug | MRP | Documents are not created from the grouping document. |
| Bug | AE UAA | On the Login Page, when OIDC is disabled, the username and password input fields are not visible. |
| Bug | WebUpClient | Switching to Preview Mode triggers the error: “Initialization of WebUp Client timed out. Please make sure it is installed in the browser.” |
| Bug | WebUpManager | UDFs are missing when the corresponding field in parameters.DataModel is empty. |
| Bug | WebUp | “Uncaught (in promise) Error: Failed to fetch Variables.” |
| Bug | AE Plugins | Updating “DaysBeforeExpiry” triggers the error: “The JSON value could not be converted to System.Int32. Path: $.BatchStatusChangeSettings.DaysBeforeExpiry `LineNumber: 0` BytePositionInLine: 122.” |
| Bug | AE Core | The Version class does not correctly handle revision numbers and suffixes. |
| Bug | AE OData | Key and No fields are being selected even when they are not included in the select parameter. |

## CompuTec AppEngine 3.2510.1

**Release Date - 29 October 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improvement | WebUp | WebUp AE Plugin - Saving Modifications in WebUp Manager |
| Improvement | WebUp | Introduced WebClient Control Page with Actions |
| Improvement | AE WebClient | Improved Dialog Handling in SAP Web Client Extension Generator |
| Improvement | WebUp | Improved handling AppEngine Frame Definitions in WebUp Manager |
| Improvement | AE UAA | Company name is missing in the login screen |
| Improvement | AE Core | Enabled logs and traces to be filtered and displayed based on custom instance names in Grafana |
| Improvement | WebUp, WebUpClient, WebUpManager | Added warning message when the Manager extension is used without the corresponding Client extension installed |
| Improvement | WebUp | Added transactions for deleting WebupViews |
| Improvement | .netCore | CompuTec Start Add-on default start mode is set to Automatic in SAP Extension Manager when activating a Company |
| Bug | WebUpManager | Unable to create a View due to issues with enforcing unique name validation |
| Bug | WebUpManager | Unable to save changes when editing a View (e.g., Description) |
| Bug | Common Functions | Show History - unable to open old instances in .NET Core |
| Bug | Common Functions | Crystal Reports are not available for ProcessForce forms - the report icon is disabled |
| Bug | Inventory | WEB API fails to process Pick Receipt Transaction correctly |
| Bug | Installer | Error occurs when installing tables that contain links to other tables being installed within the same process |
| Bug | Bill of Materials | BOM update fails with message "Cannot change document revision code00 for item 2252-0263-001000 is obsolete." |
| Bug | .netCore | Error occurred while installing authorizations |
| Bug | Common Functions | Error occurred during CompuTec ProcessForce Installation |
| Bug | Core | Issue when trying to save auto-increment object with string that contains "'" |
| Bug | AE WebClient | Hidden plugins are not being hidden in AE WebClient |
| Bug | AE Configuration | Validation table horizontal scrollbar is not visible |
| Bug | WMS Plugin | Unable to Add Items to Storage Categories (SC) |
| Bug | WebUp, WebUpManager | Delete WebUp view doesn't work |
| Bug | AE Configuration | After running AppEngine, when a database update occurs, the system redirects in a continuous loop to index.html |
| Bug | PFI | Error “The node count limit of '100' has been exceeded.” occurs during load in PFI |
| Bug | BT360 | Selection and data is not refreshed in BT360 |
| Bug | AE UAA | Username and password data are not retained, causing login failure |
| Bug | AE UAA | Language change does not work |
| Bug | WebUpManager | Activation does not  work on PurchaseOrder |
| Bug | WebUpManager | On first login to AppEngine from WebUp Manager, `IS_WEB_UP_ACTIVE` check fails |
| Bug | AE Plugins | Error message occurred: “The JSON value could not be converted to CompuTec.ProcessForce.API.Enumerators.BatchStatus” occurs when updating batch status through Batch Status Changer |
| Bug | AE Administration Panel | Login screen freezes when a 404 error is received, preventing user interaction or retry |
| Bug | WebUpClient | Disabled action is applied on preview mode |
| Bug | WebUp | Both "Add" and "Update" events are triggered when updating a document instead of only the "Update" event. |
| Bug | WebUp | Error message occurred: Fix TypeError: this._connect is not a function and “Extension context invalidated” |
| Bug | Inventory | Inventory Data Mismatch for Certain Items |

## CompuTec AppEngine 3.2509.2

**Release Date - 24 September 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | API | Error on new BOM creation: "Item Code VP340M1AluSan and Revision Code 4561 for sequence 0 not found in FinalGood tab." |
| Bug | Bill of Materials | Error during BOM synchronization: "Invalid column name: BOM0.U_PFDBVersion: line 7 col 4 (at pos 124) - CompuTec.Core2.DI.Database.SQLQueryException." |

## CompuTec AppEngine 3.2509.1

**Release Date - 22 September 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improvement | WebAPI | Display proper error message when logging in through Web Methods. |
| Improvement | UI | Pick Receipt / Pick Order - UDF linked to table is not displayed as a combo box. |
| Improvement | AE Common Library | Add options to MessageHelper exception method. |
| Improvement | AE Core | Display "CompanyId" under Companies' details. |
| Bug | MRP | Create Documents – grouped documents (new logic) not working. |
| Bug | PFI | AppEngine PFI Template lacks necessary context for deletion. |
| Bug | Core | Login does not work after session expiration. |
| Bug | AE Core | Remove requirement for UDFItems property in UDO Models. |
| Bug | AE Analytics | Update Data Source not working. |
| Bug | Manufacturing Order | Pick Order and Pick Receipt view from MO not working correctly. |
| Bug | .netCore, Manufacturing Order | System throws error in Orderless Production. |
| Bug | AppEngine | Patching BOM routing operation relations and input/output gives an error. |
| Bug | AE Core | Dialog always displays Cozy density class. |
| Bug | MO360 | Analytics view is not saved in MO360. |
| Bug | BT360 | MOR does not appear in Batch Overview. |
| Bug | AE Configuration | Open Data Reader error: "There is already an open DataReader associated with this connection which must be closed first." |
| Bug | AE Plugins | Unable to download plugins pack. |
| Bug | AE WebClient | Authentication for opening AE plugin from web client does not work on version 2505. |
| Bug | MCP | MCP server does not properly execute the patch and POST request with the WithDefault attribute. |
| Bug | AE Core | Issue with token validation and system reconnection. |

## CompuTec AppEngine 3.2508.1

**Release Date - 04 August 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improvement | AE Core | Changed severity of the error from Fatal to Error: Cached collection disabled. |
| Improvement | MOWizard | Enabled support for Form Settings and Column Freeze in Adjustment and Scheduling |
| Bug | .netCore | Generated enum doesn't have EnumType Annotation in Core. |
| Improvement | .netCore , AE Architecture | Added ability to define database setup configurations for the CompuTec AppEngine Plugin type |
| Improvement | AE Core, AE DevelopmentMode | Defined a schema for plugin manifests |
| Bug | AE Core | Post on auto-increment  object doesn't return @@identity |
| Bug | .netCore , AE Plugins | Issue occurred while activating the company and installing plugins. |
| Bug | .netCore | AE service fails to start after installing a lower version of PF UI and API. |
| Bug | Performance | PATCH call to Item details takes longer to throw an error message. |
| Bug | .netCore, Bill of Materials | System allows successful BOM update even when Routing '0001' does not exist in the routing object. |
| Bug | Core | Adding an int? (nullable integer) field to an AutoIncrementObject fails. |
| Bug | Resources | Bin location disappears from the receipt warehouse after refresh and is incorrectly reassigned to the issue warehouse. |
| Bug | Core | Bulk update operation fails with error: "unique constraint violation for table" |
| Bug | AE Core | Installed plugins has a list of all the plugins installed over a period of time. |
| Improvement | AE WebClient | Added `webClientExtension` support to the plugin. |
| Bug | AE Plugins | Plugin Version tab displays duplicate entries. |
| Bug | AE Configuration, AE Plugins | Border selection in Plugins Store is not working correctly. |
| Improvement | AE Configuration | Admin Configuration Menu – After selecting a section, the system now automatically selects and displays the default subsection. |
| Bug | .netCore | Login error message is incorrect — displays "Incorrect Username or Password" |
| Bug | MOWizard | Date filters are not functioning in Scheduling. |
| Bug | PriceManagement | Price Management Plugin does not display all missing currencies. |
| Bug | Installer | CompuTec ProcessForce.Gantt installation fails due to improper handling of newline characters in the error message. |
| Bug | .netCore | Unable to synchronize Manufacturing Order that has not been added; `DocEntry=`. DocEntry is missing or undefined. |
| Bug | Manufacturing Order | When opening a Manufacturing Order (MOR) and selecting a BOM, the system throws an error:`CompuTec.Core2.UI.Notify.StatusBarMessageNotificationService. Calculating a Formula for U_ItemYield() failed with error: The input string '#ERR: Name' was not in a correct format`.... |
| Bug | Manufacturing Order | MOR - Transfer Components action fails with "No matching records found" error. |
| Improvement | Synchronization | Sales Order (SO) details are not synced with the Work Order (WO); the SO field remains empty in the generated Production Order. |
| Bug | Resources | Bin location disappears from the receipt warehouse after refresh and incorrectly appears in the issue warehouse. |

## CompuTec AppEngine 3.2506.1

**Release Date - 9 June 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | Common Functions | Issues encountered when using the "Support" user to perform actions in CompuTec ProcessForce |
| Bug | Manufacturing Order | Error "Cannot update. Empty formula in Items." occurs during PFI import |
| Bug | Common Functions | Selection combo in UDF is not working. User is not able to select any values |
| Bug | WebAPI | Issues with item details PATCH call - missing or unclear error message |
| Bug | CompuTec AppEngine WebClient | Issue occurs in CompuTec PDC when OIDC is disabled |
| Bug | CompuTec AppEngine Core | Delete option next to server is not functional |
| Bug | CompuTec AppEngine Core | Issues with plugin upgrade in CompuTec AppEngine - no error is displayed in the UI despite failure |
| Bug | WebAPI | Incorrect error message during API calls – receiving 500 response with "Object reference not set to an instance of an object." |
| Bug | CompuTec AppEngine Core | Incorrect order of deactivating and deleting plugins for MRP |
| Bug | CompuTec AppEngine WebClient | SAP OIDC entry is missing under "Required CSP Entries for WebClient" |
| Bug | CompuTec AppEngine Installer | Setup fails when external address is not accessible from the CompuTec AppEngine server itself |
| Bug | MRP | Due Date Filter in Order Recommendation is not functioning; Error Message: "this. DueDateForm.setHours is not a function." |
| Improvement | CompuTec WMS Plugin | Enable matching of Storage Category to the corresponding rule for better accuracy and control |

## CompuTec AppEngine 3.2505.1

**Release Date - 19 May 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | PFI | Missing Translation of addDefaultLinesLabel in PFI |
| Bug | Administration Panel | Latest Build not visible in Download Tab |
| Bug | MRP | Multiple Revisions in Order Recommendation |
| Bug | Administration Panel, CompuTec AppEngine Installer | Administrator Panel was appearing empty in version CompuTec.AppEngine.3.2505.1-rc-01 |
| Improvement | .netCore | Enable OData key segmentation support |
| Bug | CompuTec AppEngine Administration Panel | The “Assign to AE” option for the UI plugin has been disabled |
| Bug | CompuTec AppEngine Common library | Revisions on the Items list are not visually distinguished: SC |
| Bug | CompuTec AppEngine Administration Panel | Unable to remove company in CompuTec AppEngine |
| Bug | CompuTec AppEngine DevelopmentMode | CompuTec AppEngine fails to start if the plugin manifest is missing required fields |
| Bug | CompuTec AppEngine Core | In SAP 2502 HF1 Cloud, no entries are visible in transaction USR3 |
| Improvement | .netCore | Compute.Start service is now set to start automatically upon Company Activation |
