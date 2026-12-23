---
sidebar_position: 3
---

# CompuTec ProcessForce Plugin

Here you can find the release notes for **CompuTec ProcessForce Plugin**, highlighting new features, improvements, and bug fixes.

## CompuTec ProcessForce 3.2612.3

**Release Date: 17 December 2026**

**Requirements**: CompuTec AppEngine 3.2610.3 or later

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Plant Maintenance – Downtime Reasons | **You can now mark downtime reasons as service reasons** by selecting a **PM Problem Code** (a Closing Code of type Problem). Downtime reasons without a **PM Problem Code** continue to work as before. |
| Added | Plant Maintenance – Breakdown Maintenance Orders | **You can now create Breakdown Maintenance Orders directly from downtimes.** When you save a downtime with a service reason for a resource that has a Maintainable Item, CompuTec ProcessForce automatically creates a Breakdown Maintenance Order. This works in SAP Business One, CompuTec PDC, the CompuTec ProcessForce API, and OData. You can also create an order manually by right-clicking the downtime form and selecting **Create Maintenance Order** in the context menu. |
| Added | Plant Maintenance – Tracking and Reporting | Each Maintenance Order shows the downtime it was created for, and the downtime form lists all linked Maintenance Orders. A new reporting view shows service downtimes and their associated Maintenance Orders, including downtimes for which an expected order was not created. <!-- TODO: verify the name of the new reporting view and where users find it --> |
| Improved | Manufacturing Order Costs | Two new authorizations let you hide costs from users who should not view them. They cover item, coproduct, and scrap costs on Manufacturing Orders, and costs in **Batch Master Data**. **Important:** After the update, users without these authorizations can no longer view costs. Grant the authorizations to everyone who needs to work with costs. |
| Improved | Manufacturing Orders | When you add a Manufacturing Order, you can select the product by item description as well as by item code. |
| Improved | PDC – Resource Attachments | CompuTec PDC can now display attachments from resources. You can configure this in **PDC Settings**. <!-- TODO: verify the names of the new options in PDC Settings --> |
| Improved | Formulas | Fewer Bill of Materials and Manufacturing Order formulas need to be rewritten when you upgrade from CompuTec ProcessForce 10.0 to 3.x. CompuTec ProcessForce now supports more of the 10.0 formula syntax. Batch formulas also recognize `U_Result` regardless of capitalization. **Important:** The formula changes require CompuTec AppEngine 3.2612.3 or later. |
| Improved | Planning Panel | You can now search for orders in the planning panel using additional columns, including paints, varnishes, and tools such as dies and punches. |
| Improved | Translations | Removed duplicate translations from forms, lists, and the mobile interface and corrected message texts. |
| Fixed | MRP – Recommendations | **MRP now calculates recommended purchase quantities more accurately.** It no longer adds quantities from earlier demands to subsequent demands. It also respects the minimum order quantity and excludes demand already covered by an existing Purchase Order. Remaining warehouse stock is allocated to a demand only once and deducted from the recommended purchase quantity. |
| Fixed | MRP – Item Revisions | An item revision with an unsuitable status, such as Obsolete, no longer prevents MRP from generating recommendations for other items. The log now identifies the affected revision. |
| Fixed | MRP 2.5 – Results | MRP 2.5 results now display the correct supply quantity. |
| Fixed | Multi-Level Manufacturing Orders | Manufacturing Orders that MRP 2.5 creates for multi-level products are now linked to their parent and child orders at every level. The **Scheduling Board** shows existing child orders created by MRP 2.5, no longer proposes child orders for closed parent orders, and keeps child order dates when you change the scheduling direction. |
| Fixed | Pick Orders and Pick Receipts | **Finishing or closing a Manufacturing Order no longer removes issued items from its open Pick Orders and Pick Receipts.** The upgrade automatically restores previously removed items. |
| Fixed | Manufacturing Orders | When you clear the routing on a Manufacturing Order, its operations and resources are now removed too, so you can save the order. <!-- Edited after developer review: removed the Sequence contains no elements sentence – PFDEV-11795 shipped in 3.2601.1; in this release it appears only in the PFDEV-12450 commit, which fixes the regression it caused --> |
| Fixed | Manufacturing Order Dates | Changing the Manufacturing Order **Start Date** no longer changes the corresponding SAP Production Order **Due Date**. |
| Fixed | Closing Periods | Documents created from Manufacturing Orders now respect closing-period posting authorizations. Users without the required authorization can no longer post these documents in a closing period. |
| Fixed | API and OData | Through the CompuTec ProcessForce API and OData, you can no longer set an automatic **Issue Type** for batch-managed or serial-managed coproducts and scrap. |
| Fixed | Batch Templates on SAP HANA | **Batch Template** now shows the current counter values, even after other users have generated batches. |
| Fixed | QC Tests and Complaints | Linking batches to an open QC Test now updates their status, so a batch under inspection is set to **Not Accessible**. **NCMR**, **Batch Details**, and **Batch Traceability** show and open the correct Complaint for a QC Test. New Complaints get the **Created** status by default, and dates are filled in when the status changes. QC Tests created manually from a Complaint are no longer marked **Auto Create**. |
| Fixed | Resource Costing | Resource Costing no longer keeps duplicate cost lines for the same time type, which caused roll-up errors. To remove existing duplicates, run **Restore Resource Costing**. |
| Fixed | Bill of Materials – Printing | You can print Bill of Materials layouts through the SAP API Gateway, including from the SAP Business One Web Client and CompuTec AppEngine. |
| Fixed | Bill of Materials | When you add items to a Bill of Materials, CompuTec ProcessForce recognizes recently created warehouses. You no longer need to restart SAP Business One. **Important:** This fix requires CompuTec AppEngine 3.2612.3 or later. <!-- Edited after developer review: not reviewed by developers; the fix is in AE Core, so added the CompuTec AppEngine 3.2612.3 requirement --> |
| Fixed | Gantt Chart | Closing the Gantt chart before it finishes loading no longer causes errors or restarts the CompuTec ProcessForce plugin. |
| Fixed | Quantity Time Booking | **Find** now works with the **Enter** key and loads data when you enter a Manufacturing Order number. |
| Fixed | Search Lists | The **Scrap Reasons**, **Rework Reasons**, and **Downtime Reasons** search lists now show the reason code. The titles of the **Scrap Reasons** and **Rework Reasons** lists are now translated correctly. |

## CompuTec ProcessForce 3.2612.1

**Release Date: 3 December 2026**

**Requirements**: CompuTec AppEngine 3.2610.3 or later

:::warning[Action required when upgrading from a version earlier than 3.2608.2]

Starting with **CompuTec ProcessForce 3.2608.2**, **Batch Templates** use database sequences to generate batch numbers. **Before upgrading**, update any scheduled SQL jobs or integrations that reset **Batch Template** counters.

- **Scheduled SQL jobs**: The `U_Counter` and `U_SuppCounter` columns were removed from `@CT_PF_OBTM`. Jobs that reference them will fail after the upgrade. Use the command for the counter you want to reset:
  - **Batch counter**: `ALTER SEQUENCE CT_PF_BTMC_<DocEntry> RESTART WITH <value>`
  - **Supplier counter**: `ALTER SEQUENCE CT_PF_BTMS_<DocEntry> RESTART WITH <value>`
- **Integrations**: Use `UpdateCounterSequence` in place of `IBatchTemplate.U_Counter` and `UpdateSuppCounterSequence` in place of `IBatchTemplate.U_SuppCounter`.

Use the same version of the **CompuTec ProcessForce AppEngine** plugin and the **CompuTec ProcessForce API**.

:::

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Quality Control for Pick Orders | **You can now create QC Tests automatically for Pick Orders based on Manufacturing Orders.** For example, you can test a semi-finished item before it’s consumed in production. Select **Pick Order** as the transaction in the Test Protocol. From a Pick Order line, you can also create a QC Test or pool, or open an existing one. |
| Added | Receipt Backflush | **You can now calculate backflush quantities from the finished product quantity you receive.** Use the **Receipt Backflush** issue type to calculate goods issues and co-product and scrap receipts for each receipt. The calculation uses the current Manufacturing Order setup and formulas independently of previous transactions. [Read more](/docs/processforce/user-guide/manufacturing/receipt-backflush) |
| Added | Manufacturing Order / Sales Order Selector | Select **Whole Sales Orders (SAP list)** in **Manufacturing Order Sales Order** linking mode in **General Settings** to choose Sales Orders from the standard SAP list. In that list, use **Form Settings** to show any **Sales Order** field, such as **Customer Ref. No.** or user-defined fields (UDFs). This helps you find the right Sales Order faster. |
| Added | Item Details | You can see pictures and groups on the **Safety Data Sheet** tabs: **Classifications**, **Properties**, **Phrases**, **Groups**, and **Texts**. Each tab has an **Image** column, so you can recognize an entry at a glance. Each tab also has read-only **Group Code** and **Group Name** columns, so you can see which group an entry belongs to. |
| Added | BOM Synchronization | **You can trace a synchronized SAP Production Tree back to its ProcessForce BOM.** The tree stores the ProcessForce item code, revision, and BOM code in UDFs. The new **BOM Synchronization Results** form shows failed attempts, how many times synchronization was retried, and whether further attempts are blocked. |
| Improved | Batch Number Generation | **Applies from version 3.2608.2:** **Batch Templates** now use database sequences for their batch and supplier counters, so parallel postings can generate numbers independently. Existing counter values migrate automatically. If a posting fails after taking a number, that number is skipped. To change the next number, select **Reset counter** on the **Batch Template** form. This change applies only to **Batch Templates**. For the steps you must take, see the **Action required** note at the top of these release notes. |
| Improved | Manufacturing Order Priority | You decide how many priority levels your production needs. Set the highest priority in **General Settings** (**Maximum priority for production**, from `1` to `99`; `10` if you leave it empty). The priority lists on the **Manufacturing Order**, **Business Partner**, **Scheduling Board**, and **Gantt Chart** then offer values up to that number. Use more levels when you need to sequence many orders precisely. After the upgrade, the priority lists still offer values from 1 to 10 until you change this setting. |
| Improved | QC Test Setup | Enter an item code on a new QC Test to fill in its Test Protocol automatically when there’s one valid match. If several protocols apply, you can choose one from the list. |
| Improved | Quality Control Test Print Layout | You can compare each measurement with its expected value on the default printout. It shows how many results passed in each group, makes failed results stand out in monochrome, and identifies the test, item, and batch in the footer. The updated layout is available on SAP HANA and Microsoft SQL Server, including for existing companies after upgrade. |
| Improved | NCMR Print Layout | You can see the NCMR and QC Test numbers, the NCMR status and lifecycle dates, and the item and revision on the default printout. Empty sections show placeholders. The updated layout is available on SAP HANA and Microsoft SQL Server, including for existing companies after upgrade. |
| Improved | Additional Batch Details | The **Additional Batch Details Creator** job now creates details for batches generated by documents, such as a Goods Receipt posted through SAP Business One Service Layer. This makes the details available sooner, without waiting for the periodic restore job. |
| Improved | SAP Form Customization | When you hide CompuTec ProcessForce header fields using **Edit Form UI**, those fields stay hidden the next time you open the form. |
| Improved | Production Cost Reporting | The `CT_PF_MOR_Transactions` view now uses the new Inventory Revaluation fields. |
| Fixed | MRP 2.5 Supply and Demand | MRP accounts for existing supply, such as Manufacturing Orders and Purchase Orders, dated after the scenario end date when it also counts the corresponding demand. This prevents duplicate production and purchase recommendations. |
| Fixed | MRP 2.5 Run by Warehouse | You can run a **Run by Warehouse** scenario even when a co-product’s BOM header warehouse is outside the scenario. |
| Fixed | MRP 2.5 Recommendation Dates | **Order Interval** groups recommendations correctly when the scenario considers holidays. MRP also applies internal lead time correctly when calculating production recommendation dates. |
| Fixed | MRP 2.5 Forecasts | You can run MRP with the **Consume Forecast** setting configured for the scenario. New and copied scenarios keep their forecast settings, and the relationship map shows the forecast quantity for the date you select. |
| Fixed | MRP 2.5 Results | When you plan for specific item revisions, the item total includes only the revisions selected for the scenario. |
| Fixed | Shortage Report | The **Shortage Report** no longer shows false shortages. It now counts available stock from batches and serial numbers that have no assigned revision. Items are not shown as short when that stock is available. |
| Fixed | Production Receipts | **You can post production receipts without the intermittent Time Booking Journal Entry numbering-series error.** This applies to automatic receipts and **Pick Receipts** posted through the **CompuTec AppEngine API**. Batches created through API-posted **Pick Receipts** also get their default batch and QC statuses from **Item Details**, **Item Group**, or **General Settings**, as they do in the plugin. |
| Fixed | Manufacturing Order Scheduling | You can schedule several Manufacturing Orders together without a frozen resource line on a finished operation blocking the resource for other orders. CompuTec ProcessForce also prompts you to reschedule released orders when needed and requires a schedule before you can post production receipt time bookings. |
| Fixed | Manufacturing Order Recommended Dates | You can sync the **Recommended End Date** with a changed **Required Date** while keeping the **Recommended Start Date**. |
| Fixed | Employee Time Recording | When you close a machine task with team work synchronization, labor and employee time entries show the correct end times and durations. |
| Fixed | Manufacturing Order Operations | You can use **Add Row** on the **Operations** tab to add an operation to a Manufacturing Order. |
| Fixed | BOM and Manufacturing Order Sequences | **You no longer break formulas by accident when you reuse a sequence number.** If another line already uses the number you enter, CompuTec ProcessForce shows a message and restores the line's previous number. Formulas that refer to sequence numbers stay on the correct line. If formulas were already rewritten before the upgrade, you must correct them manually. |
| Fixed | Linking Sales Orders to Manufacturing Orders | You can link only the Sales Order lines you need, even when the same item appears on several lines. Enter a **Sales Order number** to select that order directly, or use **Ctrl+click** or **Shift+click** to select multiple orders. |
| Fixed | Data Selectors | A selector that uses one record lets you select only one row, so you can see exactly which record will be used. |
| Fixed | QC Tests and Complaints | **You can move between QC Tests and Complaints more easily.** You can now create a **Complaint from a QC Test** even when the test has no revision code. When you add a Complaint from a QC Test, its number appears in **Complaint No.** on the test, so you can see which Complaint belongs to which test. When you create a QC Test from a Complaint, the form opens in **Add** mode and shows the property, resource, and item names. You can save the test right away. The **Supplier Score Card** form also opens in **Add** mode. |
| Fixed | QC Test Properties | You can open **Business Partner Relations** from the **Properties** and **Item Properties** tabs. Property rows also keep their status colors when you insert a row between them. |
| Fixed | Item Details | Changing a line flag or a **Valid From** or **Valid To** date on the **Classifications**, **Groups**, **Phrases**, or **Texts** tab refreshes the line's **Update Date**. |
| Fixed | Routing API and OData | You can activate or deactivate a routing from your integrations. Set the routing's **Active** status through the **CompuTec ProcessForce API** and **OData**, including from **PFI**. New routings are active by default, so you don't need to activate them first. |
| Fixed | Meter Reading API and OData | You can retrieve an individual Meter Reading through the CompuTec AppEngine API or OData even when it contains inheritance lines. |
| Fixed | Batch Cost Comparison | You can open **Display Costed BOM** from **Compare Batch Cost**. The view also loads faster. |
| Fixed | MOR Transactions on SAP HANA | You can query `CT_PF_MOR_Transactions` and run the **MOR Transactions** analytics report without the `invalid number` error. |
| Fixed | Pick Receipt Print Layout on SAP HANA | You can print the default Pick Receipt layout through the SAP API Gateway without a database login prompt. The printout includes the Manufacturing Order, batch, expiry date, and issued quantity. |
| Fixed | BOM Print Layout on Microsoft SQL Server | You can print the default Bill of Materials layout on Microsoft SQL Server. The layout no longer references the removed inventory unit-of-measure field. |
| Fixed | BOM Synchronization | The recurring job skips unchanged BOMs, including BOMs that would otherwise be synchronized again solely because they contain zero-quantity lines. This reduces unnecessary change-history entries and approval requests. **Note**: The first run of **Restore BOMs** or the recurring BOM synchronization job after upgrading may synchronize many BOMs again to populate the new ProcessForce reference fields on SAP Production Trees. |
| Fixed | Ingredient Roll-Up | If an ingredient quantity is zero or negative, roll-up shows a validation error so you can correct the quantity and rerun the calculation. |

