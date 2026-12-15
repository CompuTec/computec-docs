---
sidebar_position: 13

---

# Receipt Backflush

**Receipt Backflush** is a backflush method for Bill of Materials and Manufacturing Order lines. You select it in **Issue Type** for items and in **Receipt Type** for co-products and scrap. It calculates backflushed quantities from the current finished product receipt only. Previous receipts, previous transactions, and the total planned quantity are not taken into account.

Use it when a line should follow only the receipts that happen from now on – for example, when you add a backflushed item to a Manufacturing Order in the middle of production.

:::info[Note]

**Available from**: **CompuTec ProcessForce 3.2612.1**.

:::

## How Receipt Backflush calculates quantities

When you create a **Receipt from Production** for the finished product, **CompuTec ProcessForce** calculates the quantity for each **Receipt Backflush** line with this formula:

```text
quantity = (line Planned Quantity / Manufacturing Order Planned Quantity) × current receipt quantity
```

The line **Planned Quantity** comes from the line **Formula**, as for other issue types.

**CompuTec ProcessForce** creates these documents automatically:

- **Goods Issue** for lines on the **Items** tab.
- **Goods Receipt** for lines on the **Co-products** and **Scrap** tabs.

### Compare the methods

| Method | How the quantity is calculated |
| --- | --- |
| **Manual** | Nothing is backflushed. You issue or receive the quantity yourself. |
| **Backflush** | Cumulative. Uses all finished product receipts on the Manufacturing Order so far, including receipts made before the line was set to **Backflush**. Previous transactions and **Residual Quantity** are taken into account. |
| **Fixed Backflush** | The full planned quantity of the line is backflushed with the first receipt. [Read more](/docs/processforce/user-guide/manufacturing/fixed-quantity-backflushing) |
| **Receipt Backflush** | Uses the current receipt only. Previous receipts, previous transactions, and the total planned quantity are ignored. **Residual Quantity** is not used. |

### Example

A Manufacturing Order has a **Planned Quantity** of 100. An item, a co-product, and a scrap line each have a **Planned Quantity** of 100.

1. All lines are set to **Manual**. You receive 5 units of the finished product. Nothing is issued or received for the lines.
2. You change the lines to a backflush method and receive 10 more units.

| Method after step 2 | Item (Goods Issue) | Co-product and scrap (Goods Receipt) |
| --- | --- | --- |
| **Backflush** | 15 – (100 / 100) × (5 + 10). It also catches up on the first 5 units. | 15 |
| **Receipt Backflush** | 10 – (100 / 100) × 10. Only the current receipt counts. | 10 |

<!-- TODO: verify that standard Backflush gives 15 for co-products and scrap in this scenario (QA confirmed 15 for items only) -->

## When to use Receipt Backflush

Use **Receipt Backflush** when:

- You add a backflushed item to a Manufacturing Order in the middle of production, and it should not catch up on earlier receipts.
- The issued quantity should follow new receipts only.
- You want to control the issue for the next finished product receipt. For example, define two item codes for the same component, select **Accept Lower Quantity**, and manage the quantity by changing the line **Planned Quantity** or the stock in the line warehouse.

## Set Receipt Backflush on a line

You can select **Receipt Backflush** on the **Bill of Materials** and the **Manufacturing Order**, in these columns:

| Tab | Column |
| --- | --- |
| **Items** | **Issue Type** |
| **Co-products** | **Receipt Type** |
| **Scrap** | **Receipt Type** |

<!-- TODO: verify how phantom items show Receipt Backflush on the Manufacturing Order -->

To set **Receipt Backflush** on a Manufacturing Order line, follow these steps:

1. Open the **Manufacturing Order**.
2. Go to the **Items**, **Co-products**, or **Scrap** tab.
3. Select **Receipt Backflush** for the line:

   - On the **Items** tab, in the **Issue Type** column.

   ![Manufacturing Order Items tab with the Issue Type drop-down open, showing Manual, Backflush, Fixed Backflush, and Receipt Backflush](media/receipt-backflush/receipt-back1.png)

   - On the **Co-products** and **Scrap** tabs, in the **Receipt Type** column.

   ![Manufacturing Order Co-products tab with the Receipt Type drop-down open and Receipt Backflush highlighted](media/receipt-backflush/receipt-back2.png)

   ![Manufacturing Order Scrap tab with Receipt Backflush selected in the Receipt Type column of the scrap line](media/receipt-backflush/receipt-back3.png)

4. Save the Manufacturing Order:

   - For a new Manufacturing Order, click **Add & View**.
   - For an existing Manufacturing Order, click **Update**.
5. Done! The next **Receipt from Production** for this Manufacturing Order backflushes the line based on that receipt only.

You can set **Receipt Backflush** on a Bill of Materials line the same way. New Manufacturing Orders created from that Bill of Materials copy the setting.

:::info[Note]

**Receipt Backflush** is never set by default. When you add an item to a line, the default **Issue Type** or **Receipt Type** comes from **Issue Method** in **Item Master Data** > **Production Data**, which offers only **Manual** and **Backflush**. Select **Receipt Backflush** on the line yourself.

:::

## Accept Lower Quantity and Residual Quantity

**Accept Lower Quantity** works with **Receipt Backflush** in the same way as with **Backflush**. If there is not enough stock, **CompuTec ProcessForce** issues the available quantity and the receipt can still be posted.

**Residual Quantity** is not used or updated for **Receipt Backflush** lines. The missing quantity is not recorded and is not issued with later receipts. The **Residual Quantity** of a **Receipt Backflush** line stays `0`.

For more information about **Accept Lower Quantity** and **Residual Quantity** with standard **Backflush**, read [**Configure Backflushing**](/docs/processforce/user-guide/manufacturing/config-backflushing#accept-lower-quantity).

## Pick Receipt, Materials Shortage, and rollback

- **Pick Receipt**: co-product and scrap lines with **Receipt Backflush** are not added to the **Pick Receipt**. They are received automatically when the finished product receipt is posted.
- **Materials Shortage**: when you open **Materials Shortage** from the **Pick Receipt** context menu, the required quantity of a **Receipt Backflush** line is (line **Planned Quantity** / Manufacturing Order **Planned Quantity**) × picked quantity.
- **Rollback**: when you roll back a production receipt, a non-inventory **Receipt Backflush** item gives back only the quantity of the rolled back receipt. [Read more](/docs/processforce/user-guide/manufacturing/documents-rollback)

## Limitations

- **Receipt Backflush** is not available for resources. The **Issue Type** for resource lines offers only **Manual** and **Backflush**.
- **Receipt Backflush** cannot be set as a default in **General Settings**, **Item Group**, **Item Details**, or **Item Master Data**.

## Related articles

- [**Configure Backflushing**](/docs/processforce/user-guide/manufacturing/config-backflushing) – backflushing basics and **Accept Lower Quantity**.
- [**Fixed Quantity Backflushing**](/docs/processforce/user-guide/manufacturing/fixed-quantity-backflushing) – backflush the full planned quantity with the first receipt.
- [**Pick Receipt**](/docs/processforce/user-guide/manufacturing/pick-receipt) – receive finished products, co-products, and scrap.
