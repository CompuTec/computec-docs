---
sidebar_position: 4
---

# Delivery

The **Delivery** settings allow you to configure how the **Delivery** transaction behaves in **CompuTec WMS**. You can customize document creation workflows, scanning behavior, batch and serial number handling, Storage Unit processing, document dates, and other transaction options.

![Screenshot showing delivery configuration workflow options and related controls in the WMS settings screen](media/delivery/delivery11.png)

## Available settings

The following sections describe each available setting and its effect on the **Delivery** process.

### Delivery workflow {#DeliveryWorkflowType}

Select the workflow used when creating **Delivery** documents from **Pick Lists**.

<details>
<summary> Available options</summary>
<div>
- **Default Workflow**

    ![Screenshot showing default workflow selection option in delivery workflow settings](./media/delivery/default-workflow.png)

- **Customer-Date Workflow**

    ![Delivery workflow customer date option showing customer selection screen](./media/delivery/customer-selection.png) ![Delivery workflow customer date option showing date picker screen](./media/delivery/pick-date.png)

- **Date-Customer Workflow**

    ![Delivery workflow date customer option showing date picker screen](./media/delivery/pick-date.png) ![Delivery workflow date customer option showing customer selection screen](./media/delivery/customer-selection.png)
</div>
</details>

### Scanned SU validation {#DeliverySUValidationRule}

Controls how scanned **Storage Units** (**SUs**) are validated.

 <details>
<summary> Available options</summary>
<div>
- **Match selected Warehouse** – Only Storage Units from the selected warehouse can be scanned.
- **Match any base document Line** – Allows scanning only Storage Units that belong to the base document.
- **No validation** – No validation is performed.

:::info[Note]
When creating a **Delivery** from a base document (for example, a **Sales Order**), the warehouse is inherited from the base document. In this case, the **Match** selected **Warehouse** option has no effect.
:::
 </div>
</details>

### Display SU Only With Item From Base Document {#DisplaySUOnlyWithItemFromBaseDocument}

Displays only **Storage Units** that contain items included in the selected base document.

### Skip Storage unit details {#DeliverySkipStorageUnitDetails}

Skips the **Storage Unit Details** screen after scanning a **Storage Unit** and proceeds directly to the next step.

### Hide scanned SU on Item list {#DeliverySUHideScannedOnItemList}

By default, scanning a **Storage Unit** adds both the item quantity and a separate **Storage Unit** line to the item list. When enabled, only the item quantity is updated and the **Storage Unit** line is hidden.

### Hide SU {#DeliveryHideSU}

Hides **Storage Unit** information in the **Delivery** transaction.

### Show Project selection {#ShowDeliveryProjectSelection}

Displays the **Project Selection** window before the **Remarks** window.

### Default Project {#DeliveryDefaultProject}

Selects the project automatically assigned to newly created **Delivery** documents.

### Enable saving to drafts {#TmpDelivery}

Allows users to save **Delivery** transactions as draft documents.

![Delivery remarks screen with save draft button visible on a mobile style interface](media/1.png)

### Enable saving documents when drafts ON {#AllowNoDeliveryDraft}

When drafts are enabled, allows users to choose whether to save the transaction as a draft or as a final document.

![Delivery save options screen with choice to save as draft or final document](media/2.png)

### Scan DocNum on Base Document selection window {#DeliveryScanDocNumBaseDocument}

Allows scanning the document number (**DocNum**) on the **Base Document** selection window instead of scanning the internal document entry (**DocEntry**).

### Pick only preselected Batches and Serials {#DeliveryPickOnlyPreSelectedBatchesAndSerials}

Restricts batch and serial number selection to values already assigned in the source document. This option applies only when creating a **Delivery from a Pick List** or from a **Sales Order** with preassigned batches or serial numbers.

### Pick only preselected Batches when using Pick List {#DeliverycWhenUsingPickListPickOnlyPreSelectedBatches}

Displays only batches preselected in the **Pick List**.

### Forbid ordering greater quantities than on Order {#DeliveryBlockIssueMoreThanOnOrder}