## CompuTec ProcessForce 3.2611.1

**Release Date: 12 November 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Costed BOM Snapshots | **Cost Roll-Up and Cost Rollover now create versioned Costed BOM Snapshots**, which Manufacturing Orders use as the basis for their planned and standard costs. This allows users to retain historical BOM cost information and analyze manufacturing costs against the corresponding snapshot. |
| Added | Costed BOM Snapshots – Analytics | **Four new Analytics reports are available:** **Costed BOM Snapshots**, **Costed BOM Tree**, **Costed BOM Snapshot for MOR**, and **Costed BOM Snapshot vs MOR**. Users can also open the comparison report directly from the Manufacturing Order form using the right-click context menu. |
| Added | Cost Roll-Up / Cost Rollover | Cost Roll-Up and Cost Rollover can now be executed through the AppEngine API. Settings are validated before execution, and clear error messages explain why an operation cannot be started. |
| Added | Manufacturing Orders | The Manufacturing Order form now includes an **Add and View** option, allowing users to open the newly created Manufacturing Order immediately instead of opening a new empty form. |
| Added | MRP 2.5 | MRP calculations now take tolerance days into account. |
| Improved | Manufacturing Orders – Sales Order Linking | You can pick Sales Orders from the standard SAP list when you link them to a Manufacturing Order. In **General Settings**, select **Whole Sales Orders (SAP list)** in **Manufacturing Order Sales Order** linking mode. In the list, use **Form Settings** to show any **Sales Order** field, such as **Customer Ref. No.** or your own user-defined fields (UDFs). This helps you find the right Sales Order faster. |
| Improved | Manufacturing Orders – Performance | **Saving large Manufacturing Orders is now significantly faster**, especially when changing header information such as **Remarks**. Unchanged lines in the linked Production Order are no longer recreated, reducing unnecessary inventory and change log entries. Manufacturing Order saves have also been optimized on both Microsoft SQL Server and SAP HANA to prevent performance degradation as user login history grows. |
| Improved | Forecasts – MRP 2.5 | **Saving large forecasts is now significantly faster**, as only modified rows are saved. Existing forecast data is migrated automatically during the upgrade, with improved migration performance and progress information. Individual forecast row changes are no longer recorded in the change log. |
| Improved | Production Order Synchronization | Creating SAP Business One Production Orders from Manufacturing Orders now works even when the corresponding SAP Bill of Materials contains inactive items. |
| Improved | Document Navigation | A link arrow is now available next to the Manufacturing Order number on Goods Receipt, Goods Issue, Sales Order, and Inventory Transfer documents, providing direct access to the related Manufacturing Order. |
| Improved | Pick Receipt | When entering a batch number manually in the batch setup window, the remaining quantity to receive is now filled in automatically. |
| Improved | Bill of Materials / Manufacturing Orders | Revision information in the document header now displays both the revision code and description, making it easier to identify the selected revision. |
| Fixed | Gantt Chart | Changing the time in the date and time editor on the **Manufacturing Orders** tab of the Gantt chart no longer causes SAP Business One to crash. |
| Fixed | Scheduling Board | **Scheduling Manufacturing Orders with frozen resources now handles invalid operation durations correctly.** Orders with invalid durations are reported as failed instead of being saved with incorrect values. The Scheduling Board displays an error when an order cannot be saved, and previously stored invalid operation times are cleared. |
| Fixed | Manufacturing Orders – Scheduling | Rescheduling a Manufacturing Order no longer fails with the `invalid dates at Manufacturing Order resource` error when a finished operation has no registered quantity. |
| Fixed | Manufacturing Orders / Operation Time Recording | Improved the reliability of operations executed through AppEngine, reducing SQL timeouts and concurrent update conflicts when recording operation times or updating Manufacturing Orders. |
| Fixed | Pick Receipt – API | Posting a Pick Receipt through the API no longer returns an HTTP 500 error after the receipt documents have already been created if the subsequent Production Order synchronization fails. |
| Fixed | Pick Order / Pick Receipt – API | **A single API request no longer creates duplicate Pick Receipts or Pick Orders** when **Auto Receipt** or **Auto Issue** is enabled, respectively. |
| Fixed | Pick Order / Pick Receipt – API | Issued or picked lines can no longer be deleted through the API. Deleting an eligible line also removes its related picked items and bin allocations. Deleting the last remaining row of a Pick Order or Pick Receipt child collection now correctly removes it from the database. Related form messages are also translated. |
| Fixed | Manufacturing Orders – Component Transfers | The **Transfer Components** action now works correctly when the available stock exactly matches the remaining demand, instead of displaying the `Qty (Inventory UoM) cannot be zero` error. |
| Fixed | Bill of Materials – Routing | A routing can no longer be removed from a Production Process while it is used by an open Manufacturing Order. |
| Fixed | Sales Orders | Changing the receive date on an existing Sales Order line no longer causes the `Form - Bad Value` error. |
| Fixed | Restore Item Details | The **Restore Item Details** operation now displays a single progress bar with descriptive progress messages. The **Restoration finished** message appears only after the entire operation is complete. |
| Fixed | Quality Control – Test Protocols | Automatically generated Test Protocols now correctly inherit item properties, including business partner relations, from the item group's base Test Protocol. |
| Fixed | Quality Control – Quality Plans | **Quality Plan sampling settings are now validated** to ensure that the sum of the **Acceptance Number** and **Rejection Number** does not exceed the **Number of Samples**. This prevents invalid sampling configurations from leaving QC Test Pools permanently in the **To Be Determined** status. |
| Fixed | Cost Roll-Up | Scheduled Cost Roll-Up jobs no longer fail silently when no cost categories are configured for the job. |
| Fixed | Manufacturing Orders – User Interface | The **Add** button now remains visible on the Manufacturing Order form when display scaling is applied. |
| Fixed | Manufacturing Orders / Routing | Restored the correct **Overlay Quantity** field label on the Manufacturing Order and Routing forms instead of **Operation Quantity**. |

## CompuTec ProcessForce 3.2610.4

**Release Date: 30 October 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Manufacturing Orders | **You can now return over-issued components directly from a Manufacturing Order**, either fully or partially, using the context menu. Components can be returned individually without rolling back the entire Goods Issue. The **Documents** tab also displays the returned quantities. |
| Added | Manufacturing Order API | The new `ReturnComponents` action allows components to be returned fully or partially through the API. Additional endpoints provide information about returnable issues, components, and batches. Requests rejected by business rules return `HTTP 400` with a clear error message. |
| Added | Manufacturing Orders | **Residual component quantities can now be issued through a standard Goods Issue** using the Manufacturing Order context menu. A new CompuTec AppEngine job also allows residual quantities to be issued for all open Manufacturing Orders. |
| Added | License Assignment | A new read-only matrix in the **CompuTec ProcessForce License Assignment** window displays users and their license modules, making it easier to review license assignments. |
| Added | Plant Maintenance | **Material List grids now support selecting and deleting multiple rows at once.** You can also select multiple items from the **Choose From List** in Maintenance Orders, Maintenance Order Templates, and Material Lists. |
| Improved | Manufacturing Orders | Changing the revision of a Manufacturing Order now preserves its planned header quantity instead of resetting it to `1`. |
| Improved | Manufacturing Orders | The **Documents** tab now includes an **Item Description** column, making it easier to identify items associated with production documents. |
| Improved | Resource Planning Board | Item descriptions are now displayed alongside the corresponding items. |
| Improved | Quality Control | Test protocols are now created by the CompuTec ProcessForce plugin for items whose item group has a defined test protocol, in addition to creation through the background job. |
| Improved | BOM Synchronization | Synchronized SAP Bills of Materials now store the original CompuTec ProcessForce item code, revision, and BOM code in dedicated user-defined fields (UDFs). |
| Improved | License Management | Newly imported CompuTec ProcessForce licenses are automatically selected for the current company database. |
| Improved | Manufacturing Order Operations | **Operation status changes are now validated and associated resources are updated accordingly.** For example, an operation cannot be changed back to **Not Started** after time has been recorded. |
| Improved | Item Master Data | **MSDS** labels have been renamed to **SDS** (Safety Data Sheet) in **Item Details** and related master data forms. |
| Improved | User Interface | **Supplier Score Card** has been renamed to **Supplier Scorecard** in English interface labels and menus. |
| Fixed | Scheduling Board | **Splitting a Manufacturing Order with Clone Sales Order reference enabled now preserves the correct Sales Order line, item, and warehouse.** Linked quantities are distributed proportionally between the resulting orders instead of being duplicated. |
| Fixed | Manufacturing Orders | **Manufacturing Orders created concurrently from the same Bill of Materials now receive the correct phantom component quantities**, preventing inflated quantities when multiple orders are generated at the same time, for example from a Sales Order. Quantities calculated by BOM explosion for phantom components, co-products, and scrap are rounded to six decimal places, ensuring consistent planned quantities whether orders are created through the form or API. |
| Fixed | Resource Management Board | Freezing a task no longer resets its setup time to zero. |
| Fixed | MRP 2.5 | **Warehouse internal lead time is now applied only to inventory transfer recommendations**, preventing unintended date changes in purchase and production recommendations. |
| Fixed | MRP | Recommendations now use the warehouse specified in the MRP scenario settings, including the **Generate to Default Warehouse for Item** option. |
| Fixed | MRP 2.5 | Items configured with **Minimum - Maximum** inventory levels now appear correctly in **Order Recommendations**. |
| Fixed | Bill of Materials | A Bill of Materials can now be created for an item already used as a co-product in another Bill of Materials. |
| Fixed | Ingredient Master Data | Saved certificates are now displayed correctly in the **Certificates** grid. |
| Fixed | Item Revisions | Item revisions referenced by a Bill of Materials can no longer be deleted. An appropriate validation message is displayed instead of an `Object reference` error. |
| Fixed | Master Data | Deleting the last remaining business partner relation or ingredient certificate now removes the record from the database correctly. |
| Fixed | Health Check | The orphaned Ingredient references check no longer crashes and now lists the orphaned references it detects. |
| Fixed | Goods Issue Corrections | **Goods Issue corrections and component returns now preserve the offset account, dimensions, and batch costs** of the original document. |
| Fixed | Manufacturing Orders | Duplicating a Manufacturing Order no longer copies operation statuses, rescheduling flags, recommended dates, or progress information from the source order. Duplicated Manufacturing Orders no longer retain links to documents belonging to the source order, including closing journal entries. |
| Fixed | Manufacturing Order Closing | **Resolved duplicate journal entries and duplicate row ID errors** when closing Manufacturing Orders. Health Check can now identify orphaned closing journal entries. |
| Fixed | Goods Receipt / GRPO | Batch and serial numbers are now generated using the configured template hierarchy when creating Goods Receipts and Goods Receipt POs: **Item Details**, **Item Group**, then **General Settings**. |
| Fixed | Pick Receipt / Pick Order | The batch selection window no longer opens twice when you select **Add** directly. |
| Fixed | Manufacturing Orders | Creating semi-finished products for a Manufacturing Order with existing child orders no longer causes a `UserDataSource` error. |
| Fixed | Semi-Finished Product Scheduling | The prompt to add the remaining quantity now appears only when the quantity has changed. |
| Fixed | Manufacturing Order Operations | Assigning a word code to operation properties no longer causes SAP Business One to freeze or crash. |
| Fixed | Resource Groups | Creating a Resource Group no longer fails with a Form Data Event exception. |
| Fixed | Resource Groups | Resource balancing cannot be enabled when any resource in the group has a run time of zero, preventing invalid configurations. |
| Fixed | Goods Receipts | **Co-product and scrap lines now inherit the project** from the Manufacturing Order line or header, as applicable. |
| Fixed | Goods Issue / Goods Receipt Corrections | Rolling back Goods Issues and Goods Receipts now preserves the classification of the original documents. |
| Fixed | Pick Receipt | Creating a Goods Receipt from a Pick Receipt covering two Manufacturing Orders with serial-managed items no longer fails. |
| Fixed | Resource Calendars | The calendar selection list now displays the resource name in the **Name** column instead of an internal code. Existing records are corrected during installation. |
| Fixed | License Assignment | Corrected the scaling of the **License Type** column in the **CompuTec ProcessForce License Assignment** window. |
| Fixed | Plant Maintenance | Layout previews now work correctly for **Maintenance Orders**, **Maintenance Order Templates**, and **Maintainable Items** on both SAP HANA and Microsoft SQL Server. The obsolete **Location** field has also been removed from the **Maintainable Item** layout. |

