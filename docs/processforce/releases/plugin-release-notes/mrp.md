---
sidebar_position: 12
---

# CompuTec Material Requirements Planning (MRP) Plugin

Below are the release notes for CompuTec Material Requirements Planning (MRP) Plugin, highlighting new features, improvements, and bug fixes in this release.

## CompuTec MRP 3.2612.1

**Release Date: 3 December 2026**

**Requirements**:

- CompuTec AppEngine 3.2611.2 or later
- CompuTec PPF 3.2504.1 or later
- CompuTec ProcessForce 3.2612.1 or later

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Improved | Order Recommendations | You can now see when a recommendation is ready to save or create. **Save recommendation** becomes available after you edit a recommendation, and **Create** becomes available when you select one or more recommendations. |
| Improved | CTP Analysis | You can open **CTP Analysis** directly from eligible **Sales Order** lines, even on orders with many lines. In both the SAP Business One desktop client and Web Client, the option appears when a CTP scenario covers the item and uses a different line as its demand line. |
| Fixed | MRP 2.5 Results | You can now review results for only the item revisions selected in your scenario. MRP also accounts for Manufacturing Orders already linked to Sales Orders, preventing duplicate production recommendations for those orders. |
| Fixed | MRP 2.5 Results | Turning off **Display Future Recommendations Summary** now hides future supply in the results grid. This hides both the **Future** column and the future supply cells. |
| Fixed | Pegging Information | You can now trace supply and demand at the level you select in the results. The **Pegging Information** dialog shows the corresponding fields and columns, with each value under the correct heading. |
| Fixed | Results Grid and Gantt Chart | The **results grid** and **Gantt chart** now update as you scroll. You can browse both views after running a scenario. |
| Fixed | Scenario Documents | You can now clear the document selection after saving a scenario with excluded documents. Select **Clear all documents** on the **Documents** tab. |
| Fixed | Order Recommendations | You can now consolidate similar order recommendations into fewer documents to process. Consolidation merges the corresponding documents. |
| Fixed | Scenario Forecasts and Dates | You can now change **Consume Forecast** and save a scenario with a valid end date. If you remove a forecast and then select **Cancel**, MRP restores it. |

## CompuTec MRP 3.2611.3

**Release Date: 13 November 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Forecast 2.5 | **The new web-based Forecast 2.5 application is now available in the MRP plugin, replacing the SAP Business One forecast form.** Users can create, view, edit, duplicate, and delete forecasts directly in CompuTec AppEngine. The application provides a dedicated forecast list and detail view, supports filtering and pagination for large forecasts, and allows users to delete multiple selected forecasts. Users can generate forecast lines using **Generate Lines**, paste quantities directly from Excel, and change the forecast period using the **View** field. **Opening, editing, and saving large forecasts is now significantly faster**, providing a more efficient forecasting experience. Forecast links in the MRP Wizard, including **Consumed Forecasts**, **Documents Data**, **Forecast Recommendations**, and result details, now open the new web-based forecast view. |
| Improved | Analytics Reports | Reports now support manual refresh, allowing users to reload the latest data without closing and reopening the report. |
| Fixed | MRP Wizard | Creating or copying MRP scenarios now automatically removes leading and trailing spaces from the **Code** field, preventing the `Scenario … not found` error when opening a saved scenario. |

## CompuTec MRP 3.2611.2

**Release Date: 5 November 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | MRP Wizard | **You can now select From Bill of Materials as the target warehouse option** on the **Forecast & Recom.** tab of the **MRP Wizard**. This allows MRP recommendations to use the warehouse defined in the Bill of Materials, alongside the existing **Default** and **Demand** options. |
| Fixed | MRP Wizard / Order Recommendations | **The Display Selected Items Only filter now correctly limits results to items selected in the planning scenario.** This applies to the **Results** and **Recommendations** tabs in the MRP Wizard and the standalone **Order Recommendations** view in MRP 2.5. The related toolbar filters also work correctly. |
| Fixed | Order Recommendations | **Saving recommendations now creates documents for the selected rows.** Creating Manufacturing Orders no longer automatically changes the **Recommendations Status** filter to **Failed**. |
| Fixed | CTP Results | The **CTP Results** page now displays the **Item Name** for Sales Order lines planned by a CTP scenario. |

## CompuTec MRP 3.2610.3

**Release Date: 6 October 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | MRP Scenarios | You can now archive **MRP scenarios** that contain saved order recommendations, keeping completed or no longer needed scenarios without losing their planning data. Archived scenarios are hidden from the default list and available from the dedicated **Archived** tab or filter, helping you focus on active scenarios. When you copy an archived scenario, the new scenario is created as active. **Note**: This functionality requires the corresponding ProcessForce archive API. |
| Improved | Inventory Data | Warehouse columns on the **Inventory Data** tab now adjust their width to the displayed content, making warehouse information easier to read. |
| Fixed | Web Client | Fixed the `Installation of WebClient Extension Package failed` error that could occur when installing SAP Business One Web Client extensions with the ProcessForce and MRP plugins. |
| Fixed | Order Recommendations | **Item descriptions** are displayed again on order recommendation lines, making it easier to identify and review the items included in your planning results. |

## CompuTec MRP 3.2608.1