Prevents issuing a quantity greater than the quantity defined in the base document.

![Delivery settings screenshot showing restriction on issuing larger quantities than ordered](media/3.png)

### Enable adding attachments {#DeliveryEnableAddAttachment}

Allows users to attach files to **Delivery** documents.

### Block item adding by scanning {#DeliveryPreventAddItemOnScan}

Prevents adding new item lines by scanning item barcodes. Items must be selected manually.

### Force manual quantity confirmation {#chbDeliveryPartScanBlockCode}

Requires users to manually confirm the entered quantity. Scanning a barcode does not automatically confirm the quantity.

### Enable Packing Slip {#DeliveryEnablePackingSlip}

Enables **Packing Slip** support for **Delivery** documents.

### Disable Auto Allocation Batch/Serial Items When Source Document is Pick List and Item Issue Primarily by = "Bin Location" {#DeliveryDisableAutoAllocationForPrimarilyByBin}

Disables automatic batch and serial number allocation when the source document is a **Pick List**, and the item is configured with ``Issue Primarily By = Bin Location``. Users must manually select the required batches or serial numbers during Delivery creation.

### Allow to change Document date {#DeliveryEditDocumentDate}

Allows users to modify the **Document Date** before saving the Delivery document. When disabled, the **Document Date** cannot be changed in the **Delivery** transaction.

### Allow to change Delivery date {#DeliveryEditDeliveryDate}

Allows users to modify the **Delivery Date** before saving the **Delivery** document. When disabled, the **Delivery Dat**e cannot be changed in the **Delivery** transaction.

### Show Cost Dimensions {#DeliveryShowCostDimensions}

Displays a **Cost Dimensions** button on the **Quantity** screen, allowing users to assign cost dimensions during the transaction.

### Hide Customer Ref. No. for Delivery from base document {#DeliveryHideCustomerRefNo}

Hides the **Customer Ref. No. field** on the **Remarks** screen when creating a **Delivery** from a base document. If multiple base documents are used, the first available **Customer Reference Number** is still copied to the document.

### Use Sales UoM from Base Document {#DeliveryUseSalesUoMFromBaseDocument}

Displays quantities using the **Sales Unit of Measure** defined in the base document while processing actual inventory quantities.

:::info[Note]
Saving **Delivery** drafts is not supported when this option is enabled.
:::

### Skip SAP Allocation Quantity {#DeliverySkipSAPAllocationQuantity}

Disables **SAP Business One** automatic **Batch and Serial Number** allocation. This option is intended for custom allocation scenarios.

### Disable transaction during save {#DeliveryDisableTransaction}

Locks the transaction while it is being saved to prevent additional user actions until the save process is complete.

### Freight cost handling {#DeliveryFreightType}

Defines how freight costs are copied from the base document.

<details>
<summary> Available options</summary>
<div>
- **Partial Freight** – Copies freight proportionally. This is the default behavior.
- **Full freight for first Delivery only** – Applies the full freight amount only to the first Delivery.
- **Always charge full freight** – Applies the full freight amount to every Delivery created from the base document.
</div>
</details>

## Legacy configuration (version 1.00)

:::info[Note]

The information below applies only to customers migrating from **CompuTec WMS 1.00**.

Starting with **version 2.00**, the **Delivery** configuration was redesigned. Most options from version 1.00 were removed and can now be implemented using the **Custom Query Manager**.

Expand the section below to see how to recreate the previous functionality.
:::

<details>
<summary>Show migration examples</summary>

Old View of the Delivery tab:

    ![Screenshot of the old delivery tab layout with removed checkboxes](./media/delivery/delivery-tab.png)

The following checkboxes have been removed from the Delivery tab:
    - Show document drafts
    - Extra field in Order query
    - Sales Orders sorting order
    - Issue only Batches from MOR for selected BPs
    - Show only Pick Lists with Picked status.

To access the previously available options, you now need to create a custom SQL query using the Custom Query Manager.

    ![Screenshot showing enable custom query manager option within delivery settings](./media/delivery/enable-custom-query-manager-delivery.png)