## CompuTec ProcessForce 3.2610.2

**Release Date: 21 October 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Ingredients | You can now retrieve a **Bill of Materials ingredient declaration through OData** for a specified quantity, including energy, ingredients, nutrients, and allergens. The new read-only function does not require or overwrite an **Item Ingredient Data** record. The OData `Rollup` action also returns the complete record with its lines, using the same normalization rules. |
| Added | MRP | You can now run MRP scenarios and save order recommendations using **bound OData actions**. The `Run` and `SaveRecommendations` actions are available alongside the existing REST endpoints, providing more integration options. |
| Added | Quality Control | You can now disable color coding of **Quality Control** results using the new **Disable color coding of Quality Control results** option in **General Settings**. This removes row colors from QC Tests, QC Test Pools, and Record Multiple Test Results without changing Passed/Failed results or test-blocking behavior. |
| Added | Pick Order | You can now configure automatic material issuing separately for **Manufacturing Orders** and **Maintenance Orders**, giving you more control over each process. The existing **Automatically issue materials on Pick Order Add/Update** setting has been split into two options in **General Settings**. During an upgrade, the new Maintenance Order setting inherits the existing value. |
| Added | Scheduling | You can now hide weekends and non-working resource days in the **Schedule Results load report**, making it easier to focus on available production capacity. |
| Improved | Batch and Serial Number Management | You can now save **Item Details**, **Item Groups**, and **General Settings** without specifying a batch or serial number template. Instead of blocking the save, CompuTec ProcessForce displays a confirmation prompt. **Item Details** are also created automatically for new items again. |
| Improved | Manufacturing Order Costing | You can now **identify missing rolled costs using the new `RefreshPlannedCostsWithReport/{key}` REST endpoint**. It returns the Manufacturing Order together with a report of header, line, and resource entries whose planned costs could not be refreshed because rolled costs are missing. The existing `RefreshPlannedCosts/{key}` endpoint remains unchanged, ensuring compatibility with existing integrations. |
| Improved | Material Shortages | The **Material Shortages OData service** now supports all shortage calculation parameters from **General Settings**, providing results that reflect your configured shortage calculation options. |
| Improved | Quality Control | You can now select operations from alternative routings in **Test Protocols**, allowing you to create QC Tests for Manufacturing Orders that use an alternative routing. |
| Improved | ProcessForce API | Updated **Web API field descriptions** for **Pick Orders**, **Pick Receipts**, **Bills of Materials**, **Routings**, **Manufacturing Orders**, and **Item Details**. The documentation now correctly identifies editable fields and removes misleading restrictions, making integrations easier to configure. |
| Fixed | Item Details | You can now open **Item Details** for newly created batch-managed items without a batch template without encountering an error. |
| Fixed | Manufacturing Order Costing | **Manufacturing Order planned costs** now refresh when a **Goods Issue** or **Goods Receipt** changes the order status to `Started`, keeping planned costs up to date as production begins. |
| Fixed | Time Booking | **Time Booking** now determines the correct **WIP account** when **Advanced G/L Account Determination** uses user-defined fields (UDFs), preventing the `-5011 Code undefined [JDT1.Account]` error and missing account codes in manual bookings. |
| Fixed | Goods Issue | **Backflushed Goods Issues** created from **Goods Receipts** now inherit the **Manufacturing Order's project**, ensuring consistent project assignments in production transactions. |
| Fixed | Material Shortages | **The Gantt Shortages Report** and **CompuTec AppEngine Material Shortage Projection** now include **Manufacturing Orders with zero production time**, providing a more complete view of material requirements. |
| Fixed | Material Shortages | **The Gantt Shortages Report** now returns results when **Calculate Shortage** separating by warehouse is disabled, allowing you to review shortages regardless of this setting. |
| Fixed | Scheduling Board | You can now **open the Scheduling Board from a Sales Order** without encountering the `Sequence contains no elements` error. |
| Fixed | Item Revisions | **Item revisions** can now be updated concurrently without duplicate-key errors, improving reliability during operations such as PFI imports on both MS SQL Server and SAP HANA. |
| Fixed | Quality Control | **QC sample inventory transfers** now handle decimal quantities correctly when the decimal separator is a comma, preventing the `Invalid field value [66000-19]` error. Related number-format issues in routing operation relations and Manufacturing Order operation-to-component bindings have also been corrected. |
| Fixed | Ingredients | **Ingredient roll-up** now rejects records with zero or negative quantities instead of silently skipping their values, making invalid input easier to identify and correct. |
| Fixed | Maintenance Recording | **Maintenance checkpoints** now display only the fields relevant to their type. Fields such as **Aspect Point**, **Value**, **Confirm zero**, and **Unit of Measure** are no longer offered for checkpoint types that do not use them, such as **Checklist Item**. |
| Fixed | Certificate of Analysis | **The Certificate of Analysis** print layout now includes the customer address on **MS SQL Server**, providing more complete information on printed certificates. |
| Fixed | Quality Control | `Completed` and `Reopened` statuses and their date labels are now translated correctly on the **Quality Control Test** form across supported languages. |
| Fixed | Authorization | **Help Configurator, Resource Costing, QC Qualifications, and Counter Schemes authorizations are now located under the correct permission groups**. Existing authorizations are migrated during the upgrade. Administrators should review user permissions for these functions after upgrading. |
| Fixed | ProcessForce API | You can now download the **CompuTec ProcessForce API installer** from its plugin page in **Computec AppEngine Administration Panel**, restoring access to the installer. |

## CompuTec ProcessForce 3.2610.1

**Release Date: 6 October 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Pick Order | **Classification** from the Manufacturing Order is now copied to the Pick Order and carried through to the related **Goods Issue**, helping maintain consistent classification information throughout material issuing. |
| Added | Scheduling Board | You can now enter a batch number directly in the **Scheduling Board** when creating Manufacturing Orders for batch-managed finished goods without a batch template. The batch number is carried through to the **Pick Receipt**, reducing the need to enter it again later in the production process. |
| Added | Orderless Production | You can now enter the finished goods batch number manually in **Orderless Production**. A manually entered batch number always takes precedence over batch template generation. The **ProcessForce API** also uses a batch number supplied in the request. |
| Added | Scheduling Board | You can now customize the **Scheduling Board** column layout and add **Manufacturing Order user-defined fields (UDFs)**, giving you more control over the information displayed during planning. |
| Added | Test Protocols | You can now remove unwanted rows while creating **Test Protocols** using the **Delete Row** option in the context menu. |
| Added | Manufacturing Orders | Manufacturing Orders created through **Orderless Production** now include a reference to their source Orderless Production document, making it easier to trace how the order was created. |
| Improved | Item Details | **Business Partner** selection in **Item Details**, **Item** and **Test Properties**, **Test Protocols**, and **QC Tests** now offers customers, suppliers, or both based on whether the item is a sales item, purchase item, or both. |
| Improved | Batch Management | Improved **batch number generation for concurrent processes**, reducing locking when multiple batch numbers are generated at the same time. Generated numbers are not reused if a transaction is rolled back, so gaps in the sequence may occur. |
| Improved | Pick Order / Pick Receipt | Improved the **batch and serial number selection windows** in **Pick Order** and **Pick Receipt** for smoother keyboard navigation and data entry. |
| Improved | Bill of Materials | CompuTec ProcessForce now asks for confirmation before deleting a **Bill of Materials**, helping prevent accidental deletion. |
| Fixed | Manufacturing Order Costing | Improved the accuracy and consistency of **Manufacturing Order planned costs**. Header and line costs now use the appropriate routing, warehouse, and cost category consistently, including when a Bill of Materials has no default routing or the company uses a cost category other than `000`. |
| Fixed | Product Costing | Improved cost refresh and roll-up reliability. Missing rolled costs are now reported instead of being silently replaced with zero, obsolete cost rows are removed, and roll-up no longer fails when an item cost row has an empty routing code. |
| Fixed | Manufacturing Orders | Changing the routing of a Manufacturing Order containing **phantom items** now retains the phantom operations, operation names, and bindings. Operation binding quantities are also calculated correctly when phantom components are distributed across multiple operations. |
| Fixed | MRP | **Custom lead time rules** now take precedence over vendor lead times. If **no custom lead time rule** applies, the **vendor lead time** is used. If the applicable custom rules have a lead time of `0`, CompuTec ProcessForce uses the **lead time** from **Item Master Data** or **Item Details**. |
| Fixed | MRP | MRP now generates **results and recommendations for raw materials of finished goods with multiple revisions**, improving material planning for revision-controlled products. |
| Fixed | MRP | Creating **Manufacturing Orders** from **MRP Order Recommendations** now uses the correct numbering series instead of failing with a `Wrong series for this document type` error. Errors encountered when creating SAP Production Orders from recommendations also provide a more useful description of the actual problem. |
| Fixed | MRP | When **Duplicate purchase documents for item vendors** is enabled, the preferred vendor percentage remains available and MRP no longer incorrectly reports a `0%` vendor split. |
| Fixed | Scheduling | Fixed a `BackwardLessThanMinimalInterval` error that could prevent backward scheduling of Manufacturing Orders after upgrading CompuTec AppEngine and CompuTec ProcessForce plugins. |
| Fixed | Pick Order / Time Booking | **Project information from the Manufacturing Order** is now retained correctly in **Pick Orders** and **Time Bookings** when no project is specified at the component level. |
| Fixed | Print Layouts | Corrected the built-in **Pick Order** and **Pick Receipt Crystal Reports**. The layouts now use the current CompuTec ProcessForce **data source on MS SQL Server**, while the **SAP HANA Pick Receipt** correctly displays Manufacturing Order, batch, expiry date, and issued quantity information. |
| Fixed | Reporting | Report layouts added during a plugin upgrade are now assigned to the correct existing report type, preventing duplicate report types and ensuring the new layout is available from the relevant CompuTec ProcessForce form. |
| Fixed | Quality Control | Improved **Quality Control reliability on SAP HANA**. QC Test Pools now load their counts, results, and member tests correctly, and QC Tests can be deleted when they are not referenced by another document. |
| Fixed | Quality Control | Improved **NCMR deletion validation** so CompuTec ProcessForce correctly determines whether an **NCMR Transaction** can be deleted based on its actual document reference. |
| Fixed | Quality Control | New **QC Test Pools** now select the correct numbering series based on the **Test Protocol** and transaction type. QC frequency counters on SAP HANA also store creation and update times correctly. |
| Fixed | Ingredients | Improved **Ingredients master data validation** to prevent records that are still referenced from being deleted and to prevent duplicate **Classification** codes in **Ingredient Master Data** and **Item Ingredient Data**. |
| Fixed | Ingredients | **Ingredient roll-up calculations** now correctly account for component quantity when calculating energy values. If the item quantity is zero, CompuTec ProcessForce displays a clear message instead of leaving the operation without feedback. |
| Fixed | Manufacturing Orders | Changing the **Document Date** on a new Manufacturing Order now refreshes the numbering series for the appropriate warehouse branch instead of displaying series from all branches. |
| Fixed | Manufacturing Orders | **Manufacturing Order synchronization errors** are now recorded correctly on SAP HANA, including errors with longer messages, making synchronization problems easier to diagnose. |
| Fixed | Inventory Transactions | When rolling back a **Goods Receipt or Goods Issue**, CompuTec ProcessForce now uses the **Posting Date** and **Document Date** entered in the rollback dialog instead of the current date. |
| Fixed | Item Management | **Mass Item Replace** now completes correctly and provides a summary of the items that were replaced instead of failing with an error. |
| Fixed | General Settings | The **OK** and **Cancel** buttons remain accessible in **General Settings** when using larger font sizes or display scaling. |
| Fixed | PDC | PDC now respects the **Block operation status change based on QC document** setting correctly, so time recording is not blocked when QC validation has not been configured. |
| Fixed | ProcessForce API | `CreateAdjustment` requests no longer require `DocMemo` or `JrnlMemo`; both properties can be omitted when no memo is needed. |
| Fixed | ProcessForce API | The published **CompuTec ProcessForce API NuGet** package now contains the correct version information, preventing external plugins using `RegisterPlugin` from failing with a `PluginNotInitializedException`. |
| Fixed | Batch Traceability | Batch transaction quantities now retain the correct decimal precision, providing more accurate quantities when reviewing batch traceability data. |

## CompuTec ProcessForce 3.2609.3

