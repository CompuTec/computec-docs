---
sidebar_position: 5
---

# Storage Unit Quick Transfer

Use the **SU Quick Transfer** transaction in **CompuTec WMS Client** to move a whole storage unit (SU) to another warehouse or bin location. You scan the SU, select the destination, and save. CompuTec WMS creates a stock transfer document in SAP Business One and shows the result on the screen.

## Before you start

Before you begin, make sure that:

- You are logged in to **CompuTec WMS Client**. [Read more](/docs/wms/administrator-guide/installation/wms-client/configuration#log-in-to-computec-wms-client)
- The storage unit you want to move is in stock and has an SU or SSCC code.
- (optional) To show the full-screen **Posted** message after the transfer, **Show new Success message** is selected in the client options. [Read more](/docs/wms/administrator-guide/installation/wms-client/configuration#configure-success-messages)

:::note[Video (optional)]

▶︎ **Watch:** [SU Quick Transfer Video](https://www.youtube.com/watch?v=XWdkcGahZqc)

The video shows the SU Quick Transfer process with a barcode scanner simulator. The video was recorded in an earlier version of CompuTec WMS Client, so some screens look different.

:::

## Transfer a storage unit

To transfer a storage unit, follow these steps:

1. In the main menu, select **SU Quick Transfer**.

        ![Stock Transfer](./media/select-transaction.jpg)

2. Scan the SU or SSCC code with the barcode scanner.

   (optional) To find the storage unit without scanning, use the filter bar to narrow the list of storage units by warehouse and bin location, and then select the storage unit.

        ![Scan SU](media/scan-su.jpg)

3. Select the destination. CompuTec WMS opens one of these windows, depending on the scanned storage unit:

   - **Destination Warehouse** – select the warehouse you want to move the storage unit to.
   - **Bin Location** – select the bin location you want to move the storage unit to.

        ![Choose Destination](media/choose-destination.jpg)

4. Click the **save** icon.

        ![Save Transaction](media/save-transaction.jpg)

5. Done! CompuTec WMS posts the stock transfer to SAP Business One.
