---
sidebar_position: 2
---

# Work with the Outgoing Invoice List

The **Output Invoices** list in **CompuTec KSeF** shows the outgoing documents that CompuTec KSeF prepares and sends to KSeF. Use the list to find invoices, check their status, and open the invoice details.

## Before you start

Before you begin, make sure that:

- **CompuTec KSeF** is installed and configured for the company. [Read more](/docs/ksef/administrator-guide/configuration)
- You have the outgoing invoice authorization. [Read more](/docs/ksef/administrator-guide/configuration/config-sap-auth)

## Open outgoing invoices

To open outgoing invoices, follow these steps:

1. Log in to the **CompuTec AppEngine Launchpad**.
2. Choose the company.
3. Open **CompuTec KSeF**.
4. Select **Output Invoices**.
5. The **Output Invoices** list opens. **Items** in the header shows the number of invoices in the list.

   ![Output Invoices list with the Reference Number, KSeF Number, Integration Status, and XML Generation Status filters, the Refresh and Export buttons, and a table of invoices](./media/output-list/01-ksef-outgoing-list.png)

To reload the list, click **Refresh**.

## Filter outgoing invoices

You can filter the list by:

- **Reference Number** – The reference number of the invoice.
- **KSeF Number** – The number assigned by KSeF.
- **Integration Status** – The stage of sending the invoice to KSeF.
- **XML Generation Status** – The result of generating the XML file: **Open**, **Success**, or **Error**.

Click **Adapt Filters** to show more filters:

- **Offline Mode** – Whether the invoice was processed in offline mode.
- **Submit Date From** and **Submit Date To** – The range of submit dates.

![Adapt Filters window for Output Invoices showing the optional Offline Mode, Submit Date From, and Submit Date To filters](./media/output-list/02-ksef-outgoing-adapt-filters.png)

To filter the list, follow these steps:

1. Enter or select the filter values.
2. Click **Go**.

To remove the filter values, click **Clear**.

### Integration statuses

**Integration Status** can have the following values: **Open**, **Processing**, **Submitted**, **Success**, **Error**, **Received Error**, and **Cancelled**. For a description of the statuses, see [**About Integration Status**](/docs/ksef/user-guide/outgoing-invoices/send-outgoing-inv#about-integration-status).

## Review the outgoing invoice list

The list shows the following columns:

| Column | Description |
| --- | --- |
| **Reference Number** | Reference number and internal code of the invoice. |
| **KSeF Number** | Number assigned by KSeF after successful processing. |
| **Integration Status** | Stage of sending the invoice to KSeF. |
| **XML Status** | Result of generating the XML file. |
| **Offline** | Whether the invoice was processed in offline mode. |
| **Submit Date** | Date and time of sending. |
| **Base Document** | SAP Business One document that the invoice was created from, shown as the object type and the internal document number (DocEntry). For example, `13 - 836` is the A/R invoice with DocEntry 836. |

To open the invoice details, click the invoice row. For more information, see [**View Outgoing Invoices**](/docs/ksef/user-guide/outgoing-invoices/view-outgoing-invo).

## Result

You can find outgoing invoices, filter them, and check their status.

## Next steps

To review the details of an invoice, see [**View Outgoing Invoices**](/docs/ksef/user-guide/outgoing-invoices/view-outgoing-invo).