**Release Date: 28 September 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Quality Control | **Batch status** can now be updated automatically based on QC results. Depending on your configuration, batches can be set to `Released`, `On Hold`, or `Blocked` when related QC Tests or QC Test Pools are updated. |
| Added | Quality Control | Improved the **QC Test** and **NCMR** workflow. When an NCMR is created, the related QC Test moves to Awaiting NCMR and remains blocked until the NCMR is closed. Invalid status changes are prevented to keep the documents synchronized. |
| Added | MRP | You can now delete an MRP scenario that already contains saved order recommendations. Archived scenarios are also protected from status changes. |
| Improved | Orderless Production | Improved **Orderless Production** reliability and processing. Large transactions hold fewer database locks, notifications can be processed correctly, and a production process is reported as successful only after all required postings have completed. |
| Improved | Authorization | **Ingredient Classification** now follows the same authorization structure as other **Ingredients** functions, making permissions easier to manage consistently. |
| Improved | Performance | Improved the time required to open **Bills of Materials**, **Production Processes**, and **Manufacturing Orders**, particularly in environments where records previously took several seconds to load. |
| Fixed | Quality Control | Improved **QC** and **NCMR** handling, including batch status updates, deletion checks, and opening existing complaints on SAP HANA. **QC Tests** are no longer incorrectly treated as being in use, and NCMRs cannot be deleted while they are still linked to a QC Test. |
| Fixed | Quality Control | Duplicated **Test Protocols** now retain the names of test properties, item properties, resources, and items correctly. |
| Fixed | Product Costing | Improved the accuracy and consistency of **planned and rolled costs**. Costs are now calculated correctly across cost categories, routings, and warehouses, Manufacturing Order header costs are populated correctly, and obsolete rolled-cost records are removed. |
| Fixed | Batch Traceability | Corrected batch consumption quantities on SAP HANA so returns and rollbacks are included when calculating traced quantities. |
| Fixed | Installation | Improved **CompuTec ProcessForce** installation and database updates, preventing repeated object-update messages, false Health Check warnings, and failures during the initial restoration of Item Details on large databases. |
| Fixed | Reporting | Fixed **Crystal Report PDF export** on SAP HANA for **Manufacturing Order**, **Manufacturing Order End**, and **Quality Control Test** layouts. **Pick Order** and **Pick Receipt** layouts have also been aligned with the current ProcessForce data structure. |
| Fixed | Pick Order | Improved **Pick Order** creation and updates. Orders containing Maintenance Order lines can now be saved correctly, and Pick Orders using batches can be created or updated through the API without incorrect quantity mismatch errors. |
| Fixed | Manufacturing Orders | Changing a **Manufacturing Order** to an alternative routing no longer removes its operation overlay. |
| Fixed | Time Booking | The **Actual Tasks Progress Report** now shows current run and setup times that match recorded time bookings. Time bookings with a damaged quantity can also be posted without an index error. |
| Fixed | Bill of Materials | The **Default for MRP** value is now displayed correctly for revisions in **Bill of Materials**, **Production Process**, and **Manufacturing Order** search windows. |
| Fixed | Bill of Materials | The **Next** and **Previous Record** buttons now navigate through all **Bill of Materials** revisions correctly instead of skipping later revisions. |
| Fixed | Navigation | Corrected link arrow navigation across **Item Details**, **Bills of Materials**, **Goods Receipts**, and **Purchase Orders** so item links open the appropriate **Item Master Data** instead of an incorrect CompuTec ProcessForce or SAP Business One form. |
| Fixed | Sales Orders | **Sales Orders** now show the correct **Manufacturing Order references** for multi-level Bills of Materials and combined Manufacturing Orders. |
| Fixed | Item Details | Fixed an error that could occur when creating a new **Item Details revision**. |
| Fixed | Vehicle Inspection | **Vehicle Inspection** temperature reason codes can now be used consistently in queries and reports, in the same way as the other reason-code fields. |

## CompuTec ProcessForce 3.2609.2

**Release Date: 14 September 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Pick Order | Added an option to use the started batch first when consuming components. When enabled, **CompuTec ProcessForce** finishes the batch already used for the **Manufacturing Order** before selecting the next batch according to **FEFO**. |
| Added | Orderless Production | You can now enter finished goods batch numbers manually, and **Manufacturing Orders** created through **Orderless Production** include a reference to their source document for easier tracking. |
| Improved | Orderless Production | Improved **Orderless Production** processing, API handling, and error reporting. Processing is more reliable and reduces database locking, quantities and batch numbers provided through the API are handled correctly, and error messages identify the affected item, Bill of Materials, or missing serial template. |
| Improved | Orderless Production | Improved item handling in **Orderless Production**. Multiple items can now be selected when creating a template, and related co-products and scrap are included with the correct quantities when applicable. |
| Improved | Quality Control | Improved the **QC Test** and **NCMR workflow** to keep related documents synchronized and prevent invalid status changes. QC Tests move to `Waiting NCMR` when an NCMR is created and can continue after it is closed, with additional validation to prevent tests from becoming stuck. |
| Improved | Pick Receipt | Improved **Pick Receipt** performance, including faster processing of item and batch information. |
| Improved | Routings | **Remarks** in Routings and Production Processes can now contain up to 500 characters. |
| Improved | Bill of Materials | Improved item costing data retrieval and handling of **Bills of Materials** that cannot be used as **Manufacturing Order headers**. |
| Fixed | Batch Management | Improved batch generation and template handling. Expiry and inspection dates from evaluation templates are now calculated correctly, missing template results no longer stop batch generation, and default batch and serial templates are validated to prevent configuration-related errors. |
| Fixed | Quality Control | Complaints created from **Pick Receipt QC Tests** now show the correct **Production: Pick Receipt** transaction type. |
| Fixed | Manufacturing Orders | Fixed issues that could prevent **Manufacturing Orders** from being found or processed correctly, including item selection for items with an active **BOM revision** and empty lists in the **Document Status Change Wizard** and **Close Manufacturing Orders**. |
| Fixed | Pick Order | Improved **Pick Order** processing by preventing unexpected item selection windows, correctly retaining entered quantities, and allowing Pick Orders containing Maintenance Order lines to be updated without errors or rollbacks. |
| Fixed | Scheduling | The **Scheduling Board** now correctly handles **Sales Orders** containing text lines when opening the board and creating **Manufacturing Orders**. |
| Fixed | Operations | The operation relationship map now shows the planned and actual quantity for each individual operation instead of combining quantities from multiple operations. |
| Fixed | ProcessForce Import | **Bill of Materials** imports now identify the specific line with an incorrect sequence, making import errors easier to find and correct. |

## CompuTec ProcessForce 3.2609.1

**Release Date: 2 September 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Quality Control | Improved the **QC Test** and **NCMR** workflow to ensure that required quality processes cannot be bypassed. When an NCMR is created from a QC Test, the test automatically moves to `Awaiting NCMR` and cannot be continued until the NCMR is closed. A QC Test can no longer be manually changed from `Started` to `Awaiting NCMR`. |
| Added | Production Process | The **Operation Bind** window now shows the **Total Quantity** from the **Bill of Materials** and the **Remaining Quantity** available to bind, making it easier to allocate quantities to operations. |
| Added | Reporting | Added database views required for **CompuTec AppEngine reports** on both Microsoft SQL Server and SAP HANA. |
| Improved | General Settings | Reorganized the **General Settings** form for a clearer and more consistent layout across supported languages. |
| Improved | Scheduling | The **Scheduling Board** now highlights overdue manufacturing orders in red when their Required Date has passed and they are not yet `Finished` or `Closed`. |
| Improved | Resource Accounting | Unsupported resource variance account fields are now hidden from the **Resource Accounting** form to avoid confusion. |
| Improved | ProcessForce API | The **ReceiptProduction API** now provides clearer responses when a receipt cannot be created, including when the manufacturing order is already closed. |
| Improved | Plant Maintenance | Improved handling of dependent maintenance orders so a parent maintenance order remains open until its dependent orders are completed. |
| Improved | Batch Traceability | The **Trace** tab in multi-batch trace analysis now displays the item name and description, making traced items easier to identify. |
| Improved | MRP | Improved the performance and responsiveness of saving large **MRP recommendation** results. Progress is now displayed while recommendations are being saved. |
| Fixed | Supplier Score Card | Corrected several **Supplier Score Card** calculations so supplier ratings accurately reflect goods receipts, QC tests, complaints, delivery performance, and quantity tolerance. Cancelled documents and incomplete delivery data are now handled correctly. |
| Fixed | Quality Control | Complaints created from **QC Tests** now use the correct complaint type based on the test transaction, ensuring supplier complaints are correctly included in the **Supplier Score Card**. |
| Fixed | Item Details | Fixed issues with opening or creating a **Bill of Materials** from an item revision in **Item Details**. Link arrows now also respect the setting for opening **Item Master Data** instead of the **Bill of Materials**. |
| Fixed | Batch Management | Fixed batch expiry and inspection date calculation when **evaluation templates** are used. Expiry dates returned by a template are no longer extended again, and templates that return no result no longer prevent batch generation. |
| Fixed | Vehicle Inspection | Improved **Vehicle Inspection** data handling for reporting and API operations, including temperature reason codes and `Clean` category remarks. Vehicle inspections can also be deleted correctly. |
| Fixed | Plant Maintenance | Fixed the **MO Dependent** setting on maintenance order lines so it is retained correctly and dependent maintenance orders follow the expected closing logic. |
| Fixed | Reporting | Fixed an error that could occur when installing the **CT_PF_Documents** database view. |
| Fixed | Batch Traceability | Fixed a database error that could occur when opening a batch in **Batch Traceability**. |
| Fixed | Planning & Bottleneck Scheduling | Fixed an error that could occur when opening bottleneck planning for a scenario. |
| Fixed | MRP | **Phantom items** are now handled correctly during MRP calculations. MRP no longer creates recommendations for phantom item/revision paths, preventing unnecessary component quantities from being ordered. |
| Fixed | Costed Manufacturing Order | Corrected planned cost calculations for semi-finished items and added **Planned Resource Cost** information to the **Items** and **Subtotals** tables. |
| Fixed | Plant Maintenance | The **Parent MI Code** list on **Maintainable Item** now filters its results based on the code entered, making it easier to find the required item. |
| Fixed | Operation Time Recording | Fixed resource handling when recording time and closing a task for a manufacturing order operation. |
| Fixed | Quality Control | Fixed the layout of controls on the **Transaction** tab of the QC Test form when the window is enlarged. |

## CompuTec ProcessForce 3.2608.3

**Release Date: 12 August 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | API | Added a new **ReceiptProduction** API endpoint for posting production receipts and updating the actual quantity of a **Manufacturing Order**. Attempts to update read-only fields now return an error instead of reporting a successful update. |
| Added | AE Reports | Added new base database views for **AE Reports** on both **Microsoft SQL Server** and **SAP HANA**, providing additional **Manufacturing Order** and document data for reporting. |
| Improved | Batch 360 | **Trace Analysis** and **Multi-Batch Analysis** now display the transaction time in addition to the transaction date. |
| Improved | Licensing | Newly imported **ProcessForce licenses** are now automatically selected for the current company database, removing the need to select them manually on the **Allocation** tab. |
| Improved | MRP 2.5 | Documents created from **MRP 2.5** now include **Origin: MRP 2.5** in the remarks, making their source easier to identify. |
| Fixed | Batch Transactions Report | Fixed an issue where opening the **Batch Transactions Report** for an item that is not batch-managed could cause an endless report loop and make **SAP Business One** unresponsive. |
| Fixed | Pick Receipt | Fixed an issue that could display an add-on restart prompt when creating a **Pick Receipt** from a **Manufacturing Order**. |
| Fixed | Batch 360 | Fixed an SQL error that could occur when opening a batch in **Batch 360**. Batch data now loads correctly. |
| Fixed | Manufacturing Order | Switching a **Manufacturing Order** from **Add** mode to **Find** mode no longer displays an unnecessary ``Unsaved data will be lost`` message when no data has been entered. |
| Fixed | Production Documents | Fixed remarks generated for documents created through **Orderless Production** and **Pick Receipt**. **Manufacturing Order** numbers are now displayed correctly without placeholders or duplicated text. |
| Fixed | PFI | Fixed an API error when replacing a phantom item or its revision on a **Manufacturing Order** through PFI. |
| Fixed | Test Protocols | Fixed duplicated **Test Protocols** so that the protocol name is cleared and the template name is correctly populated in the copy. |
| Fixed | Manufacturing Order | The rescheduling prompt is now displayed correctly when a **Manufacturing Order** is changed to **Scheduled** after its required date has been updated. |
| Fixed | Goods Receipt | Fixed an issue where using the link arrow next to an item on a **Goods Receipt** could result in an error. The link now opens the corresponding **ProcessForce Bill of Materials** correctly. |
| Fixed | PFI | Improved the import of operation input/output bindings when only ``U_BaseLine`` is provided. PFI now resolves the corresponding item code automatically or returns a clear error when it cannot be resolved. |
| Fixed | Routings | **Routing codes** and related fields now support up to **50 characters**, preventing longer routing and item codes from being truncated or rejected. |

## CompuTec ProcessForce 3.2608.2

**Release Date: 4 August 2026**

:::warning[Action required when upgrading from a version earlier than 3.2608.2]

Starting with **CompuTec ProcessForce 3.2608.2**, **Batch Templates** use database sequences to generate batch numbers. **Before upgrading**, update any scheduled SQL jobs or integrations that reset Batch Template counters.

- **Scheduled SQL jobs**: The `U_Counter` and `U_SuppCounter` columns were removed from `@CT_PF_OBTM`. Jobs that reference them will fail after the upgrade. Use the command for the counter you want to reset:
  - Batch counter: `ALTER SEQUENCE CT_PF_BTMC_<DocEntry> RESTART WITH <value>`
  - Supplier counter: `ALTER SEQUENCE CT_PF_BTMS_<DocEntry> RESTART WITH <value>`
- **Integrations**: Use `UpdateCounterSequence` in place of `IBatchTemplate.U_Counter` and `UpdateSuppCounterSequence` in place of `IBatchTemplate.U_SuppCounter`.

Use the same version of the **CompuTec ProcessForce AppEngine** plugin and the **CompuTec ProcessForce API**.

:::

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Pick Receipt | Added a new **General Settings** option that always displays the **Batch Generation** window during **Pick Receipt** for batch-managed items, even when a batch number has already been generated automatically. |
| Improved | Batch Number Generation | Posting documents that create batches is now faster, because parallel postings no longer wait for each other. Batch numbers now come from a database sequence for each **Batch Template**. Before, they came from the **Counter** and **Supplier Counter** fields in the template. Existing counters are migrated automatically during the upgrade. Numbering continues without gaps or duplicates. If a posting fails, its batch number is not reused. Gaps in batch numbering are expected. To change the next number, use **Reset counter** on the **Batch Template** form. **Serial Templates** are not affected. For the steps you must take, see the **Action required** note at the top of these release notes. |
| Fixed | Time Booking | Fixed an issue where **Time Booking** could calculate incorrect resource costs after editing the start and end dates. Resource costs are now always recalculated based on the recorded duration. |
| Fixed | Scheduling | Fixed automatic selection of child operations on the **Scheduling Board**. Selecting or clearing a parent operation now correctly updates all related child operations. |
| Fixed | Manufacturing Order | Fixed the warehouse assigned when creating a **Manufacturing Order** from a **Sales Order**. The warehouse is now determined according to the **Manufacturing Order warehouse source (from Sales Order)** setting. |
| Fixed | Pick Order | Fixed a display issue where resizing the **Batch Selection** window could hide the selected batches section. |
| Fixed | ProcessForce API | Fixed an issue where the **.NET Core ProcessForce API** installer was displayed in Polish instead of the selected application language. |

## CompuTec ProcessForce 3.2607.2