**Release Date: 13 August 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | MRP | Fixed an issue with multi-select filters on the **Inventory Data** tab of the **MRP Wizard** and the **Vendors Lead Times** screen. Filter drop-downs now display the correct options when the filter bar is refreshed. |

## CompuTec MRP 3.2607.1

**Release Date: 10 July 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Added | Capable-to-Promise (CTP) | Added a **Capable-to-Promise (CTP)** extension for the **SAP Business One Web Client**. You can now open **CTP** directly from a **Sales Order** and view **CTP** information in a dedicated section of the document. |
| Improved | Capable-to-Promise (CTP) | Added an informational message indicating when a **Sales Order** has already been processed in a **CTP MRP** scenario, helping prevent duplicate planning. |
| Improved | MRP | Added a confirmation message when leaving the **Vendor Lead Times** window with unsaved changes. If you choose to leave, any pending changes are discarded automatically. |
| Fixed | MRP | Fixed an issue where the document series was left empty when creating documents from **Order Recommendation**. The default document series is now selected automatically. |
| Fixed | MRP | Fixed the ``The report doesn't have any variants`` error that could occur when opening **MRP** reports. |
| Fixed | MRP | Fixed the **Inventory Data** view so the warehouse is populated automatically instead of requiring manual selection. |

## CompuTec MRP 3.2605.3

**Release Date: 20 May 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | MRP | Fixed **Planning Horizon** date handling issues that could cause entered dates to shift unexpectedly in some environments with different time zone or date format settings. |
| Fixed | MRP | Fixed an error when saving scenarios: ``An item with the same key has already been added``. |
| Fixed | MRP | Fixed issues with saving new **MRP scenarios**. Scenarios now open in the correct mode after saving. |
| Fixed | MRP | Fixed filtering issues in **Order Recommendation**. Filters based on **scenario name** and **properties** now save and return results correctly. |

## CompuTec MRP 3.2605.1

**Release Date: 8 May 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | MRP | Fixed screen refresh behavior in the **Order Recommendation Relationship Map**, preventing flickering when collapsing the header section. |

## CompuTec MRP 3.2602.1

**Release Date: 27 February 2026**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| Fixed | MRP | **Vendor Lead Time** now correctly displays available addresses after selecting vendor and shipping type. The address list no longer appears empty. |
| Fixed | MRP | Fixed an issue where dates entered in the **MRP Planning Horizon** could automatically shift by one day after leaving the field. **Start** and **End** dates now remain exactly as entered by the user. |

## CompuTec MRP 3.2601.1

**Release Date: 29 January 2026**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| New | MRP | You can now group **Order Recommendations**. Grouping help reduce document volume and manual work. Here's how it works: <ol><li>Go to **CompuTec MRP** > **Order Recommendations** > **Recommendation Details**.</li><li>Select multiple recommendations using the checkbox next to each order.</li><li>Click **Create**.</li><li>Choose one of the following options:<ul><li>**Create Documents** – creates one document per order (same behavior as before).</li><li>**Create Grouping Documents** – groups multiple orders into fewer documents automatically.</li></ul></li></ol> When you choose **Create Grouping Documents**, the system groups orders automatically based on the document type: <ul><li> **Purchase Order**, **Purchase Quotation**, **Purchase Request** are grouped by **Vendor Name**</li><li>**Manufacturing Order** is grouped by **Item Name** and **Revision Name**</li><li>**Inventory Transfer Request** is grouped by **Target Warehouse**</li></ul> Only the document types that match your selection are shown, keeping the screen clean and easy to use. |
| New | MRP | You can now consolidate recommendations before creating documents. It gives you cleaner recommendation lists and better quantity control. Here's how it works: <ol><li>Go to **CompuTec MRP** > **Order Recommendations** > **Recommendation Details**.</li><li>Select multiple recommendations using the checkbox next to each order. The selected orders need to have the same values in the following fields:<ul><li>**Order Type**</li><li>**Item Code**</li><li>**Revision Code**</li><li>**Due Date**</li><li>**To Warehouse**</li></ul></li><li>Click **Consolidation** > **Consolidate Recommendations**.</li><li>The system automatically sums all quantities and shows one consolidated recommendation.</li></ol> You can always see which recommendations were included, and click **Undo Consolidation** to go back to the original list. |
| Fixed | MRP | Fixed an error that could prevent **Recommendation Details** from opening, ensuring uninterrupted planning work. |
| Fixed | MRP, ProcessForce | MRP scenarios now run without system errors, making planning runs more stable and reliable. |

## CompuTec MRP 3.2512.2

**Release Date: 3 December 2025**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| Fixed | MRP | Fixed an issue where decimal places were not applied correctly in MRP calculations despite the configured decimal precision settings. Decimal values are now displayed and calculated according to the defined parameter. |

## CompuTec MRP 3.2510.1

**Release Date: 29 October 2025**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| Bug | MRP | Issues with Order Recommendation |

## CompuTec MRP 3.2508.2

**Release Date: 04 August 2025**

| Issue Type | Components | Release Note |
| --- | --- | --- |
| Bug | .netCore , MRP | MRP – Item Selection: Setting Internal Lead Time to 0 (zero) is not working as expected. |
