---
sidebar_position: 12
toc_max_heading_level: 4
---

# Stock Counting

The new Stock Counting is created based on an empty document created in CompuTec WMS. Next, it is sent to SAP Business One.

In the old Stock Counting, an SAP Business One user created a document based on which a list was displayed in CompuTec WMS. After enabling the old Stock Counting, you can use all of the checkboxes from this view - both for the old and new option versions.

![Stock Counting](./media/cc-stock-counting1.png)

## Configuration Options

### New Stock Counting

#### After saving, auto return to {#StockCountingSelectWorkflowItemDetailsReturn}

Defines the form to return to after saving Item Details on a document. You can choose either the Document Details or the Item Details.

#### Display message after adding batches {#SCDemonstrateSpecificMessageAfterAddingBatch}

Configures a message that will be displayed after adding a Batch. The message can be based on an SQL query.

#### Hide In Warehouse Quantity Information {#StockCountingHideInWhsQtyInfo}

Hides the warehouse quantity information, preventing the CompuTec WMS user from viewing the system quantity

#### Mark updated rows as counted during Stock Counting {#StockCountingAfterUpdateLineMarkAsCounted}

Marks all rows added in the CompuTec WMS as counted in SAP.

#### Auto add SU content {#StockCountingAutoAddSUContent}

Enabling this option allows you to add an entire Storage Unit (along with its contents).

#### Fill SU content during Saving to SAP {#StockCountingFillSUContentDuringSavingToSAP}

When checked, all items in the Storage Unit are saved only after clicking the "Save to SAP" button, rather than during the entry of specific lines. This can help speed up the counting process.

#### Hide save button {#StockCountingHideSaveButton}

Hides the Save button from the Stock Counting screen in the WMS Client. When enabled, users will not be able to manually save the document from the standard interface.

![Hide save button](./media/hide-save-button.png)

#### Hide preview button {#StockCountingHidePreviewButton}

Hides the Preview button from the Stock Counting screen. This removes the ability to open the Preview List before saving the document.

![Hide preview button](./media/hide-preview-button.png)

#### Always display Preview List on Document Details screen {#StockCountingAlwaysDisplayPreviewList}

Automatically opens and displays the Preview List when entering the Document Details screen. This ensures users always see the preview of counted items without needing to manually open it.

#### Force manual quantity confirmation {#StockCountingForceManualQty}

Requires the user to manually confirm the entered quantity during Stock Counting.

### Old Stock Counting

#### Scan DocNum on the Base Document selection window {#StockCountingScanDocNum}

When enabled, you can scan a document by DocNum instead of DocEntry if a base document is selected.

#### Force manual quantity confirmation

After scanning required prefixes (Warehouse, Vendor, Item, Quantity, Batch number), the application forces manual confirmation of the quantity, rather than automatically confirming it after scanning a barcode with the quantity.

#### Stock Counting: automatically choose Bin Location on Batch scanning {#StockCountingCheckAutomaticallyChooseBinForBatch}

Automatically selects the Bin Location when scanning a Batch, if the batch is located in only one bin.

The Stock Counting functionality in SAP Business One, integrated with CompuTec WMS, offers flexibility and efficiency in managing stock verification processes. Whether using the new or old Stock Counting methods, these features enable businesses to streamline their operations by automating tasks like batch handling, bin location selection, and quantity confirmation.
