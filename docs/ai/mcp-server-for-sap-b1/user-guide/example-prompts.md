---
sidebar_position: 1
---

# Example Prompts for CompuTec MCP Server

A prompt is the question or instruction that you enter in your AI client. This article contains 24 prompts that you can copy and use with **CompuTec MCP Server**, grouped by business area. Many of them combine data from several areas of SAP Business One in one question.

## Before you start

Before you begin, make sure that:

- An AI client is connected to CompuTec MCP Server. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/)
- You use a test or demo company the first time you try a prompt.

:::info[Note]

The prompts contain example values, such as the item `FG-2001`, the batch `RM-2025-0847`, and the customer `C20001`. Replace them with values from your company. Some prompts contain placeholders in square brackets, for example `[country]`. Replace each placeholder with a real value before you send the prompt. Amounts use the local currency of your company.

If you use **CompuTec ProcessForce**, ask about Manufacturing Orders instead of Production Orders. ProcessForce creates a linked SAP Business One Production Order for each Manufacturing Order, and the status of the linked order doesn't always match the status of the Manufacturing Order. If you ask about Production Orders, the AI client can count too many orders or report wrong statuses.

:::

<!-- TODO: test each prompt on the demo database and adjust the wording and example values. -->

## Write prompts that give good answers

- **Be specific.** Include date ranges, item codes, customer codes, and warehouses when you have them. For example, "Overdue purchase orders" works, but "Open purchase orders with a delivery date before today, from vendors in Germany" works better.
- **Ask for a format.** Ask for a table, a ranking, a short summary, or a chart.
- **Ask in steps.** Start with a question, and then ask for the next step, for example "Now sort these by value" or "Write a reminder email to the three most overdue vendors".
- **Say which areas to connect.** The most useful answers combine data from several areas. Name them, for example "…and show the sales orders that wait for these late deliveries" or "…compare the production cost with the sales price".
- **Ask for the source.** Ask the AI client to name the documents behind its figures, and to tell you when a value is missing instead of estimating it.
- **Check the answer.** Compare the first answers with SAP Business One until you trust the results. Ask the AI client to open the record that it found, and check it. The quality of an answer depends on the quality of your data. [Read more](/docs/ai/mcp-server-for-sap-b1/user-guide/prepare-your-data)

## Prompts that create documents

Some prompts do more than read data. For example, prompt 10 asks the AI client to create purchase orders.

- Creating documents works only for users who have the **Allow MCP Server to execute modification commands** authorization. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/security-and-authorizations)
- Within the authorizations of the user in SAP Business One, the AI client can create final documents or drafts. We recommend drafts at the start: someone reviews each draft in SAP Business One before the final document is created.
- Documents created this way are saved under your name in SAP Business One.
- Users without the authorization still get the analysis, and they can create the documents themselves.

:::warning[Important]

Review every document that the AI client creates before you use it.

:::

## Production

Use these prompts to follow up on Production Orders, check costs, and plan capacity.

### 1. Late Production Orders

Find late production and check whether the materials are available.

```text
Show me all released Production Orders that are overdue or due this week. For each one, check whether every component on the Bill of Materials has enough stock in the issuing warehouse and flag any shortages. Sort by due date and include the linked sales order, if there is one.
```

### 2. Planned versus actual production

Compare planned and completed quantities to find where production falls short.

```text
For all Production Orders closed in the last 30 days, compare the planned quantity with the completed and rejected quantities. Show the 5 items with the biggest shortfall, and list any components that were issued above the planned quantity on those orders.
```

### 3. Bill of Materials cost breakdown

Check the cost structure of a finished good.

```text
Show the full Bill of Materials for item FG-2001, including all subassemblies. For each component, show the current cost price, required quantity per unit, and total cost. Summarize the material cost per finished unit and compare it to the selling price of the item.
```

### 4. Resource utilization

Check how busy your production resources are.

```text
What is the capacity load on our resources over the next 2 weeks, based on open Production Orders? Show which resources are above 90% of their available capacity and which have spare capacity. Include the Production Orders that cause the load on each overloaded resource.
```

### 5. Production cost variances

Find Production Orders where the actual costs differ from the plan.

```text
List all Production Orders closed this month where the actual component cost differs from the planned cost by more than 5%. Show the planned cost, actual cost, and variance in the local currency, and the components that caused the difference. Group the results by item.
```

## Purchasing and suppliers

Use these prompts to follow up on deliveries and to evaluate vendors.

### 6. Overdue purchase orders

See which deliveries are late and what waits for them.

```text
Show all open purchase orders with a delivery date in the past. For each one, show the vendor, items, open quantity, and days overdue, plus any sales orders or Production Orders waiting for those items. Sort by days overdue, most overdue first.
```

### 7. Vendor scorecard

Rank vendors by delivery reliability, returns, and price accuracy.

```text
Create a vendor scorecard for the last quarter. For each vendor, compare purchase order delivery dates with Goods Receipt PO dates and show the number of deliveries, on-time delivery rate, and average days late. Add goods returns as a percentage of goods received, and any price differences between purchase orders and A/P invoices. Rank vendors from worst to best.
```

### 8. Batch traceability

Trace a batch forward and backward, for example for a recall.

```text
Trace batch RM-2025-0847 forward and backward. Show which vendor delivered it and on which Goods Receipt PO, which Production Orders it was issued to, which finished-good batches those orders received, and which customers received those batches on deliveries. Present it as a traceability chain.
```

### 9. Expiry and shelf life

Find batches that are close to their expiry date.