**Release Date: 22 July 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Improved | Scheduling | The **Scheduling Board** now displays the total **In Stock**, **Committed**, **Available**, and **Ordered** quantities across all warehouses alongside the values for the default warehouse. |
| Fixed | Manufacturing Order | Fixed an ``Index was out of range`` error that could occur when selecting a bin location during **Pick Receipt** for non-batch and non-serial items in bin-managed warehouses. |
| Fixed | Manufacturing Order | **Backflush** goods issues now correctly include the item's revision code instead of leaving it blank. |
| Fixed | API | Fixed a synchronization issue where a failed **Manufacturing Order > Production Order** update could leave related processes, such as **Goods Receipt from Pick Receipt**, in an inconsistent state. |
| Fixed | Scheduling | Fixed an ``un-representable DateTime`` error that could occur when scheduling a **Manufacturing Order**. |
| Fixed | Gantt Chart | The **Extend Work** action in the **Gantt Chart** now correctly calculates additional run time based on resource calendar exceptions. |
| Fixed | MRP | The **SAP Order Recommendation** now refreshes automatically after documents are created, and the results window reports the status of every processed document. |
| Fixed | Gantt Chart, Scheduling | The **Load Report** and **Resource Planning Board** now display the resource's actual working hours instead of overstated occupied time. |
| Fixed | SAP Business One | Moving an operation to an alternative resource no longer clears the **Info** fields on the destination resource. |
| Fixed | Scheduling | The **Sales Order** column on the **Scheduling Board** is now read-only and is populated automatically after creating or updating a **Manufacturing Order**. |
| Fixed | MRP | Creating an **MRP Scenario** with a custom **Code** and **Description** now preserves those values instead of replacing them. |
| Fixed | API | Updating a **Bill of Materials (BOM)** through the API with an invalid item code now returns a clear error message indicating that the item does not exist. |

## CompuTec ProcessForce 3.2607.1

