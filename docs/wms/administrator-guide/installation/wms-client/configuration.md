---
sidebar_position: 2
---

# Install and Configure CompuTec WMS Client

**CompuTec WMS Client** connects warehouse users to **CompuTec WMS Server** and provides access to warehouse operations.

Before logging in for the first time, configure the connection to CompuTec WMS Server and review the client settings.

In **CompuTec WMS Client**, you can configure connection details, printers, scales, interface behavior, document settings, scanner settings, and logs.

## Before you start

Before you start, make sure:

- **CompuTec WMS Server** is installed and configured. [Read more](/docs/wms/administrator-guide/installation/wms-server/overview)
- You have downloaded **CompuTec WMS Client** installation file from the [**Downloads**](/docs/wms/2.0/releases/download).

:::note[info]
For more information, see [CompuTec WMS Server](/docs/wms/administrator-guide/installation/wms-server/overview).
:::

## Install CompuTec WMS Client

1. Download **CompuTec WMS Client** installation file from the [**Downloads**](/docs/wms/2.0/releases/download).
2. Run the installation file and click **Next**.

    ![alt text](media/wms-client-install1.png)

3. Follow the installation steps, and click **Finish**.

    ![alt text](media/wms-client-install2.png)

## Start CompuTec WMS Client

1. Start the desktop version of **CompuTec WMS Client** from the Windows program list or run `CompuTec.Client.Desktop.exe` from the CompuTec WMS Client installation folder.

    ![CompuTec WMS Client startup screen](../media/start-and-config-wms-client/wms-intro0.png)

2. On the login screen, click the **settings icon**.

    ![Login screen with the settings icon](../media/start-and-config-wms-client/wms-intro1.png)

    :::info[note]
    When you start CompuTec WMS Client **for the first time**, configure the connection to CompuTec WMS Server **before logging in**. [Read more](/docs/wms/administrator-guide/installation/wms-server/overview).
    :::

3. Configure the required settings using the following tabs

    - **General**
    - **Options**
    - **Appearance**
    - **Documents**
    - **Scanner**
    - **Logs**

    ![CompuTec WMS Client settings tabs](../media/start-and-config-wms-client/wms-intro2.png)

## Configure CompuTec WMS Client general settings

Use the **General** tab to configure the connection to CompuTec WMS Server and select the company, printer, and weight scale.

![General settings tab with server, company, printer, and scale fields](../media/start-and-config-wms-client/wms-settings7.png)

Configure the following settings as required:

- **WMS Server** – Enter the address and port of the CompuTec WMS Server. The address and port must match the CompuTec WMS Server configuration.
- **Company name** – Select the SAP Business One company database that you want to use.
- **Printer name** – Select the printer that CompuTec WMS Client will use for printing. [Read more](/docs/wms/administrator-guide/custom-configuration/custom-configuration-functions/common)
- **Scale** – Enable this option if you want to use a weight scale, and then select the required scale. [Read more](/docs/wms/user-guide/weight-scales/overview)

### Review client and server information

Click the **information (i) icon** on the **General** tab to review information about the current client and server configuration.

![Client and server information dialog](../media/start-and-config-wms-client/wms-settings5.png)

The displayed information includes:

- Server Name
- Company Name
- Database Name
- Server Version
- Client Version
- Terminal ID

