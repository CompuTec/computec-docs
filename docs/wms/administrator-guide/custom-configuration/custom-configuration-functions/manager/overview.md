---
sidebar_position: 1
---

# Overview

Here’s a rundown of the key settings available in the **Manager** tab.

![alt text](media/manager-overview.png)

## Options

### Workflow Step Settings

The Workflow Step Settings allow you to select a specific workflow for different types of transactions, helping to automate and standardize processes across the organization. [Read more](../../../custom-configuration/custom-configuration-functions/manager/workflow-step-settings.md)

### Enable UDF Manager {#UDFEnableUDFManager}

This option activates the User Defined Fields (UDF) Manager, which helps to manage custom fields during transactions, enabling greater data flexibility and customization.

### Extra SQL Fields on Document Details {#ManagerExtraFieldSQLInMainListItemOnTransaction}

This setting allows you to display two additional SQL-based values in the item rows of select transactions, offering enhanced visibility for important data at a glance. [Read more](../../../custom-configuration/custom-configuration-functions/manager/extra-fields-sql-in-main-list.md)

### Extra SQL Fields on Line Details {#ManagerExtraDetailsFieldSQLInMainListItemOnTransaction}

This feature allows you to display custom SQL-based values in selected transaction screens. You can configure additional fields for **Main List Items** (up to two custom fields), and **Delivery** > **Line Details** (up to two custom fields).

Each field is populated using an SQL query, allowing you to display information relevant to your warehouse processes without modifying the standard interface. [Read more](../../../custom-configuration/custom-configuration-functions/manager/additional-information-fields)

### Enable New SU Header {#ManagerEnableNewSUHeader}

Allows you to display additional information on the Storage Unit Code bar.

### Enable SAP line fields {#ManagerEnableAdditionalSapLineFields}

This option enables document line fields to be visible during transactions, adding more context and detail to document interactions. [Read more](../../../custom-configuration/custom-configuration-functions/manager/sap-line-fields.md)

### Enable Interface Design Manager {#ManagerWorkflowEnable}

With the Interface Designer Manager, users can customize main menu options, allowing a more personalized navigation experience within the SAP interface. [Read more](../../../custom-configuration/custom-configuration-functions/manager/interface-design-manager.md)

### Enable Context Menu {#ManagerContextMenuEnabled}

Adds a menu of actions to item and storage unit rows. Users open it with a right-click on desktop, or with a long press or swipe on Android. [Read more](/docs/wms/administrator-guide/custom-configuration/custom-configuration-functions/manager/context-menu)

### Enable SQL Dimensions {#ManagerEnableDimensionsSQL}

This setting automates the choice of dimensions in transactions based on an SQL query, removing the need for manual dimension selection. It’s available for transactions like Goods Receipt PO, Stock Transfer, and Delivery.

<details>
<summary>Click here to find out more</summary>
<div>
Check the checkbox (1), Select the desired transaction from the drop-down list, and click "Load" (3):

![Enable SQL Dimensions](./media/enable-sql-dimensions.png)

Select the required Dimension by clicking the related 'Open SQL':

![Choose Dimensions](./media/choose-dimensions.png)

Enter SQL query and click "Save".

![SQL Query](./media/sql-query.png)

</div>
</details>

### Enable Batch Management Manager {#ManagerBatchQueueManagerEnable}

This option enables you to define FIFO (First-In-First-Out) behavior for batch management, which helps optimize inventory control and management. [Read more](../../../custom-configuration/custom-configuration-functions/manager/batch-management-manager.md)

### Enable Semaphore {#ManagerSemaphorEnable}

The Semaphore feature allows for concurrent transaction management by activating Semaphore for selected transactions. This helps prevent issues related to data access conflicts during simultaneous usage. [Read more](semaphore.md)

### Document reservation time {#ManagerSemaphorWaitTimeEnable}

This option sets a reservation period for documents, ensuring they remain accessible exclusively to a designated user within a specified time frame. [Read more](../../../custom-configuration/custom-configuration-functions/manager/semaphore.md#settings)

### Semaphore {#ManagerSemaphorhowOnlyFirstFreeInventoryTransferRequest}

When enabled, only the first open document appears in the list during Inventory Transfer Requests, simplifying selection and reducing clutter.

### Enable base document header remarks {#ManagerEnableBaseDocHeaderInfoSQL}

This option enables remarks in the header of base documents, providing additional commentary or notes for reference. [Read more](../../../custom-configuration/custom-configuration-functions/manager/enable-base-document-header-remarks.md)

### Enable Custom Query Manager {#ManagerCustomQueryEnabled}

The Custom Query Manager allows the creation of custom SQL queries for specific requirements, enhancing flexibility in reporting and data access. [Read more](../../../custom-configuration/custom-configuration-functions/manager/custom-query-manager/overview.md)

### Enable Check Point Validation {#ManagerCheckPointValidationEnabled}

This feature provides an added layer of validation to ensure data integrity and compliance with internal requirements. [Read more](../../../custom-configuration/custom-configuration-functions/manager/check-point-validation/overview.md)

### Package Instruction Constant Count Layer {#ManagerPackageInstructionConstantCountLayerChecked}

This setting allows the configuration of package instructions with a constant count layer for specific inventory management needs. [Read more](../../../custom-configuration/custom-configuration-functions/manager/package-instruction-constant-count-layer.md)

### Enable Signing Documents {#ManagerEnableSignaturedDocument}

This option enables document signing within the system, providing a secure way to authorize transactions. [Read more](enable-signing-document.md)

### Sort Order Definitions

This option allows you to create and assign a template that defines custom sorting rules in the document details window. In the WMS client, users can select the required sorting template from a predefined list. [Read more](./sort-order-def.md)

### Enable Row Color Customization

This setting allows you to customize the appearance of document rows by applying background and text colors based on SQL query results. This helps users quickly identify specific rows during warehouse operations. [Read more](/docs/wms/administrator-guide/custom-configuration/custom-configuration-functions/manager/row-color-cust)