Below is an overview of how to replace the removed functions (refer to the numbered points in the screenshots):

    ![Screenshot showing custom query manager delivery configuration interface with numbered explanation markers](./media/delivery/custom-query-manager-delivery.png)

    ![Screenshot of the WMS custom configuration menu highlighting delivery custom query access](./media/delivery/wms-custom-configuration.png)

**Example for Show document drafts option (1)**

Changing T0."CardName" AS "Field4" line to T0."DocStatus" AS "Field4" (instead of customer name there will be a document status - if it is open or closed).

    ![Screenshot of custom query SQL form with SQL editor and delivery query fields](./media/delivery/custom-query-sql-form.png)

    ![Screenshot of SQL query editor showing document status field change example](./media/delivery/sql-query.png)

**Examples for Sales Orders sorting order and Extra field in Orders query options (2, 3)**

It is possible to use the option in four ways:

    | Previous sorting order options | Related commands |
    | --- | --- |
    | creationdate ascending | `"DocDate" ASC` |
    | creationdate descending | `"DocDate" DESC` |
    | duodate ascending | `"DocDuoDate" ASC` |
    | duodate descending | `"DocDuoDate" DESC` |

To adjust the sorting order, modifications are needed in the ORDER BY line. In the example below, the sorting was changed from creation date to document number (changing T0."DocDueDate" to T0."DocNum"). You can view the previous state and the outcome of this change here:

    ![Screenshot showing document number sorting order change in SQL query example](./media/delivery/doc-number-desc.png)

**Example for Issue only Batches from MOR for selected BPs option (4)**

In this case, lines need to be added in two specific locations (highlighted in the screenshot below):

A line must be included to ensure the filter functions correctly:

    ```
    AND (((@BaseDocEntry <= 0 AND @BaseDocLineNum < 0) AND ''='') OR ((@BaseDocEntry > 0  AND @BaseDocLineNum >= 0) AND (T0."U_MnfDocEntry" = (SELECT "U_DocEntry" FROM RDR1 WHERE "DocEntry" = @BaseDocEntry and "LineNum" = @BaseDocLineNum))))
    ```
![Screenshot of custom query SQL form highlighting batch filter entries for selected BPs example](./media/delivery/custom-query-sql-form.png)

**Example usage scenario**

1. Create a Sales Order.
2. Create a related Manufacturing Order.
3. Change the status of Manufacturing Order to Released.
4. Go to CompuTec WMS, choose Pick Receipt > New Production Receipt and choose the Manufacturing Order.
5. Generate a Batch and save progress, by this creating a Batch for the Manufacturing Order.

Here you can check the process on screenshots:

    ![Pick Receipt Batches Setup](./media/delivery/pick-receipt-batches-setup.png)
    ![Order Selection](./media/delivery/order-selection-01.png)
    ![Document Details](./media/delivery/document-details.png)
    ![Batches](./media/delivery/batches.png)
    ![Batch Quantity](./media/delivery/batch-quantity.PNG)

Going to Delivery > From Sales Order, choosing the required document number (757 in this case). In Item details we add Batches assigned to the Manufacturing Order:

    ![Delivery item details screen showing batches assigned to a manufacturing order](./media/delivery/batches-01.png)

The only Batches available are the ones that were generated on receiving from Manufacturing Order.

**Example for Show only Pick Lists with Picked status option (5)**

In the default query it is required to find this line: `T0."Status" <> 'C'  and change it to T0."Status" = 'Y'`

The following screenshots illustrate an example query, the necessary changes, and the resulting output in CompuTec WMS:

    ![Delivery query example screenshot showing pick list status filter change](./media/delivery/delivery.png)

`T0."Status" <> 'C' changed to T0."Status" = 'Y'`

    ![Screenshot highlighting status line change in SQL query for picked pick lists](./media/delivery/status.png)

The result:

![Resulting pick list screen showing only documents with picked status](./media/delivery/pick-list.png)

This checkbox has been removed because the option to choose document drafts is now integrated directly into the application interface.

</details>