:::info[note]
On **Android**, tapping **Client Version** twice can also be used when overwriting a client version. [Read more](/docs/wms/administrator-guide/installation/wms-client/computec-wms-android-version#overwriting-a-client-version)
:::

### Test the server connection

Click **Connection test** to verify the connection between CompuTec WMS Client and CompuTec WMS Server.

![Connection test control on the General settings tab](../media/start-and-config-wms-client/wms-settings6.png)

## Configure CompuTec WMS Client options

Use the **Options** tab to configure the behavior and appearance of CompuTec WMS Client.

![Options tab with client behavior settings](../media/start-and-config-wms-client/wms-options1.png)

Depending on the client, the following options are available:

- **Enable telemetry (not configured on server)** – Enables the collection of telemetry data when telemetry is configured on the server.
- **Large menu icons** – Displays larger icons in the main menu.
- **Open in full screen** – Opens CompuTec WMS Client in full-screen mode.
- **Large transaction label** – Displays a larger transaction label.
- **Auto focus on quantity field** – Automatically moves the focus to the quantity field when quantity input is required.
- **Disable formatting on quantity field** – Disables formatting in the quantity field.
- **Bigger quantity field** – Displays a larger quantity field.
- **Enable editable date control** – Enables editing of the date control.
- **Enable alternate picker control** – Enables the alternate picker control.
- **Highlight last edited row** – Highlights the row that was edited most recently.
- **Auto-scroll to scanned item** – Automatically scrolls to the scanned item.
- **Disable activity indicator** – Disables the activity indicator.
- **Disable progress bar** – Disables the progress bar.
- **Disable software keyboard** – Prevents the software keyboard from being displayed.
- **Show new Success message** – Displays a full-screen confirmation after a document is created successfully. When this option is enabled, use **Visible for (seconds)** to specify how long the confirmation remains on the screen.

:::info[note]
Available options can differ between the desktop and Android versions of CompuTec WMS Client.
:::

### Configure success messages

By default, CompuTec WMS Client displays a standard confirmation message after a document is created successfully.

![Standard success message displayed after document creation](../media/start-and-config-wms-client/wms-options2a.png)

To configure a new full-screen success message, follow these steps:

1. On the **Options** tab, select **Show new Success message**.
2. In **Visible for (seconds)**, enter how long the message should remain on the screen.

    ![Options tab with the full-screen success message setting](../media/start-and-config-wms-client/wms-options1a.png)

3. Click **Save**.

The new messages use a different design for success and for errors, so you can see the result of a transaction at a glance:

- **Posted** – A green screen with a check mark icon. The message shows the document type and number, for example **Stock Transfer 2643**, and a short summary, for example **1 SU moved**. The message closes automatically after the time set in **Visible** for (seconds). To close it earlier, tap or click anywhere on the screen.

    ![Full-screen Posted message on a green background showing Stock Transfer 2643 and 1 SU moved](media/wms-options-success-message.png)

- **Error** – A red screen with a cross icon. The message shows why the document was not created, for example **Posting period locked; specify an alternative date**. The message stays on the screen until you click **OK**.

    ![Full-screen Error message on a red background showing that the posting period is locked](media/wms-options-error-message.png)

The message closes automatically after the configured time. To close it earlier, tap or click anywhere on the screen.

:::note[info]

This setting changes only success messages. Error messages continue to be displayed in the existing format.

:::

{/*
Show buttons focus – highlight the buttons focused on

Use global settings –

Full screen – full-screen version of the main menu form

Full screen for login panel – full screen mode for the login panel (even if the screenshot mode is set for the application, the log-in panel has a fixed size, which may lead to the display of an unconventionally small log-in panel on some devices)
*/}

## Configure appearance settings

Use the **Appearance** tab to adjust text sizes in CompuTec WMS Client. You can scale all text in the application or set a specific size for individual types of text.

![Appearance tab with font scaling and template settings](media/wms-apper1.png)

### Save font settings as a template

You can save your current font settings as a template and reuse them when needed. Templates include the general font scale and any individual font sizes you have configured.

Font templates are shared with all users.

To create a template:

1. On the **Appearance** tab, configure the required font sizes.
2. Click **Templates**.

    ![Templates control on the Appearance tab](media/wms-apper-tampl1.png)

3. In **Template name**, enter a name for the template.

    ![Template name field](media/wms-apper-tampl2.png)

4. Click **Save current settings as template**.

    ![Save current settings as template button](media/wms-apper-tampl3.png)

5. The new template is added to the list of available templates.

    ![Available font templates list](media/wms-apper-tampl4.png)

#### Apply a font template

To apply previously saved font settings:

1. On the **Appearance** tab, click **Templates**.
2. Select the required template from the list.

    ![Font template selected from the templates list](media/wms-apper-tampl6.png)

3. The selected template name and its font settings are displayed on the **Appearance** tab.

    ![Appearance tab showing the selected template and font settings](media/wms-apper-tampl5.png)

#### Modify font settings based on a template

After applying a template, you can adjust the font settings without changing the saved template.

When you change the general font scale or an individual font size, the template indicator changes to **Custom**. This indicates that the current settings no longer match the selected template.

    ![Appearance tab showing the Custom template indicator](media/wms-apper-tampl8.png)

To save these settings as a new template:

1. Click **Template**.
2. Enter a new **Template name**.
3. Click **Save current settings as template**.

    ![Save current settings as template button](media/wms-apper-tampl3.png)

#### Delete a font template

To delete a saved template:

1. On the **Appearance** tab, click **Templates**.
2. Find the template that you want to remove.
3. Click the **X** icon next to the template.

    ![Delete icon next to a saved font template](media/wms-apper-tampl7.png)

The template is removed from the list.

### Scale all text

Use **Font size** to scale text throughout CompuTec WMS Client.

1. Move the **Font size** slider to the required value.

   The available range is from **75%** to **500%**.

    ![Font size slider, preview panel, and Restore default sizes button](media/wms-apper2.png)

2. Review the **Preview** to see how the selected scale affects text.

3. Click **Save** to apply the changes.

    ![Font settings screen with the Save, Back, and Cancel buttons](../media/start-and-config-wms-client/wms-apper9.png)

4. The selected scale is applied to text throughout the application.

    ![Client screen displaying text at the selected scale](../media/start-and-config-wms-client/wms-apper3.png)

### Set individual font sizes

You can override the general font scaling for specific types of text.

The following text types can be configured individually:

- **Normal text**
- **Message title**
- **Small title**
    ![Small title font size setting](../media/start-and-config-wms-client/wms-apper4.png)
- **Buttons description**
    ![Buttons description font size setting](../media/start-and-config-wms-client/wms-apper5.png)
- **Grid highlight**
    ![Grid highlight font size setting](../media/start-and-config-wms-client/wms-apper6.png)
- **Menu item**
    ![Menu item font size setting](../media/start-and-config-wms-client/wms-apper7.png)
- **Calculator and large text**
- **Date picker text**
    ![Date picker text font size setting](../media/start-and-config-wms-client/wms-apper8.png)
- **Large quantity field**

To set an individual font size:

1. Select the checkbox next to the text type that you want to configure.

    ![Checkbox for enabling an individual font size](../media/start-and-config-wms-client/wms-apper10.png)

2. Use the **minus (-)** or **plus (+)** button to adjust its font size.
3. Click **Save**.

    ![Save button for individual font size settings](../media/start-and-config-wms-client/wms-apper9.png)

The selected text type uses the specified font size instead of the general font scaling.

### Restore the default font sizes

Click **Restore default sizes** to restore the default font size settings.

![Restore default sizes button](../media/start-and-config-wms-client/wms-apper11.png)

## Configure document settings

Use the **Documents** tab to configure warehouse selection for individual transaction types.

![Documents tab with transaction warehouse selection checkboxes](../media/start-and-config-wms-client/wms-document0.png)

Select the checkbox for a transaction if users should select a warehouse when processing that transaction.

If you want to use a default warehouse instead, clear the checkbox for the required transaction and specify the warehouse.

:::note[info]
For more information, see [Client Settings – Warehouses](/docs/wms/user-guide/client-settings-warehouses/overview).
:::

## Configure scanner settings

Use the **Scanner** tab to configure barcode scanner behavior in CompuTec WMS Client.

![Scanner tab with barcode scanner settings](../media/start-and-config-wms-client/wms-scanner.png)

The following settings are available:

- **Scanner Prefix**: Defines the value expected at the beginning of scanned barcode data. For example, 2 – This means the system will expect scanned data to begin with this prefix.
- **Scanner Suffix**: Defines the value expected at the end of scanned barcode data. For example, 3 – The system will expect the scan to end with this value.
- **Scanner Group Separator**: Defines the ASCII character used to separate groups of data in a scanned value. For example, ASCII `29` is the Group Separator (GS) character commonly used in GS1 barcodes.
- **Enable scanner log (Checkbox)**: Enables logging of scanner activity. Use this option when you need additional information to investigate scanner input or scanning problems.

## Logs tab

Use the **Logs** tab to access and manage log files generated by CompuTec WMS Client.

![Logs tab with client log file actions](../media/start-and-config-wms-client/wms-log.png)

The following actions are available:

- **Share log** – Shares the selected log file using the sharing options available on the device.
- **Send to server** – Sends the selected log file to CompuTec WMS Server.

By default, client logs sent to the server are stored in:

`C:\ProgramData\CompuTec\CompuTec WMS\Server\Logs\ClientLogs\XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX`

`XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX` represents the unique ID of the device.

## Save the client settings

After configuring the required settings, click **Save** to save the configuration and return to the login screen.

![Save and Cancel buttons for client settings](../media/start-and-config-wms-client/wms-save.png)

To return without saving your changes, click **Cancel**.

:::warning[Important]
After the first installation of CompuTec WMS Client, open the settings and click **Save**, even if you do not make any changes. This creates the configuration file required by the application.
:::

## Log in to CompuTec WMS Client

In CompuTec WMS 3.0, you must enter your username and password before you can see your companies. The company list shows only the companies (databases) that your terminal user is assigned to.

1. On the login screen, enter the terminal user's **Username** and **Password**. If a barcode is assigned to the terminal user, you can scan it instead.

    ![Login screen with the company selection field](../media/start-and-config-wms-client/wms-intro0.png)

2. In the company list, select the company you want to log in to.

    :::info[Note]

    In **CompuTec WMS 3.0**, the company list stays empty until you enter a username and password. If the company you need is missing from the list, ask an administrator to [grant your user access to the company database](#grant-a-user-access-to-a-company-database).

    :::

3. Click **Log in**.

:::note[info]

For information about creating terminal users and licensing, see [CompuTec WMS Licensing](/docs/wms/administrator-guide/installation/wms-licensing).

:::

### Grant a user access to a company database

Users must have access to the required company database. To grant an access, follow these steps:

1. Open **CompuTec WMS Settings**.

    ![CompuTec WMS Settings window](../media/start-and-config-wms-client/wms-set1.png)

2. Right-click the required database and select **User Settings**.

    ![Database context menu with User Settings selected](../media/start-and-config-wms-client/wms-set3.png)

3. Select the users who should have access to the database.

    ![User access selection for a company database](../media/start-and-config-wms-client/wms-set4.png)

After a successful login, the CompuTec WMS Client main menu appears.

## Review Pick List notifications

The **Notification Center** displays informational messages and errors related to Pick Lists. Messages are displayed in the Notification Center instead of interrupting users while they work with Pick Lists.

To review notifications:

1. Go to the main screen of **CompuTec WMS Client**.
2. Click the **Notification Center** icon in the upper-right corner.

    ![Notification Center icon on the client main screen](../media/start-and-config-wms-client/notification-center.png)

3. Review the available messages and errors.

:::info[note]

The **Notification Center icon** is available on the main screen of CompuTec WMS Client. It is not displayed when you open a Pick List.

Notifications displayed in the Notification Center are based on entries in the `@CT_WMS_ONOT` table related to Pick Lists.
:::
