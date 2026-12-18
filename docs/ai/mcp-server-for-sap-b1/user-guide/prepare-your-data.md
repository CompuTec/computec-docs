---
sidebar_position: 2
---

# Prepare Your Data for Reliable AI Answers

An AI client that uses **CompuTec MCP Server** answers from the data in your SAP Business One company. It can't tell good data from bad data. If a record is wrong, incomplete, or duplicated, the answer is wrong – and it can still sound certain. This article explains which data problems affect the answers, how to check your data, and how to use the AI client to find data problems.

## How data affects the answers

A wrong answer that sounds correct is often called a hallucination. In business data, it usually has one of two causes:

- **The AI client doesn't have the facts.** It works from a pasted export, an incomplete list, or its own general knowledge, and fills the gaps with a guess. CompuTec MCP Server reduces this problem, because the AI client reads the current records in SAP Business One and knows how the SAP Business One objects are built.
- **The AI client has the facts, but they are wrong.** It reads the real records, but the records are incomplete, contradictory, or outdated. This article is about this second cause.

An AI client treats every record that it reads as correct. An experienced consultant might notice a wrong price or a duplicate vendor, but an AI client doesn't. For example:

- If the item master data has a wrong cost, the AI client reports a wrong margin.
- If a business partner exists twice, the AI client can show the orders of the customer in two parts or count them twice.
- If an item that was replaced years ago is still active, the AI client can suggest that you order it.
- If an item is bought in the wrong unit of measure, for example bottles in grams, the AI client reports wrong quantities and values.
- If test documents stay open in the company, they distort the totals. For example, one test purchase order line worth millions can make up most of the open purchase order value.

Three kinds of data problems cause most wrong answers:

- **Incomplete data** – Fields are empty, for example an item has no lead time or no preferred vendor. The AI client then guesses, or it skips the record.
- **Contradictory records** – For example, duplicate business partners with different credit limits, or an item with different costs in different price lists.
- **Outdated data** – For example, old prices, items that are no longer used but are still active, or Production Orders that were closed without a correct receipt. The AI client reports what is in the system.

## Before you start

Before you begin, make sure that:

- **CompuTec MCP Server** is enabled and an AI client is connected. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/connect-ai-clients/)
- You work on a test company, or on a copy of the production company, while you check the data.

## Check your data before you start using the AI client

To prepare the data, follow these steps:

1. Check the master data that your first questions need: items, business partners, warehouses, price lists, and Bills of Materials. Look for missing, duplicate, and inconsistent values.
2. Correct the problems in the production company. Then refresh the test company with the corrected data.
3. Start with read-only users, so that users can build trust in the answers before the AI client can change data. [Read more](/docs/ai/mcp-server-for-sap-b1/admin-guide/security-and-authorizations)
4. For the first questions, compare the answers with SAP Business One reports.
5. Measure the quality of your data before you start, so that you can check the improvement later. For example, count the items without a default warehouse.
6. Done! Your data is ready for the first questions.

:::note[Info]

We recommend that you repeat the data check before you start using the AI client on the production company, because the data can change after you copy it to the test company.

:::

## Use the AI client to find data problems

You can also ask the AI client to search your data and give you a list of problems to correct. These prompts only read data, so you can run them on a test company or, as a read-only user, on the production company. Change the limits, for example 30% or 180 days, to fit your business.

| Check | Example prompt |
| --- | --- |
| Duplicate business partners | `Find business partners that may be duplicates: similar names, the same tax number, or the same address. Show each group with their codes, open balances, and the date of their last document.` |
| Missing fields | `List active items that have no preferred vendor, no lead time, or no default warehouse. Group them by item group and sort each group by stock value.` |
| Unusual costs | `Find items whose cost price differs by more than 30% from the average of their item group. Show the item, its cost, the group average, and, if available, when the cost last changed.` |
| Bill of Materials prices | `Compare the component prices recorded in each Bill of Materials with the current prices. List the Bills of Materials where the total differs by more than 5%.` |
| Outdated records | `List items and business partners that are still active but have had no transactions in the last 12 months.` |
| Old open documents | `Show open sales orders, purchase orders, and Production Orders older than 180 days, with their value and the person who created them.` |

<!-- TODO: test each prompt on the demo database and adjust the wording. -->

:::info[Note]

The AI client finds candidates, and people decide which records to correct. Review the list before you change any data, because the AI client can miss records or flag correct records. Correct the data at the source, in the production company, so that the correction lasts.

:::

## Build a golden data set

A golden data set is a small set of fully checked records, together with questions whose correct answers you know. It shows what good data looks like, and it is a fixed test that shows whether the answers of the AI client stay reliable.

To build a golden data set, follow these steps:

1. Choose 5 to 10 records that are important in daily work, one for each typical setup, for example a domestic customer, an EU customer, and an export customer.
2. Ask a person who knows these records well to check every field. Use only records that are fully correct.
3. Add a short note that explains why the key fields have their values. This helps the AI client to judge other records.
4. Mark the golden records clearly, and limit who can change them.
5. Write questions whose correct answers don't change by themselves, for example "Which components are on the Bill of Materials for item FG-2001?". Don't use values that change, such as open balances.
6. Let the AI client answer the questions without the correct answers. Compare the results and review only the differences.
7. Done! You have a golden data set.

Run the test again after every change: a new AI model or AI client, a data migration, or an upgrade. Review the golden data set every quarter, so that it stays up to date with your business.

When an answer is wrong, find out why. The cause is usually in the data, in the notes, or in the question, and you can correct all three.

## Compare your data with the golden data set

To use the golden data set to check the rest of your data, follow these steps:

1. Ask the AI client to match each record to the most similar golden record, for example "this customer looks like our EU customer".
2. Ask the AI client to list the fields that are different, and to use the notes to explain why each difference is important.
3. Review the suggested corrections, and approve them before any data is changed. Start with the records that are most important in daily work.
4. Check the records that don't match any golden record. Such a record is either an error or a setup that the golden data set doesn't cover yet. Correct the record, or add a new golden record.
5. Done! Your data is checked against the golden data set.

Repeat the comparison after imports, migrations, and the setup of new customers, so that the quality of your data stays high.

## Keep the quality high

- Measure the quality of your data again on a schedule, for example once a month, and after every data migration or upgrade.
- Ask questions in a way that leaves less room to guess: name the period, the warehouse, and the item group. Ask the AI client to name the documents behind its figures, and to tell you when a value is missing instead of estimating it.
- Ask users to report answers that look wrong, together with the prompt. Check the data behind the answer.
- Keep a person in the review process, especially for financial data and for documents that the AI client creates.

## Next steps

- [**Example Prompts for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/user-guide/example-prompts) – Try questions on your corrected data.
- [**Security and Authorizations for CompuTec MCP Server**](/docs/ai/mcp-server-for-sap-b1/admin-guide/security-and-authorizations) – Allow selected users to create and change data after the tests.