```text
List all inventory batches that will expire within the next 60 days. Include the item name, batch number, warehouse, quantity on hand, and expiry date. Sort by days remaining, most urgent first, and calculate the total stock value at risk.
```

## Inventory

Use these prompts to manage stock levels and replenishment.

### 10. Reorder point analysis

Find items below the minimum stock level and prepare purchase orders. This prompt needs the modification authorization.

```text
Which items are currently below their reorder point? For each item, show current stock, reorder point, preferred vendor, last purchase price, and lead time in days. Rank by urgency, largest gap between stock and reorder point first. For the top 10, create draft purchase orders using the preferred vendor and standard order quantities.
```

### 11. Slow-moving inventory

Find stock that ties up money and warehouse space.

```text
Identify all items with stock on hand that have had zero goods issues in the last 90 days. Show the item code, description, quantity on hand, warehouse, stock value, and the date of the last movement. Sort by stock value, highest first, and calculate the total value of slow-moving inventory.
```

### 12. Warehouse stock distribution

See how inventory is spread across warehouses.

```text
Give me a stock distribution summary across all warehouses. For each warehouse, show the total number of distinct items, total stock value, and top 5 items by value. Then identify any items that exist in several warehouses where consolidation might reduce costs.
```

### 13. Purchase price variance

Find price changes from vendors.

```text
Compare the purchase prices on all Goods Receipt POs from this month with the prices from the same vendors last quarter. Flag any items where the unit price increased by more than 5%. Show the vendor, item, old price, new price, percentage change, and the total cost impact based on this month's quantities.
```

## Finance

Use these prompts for receivables, cash flow, margins, and budgets.

### 14. Receivables aging and collections

Set collection priorities by customer.

```text
Create an accounts receivable aging report. Group all open invoices into 0-30, 31-60, 61-90, and 90+ day groups. For each customer, show the total outstanding amount per group, their credit limit, and credit utilization percentage. Highlight any customers that are over their credit limit or have invoices older than 90 days.
```

### 15. Cash flow forecast

Forecast incoming and outgoing payments from open documents.

```text
Build a 30-day cash flow forecast. Calculate expected incoming payments from open A/R invoices, using payment terms and due dates, and expected outgoing payments from open A/P invoices and approved purchase orders. Show a daily running balance and flag any days where the projected balance drops below 50,000 in the local currency.
```

### 16. Product profitability

Combine production costs with sales revenue.

```text
Calculate the profitability of each finished good sold this quarter. Use the actual production cost (component and resource costs from closed Production Orders) and the revenue from A/R invoices. Show the gross margin per item as an amount and as a percentage. Which 5 items have the lowest margins, and what causes the cost?
```

### 17. Budget versus actual spending

Compare spending with the budget for each cost center.

```text
Compare actual spending against budget for each cost center this quarter. Show the budget amount, actual amount, variance, and variance percentage. Flag any cost centers that have used more than 90% of their quarterly budget. For the top 3 over-budget areas, show the G/L accounts that cause the overspending.
```

## Sales and customer service

Use these prompts to follow up on customers, quotations, and deliveries.

### 18. Customer order status

Get a complete view of the orders, deliveries, and open items of a customer.

```text
Give me a complete status update for customer C20001. Show all open sales orders with line items, their delivery status, any back-ordered items, open invoices, and the last 5 deliveries. Also check whether any of their open sales orders are linked to Production Orders, and whether those Production Orders are on schedule.
```

### 19. Sales pipeline

Analyze open quotations and their chance to become orders.

```text
Analyze all open sales quotations. Show the total value, customer name, days since creation, and expected closing date of each quotation. Calculate the total pipeline value and break it down by sales employee. Identify quotations older than 30 days that haven't been converted to orders and flag them for follow-up.
```

### 20. On-time delivery performance

Measure delivery reliability and find patterns in late deliveries.

```text
Calculate our on-time delivery rate for the last 3 months. Compare the promised delivery date on each sales order with the actual delivery date. Break down the results by month, by customer, and by item group. For late deliveries, show the average delay in days and the items or customers with the worst performance.
```

## World events

News affects a business through its own data: its vendors, items, customers, and routes. An AI client that can search the web and read SAP Business One data can connect the two. Start from the event, and end in your own data. Replace the values in square brackets.

:::warning[Important]

The information about the event comes from the web search of the AI client or from other connectors, not from SAP Business One. Ask the AI client to name its sources, and check them as you would check any news source. Use only the connectors that your company approved.

:::

### 21. Import tariffs

Find the items and purchase orders that a new tariff affects.

```text
A new import tariff has been announced on steel from [country]. Which of our items contain steel components bought from vendors in that country, and what is our open purchase order value with them?
```

### 22. Port closure

Find the deliveries and sales orders that a closed port can delay.

```text
A major port is closed for two weeks. Which open purchase orders are likely to ship through it, and which sales orders depend on those goods?
```

### 23. Extreme weather

Find the customers and warehouses in a region with extreme weather.

```text
Extreme weather is forecast in [region]. Which of our customers and warehouses are there, and what is due to be delivered to them in the next 14 days?
```

### 24. Raw material prices

Calculate how a price increase changes the material cost of finished goods.

```text
The price of [raw material] has risen sharply this month. Which finished goods use it, and how much would their material cost rise at the new price?
```

## Next steps

- [**Prepare Your Data for Reliable AI Answers**](/docs/ai/mcp-server-for-sap-b1/user-guide/prepare-your-data) – Learn why the quality of your data decides the quality of the answers.
- [**Built-in Tools of CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/built-in-tools) – See which tools the AI client uses to answer.
