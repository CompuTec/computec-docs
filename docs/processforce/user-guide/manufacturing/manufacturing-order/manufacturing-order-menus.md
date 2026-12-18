---
sidebar_position: 2
---

# Manufacturing Order Menus

The **Manufacturing Order** context menu gives you quick access to the functions you use while you run production. From one menu, you can issue and receive materials, record time, create quality control tests, manage subcontracting, open reports, and update costs and planning data.

This article describes each option in the context menu of the Manufacturing Order header and links to the articles with detailed instructions.

## Open the context menu

To open the context menu of a Manufacturing Order, follow these steps:

1. Open the Manufacturing Order.
2. Right-click an empty area of the Manufacturing Order form.
3. Done! The context menu opens. Options with an arrow open a submenu.

:::info[Note]

The options available depend on the status of the Manufacturing Order. For example, the **Issues and Receipts** options require the status **Released** or **Started**. For details about statuses, read [**Manufacturing Order Statuses**](./manufacturing-order-statuses.md).

:::

Some rows of the Manufacturing Order have their own context menu. For example, right-click a document row on the **Documents** tab to roll back that document, or a resource row to create a Time Booking for that resource only.

## Context menu options

The context menu has these options:

| Option | What it does |
| --- | --- |
| **Duplicate** | Creates a copy of the Manufacturing Order. |
| **New Activity** | Creates an SAP Business One activity linked to the Manufacturing Order. See [Document and activity options](#document-and-activity-options). |
| **Related Activities** | Shows the activities linked to the Manufacturing Order. See [Document and activity options](#document-and-activity-options). |
| **Recalculate Lead Time** | Recalculates the planned start and end dates of the Manufacturing Order. See [Planning options](#planning-options). <!-- TODO: verify this description with developers. --> |
| **Issues and Receipts** | Opens a submenu to issue components, receive products, and transfer materials. See [Issues and Receipts](#issues-and-receipts). |
| **Recording Time** | Opens a submenu to record and review time. See [Recording Time](#recording-time). |
| **Quality Control** | Opens a submenu to create and open Quality Control Tests. See [Quality Control](#quality-control). |
| **Subcontracting** | Opens a submenu to create service purchase documents and review subcontracting. See [Subcontracting](#subcontracting). |
| **Reports** | Opens a submenu with material availability reports. See [Reports](#reports). |
| **Refresh Planned Costs** | Updates the planned costs with the current standard costs. See [Cost options](#cost-options). |
| **Time and Cost Details** | Compares the planned and actual quantities and costs of the Manufacturing Order. See [Cost options](#cost-options). |
| **Create Semi-finished Products** | Creates Manufacturing Orders for the semi-finished items of the Bill of Materials. See [Planning options](#planning-options). |
| **Operation Binding** | Changes which components are bound to which operations in this Manufacturing Order. See [Planning options](#planning-options). |
| **Operation Relation Map** | Shows how the operations of the Manufacturing Order are connected. See [Operation Relation Map](#operation-relation-map). |
| **Recorded Values for Item Properties** | Opens the **Item Properties** window for the items of the Manufacturing Order. For each property, it shows the expected value or range (**Value** and **Value To**), the **Recorded Value**, the employee who recorded it, and remarks. For details, read [**Item Properties**](../../item-details/item-properties.md). <!-- TODO: confirm with developers where the recorded values come from (for example Quality Control tests or Manufacturing Order receipts). --> |
| **Costed MOR Actual vs BOM** | Compares the actual costs of the Manufacturing Order with the Bill of Materials. See [Cost options](#cost-options). |

## Issues and Receipts

The **Issues and Receipts** submenu handles material issues, product receipts, and material transfers for the Manufacturing Order. The Manufacturing Order must have the status **Released** or **Started**.

![Manufacturing Order context menu with the Issues and Receipts submenu open, listing issue, receipt, and transfer options](media/manufacturing-order-menus/issues-and-receipts.png)

| Option | What it does |
| --- | --- |
| **Issue for Production** | Creates a Pick Order with the components of the Manufacturing Order, so you can issue them to production. For details, read [**Pick Order**](../pick-order.md). |
| **Issue Rework to Production** | Creates a Pick Order with the finished good item, so you can issue it back to production for rework. For details, read [**Rework**](../rework.md#issue-rework-to-production). |
| **Receipt from Production** | Creates a Pick Receipt for the finished good. For details, read [**Pick Receipt**](../pick-receipt.md). |
| **Coproduct Receipt** | Creates a Pick Receipt for the co-products. |
| **Scrap Receipt** | Creates a Pick Receipt for the scrap. |
| **Create Receipt for all Items (Final Goods, Scrap and Coproducts)** | Creates one Pick Receipt for the final goods, scrap, and co-products. |
| **Transfer Components** | Creates an Inventory Transfer for selected components. For details, read [**Inventory Transfer Request and Inventory Transfer**](../../inventory/inventory-transfer-request-and-inventory-transfer.md). |
| **Transfer Request Components** | Creates an Inventory Transfer Request for selected components. |
| **Inventory Transfer for all Items** | Creates an Inventory Transfer for all required items. |
| **Inventory Transfer Request for all Items** | Creates an Inventory Transfer Request for all required items. |
| **Issue Residual Quantities** | Creates a Goods Issue for the residual quantities of components. See [Issue residual quantities](#issue-residual-quantities). |

Inventory Transfers and Inventory Transfer Requests created from the Manufacturing Order reference it in the **Remarks** field.

### Issue residual quantities

Use **Issue Residual Quantities** to issue the residual quantities of components of a Manufacturing Order through a standard Goods Issue. The option is available in **CompuTec ProcessForce 3.2611.1** and later.

A residual quantity is a component quantity that backflushing couldn't issue because there wasn't enough stock. Residual quantities exist only for component lines with the **Issue Type** **Backflush** and **Accept Lower Quantity** selected. CompuTec ProcessForce shows them in the **Residual Quantity** column on the **Items** tab. For details, read [**Accept Lower Quantity**](../config-backflushing.md#accept-lower-quantity).

Without this option, CompuTec ProcessForce issues a residual quantity only with the next Goods Receipt for the Manufacturing Order. When no more Goods Receipts are planned, you must then create a dummy Goods Receipt to issue it. With **Issue Residual Quantities**, you issue the residual quantity directly.

#### Before you start

Before you begin, make sure that:

- The Manufacturing Order has at least one component line with a **Residual Quantity** greater than zero. If no line has a residual quantity, **Issue Residual Quantities** is disabled.
- The component's warehouse has stock for the residual quantity. CompuTec ProcessForce never issues more than the free stock in the warehouse of the component line.

#### Issue the residual quantities

To issue the residual quantities of a Manufacturing Order, follow these steps:

1. Open the Manufacturing Order.
2. Right-click the Manufacturing Order form and select **Issues and Receipts** > **Issue Residual Quantities**.

   ![Manufacturing Order context menu with the Issues and Receipts submenu open and Issue Residual Quantities marked with an arrow](media/manufacturing-order-menus/residual-quantities.png)

3. Done! CompuTec ProcessForce creates a Goods Issue for the residual quantities. The **Actual Quantity** of each issued component increases, and its **Residual Quantity** decreases by the same amount.

For each component line, CompuTec ProcessForce issues the smaller of two quantities: the residual quantity or the free stock in the line's warehouse.

- **Enough stock** – The whole residual quantity is issued, and **Residual Quantity** becomes `0`.
- **Not enough stock** – CompuTec ProcessForce issues the available stock. The rest stays in **Residual Quantity**, and you can issue it later.
- **No stock** – CompuTec ProcessForce doesn't create a Goods Issue and shows the message "No residual quantity could be issued".

**Example**: A Manufacturing Order for 5 pieces needs 20 units of a component, but only 10 units are in stock. When you receive the 5 pieces, backflushing issues 10 units, and **Residual Quantity** shows `10`. After 10 more units arrive in the warehouse, select **Issue Residual Quantities**. CompuTec ProcessForce creates a Goods Issue for 10 units, **Actual Quantity** shows `20`, and **Residual Quantity** shows `0`.

:::note[Info]

To issue residual quantities for all open Manufacturing Orders at once, run the **Issue Residual Quantities** job in the **CompuTec AppEngine Administration Panel**. For details, read [**About the Issue Residual Quantities job**](/docs/processforce/processforce-plugins/processforce#about-the-issue-residual-quantities-job).

:::

## Recording Time

The **Recording Time** submenu lets you record time against the Manufacturing Order and review the recorded time.

![Manufacturing Order context menu with the Recording Time submenu open, listing Time Bookings, Time Recording Report, and Actual Tasks Progress Report](media/manufacturing-order-menus/recording-time.png)

| Option | What it does |
| --- | --- |
| **Time Bookings** | Creates a Time Booking with all resources of the Manufacturing Order and their times. For details, read [**Time Bookings**](../time-booking/time-bookings.md). |
| **Time Recording Report** | Lists all Time Bookings and Time Corrections of the Manufacturing Order. For details, read [**CompuTec ProcessForce costing for time entries**](../time-booking/computec-processforce-costing-for-time-entries.md). |
| **Actual Tasks Progress Report** | Lists the active CompuTec PDC tasks of the Manufacturing Order. Available when the Manufacturing Order has the status **Released**, **Started**, or **Finished**. |

## Quality Control

The **Quality Control** submenu lets you create and open Quality Control Tests for the Manufacturing Order.

![Manufacturing Order context menu with the Quality Control submenu open, listing options to create and open Quality Control Tests and Pools](media/manufacturing-order-menus/quality-control.png)

| Option | What it does |
| --- | --- |
| **Create Quality Control Test/Pool for Final Good** | Creates a Quality Control Test, or a Test Pool, for the final good from a Test Protocol that you select. |
| **Open Quality Control Test/Pool for Final Good** | Shows the Quality Control Tests and Test Pools of the final good. |
| **Open all Quality Control Tests/Pools for MOR** | Shows all Quality Control Tests and Test Pools of the Manufacturing Order. |

Only Test Protocols with the **Manufacturing Order** checkbox selected appear in the list. For details, read [**Quality Control Tests from a Manufacturing Order**](../../quality-control/quality-control-test/quality-control-tests-from-a-manufacturing-order.md.md).

## Subcontracting

The **Subcontracting** submenu lets you create purchase documents for subcontracted services and review subcontracting documents of the Manufacturing Order.

![Manufacturing Order context menu with the Subcontracting submenu open, listing two reports and two options to create service purchase documents](media/manufacturing-order-menus/subcontracting.png)

| Option | What it does |
| --- | --- |
| **Subcontracting Procurement Report** | Lists all Purchase Orders linked to the Manufacturing Order. |
| **Subcontracting Material Report** | Lists all material transfers to and from the subcontractor for the Manufacturing Order. |
| **Create Purchase Order for service** | Creates a Purchase Order for the service item. The supplier comes from the subcontractor code of the Manufacturing Order, and the Manufacturing Order number and planned quantity are copied into the Purchase Order. |
| **Create Purchase Request for service** | Creates a Purchase Request for the service item. |

For details, read [**Subcontracting process flow**](../../subcontracting/subcontract-assembly-and-free-issue-materials/process-flow.md).

## Reports

The **Reports** submenu opens reports about material availability for the Manufacturing Order.

![Manufacturing Order context menu with the Reports submenu open, listing Materials Shortage and Available-To-Promise](media/manufacturing-order-menus/reports.png)

| Option | What it does |
| --- | --- |
| **Materials Shortage** | Shows the stock and the shortage quantity of each raw material. The report shows the shortage for the warehouse of the Manufacturing Order and the total shortage across all warehouses. |
| **Available-To-Promise** | Opens the Available-To-Promise report for the finished good. You can open the same report from the item master data. |

## Document and activity options

Use these options to copy the Manufacturing Order and to link it with SAP Business One activities:

- **Duplicate** – Creates a copy of the Manufacturing Order.
- **New Activity** – Creates an activity with the document type and number of the Manufacturing Order.
- **Related Activities** – Opens the Activity Report with all activities linked to the Manufacturing Order.

:::warning[Important]

To use activities for Manufacturing Orders, you must create an internal or dummy Business Partner code first. For details, read [**Activities for CompuTec ProcessForce documents**](../../activities-for-computec-processforce-documents.md).

:::

## Cost options

Use these options to review and update the costs of the Manufacturing Order:

- **Refresh Planned Costs** – Updates the planned costs of the Manufacturing Order with the current standard costs. Use it when standard costs change after you create the Manufacturing Order. For details, read [**Refresh Planned Costs**](./costed-manufacturing-order.md#refresh-planned-costs).
- **Time and Cost Details** – Opens the **Costed Manufacturing Order** window. It compares the planned and actual quantity, material cost, resource cost, fixed and variable overhead, total cost, and cost per unit of the Manufacturing Order, and shows the variance. The **Planned/Actual Material Costs** and **Planned/Actual Resource Costs** tabs show the same comparison for each item and resource. You can take the planned costs from the Manufacturing Order or from a Costed BOM Snapshot. For details, read [**Costed Manufacturing Order Report**](./costed-manufacturing-order.md).
- **Costed MOR Actual vs BOM** – Compares the actual costs of the Manufacturing Order with the planned costs from the Bill of Materials. For details, read [**Costed Manufacturing Order Report**](./costed-manufacturing-order.md).

## Planning options

Use these options to update the planning data and the production structure of the Manufacturing Order:

- **Recalculate Lead Time** – Recalculates the planned start and end dates of the Manufacturing Order, for example after you change the quantity, the resources, or the dates. The calculation uses the scheduling method of the Manufacturing Order (forward or backward). For details, read [**Manufacturing Order Recommended Start/End Date**](./recommended-start-end-date.md). <!-- TODO: verify this description with developers. -->
- **Create Semi-finished Products** – Creates Manufacturing Orders for the semi-finished items in the Bill of Materials of the Manufacturing Order. For details, read [**Semi-finished items**](../../formulations-and-bill-of-materials/bill-of-materials/multi-level-bill-of-materials/semi-finished-items.md).
- **Operation Binding** – Changes which components are bound to which operations, for this Manufacturing Order only. Select an operation row and an item row, and then use the arrows to bind them. For details, read [**Manufacturing Order Operation Bind**](../../formulations-and-bill-of-materials/production-process/overview.md#manufacturing-order-operation-bind).

## Operation Relation Map

Select **Operation Relation Map** to open a chart that shows how the operations of the Manufacturing Order are connected.

![Operation Relation Map showing three operations of a Manufacturing Order as tiles connected by arrows](media/manufacturing-order-menus/operation-reation-map.png)

Operations usually follow a linear sequence, where one operation must finish before the next one starts. The chart also shows operations that run in parallel or follow custom dependencies.

### Operation tile

Each operation is shown as a tile with these details:

- **Name** and **Sequence** of the operation
- **Status**
- **Total time**
- **Planned start** and **Planned end**
- **Planned quantity**
- **Actual start** and **Actual end**
- **Actual Quantity**, **Scrap quantity**, and **Rework quantity**

![Operation tile for operation 01 Mix & Pack with the status Not Started, a planned quantity of 20, and zero actual, scrap, and rework quantities](media/manufacturing-order-menus/operation-reation-map.png)
