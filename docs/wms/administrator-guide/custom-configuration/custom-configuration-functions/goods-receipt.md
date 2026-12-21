---
sidebar_position: 2
---

# Goods Receipt

This guide explains the settings and options available for configuring the Goods Receipt process. Each configuration point below provides flexibility and is designed to meet various business requirements.

---

![Goods Receipt](./media/custom-configuration-goods-receipt.webp)

## Options

### After picking an Item, auto return to {#GoodsReceiptSelectWorkflowItemDetailsReturn}

After picking an item, this option lets you choose the window to which the application should return.

<details>
<summary>Click here to expand</summary>
<div>
**Main Document Workflow**

![Quantity](./media/goods-receipt/main-document-workflow.png)

**Item Details WorkFlow**

![Quantity](./media/goods-receipt/item-details-workflow.png)
</div>
</details>

### Show Project selection {#GoodsReceiptShowProjectSelection}

When enabled, this setting displays the Project Selection form before the Remarks form during document creation, required for adding received items to a specific project.

![Document Details](./media/goods-receipt/show-project-selection.png)

### Default Project {#GoodsReceiptDefaultProject}

Set a default project to automatically appear on the Project Selection form, allowing quick selection by clicking the right arrow icon.

![Default Project](./media/goods-receipt/goods%20receipt-default-project.png)

### Enable saving to drafts {#GoodsReceiptEnableSaveToDraft}

Allows users to save documents as drafts, ideal for partially completed transactions or documents pending final review.

<details>
<summary>Click here to expand</summary>
<div>

By default, the option is switched off, and the Remarks window looks like this:

    ![Draft](./media/goods-receipt/gr-remarks.png)

When the option is enabled, the Remarks window will appear as shown below:

    ![Draft](./media/goods-receipt/gr-remarks-01.png)
</div>
</details>

### Enable saving documents when drafts ON {#GoodsReceiptEnableSaveDocWhenDraftsOn}

This option gives users the choice, on the Remarks form, to save a transaction either as a completed document or a draft. When the option is checked, two options are available in the Remarks field:

![Draft](./media/goods-receipt/gr-drafts-on.png)

### Force manual quantity confirmation {#GoodsReceiptForceManualQty}

When this setting is enabled, users must manually confirm the quantity even if scanned, ensuring accuracy before finalizing.

### Enable adding Items from multiple Warehouses {#GoodsReceiptEnableAddingItemDifferentWarehouse}

This option allows the addition of items from various warehouses. If enabled, a warehouse selection window appears during the transaction.

### Enable adding Items with empty Bin Code field {#GoodsReceipEnableAddingItemWithEmptyBinCode}

This option allows adding items without specifying a Bin Code. Such items are assigned to the first available bin within a warehouse using bin locations.it allows to add Items without Bin Code to a Warehouse with Bin Locations. An Item with an empty Bin Code will be assigned to the first available bin if enabled.

### Show Cost Dimensions {#GoodsReceipShowCostDimensions}

This option lets you add a button on the Quantity form leading to the Cost Dimensions form, giving visibility and control over item cost details.

### Keep selected Bin Location after adding an item {#GoodsReceiptKeepSelectedBinLocation}

after picking an Item, the Bin Location field will not be cleared (keeping the same Bin Location).

---
These Goods Receipt settings provide flexible options to optimize the item intake process. Configuring these options allows users to tailor the experience to specific needs, enhancing control over project allocation, warehouse management, and documentation accuracy.