**Release Date: 9 July 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| New | Production Costing | Added **Product Revaluation** when closing a **Manufacturing Order Receipt (MOR)**. Product costs are now automatically recalculated based on the selected costing method, including ``Moving Average``, ``FIFO``, and ``Serial & Batch Valuation``. **Manufacturing Orders** and **Inventory Revaluation** documents now reference each other, making cost changes easier to track. |
| New | Resources | Added **Resource Efficiency**, allowing scheduling to automatically extend a resource's run time when its effective availability is below 100%. [Read more](/docs/processforce/user-guide/scheduling/resource-efficiency) |
| New | Quality Control | Added a wizard that lets you create multiple **Test Protocols** from a **Quality Control Template**, reducing manual setup. |
| New | Quality Control | Added **CompuTec AppEngine** background jobs that automatically synchronize **Test Protocols** with their templates, ensuring they stay up to date. |
| New | Scheduling | Added the ability to save **Scheduling Selection Criteria** as reusable templates, making it easier to reuse frequently used scheduling settings. |
| New | Scheduling | Added a **General Settings** option to control how remaining quantities are handled on the **Scheduling Board**. You can choose to create a new sublist, add to an existing one, or let the system ask you each time. |
| New | Planning | Added a **General Settings** option that allows resources within the same **Manufacturing Order** to overlap during scheduling. |
| Improved | Resources | Resource balancing can now be enabled for individual resources or resource groups instead of applying globally to all resources. |
| Improved | Manufacturing Order | Changing an operation's status now automatically updates the active state of its assigned resources and validates the change based on existing production activity. Finished operations are no longer scheduled. |
| Improved | Scheduling | Added support for default scheduling methods at the **Item Group** and **Item Revision** levels. New **Manufacturing Orders** now inherit scheduling settings automatically. |
| Improved | Scheduling | Added the ability to reschedule **Manufacturing Orders** to an alternative resource during an emergency resource shutdown, helping production continue when resources become unavailable. |
| Improved | Scheduling | Scheduling can now continue even if some **Manufacturing Orders** cannot be scheduled. Orders that fail to schedule are identified together with the reason for the failure, while the remaining orders continue to be scheduled. |
| Improved | Scheduling | Improved **Manufacturing Order** proposals on the **Scheduling Board** to correctly respect minimum and maximum quantities and automatically update child **Manufacturing Orders** when quantities change. |
| Improved | Planning | Improved scheduling performance, resulting in faster scheduling operations and Manufacturing Order creation. |
| Improved | Manufacturing Order | Improved Manufacturing Order management by automatically re-exploding **Material Phantoms** when they are changed on the **WIP** tab, displaying **Scrap %** in **WIP** calculations, synchronizing revision changes with linked **Sales Orders**, and allowing you to create **Manufacturing Orders** only for selected Sales Order lines. |
| Improved | Manufacturing Order | Added a **General Settings** option that lets you choose whether automatically created **Goods Issues** and **Goods Receipts** use the linked **Pick Order/Pick Receipt** date or the document creation date. |
| Improved | Quality Control | Added a **General Settings** option to automatically validate or create **Quality Control Tests** when an operation status changes. [Read more](/docs/processforce/user-guide/quality-control/automatic-creation-of-quality-control-documents#validate-or-create-quality-control-tests-on-operation-status-change) |
| Improved | Production Costing | Added configurable default **Roll-up Selection Criteria**, making it easier to reuse the same costing configuration across roll-up calculations. |
| Improved | Common Functions | Added a health check that detects produced items whose default revision has no **Bill of Materials** while an **SAP Bill of Materials** exists, with an option to remove orphaned **SAP BOMs** automatically. |
| Improved | Common Functions | Improved yellow arrow navigation. Depending on your settings, it now opens **Item Master Data** directly when appropriate. |
| Fixed | Scheduling | Fixed multiple issues on the **Scheduling Board**, including parent-child relationships after sorting, scheduling direction, invalid date calculations, remaining quantity handling, locked Manufacturing Orders, interval validation, automatic scheduling from **Sales Orders**, and overall performance and stability. |
| Fixed | Manufacturing Order | Fixed several **Manufacturing Order** issues related to **Goods Receipt** creation, operation binding, bin allocation, setup and run-time calculations, rollback documents, and **Manufacturing Order** creation through the **Scheduling Board**. |
| Fixed | MRP | Improved **MRP** calculations and stability by fixing internal lead time calculations, revision planning behavior, warehouse-specific results, reserved quantity display, **Order Recommendation** filtering, and additional scenarios using **Run by Warehouse** mode. |
| Fixed | Production Costing | Fixed several **Production Costing** issues related to roll-over processing, **Costed BOM** refresh, **Time Correction** journal entries, **Inventory Revaluation** creation, and **Manufacturing Order** references. |
| Fixed | Quality Control | Fixed automatic creation of **Quality Control** documents for **Goods Receipt PO (GRPO)** when using the **QC Test Creator** background job. |
| Fixed | Resources | Fixed navigation from **Resource Master Data** so the yellow arrow now opens the correct **Resource Group**. |
| Fixed | Operation Time Recording | Fixed an issue where recording operation time did not correctly update the assigned resource. |
| Fixed | API | Fixed an ``HTTP 500 Index out of range`` error that could occur when creating **Manufacturing Orders** through the **CompuTec AppEngine OData API**. |
| Fixed | Licensing | Users with a **Limited Logistics** license can now open the **Time and Cost** details of a **Manufacturing Order**. |
| Fixed | BT360 | Fixed document-based batch filtering so **Delivery** documents now display the correct batches. |
| Fixed | Common Functions | **Item Details** are now created automatically for assets, preventing the ``No active revisions`` error when creating Purchase Orders. |
| Fixed | .NET Core | Added support for **Document Date**-based document series selection. CompuTec ProcessForce now automatically selects the correct document series based on the document posting date, matching SAP Business One behavior. [Read more](/docs/processforce/user-guide/manufacturing/manufacturing-order/document-date) |

## CompuTec ProcessForce 3.2606.3

**Release Date: 12 June 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| New | PM - Maintenance Order | Added a new **Maintenance Order** report that helps maintenance planners identify preventive maintenance schedules for which **Maintenance Orders** were not generated. The report shows the affected equipment, maintenance schedules, and the specific conditions that prevented order creation, making it easier to diagnose and resolve scheduling issues. |
| Improved | Common Functions | Added an option to choose whether the warehouse on a newly created **Manufacturing Order** should be copied from the **Sales Order** or from the **Bill of Materials**. |
| Improved | Quality Control | Added new ``Completed`` and ``Reopened`` statuses for **QC Tests**, including validation rules, permissions, controlled status transitions, and audit tracking. |
| Improved | API, Formulas | Added support for the `<sequence>` placeholder when updating **Bills of Materials** and **Manufacturing Orders** through integrations, reducing manual maintenance of sequence numbers. |
| Improved | Quality Control | The **Complaints** menu is now available for all **QC Test** statuses. |
| Improved | MRP | Improved performance of **Forecast 2.5**, reducing loading and update times for large datasets. |
| Improved | Scheduling | Improved scheduling board progress reporting and scheduling consistency when using ``Backward`` scheduling. |
| Improved | Scheduling | Added a clearer error message when scheduling resources without a calendar, helping users identify missing resource calendar configurations more quickly. |
| Fixed | MRP | Fixed an issue where the **Results** tab did not display demand and supply details for items that had recommendations. |
| Fixed | MRP | Fixed due date handling when creating grouped **Purchase Requests** and **Purchase Orders**. Each document line now keeps the due date from the original recommendation. |
| Fixed | MRP | Corrected **Available Quantity** and **Shortage/Excess** calculations to prevent shortages from being counted twice and improve planning accuracy. |
| Fixed | Manufacturing Order | Fixed an issue where attachments could only be opened using the **Full Path** field. Attachments can now be opened from both **Path** and **Full Path** fields. |
| Fixed | API | Fixed an issue where scrap and co-product quantities were not calculated correctly when creating **Orderless Production** documents through the API. |
| Fixed | Quality Control | Fixed automatic QC creation for batch-managed items when batches are created after the QC process is triggered. |
| Fixed | Quality Control | Revision numbers are now copied correctly from source documents when creating **QC Documents** manually. |
| Fixed | Quality Control | Fixed issues when duplicating **Test Protocols**. Item code, revision, and usage counters are now reset correctly, and default revisions are refreshed when items change. |
| Fixed | Common Functions | Fixed **Operation Relationship Map** visualization for operation overlays. Parallel operations are now displayed correctly. |
| Fixed | Production Costing | Fixed an issue where **Goods Receipt Adjustment** journal entries could be created with doubled amounts when negative inventory scenarios were involved. |
| Fixed | Items | Fixed an issue where **Business Partner Relations** entered for one row could incorrectly appear on another row in **Item Details**. |
| Fixed | Bill of Materials | Improved navigation in **Production Process**. The selected routing and operation now remain in focus after deleting an alternative resource. |
| Fixed | PM - Maintenance Order Template | Enabled multi-selection of task codes in **Maintenance Order Templates**. |
| Fixed | Scheduling | Lead time calculations now correctly exclude weekends and company-defined holidays when calculating recommended start and end dates. |
| Fixed | Bill of Materials | Fixed licensing validation for **Mass Item Replace**, allowing users with supported logistics licenses to access the feature. |
| Fixed | MRP | Fixed an issue where creating **Purchase Orders** from **Order Recommendations** could fail with the error `Transaction End No Lock Applied`. |
| Fixed | Quality Control | QC test results are now correctly synchronized with **Batch Master Data**, ensuring batch QC status reflects the latest QC outcome. |

## CompuTec ProcessForce 3.2605.1

**Release Date: 7 May 2026**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| Improved | BT360 | Added transaction **Time** to trace and multi-batch analysis, giving users more precise visibility into when transactions occurred. |
| Improved | Quality Control | Added support for creating QC documents when a **Manufacturing Order** status is ``Finished``. Users can now create QC documents manually or automatically when the MO changes to ``Finished``. |
| Improved | API | Added an option for selected actions, such as **Goods Receipt** and **Goods Issue**, to run without committing the transaction immediately. This gives integrations more control over transaction handling. |
| Fixed | Quality Control | QC document creation now follows defined frequency rules, such as creating a QC test for every third received batch, instead of creating a document for every transaction. |
| Improved | Bill of Materials | Yield formulas are now supported in **Bill of Materials**, so planned quantities can be calculated consistently before the **Manufacturing Order** is created. |
| Fixed | Bill of Materials | Operation binding through **CompuTec PFI** now fills item names and default item details correctly. |
| Fixed | MRP | Corrected supply, demand, document numbers, and quantities in MRP results, ensuring users open the expected documents and review reliable planning data. |
| Fixed | Cost Accounting | Cost center names in **Production Process** now display correctly instead of repeating the first cost center name. |
| Fixed | Gantt Chart | **Stock Transfer Requests** opened from the shortage report now point to the correct documents and items. |
| Fixed | MRP | The **Default Due Time for SAP MRP** setting now supports the time format defined in **General Settings**, including 12-hour time format. |
| Fixed | PM - Maintenance Order | Multi-select for task codes now works correctly in **Maintenance Order** task and checklist selection. |
| Fixed | Manufacturing Order | UDF fields on **Manufacturing Order Operation Properties** are now visible again after upgrade and can be managed through **Form Settings**. |
| Fixed | Items | Fixed an error when opening **Business Partner Relations** from **Item Details** properties. |
| Fixed | Manufacturing Order | Fixed an issue where formatted search values in **Manufacturing Order** lines could be refreshed twice and overwritten. |
| Fixed | Items | Remarks at line level in **Item Details** now open correctly in a text editor popup. |
| Fixed | Production Costing | **Resource Accounting** can now be opened from the resource form and SAP menu without errors. |
| Fixed | PM - Maintenance Order | Fixed an error when closing **Maintenance Recording** documents caused by unnecessary hidden fields. |
| Improved | Maintenance | **Preventive Maintenance Schedule** is now available in **CompuTec PFI**, with field order handled correctly during import. |
| Fixed | Scheduling | **Scheduling** now shows a clear message when a resource does not have a calendar instead of returning a system error. |
| Fixed | Gantt Chart | Dates in **Resource Planning Board** now match the related **Manufacturing Order** dates. |
| Fixed | Scheduling | Frozen resources are no longer rescheduled unexpectedly. |
| Fixed | Common Functions | **Sales Order** quantities can no longer be changed when the option to block updates for lines linked to **Manufacturing Orders** is enabled. |
| Improved | PM - Maintenance Order | Added **Maintenance Order Template** object in **CompuTec PFI**. |
| Fixed | Common Functions | The **Expiration Date** checkbox in **Item Group** settings now works correctly in the user interface. |
| Fixed | Web API | Create **Adjustment** and rollback-related actions now return a clear message when there is nothing to process instead of succeeding incorrectly. |
| Fixed | Manufacturing Order | Fixed an error during **Pick Receipt** caused by QC test document creation logic. |
| Fixed | Common Functions | **Manufacturing Synchronization Results** now open without column size errors. |
| Fixed | Bill of Materials | **Operation Binding** now displays the correct item description in the **Item Name** field. |
| Fixed | Bill of Materials | Removing one item from **Operation Binding** no longer removes all other bound items. |
| Fixed | Manufacturing Order | Fixed backflush items no longer appear in **Pick Orders**. |
| Fixed | Scheduling | Corrected scheduled dates for finished goods without routing when creating **Manufacturing Orders** from **SAP Order Recommendation**. |
| Fixed | PM - Maintenance Order | **Maintenance Orders** created from templates can now be updated with remarks without database errors. |
| Fixed | Common Functions | **Supplier Scorecard** total percentage now recalculates correctly when score values are changed. |

## CompuTec ProcessForce 3.2603.3

**Release Date: 31 March 2026**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| Fixed | Time Bookings | Fixed an issue where opening **Employee Time Recording** from a **Time Booking** could trigger an error and prevent the form from loading. You can now open and work with employee time records without interruptions. |
| Fixed | Scheduling | Fixed an issue where recalculating lead time did not update dates in **Manufacturing Orders**. Scheduling now correctly updates dates or provides proper system feedback. |
| Fixed | Bill of Materials | Fixed an issue where replacing a component in a **Manufacturing Order** did not calculate the correct planned quantity on first load. Quantities are now calculated immediately based on formulas. |
| Fixed | Quality Control | Fixed an issue where creating a **Manufacturing Order** triggered incorrect QC error messages. QC documents are now created correctly without unnecessary errors. |
| Fixed | Manufacturing Order | Fixed an issue where **Manufacturing Orders** did not refresh automatically after rollback, even when enabled in settings. Changes are now reflected immediately. |
| Fixed | Quality Control | Fixed an issue with QC creation for external **Manufacturing Orders**. QC documents are now generated correctly based on defined test protocols. |
| Improved | Performance | Improved performance of **Goods Receipt** based on **Pick Receipt**, especially in batch processing scenarios. |
| Fixed | Production Costing | Fixed an issue where costing entries were removed after adding the first routing. Existing costing data is now preserved correctly. |
| Fixed | Scheduling | Fixed multiple issues in the **Scheduling Board** from **Order Recommendation**, including incorrect levels, dates, directions, and sequencing. Planning results are now accurate and consistent. |
| Fixed | Gantt Chart | Fixed an issue with **Additional Planning Information** not loading correctly due to query errors. |
| Fixed | Manufacturing Order | Fixed an issue where using the yellow arrow from **Stock Status Report** could crash **SAP** when opening a **Manufacturing Order**. |
| Improved | Performance | Improved performance of **Manufacturing Order** creation and updates after upgrade, reducing delays in planning and execution processes. |
| Fixed | Production Costing | Fixed an issue where **Journal Entry** series incorrectly depended on period indicators. |
| Improved | Performance | Improved system performance by optimizing SQL queries and adding indexes, resulting in faster operations. |
| Fixed | Manufacturing Order | Fixed an issue in the **Scrap** tab where the **Description** field showed incorrect data. The correct description is now displayed and saved. |
| Fixed | Manufacturing Order | Fixed an issue where creating a **Goods Receipt** from **Pick Receipt** caused a form initialization error. |
| Improved | Batches | Improved performance of batch creation during **Goods Receipt**, reducing time needed to generate multiple batches. |

## CompuTec ProcessForce 3.2603.1

**Release Date: 3 March 2026**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| Fixed | Quality Control | Fixed an issue where **Item Property** was visible in **Quality Control** definitions even when the option was not enabled. The field is now displayed only when the corresponding checkbox is selected, keeping QC configuration clearer and preventing incorrect settings. |
| Fixed | Web API | Improved validation when linking **Sales Orders** to **Manufacturing Orders** via API (``POST``/``PATCH``). The system now checks item codes and line numbers before adding them to the **Manufacturing Order**. If incorrect values are provided, the API returns a clear error instead of creating invalid or incomplete links. |
| Improved | API, Web API | Added validation to the ``CreateAdjustment`` API call. If outdated parameters (e.g., `OperationType`, replaced by `AdjustmentType` in CompuTec AppEngine 3.0) are used, the system returns a clear error instead of responding with success but creating no adjustment. This helps developers quickly identify integration issues and avoid silent failures. |

## CompuTec ProcessForce 3.2602.1

**Release Date: 27 February 2026**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| New | Analytics, MO360 | Added **Material Shortages** and **Multiple Material Shortages** reports. These features (available via **Analytics Actions**) allow users to analyze material shortages both for single and across multiple **Manufacturing Orders** in one consolidated report. |
| Fixed | Time Bookings | Fixed error when loading sample data in **Operation Time Recording**. The **Load Sample** function now works without database errors. |  
| Improved | MRP 2.5 | Forecast documents now preserve data after errors, display accurate line numbers in error messages, and support proper filtering and selection for **Warehouse**, **Revision**, and **Branch**. |
| Fixed | Common Functions | **Form Settings** in **Pick Receipt** for batch-managed items now open the correct section instead of defaulting to document rows. |
| Fixed | Production Costing | New routing codes are now correctly added to costing tables during roll-up, ensuring accurate cost calculation. |
| Fixed | Production Costing | Eliminated rounding inconsistencies between **ITC1**, **ITC5**, and **Costed BOM**. Total costs are now fully aligned across all costing tables. |
| Fixed | Bill of Materials | Remarks edit window in **Production Process** now opens correctly on double-click. |
| Fixed | Items | **Preferred Vendor UDF** values are now saved correctly, even when adding via keyboard without leaving the field. |
| Fixed | Gantt Chart | Resolved stability issue that could cause **SAP** and **Gantt Chart** to crash when opening certain MOs. |
| Fixed | Manufacturing Order | Fixed error when changing MO status to ``Finished`` that previously caused **Pick Receipt** save failures. |
| Improved | Manufacturing Order | Added multi-select functionality in **Pick Order** and **Pick Receipt**, allowing users to select and remove multiple lines at once. |  
| Fixed | Production Costing | **Rollup** and **Update Costing** now work correctly for items containing special characters, for example, Polish letters. |  
| Fixed | Quality Control | **Auto QC** creation in **GRPO** now works reliably when conditions are met. |
| Fixed | Items | Default revision selection in **GRPO** now correctly follows **Item Master** settings. |
| Fixed | Manufacturing Order | Synchronization errors caused by missing planned quantity have been resolved. **Production Orders** are now created correctly and accessible after clicking yellow arrow. |
| Improved | API | Improved **Production Receipt** performance. |
| Fixed | Production Costing | **Time Booking** costs are now rounded according to defined decimal settings. If rounding results in zero, the line is skipped to prevent **Journal Entry** errors. |
| Fixed | Manufacturing Order | Multi-select behavior in **Pick Order** no longer opens unexpected selection forms after update. |
| Fixed | Quality Control | QC documents created automatically now correctly inherit **Revision** from the base document. |
| Fixed | Quality Control | Series is now properly assigned in automatically created QC documents. |
| Fixed | Scheduling | Resolved ``Invalid field value [66000-19]`` error when opening **Scheduling Board**. |
| Fixed | Manufacturing Order | Creating MOR with changed **Operation Overlay Sequence** no longer causes dictionary key errors. |

## CompuTec ProcessForce 3.2601.2

**Release Date: 29 January 2026**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| Fixed | MRP | You can now run MRP scenarios without system errors, making planning runs more reliable. |
| Improved | MRP | MRP now includes past forecast data, resulting in more accurate demand planning and recommendations. |
| Fixed | Bill of Materials, Manufacturing Order | Operation sequences are now consistent across **Operations** and **Scrap** tabs, reducing confusion and manual checks. |
| Fixed | Production Costing | Costing history is now preserved correctly during roll-over, keeping previous records and removing only the oldest when limits are reached. |
| Improved | Scheduling | Selecting multiple operations in the **Resource Planning Board** is now much faster, even with a large number of operations. |
| Fixed | Bill of Materials | Fixed an error during **BOM** import that could block processing when operation codes were missing. |
| Fixed | AppEngine, WMS | Batch status is now applied correctly based on **Item Details**, **Item Group**, or **General Settings**, ensuring consistent behavior across documents. |
| Fixed | Gantt Chart | Fixed an error that could occur when quickly selecting or deselecting **Manufacturing Orders** in the **Gantt Chart**. |
| Fixed | Quality Control | Fixed an error when searching test protocols by item code, allowing searches to work as expected. |
| Improved | Quality Control | The system now records a message when a QC document is created automatically, improving visibility and audit tracking. |
| Fixed | Quality Control | Test protocols now adapt correctly when batch or serial management changes, and automatic QC creation works as expected. |
| Improved | API | **Material Shortage Snapshot** results are now cleaner. |
| Improved | API, AppEngine | A new ``Material Shortage Projection`` endpoint helps planners anticipate future shortages earlier. |
| Fixed | Manufacturing Order | You can now display the **Price** field when closing **Manufacturing Orders**, while still respecting user authorizations. |
| Fixed | Items | **Available-to-Promise** now shows correct **Manufacturing Order** references and no longer assigns MO numbers to **Sales Orders**. |
| Fixed | Manufacturing Order | Adding remarks to operations no longer triggers an unnecessary rescheduling pop-up. |
| Fixed | API, PDC | **Open Quantity** values in the **Consumption Preview** endpoint are now calculated correctly and never display negative values. |
| Fixed | Scheduling | Rescheduling one operation no longer unintentionally moves related operations, giving planners better control. |
| Fixed | MRP | Fixed an issue where some MRP scenarios could run indefinitely and not complete. |
| Fixed | Batches | **Additional Batch Details** are now created in the background, improving performance and user experience. |
| Improved | Manufacturing Order | When a **Sales Order** delivery date changes, users are now prompted to update linked **Manufacturing Orders** to keep dates aligned. |
| Improved | Manufacturing Order | Required and recommended dates are now updated even for finished or closed **Manufacturing Orders**. |
| Fixed | Scheduling | **Scheduling Board** now displays correct document and Sales Order references, making production tracking clearer. |

## CompuTec ProcessForce 3.2601.1

**Release Date: 8 January 2026**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| Improved | Manufacturing Order | The system now correctly recognizes entered quantities in the **Picked Quantity** field, even if the user does not manually leave the field before adding the **Pick Order**. Picked quantities are now automatically applied as expected, reducing user errors and rework. |
| Improved | Bill of Materials | Copying multiple resources from Excel and pasting them into a specific operation now works correctly. Resources are pasted into the selected operation only, maintaining the correct structure and sequence. |
| Fixed | Manufacturing Order | Fixed an issue where **Orderless Production** failed with a `Bin allocation is not completed` error, even when bin setup was correct. **Manufacturing Orders** can now be processed without unnecessary bin allocation errors. |
| Fixed | Manufacturing Order | Resolved an error that occurred when changing a **Manufacturing Order** status from `Released` or `Started` to `Finished`. **Manufacturing Orders** now update successfully without save or data context errors. |
| Fixed | Common functions | Replacing items in bulk now saves successfully. Previously, the process could fail with an error. |
| Fixed | API | Updating an existing routing operation and adding a new one through the Web API no longer causes `routingOperations.U_RtgOprCode is not nullable` error. Operations are now saved correctly. |

## CompuTec ProcessForce 3.2512.2

**Release Date: 29 December 2025**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| New | Web API | Added a new `ShortageODataController` that provides clearer shortages information across all warehouses in the company. |
| New | Items, Manufacturing Order | Introduced new company-level shortage and stock fields:<ul><li>**ShortageQuantityOnCompany**: the company-level shortage quantity</li><li>**ActualInStockCompany**: the total stock on hand across all warehouses</li><li>**AvailableInStockCompany**: the available stock after deducting all demand documents</li></ul> |
| New | Web API, Manufacturing Order | Added a new `ManufacturingBackflushLines` endpoint to retrieve consumed items for a Manufacturing Order based on the planned quantity, improving visibility of issued and remaining quantities. |
| New | Manufacturing Order, Time Bookings | Introduced the following fields:<ul><li>**CalculatedQuantity** (replacing *PlannedQuantity*): the calculated quantity</li><li>**OriginalPlannedQuantity**: the original planned quantity</li><li>**ActualIssuedQuantity**: the quantity already issued</li><li>**OpenQuantity**: the remaining quantity to be issued (*OpenQuantity* = *OriginalPlannedQuantity* − *ActualIssuedQuantity*)</li></ul> |
| New | Web API, Time Bookings | Added a new `ManufacturingRscTimeController` endpoint to calculate time based on quantities in manufacturing operations. |
| Improved | Items, Manufacturing Order | Added new and renamed existing stock-related fields for improved clarity:<ul><li>**OnHandNoRev** (replacing *ActualInStock*): the on-hand quantity per warehouse</li><li>**OnHandCompanyNoRev** (replacing *ActualInStockCompany*): the total on-hand quantity sum for all warehouses</li><li>**CommittedOnWhsNoRevision**: the committed quantity per warehouse</li><li>**CommittedOnCompanyNoRevision**: the total committed quantity sum for all warehouses</li><li>**OrderedOnWhsNoRevision**: the ordered quantity per warehouse</li><li>**OrderedOnCompanyNoRevision**: the total ordered quantity sum for all warehouses</li></ul> |
| Improved | Manufacturing Order, Pick and Pack | Improved the **Pick Order** and **Pick Receipt** closing mechanism during Manufacturing Order (MO) close and finish to ensure consistent document statuses for closed and finished MOs. |
| Fixed | Batches | Fixed an issue where batch master data was not created during **Goods Receipt** and **Goods Receipt Purchase Order** for batch-managed items when the batch creation job was disabled. Batch-managed items now always have batch master data created correctly. |
| Fixed | Quality Control | Fixed an issue where the system could not find the **Quality Control (QC)** test protocol when creating **QC** from a **Goods Receipt**. The system now automatically selects the correct test protocol. |
| Fixed | Web API | Fixed an issue where updating an existing operation and adding a new operation through the Web API caused the `routingOperations.U_RtgOprCode is not nullable` error. Routing operations can now be updated and added in a single request without errors. |

## CompuTec ProcessForce 3.2512.1

**Release Date - 22 December 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improvement | Formulas | Include “Contains”, “OR”, and “StartsWith” as part of the formula functionality. |
| Improvement | MRP, MRP 2.5 | Added the ability to define Due Time in Order Recommendations. |
| Bug | Web API | The “With Defaults” option does not work for Orderless Production. |
| Bug | Manufacturing Order | Issues with scrap and coproduct in Orderless Production. |
| Bug | Formulas | Recalculate quantity automatically when UDF values are changed in BOM and MO. |
| Bug | Routings | Invalid records exist in the @CT_PF_RTG3 and @CT_PF_BOM16 tables. |
| Bug | Manufacturing Order, Operations | Operation Relation Map scaling issues – the map does not restore properly. |
| Bug | Manufacturing Order | Updating remarks triggers the error: `“Item - Invalid item [66000-3]. Form Unique Id: 'CT_PF_Details1'.”` |
| Bug | Quality Control | Revision information is missing in the test protocol generated by QualityControlTestProtocolsGeneratorJob. |
| Bug | Gantt Chart | Incorrect start and end date is displayed in Gantt Chart. |
| Bug | Bill of Materials, Manufacturing Order | Distribution Rules are not displayed in BOM and MO. |
| Bug | Manufacturing Order | Users are able to post CompuTec ProcessForce documents with a future date even when “Allow posting future date” is disabled. |
| Bug | Scheduling | The Actual Effort value is incorrect in the Load Report. |
| Bug | Scheduling | Incorrect Resource quantity is displayed on Reschedule. |
| Bug | Resources | Creating a Resource Calendar Template triggers the error: “This entry already exists in the following tables (@CT_PF_CTL1)”. |
| Bug | Bill of Materials, Manufacturing Order | Issues with Advanced Operation Relations in Bill of Materials and Manufacturing Order. |
| Bug | Manufacturing Order | Block posting of CompuTec ProcessForce documents with a future date does not work correctly due to settings being cached. |
| Bug | Manufacturing Order | Issue in selection of Sales Order in Manufacturing Order. |
| Bug | Bin Locations | The system loads all bin locations instead of filtering them based on the warehouse specified in the Pick Receipt line. |
| Bug | Calendars | Loading the Resource Calendar in PFI triggers the error: “invalid column name: HasContinuousCalendar.” |
| Bug | Manufacturing Order | Issues with Serial Numbers in Pick Receipt. |
| Bug | Common Functions | Mass Item Replace triggers the error: “Data Table - exceeds column data size [66000-148].” |
| Bug | Manufacturing Order | Mass Item Replace triggers the error: “Data Table – exceeds column data size [66000-148].” |
| Bug | Items | UDF on Preferred Vendor is not visible. |
| Bug | Manufacturing Order | User is not able to perform Rollback. |
| Bug | Manufacturing Order | Incorrect Sales Order number is displayed in Manufacturing Order. |
| Bug | Common Functions | Mass Item Replace fails with the error: “DataContext save operation failed with the following error.” |
| Bug | Formulas | Functions "Max" and "Min" don't seem to work in formulas used in MOR header fields. |
| Bug | Quality Control | Quality Control is not generated on automatic status change of Manufacturing Order. |

## CompuTec ProcessForce 3.2511.2

**Release Date - 26 November 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | MRP | The update time displayed in the MRP scenario list is incorrect. |
| Bug | MRP | Documents are not created from the grouping document as expected. |
| Bug | Quality Control | In Batch Master Data, the NCMR link is missing and the DocNum is always returned as 0 instead of the correct document reference. |
| Bug | API | Validation on routing code is not available in PFI. |
| Bug | Resources | It is not possible to add linked tools in the Resource Master Data. |
| Bug | Routings | 'Machine code" is greyed out for tools in routing, preventing proper assignment. |
| Bug | Bill of Materials | The Sequence field in the Routing form does not auto-increment as new operations are added. |
| Bug | MRP 2.5 | Running MRP with “Recalculate Stock by Batch Expiry Date = Y” results in an unexpected system error.: Document with key 0 already exists in the collection. Document type: GoodsIssue, DocEntry:0, Draft:False." |
| Bug | Manufacturing Order | PostTransaction does not save changes for MORs created via the Planning Panel. |
| Bug | Synchronization | The system continuously shows 5 Manufacturing Orders pending for synchronization, but neither synchronizes them nor returns a meaningful error message. |
| Bug | Bill of Materials | The system does not allow copying multiple Resources from Excel and pasting them into the Production Process. |
| Bug | Manufacturing Order | Copy-paste from Excel does not work correctly in the Manufacturing Order form. |
| Bug | Gantt Chart, Manufacturing Order | The pop-up message shown during MO updates in the Gantt chart appears once per MO, instead of displaying a single consolidated message. |
| Bug | Calendar, Resources | The resource calendar is not updated completely. |
| Bug | MRP 2.5 | MRP 2.5 (Core) produces no recommendations or results. |
| Bug | Production Costing | Costed BOM displays incorrect quantities and costs for semi-finished items, resulting in inaccurate cost roll-ups. |
| Bug | Synchronization | “Restore Item Details” does not synchronize the associated planning data. |
| Bug | Bill of Materials, Manufacturing Order | Advanced Operation Relations cannot be added in BOM and MO forms. |
| Bug | AppEngine, Quality Control | Job 'QualityControlTestDocumentsGeneratorJob' does not create a Quality Control Test document. |
| Bug | MRP | Documents are not created from grouping document. |
| Bug | AE Administration Panel | AppEngine prompts to download the .rc version even when the official version is already installed. |

## CompuTec ProcessForce 3.2511.1

**Release Date - 10 November 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improvement | Manufacturing Order | Added “Copy Planned Qty to Picked Qty” option to the context menu in Pick Order and Pick Receipt screens. |
| Bug | Inventory | An error message is generated by the CT_PF_QtyOnPickCheck view during processing. |
| Bug | Batches | CompuTec ProcessForce displays the batch selection screen even when the batch has already been generated and selected. |
| Bug | Production Costing | In the Inventory Revaluation document created after Roll-over, the New Price is incorrectly rounded to two decimal places. |
| Bug | Batches | Item Description is missing in the Batch Selection screen. |
| Bug | Scheduling | SAP becomes unresponsive (frozen) after executing Recalculate Lead Time. |
| Bug | Scheduling | The “Released” status is not updated in the Scheduling Board. |

## CompuTec ProcessForce 3.2510.1

**Release Date - 29 October 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improvement | Scheduling | Schedule Manager – “Continue on Break” Functionality. |
| Improvement | Manufacturing Order | Documents section and Actual Quantity in Manufacturing Order Header is refreshing automatically. |
| Improvement | Common Functions | Item Details - Added Sorting by Active Status |
| Improvement | Reports | An issue was identified where print layouts installed by PF .NET Core could not be opened correctly. Users encountered layout loading errors and inconsistencies in layout naming. |
| Improvement | Common Functions | Added additional logging for Quality Control test creation. |
| Bug | WMS Plugin | Unable to Add Items to Storage Categories (SC). |
| Bug | PFI | Error message occurred: "Query:SELECT "Code" FROM "@CT_PF_OITC" WHERE "HasBOM" = false LIMIT 1 invalid column name: HasBOM: line 1 col 40 (at pos 39)" |
| Bug | Production Costing | Unit Prices Not Returned in Local Currency for Serial/Batch Valuation Method. |
| Bug | Batches | Batch status was always picked from General Settings, ignoring the defined configuration hierarchy. |
| Bug | Reports | Unable to open Print Layout Report from Production Process Form. |
| Bug | Scheduling | Move Task functionality is not Working. |
| Bug | Routings | Unable to Select Operations in Advanced Operation Relations. |
| Bug | Manufacturing Order | Error message occurred in Goods Receipt:  "1470000368 - The quantity allocated to bin locations must be positive" |
| Bug | Manufacturing Order | Error message occurred: “Action stopped by add-on (UI_API -7780) [Message 66000-152]” on Maintenance Order Update |
| Bug | Common Functions | Icon is disabled for Crystal Reports and hence it is not available in ProcessForce Forms. |
| Bug | Manufacturing Order | Maintenance Order displays incorrect Operation Times. |
| Bug | Inventory | Web API Issue with Pick Receipt Transaction. |
| Bug | Manufacturing Order | MOR Update Error: “The conversion of a datetime2 data type to a datetime data type resulted in an out-of-range value” |
| Bug | Bill of Materials | An issue was identified where the system displayed the following message during a Bill of Materials (BOM) update: “The update of Bill of Materials data has failed. One or more errors occurred. (Cannot change document revision code00 for item 2252-0263-001000 — it is obsolete.)” |
| Bug | Batches | An issue was identified where the “Batch Status Changer” job displayed the error message: “This job does not have any configurable settings.” |
| Bug | Manufacturing Order | Incorrect Quantity Issue during Backflush. |
| Bug | Scheduling | Error message occurred in Manufacturing Order creation through scheduling board: "There are invalid dates at Manufacturing Order resource, in sense that start date is after end date. DocNum=0, U_RtgOprCode=1, U_RtgOprRscCode=1)" |
| Bug | Scheduling | Title: Move Task function causes overlapping tasks on Scheduling Board. |
| Bug | Synchronization | Synchronize MORs show Error message: "Error: 0xFFFFFFFF" |
| Bug | Batches | Unable to delete Batch in Pick Receipt when reducing Picked Quantity. |
| Bug | Manufacturing Order | Error “Data Table – Exceeds Column Data Size `[66000-148]`” on Batch Selection Screen |
| Bug | Manufacturing Order | Orderless Production - Error “The input string '' was not in a correct format” |
| Bug | Inventory | Inventory Data Mismatch for Certain Items |

## CompuTec ProcessForce 3.2509.2

**Release Date - 25 September 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improvement | .netCore | Some services are registered at the application level. |
| Bug | MRP | Recommendation with selected quantity = 0 should not be included in consolidated recommendation. |
| Bug | Gantt Chart | Gantt does not load orders. |
| Bug | Manufacturing Order | Error on Goods Receipt: "Available quantity too low to issue backflushed items or actual backflush issue settings do not allow Production Goods Receipt for Item: 304.00006, Revision: code00, Line No. 16." |
| Bug | Bill of Materials | Error during BOM synchronization: "Invalid column name: BOM0.U_PFDBVersion: line 7 col 4 (at pos 124) CompuTec.Core2.DI.Database.SQLQueryException." |

## CompuTec ProcessForce 3.2509.1

**Release Date - 19 September 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Improvement | Synchronization | Synchronize Sales Order details between Manufacturing Order and Work Order. |
| Improvement | .netCore | Add Description to ProcessForce Object To for better Agent awareness. |
| Improvement | Substitutes | Item Description in List of Substitutes is not appearing. |
| Bug | MOWizard | Error message occurs when attempting to re-use a scenario in MOWizard: "Object reference not set to an instance of an object." |
| Bug | MOWizard | Created MORs do not follow Status indicated in MOWizard. |
| Bug | MRP | Create Documents – grouped documents (new logic) not working. |
| Bug | Bill of Materials | Revision description is not populated immediately in Bill of Materials. |
| Bug | .netCore, Bill of Materials | Importing BOM with non-existent Routing is allowed in PFI. |
| Bug | Resources | Error message: "Data Table – exceeds column data size `66000-148`" occurs during Resource Calendar update. |
| Bug | Bill of Materials | Data is not saved when switching between routings in Production process. |
| Bug | Manufacturing Order | Error message: "Cannot add row without complete selection of batch/serial numbers." occurs during Pick Receipt. |
| Bug | Common Functions | Item Description missing in Mass Item Replace. |
| Bug | Scheduling | Golden arrow next to Warehouse is not functional in Scheduling Board. |
| Bug | Quality Control | Batch number filter is not working in Quality Control Test Report. |
| Bug | Scheduling | Resource Planning Board – cannot move multiple operations at once, and alternative resource set is incorrect. |
| Bug | Scheduling | Sorting is not displayed for some resources in Scheduling. |
| Bug | Scheduling | Rescheduling causes more issues than it resolves, leading to a never-ending process. |
| Bug | Manufacturing Order | Issues with Pick Order and Pick Receipt view from Manufacturing Order. |
| Bug | .netCore, Manufacturing Order | System throws error in Orderless Production. |
| Bug | Bill of Materials | Error while adding Bill of Materials. |
| Bug | Bill of Materials, Web API | AppEngine 3.0 -  Adding Advanced Relations to Bill of Materials Routing Operation returns an error. |
| Bug | Quality Control | Job "QC Test Serial/Batch Syncer" is not working. |
| Bug | Quality Control | Error "Object reference not set to an instance of an object." on updating UDF value. |
| Bug | Batches | Batch Fields in Automatic Batch Creation is overlapping while changing font size. |
| Bug | WebAPI | Error "The given key was not present in the dictionary" occurs on orderless production creation. |
| Bug | Quality Control | Itemcode validation missing in Test Protocol Import through PFI. |
| Bug | Manufacturing Order | Issues with linking of pick receipt and goods receipt. |
| Bug | .netCore, Manufacturing Order | Update Revision in MOR through WebAPI. |
| Bug | Quality Control, WebAPI | Error:  `{“title”:”Unhandled exception”,”detail”:”Test Protocol invalid. Date validation.”}` occurs post Quality Control Test. |

## CompuTec ProcessForce 3.2508.1

**Release Date - 04 August 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | PPF | Relationship Map for Forecast as Demand does not function correctly; linked documents or dependencies are not displayed. |
| Bug | MRP | Issues with consumption of the existing stock in MRP 2.5 |
| Bug | MOWizard | Error occurs when changing MO status: "Source column type 'System.Int32' and destination column type 'System.String' do not match", indicating a type mismatch in data mapping. |
| Bug | Batches, Serial Numbers | Incorrect date format displayed in Batch and Serial Selection forms. |
| Bug | MRP 2.5 | Issues with cumulative lead time calculation. |
| Bug | Manufacturing Order | Pick Order – Error: "Re-throwing 10000111 - On 'Contents' tab, enter item or items" occurs unexpectedly, even when items are present. |
| Bug | Manufacturing Order | Goods Issue from Pick Order with serial item fails — error "Re-throwing: Couldn't issue to production" occurs. |
| Bug | Performance | PATCH call to Item details takes longer to throw an error message. |
| Bug | MRP, MRP 2.5 | In the Recommendation Form - Classification value is not copied to the created document. |
| Bug | Routings | Not able to delete Resource from Routing form. |
| Bug | Routings | Yellow navigation arrows are missing in the "Resource" tab of the "Routing" form, limiting the user's ability to navigate through linked records. |
| Bug | Scheduling | Labor resource is incorrectly displayed in the Gantt chart along with times. |
| Bug | API, Web API | Operation time recording shows NrOfResources as zero (U_NrOfResources = 0). |
| Bug | .netCore, API | Error occurs during installation of PF Plugin, preventing successful setup and activation. |
| Bug | Scheduling | Tasks cannot be moved, and setup time is displayed or calculated incorrectly in Scheduling Board. |
| Bug | Manufacturing Order | Pick Order – "Auto Select All" incorrectly selects only one batch, when multiple batches are available. |
| Bug | Manufacturing Order | Error "Exception of type 'CompuTec.Core2.Beans.UDOException' was thrown." and not able to update MO. |
| Bug | Manufacturing Order | Error "Exception of type 'CompuTec.Core2.Beans.UDOException' was thrown" occurs when attempting to update a Manufacturing Order (MO). |
| Bug | Manufacturing Order | Manufacturing Order (MO) contains incorrect data – both default resources "Mix/Pack" and "Pack" are assigned simultaneously. |
| Bug | Manufacturing Order | Item description is missing in both Pick Order and Pick Receipt, resulting in incomplete document details . |
| Bug | Manufacturing Order | Error "Index was outside the bounds of the array." occurs when creating a Manufacturing Order (MO) from a Sales Order (SO). |
| Bug | Manufacturing Order | Exploded items of the phantom BOM do not consider the factor defined in the header of the phantom BOM. |
| Bug | Manufacturing Order | Error "1306-0810-001000 - One or more errors occurred. (Manufacturing Order must have planned quantity higher than 0.)" is triggered during MO creation from Sales Order. |
| Bug | Resources | Bin location disappears from the receipt warehouse after refresh and is incorrectly reassigned to the issue warehouse. |
| Bug | API | BOM import fails with error "The given key 'Guid' was not present in the dictionary". |
| Bug | Manufacturing Order | [POLCOM] Manufacturing Order header item is incorrect when created from Sales Order. |
| Bug | Gantt Chart | Error "Object reference not set to an instance of an object." occurs when selecting an alternative resource. |
| Bug | Gantt Chart | Changes made in the Gantt chart are not saved or reflected in the Manufacturing Order (MO) dates. |
| Bug | Gantt Chart | User-Defined Field (UDF) is not visible in the sorting options of the Gantt chart. |
| Bug | .netCore | Unable to synchronize Manufacturing Order that has not been added; `DocEntry=`. DocEntry is missing or undefined. |
| Bug | Manufacturing Order | The quantity of the phantom item under the WIP tab is incorrect; it does not account for the factor specified in the header of the finished goods (FG) BOM. |
| Bug | Quality Control | "Test Property Name" is not copied from the Test Protocol to the QC Test. |
| Bug | Production Costing | "Refresh Planned Costs" function on MOR updates costs only for the first item in the list. |
| Bug | Resources | Resource Calendar and Resource Costing are not created automatically upon resource setup, requiring manual creation. |
| Bug | Production Costing | Value in text column U_RscTimeInSec is recorded with a comma instead of a dot as the decimal separator. |
| Bug | Production Costing | Incorrect overhead cost is recorded in the TC columns of the Item Costing → Rolled Cost tab. |

## CompuTec.ProcessForce 3.2506.2

**Release Date - 11 June 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | Cost Accounting | Users encountered the error message: "An error occurred while the form was initializing: {0}." when attempting to open the Cost Roll-Up form. |

## CompuTec.ProcessForce 3.2506.1

**Release Date - 9 June 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | MRP 2.5 | MRP Relations Map not functioning correctly - Code (Guid) in OMRC and MRC1 tables is incorrectly replaced by DataContext |
| Bug | API, CompuTec AppEngine | Missing API call "api/ProcessForce/CreateAdjustment" for rolling back Goods Issue; SAP also fails with "Object reference not set to an instance of an object" error. |
| Bug | Bin Locations | Pick Receipt fails with error "Bin allocation is not completed for Item Code: '4155046212544AA' and Row Number: '1'". |
| Bug | Manufacturing Order | Time taken to load the list of items in Manufacturing Order - add mode is more |
| Improvement | Performance, Production Costing | Improved performance of CT_PF_CostingDataForItemProc by optimizing query execution and reducing load time |
| Bug | Production Costing | Update Costing returns error when Last Purchase Price or Last Evaluated Price are selected. <br/>Query:SELECT "Price" FROM "ITM1" WHERE "ItemCode" = N'Item01-ma' AND "PriceList" = N'PP'   Conversion failed when converting the nvarchar value 'PP' to data type smallint. <br/>Query:SELECT "Price" FROM "ITM1" WHERE "ItemCode" = N'Item01-ma' AND "PriceList" = N'EP'   Conversion failed when converting the nvarchar value 'EP' to data type smallint. |
| Bug | MRP | Error while running MRP 2.5: "Nullable object must have a value..." |
| Bug | Common functions | Selection combo in UDF was not working; users were unable to select any values |
| Bug | Common functions | Encountered issues when using the "Support" user to perform operations in ProcessForce |
| Bug | Manufacturing Order | [POLCOM] PFI import failed with error "Cannot update. Empty formula in Items." when item formulas were missing or not initialized |
| Bug | PFI | Missing translation for the new column label addDefaultLinesLabel in PFI. |
| Bug | CompuTec AppEngine WebClient | Issue occurs in CompuTec PDC when OIDC is disabled |
| Bug | CompuTec AppEngine Core | Delete option next to server is not functional |
| Bug | MRP | Due Date Filter in Order Recommendation is not functioning; Error Message: "this. DueDateForm.setHours is not a function." |
| Bug | CompuTec AppEngine Core | Issues with plugin upgrade in CompuTec AppEngine - no error is displayed in the UI despite failure |
| Bug | WebAPI | Incorrect error message during API calls – receiving 500 response with "Object reference not set to an instance of an object." |
| Bug | CompuTec AppEngine Core | Incorrect order of deactivating and deleting plugins for MRP |
| Bug | CompuTec AppEngine WebClient | SAP OIDC missing under "Required CSP Entries for WebClient" |
| Bug | CompuTec AppEngine Installer | SAP OIDC was not listed under the "Required CSP Entries for WebClient" |
| Bug | CompuTec AppEngine Installer | Setup fails when external address is not accessible from the CompuTec AppEngine server itself |
| Improvement | CompuTec WMS Plugin | Enable matching of Storage Category to the corresponding rule for better accuracy and control |

## CompuTec.ProcessForce 3.2505.3

**Release Date - 26 May 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | Installer | Missing Field "U_Message" in Installer for MOWizard Bottleneck |

## CompuTec.ProcessForce 3.2505.2

**Release Date - 23 May 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | Common functions | Error message occurred: “It is not possible to delete rows in update mode” on SO Update |
| Bug | MRP 2.5 | Issue with Demand Quantity calculation for Finished Goods (FG) with Lead Time |
| Bug | Bill of Materials | Incorrect Operation Start after overlay in Advanced Operation Relationships |
| Bug | MRP 2.5 | Issues Identified in Standard and Custom Lead Time Logic |

## CompuTec.ProcessForce 3.2505.1

**Release Date - 19 May 2025**

| Issue Type | Component/s | Release Note |
| --- | --- | --- |
| Bug | PFI | Missing Translation of addDefaultLinesLabel in PFI |
| Bug | Synchronization | Users encounter the error message "Cannot release lock for key UI_Token, current key is" during operations. Additionally, many MOs (Manufacturing Orders) show a status of "Error" without any accompanying error message, despite successful synchronization |
| Improvement | PFI | Provide possibility to explicitly mention "Withdefaults" in PFI |
| Bug | MRP 2.5 | Forecast Changes require CompuTec AppEngine Restart to reflect Updates |
| Bug | Bill of Materials | BOM Component UoM (BOM1.Uom) Not Updated After Base Item (OITM) UoM Change |
| Bug | MRP 2.5 | When using Forecast version 2.5, the system occasionally encounters a critical error which causes SAP to become unresponsive/inactive |
| Bug | CompuTec PDC | When performing an Issue for Production transaction, users are encountering a Bin Allocation error |
| Bug | MRP 2.5 | Issues reported with the calculation of cumulative lead times |
| Bug | CompuTec AppEngine Administration Panel, CompuTec AppEngine Installer | Empty Administrator Panel in CompuTec.AppEngine 3.2505.1-rc-01 |
| Bug | Cost Accounting | Error message occurred when executing a rollup operation: "Object reference not set to an instance of an object." |
| Bug | Scheduling | "+" and "−" Buttons not working in Divide Function – Resource Planning Panel |
| Bug | Scheduling | Started MORs are not visible on the Gantt chart and are incorrectly treated as unscheduled |
| Bug | Scheduling | Schedule Manager does not relay error or warning messages generated during the scheduling process. |
| Bug | Items | Not possible to set the "Engineering" status as default, and Manufacturing Orders (MO) cannot be created when this status is assigned. |
| Bug | Manufacturing Order | Manufacturing DocNum and DocEntry in the Sales Order contents tab is incorrect |
| Bug | Production Costing | Restore Costing procedure is not executed after changes done to warehouse ot routing |
| Bug | Synchronization | Warning message occurred: "Error: Cannot release lock for key UI_Token, current key is" during MO creation |
| Bug | Production Costing | Fields in Item Costing 000 are enabled for editing when opened from Item Master Data |
| Bug | Cost Accounting | Running Cost Rollup throws the error: "not enough values: U_Remarks: line 54 col 1 (at pos 1719)" |
| Bug | Scheduling | In the Scheduling Board, orders originating from Sales Orders occurred problem |
| Bug | Manufacturing Order | Rescheduling a Manufacturing Order (MO) throws the error: "Exception of type 'CompuTec.ProcessForce.API.Scheduling.CannotRescheduleManufacturingOrderNotCorrectStatusesException' was thrown" |
| Improvement | Manufacturing Order | Enhance the Sync MOR Error Message by including the Manufacturing Order (MO) Reference |
| Bug | API | In the BOM – Add process, the system lacks proper validation for: <li>WhsCode: Lines are imported even when the warehouse code does not exist in the OWHS table.</li> <li>IssueMethod: Lines are imported even if the IssueMethod value is invalid or not among defined members.</li> |
| Improvement | Manufacturing Order, Scheduling | Add Type: Internal or External MOR as a filter option in the Selection Criteria |
| Bug | Production Costing | Routing line is not displayed in the Static Costed BOM when Cost Category CC000 has a different routing recorded in the ITC7 table |
| Bug | Pick and Pack | Incorrect Quantity on Second Line: After changing the quantity, the second line always displays -1 <br/>Error message should be displayed on object reference error |
| Story | Bill of Materials | Implement a time-based service in CompuTec AppEngine Background Service for the Bill of Materials Syncer |
| Improvement | Bill of Materials | Display 'U_Price' field from '@CT_PF_BOM1' table under form settings in BOM form |
| Bug | Scheduling | The Manufacturing Order status is changed back to "Scheduled" ignoring the changes done in Manufacturing Order form earlier |
| Bug | Bill of Materials | Automatically unbind operation bindings when deleting an operation or routing to prevent ratio mismatch errors such as: "The ratio in all rows corresponding to component with name Bottle-01 (type: Item and line: 1) is not equal to 1. Please correct this." |
| Bug | Scheduling | Unable to select document series in the Scheduling Board |
| Bug | PM - Maintenance Order | Maintenance Orders remain editable even after being marked as closed |
| Improvement | Planning | Scheduling - implement Bulk insert |
| Bug | Production Costing | Costed MOR header details do not display when the company has enabled the option "Permit More than One Document Type per Series." |
| Bug | Production Costing | CompuTec AppEngine Roll-up job fails to start the roll-over task when all warehouses are selected in the parameters |
| Bug | Items, Manufacturing Order | Updating item details for item results in error: Cannot set revision 'xx' as Active there are Components in the BillOfMaterial that are obsolete 'xx' <br/>The error message does not specify the actual problematic item revision |
| Bug | Items, Manufacturing Order | Restoring item details fails with error in logs: Could not find stored procedure 'call' related to "CT_PF_ItemDetailsRestoreHeaderFromHistory" procedure call |
| Bug | Quality Control | Auto-assign the Quality Control Protocol when new Item Code is Created based on Item Group |
| Bug | Production Costing | Item Costing details becomes disabled after using green arrows to switch between costing entries |
| Bug | Production Costing | Setup default values in CompuTec AppEngine Rollup jobs to be the same as in Roll-up selection criteria form |
| Improvement | Manufacturing Order | Automatically generate pick receipt or pick order immediately after the user clicks the "Add" button to streamline the workflow |
| Improvement | Pick and Pack | Enable creation of pick receipts exclusively for the selected co-product |
| Improvement | Manufacturing Order | Block the creation of empty pick orders |
| Bug | PM - Maintenance Order | Some Values doesn't exist in Translation Portal |
| Bug | Translator | The Portuguese translation is incorrect in Translator |
| Bug | API | Installation fails with the error "InstallException: Installing Procedure named CT_LogMorSynchronizationError failed" |
| Bug | Quality Control | ItemName is not copied to the duplicated test protocol during add mode |
| Improvement | Synchronization | Add a window displaying the list of Manufacturing Orders (MORs) to be synchronized during the Restore → Synchronize Manufacturing Orders process |
| Bug | CompuTec AppEngine | Forecast import through PFI fails with the error "Revision for row 1 is not assigned." due to missing or invalid revision assignment during validation |
| Improvement | UI | Add MO DocNum as a visible column in the 'Available to Promise' form for all listed entries to improve traceability and reference |
