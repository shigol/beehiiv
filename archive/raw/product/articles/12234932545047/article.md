# Common concerns with importing a CSV file into beehiiv
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/12234932545047-Common-concerns-with-importing-a-CSV-file-into-beehiiv
Category: Getting Started > Section: Migrating to beehiiv
Updated: 2026-10-29T15:50:10Z  Images: 2

If you’re seeing an error or unexpected result after uploading your CSV, this article covers the most common reasons an import may produce fewer subscribers than expected, including rejected emails, count mismatches, and missing fields. If your CSV was rejected outright or your import won't complete, start with the [**CSV Best Practices**](https://www.beehiiv.com/support/article/12234932545047#h_01JH10M7E83SN9EKTS4BYPTNC1-csv-best-practices) section below to verify your file is formatted correctly.

When importing a CSV file into beehiiv, you might encounter a few common issues. Here’s how to address them:

---

## Discrepancies in subscriber counts

#### **Import shows as 'Complete,' but fewer subscribers are visible**

If your final subscriber count in beehiiv is lower than in your original CSV, some emails may have been rejected or filtered out. beehiiv automatically removes inactive and duplicate emails to keep your list clean, which helps protect your deliverability.

If you import emails that are already on your list, beehiiv updates those existing subscribers instead of adding new ones. How their custom field data is handled depends on the **Overwrite existing custom field data** toggle in the **Map fields** step:

[IMAGE 1: img01.png alt='']

* **On (default):** Values in your file replace existing values. A blank cell deletes that subscriber's current value.
* **Off:** Existing values stay as they are, and only empty fields are filled in.

#### **Some subscribers are missing after importing**

It's common for your final count to be lower than your original CSV. Emails may be rejected for several reasons:

* **Typos or invalid syntax:** Misspelled domains, missing @ symbols, or improperly formatted addresses.
* **Duplicate entries:** The email already exists in your subscriber list. beehiiv does not store duplicate addresses, so re-importing the same email updates the existing record rather than creating a new one.
* **Blocked or invalid domains:** Domains associated with spam or disposable email services are automatically rejected.
* **Recipient mailbox issues:** The mailbox is full, disabled, or no longer exists.
* **Mail server problems:** The recipient's mail server is unreachable or temporarily down.

Removing these addresses helps reduce bounce rates and protect your domain reputation and deliverability.

The system does not provide a list of specific rejected email addresses. However, you can identify which contacts were not imported by exporting your current subscriber list and comparing it to your original CSV.

#### **A subscriber isn't receiving emails after being imported**

If an imported subscriber appears as accepted but isn't receiving emails, their address may be on your publication's Suppression list. Suppressed addresses are accepted during import but are automatically skipped at send time, including for welcome emails and automations. To check, go to **Subscribers >** [**Suppressions**](https://app.beehiiv.com/suppression_list)and search for the address. If it appears there, refer to [Understanding your Suppression list](https://www.beehiiv.com/support/article/39295580451095-understanding-your-suppression-list) for details on suppression types and next steps.

#### **Where to view your import results**

After an import completes, you can review the detailed breakdown at **Settings >** [**Subscribers Import**](https://app.beehiiv.com/settings/publication/subscribers_import). Scroll to the **Historical Imports** section to see:

* Date and time of import.
* File name.
* Import status (Queued, Processing, Completed, Failed, or On hold).
* Uploaded count (total rows in your CSV).
* Accepted count (subscribers successfully added or updated).
* Rejected count (emails that were filtered out).

[IMAGE 2: img02.png alt='']

The system does not provide a list of specific rejected email addresses or individual rejection reasons per email. However, you can identify which contacts were not imported by exporting your current subscriber list and comparing it to your original CSV.

---

## Import stuck on Processing

During periods of high platform volume, CSV imports can take longer than expected to complete validation. Small imports (under 100 rows) typically finish within a few minutes, while larger imports typically complete within an hour, but may occasionally take longer depending on size and platform load.

If your import has been taking longer than expected to complete, here's what may be happening:

* **Platform queue backlog:** Validation runs during busy periods can cause temporary delays. Most imports will complete on their own as the queue clears.
* **Email validation delay:** During import, each subscriber email is validated through an external service. Occasionally, validation for one or more emails can stall, which prevents the import status from updating to "Completed"  even though your subscribers were successfully added. Check your subscriber count or visit **Settings >** [**Subscribers Import**](https://app.beehiiv.com/settings/publication/subscribers_import) to confirm.

If your import remains stuck, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## Missing custom fields

**Some custom fields are missing from the import:**   
beehiiv has [reserved fields that cannot be used as custom fields](https://support.beehiiv.com/hc/en-us/articles/7606088263191-List-of-reserved-fields-that-can-t-become-custom-fields) (e.g., city). If your CSV includes these reserved fields, they will not be imported. To work around this, rename the CSV column to something like “import\_city” to avoid it being recognized as a reserved field.

---

## CSV Best Practices

To avoid issues with your CSV upload, ensure the following:

* **The first column header is an email field:** Your CSV must have one of these headers in the first column: "email", "email address", or "emailaddress" (case-insensitive). Other variations may cause the import to fail.
* **The Email column contains no blank cells:** Every row must have a valid email address in the first column.
* **Column titles match your custom fields and tags in beehiiv:** You map each column during the import, but matching names makes mapping faster and helps avoid mistakes.
* **Each cell contains only one value:** Do not include multiple entries in a single cell.
* **Delete any blank columns.** Any blank columns or columns with custom field data you don't intend to import should be deleted.
* **Save your file as a CSV:** If you're using Excel on Windows or macOS, ensure the file is saved with the correct format. In rare cases, Excel exports CSV files with an incompatible file type that may trigger a "not valid" error. If this happens, try re-saving the file in a different spreadsheet application, such as Google Sheets.

If you encounter other issues with your CSV upload or import, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---