# Exporting post content or subscriber data from beehiiv
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/12258595483543-Exporting-post-content-or-subscriber-data-from-beehiiv
Category: Getting Started > Section: Setting Up Your Publication
Updated: 2026-10-28T18:58:30Z  Images: 12

Post content and information you’ve collected about your subscribers can easily be exported as a .csv file from your beehiiv account for analysis or other purposes.

Subscriber data can be exported in two formats: Quick or Full. Both provide a list of subscribers by email, status, and tier, sorted by the most recent subscriptions. However, the Full export includes additional details like custom fields and statistics, though it may take a bit longer to process.

These export options are located in your publication settings. This article will first explain how to export your post content and then walk you through both Quick and Full subscriber export options.

> Exported post content contains data on all posts; published, archived, and in draft. Download links for exported data are valid for 24 hours. If the link expires, you’ll need to request the export again following these steps.

---

## How to export your post content

1. From the left panel Dashboard, scroll down and select **Settings**.
2. Your publication settings will open on **General Info**. If you have multiple publications, select one from the dropdown options. Click [**Export Data**](https://app.beehiiv.com/settings/publication/export_data)**.**  
     
   **[IMAGE 1: img01.png alt='']**
3. Under **Export Posts**, click **Export All Posts.**  
     
   **[IMAGE 2: img02.png alt='']**
4. A quick success message will appear to tell you that you will receive an email when your export is ready.  
     

   [IMAGE 3: img03.png alt='']
5. Your export request will appear below under **Historical Exports**. It will show as **Processing** until your export is complete.   
     

   [IMAGE 4: img04.png alt='']
6. When your export has finished, you will receive an email with a direct link to download your export.  
     

   [IMAGE 5: img05.png alt='']
7. You can also refresh the Export Data page. When the file is completed, in the **Historical Exports** section, a **Download** link will appear next to your request.  
     

   [IMAGE 6: img06.png alt='Export Posts.02.png']

---

## How to export your subscriber data (Quick or Full)

1. From the left panel Dashboard, scroll down and select **Settings**.
2. Your publication settings will open on **General Info**. If you have multiple publications, select one from the dropdown options. Click [**Export Data**](https://app.beehiiv.com/settings/publication/export_data)**.**  
     

   [IMAGE 7: img07.png alt='']
3. Under **Export Subscribers**, click either **Export All Basic Subscribers** (for the Quick Version) or **Export All Subscribers** (for the Full Version with more data points).  
     

   [IMAGE 8: img08.png alt='']
4. A quick success message will appear to tell you that you will receive an email when your export is ready.  
     

   [IMAGE 9: img09.png alt='']
5. Your export request will appear below under **Historical Exports**. It will show as **Processing** until your export is complete.   
     

   [IMAGE 10: img10.png alt='']
6. When your export has finished, you will receive an email with a direct link to download your export.  
     

   [IMAGE 11: img11.png alt='']
7. You can also refresh the Export Data page. When the file is completed, in the **Historical Exports** section a **Download** link will appear next to your request.  
     

   [IMAGE 12: img12.png alt='']

---

## Exporting subscriber data via the API

If you'd rather trigger subscriber exports programmatically instead of through the beehiiv dashboard, you can use the beehiiv API's Subscription Export endpoint.

> This feature is available on paid plans.

If you're on a paid plan, you can request an export by sending a POST request to:

https://api.beehiiv.com/v2/publications/{publication\_id}/exports/subscriptions

with a Bearer token in the Authorization header. The request body accepts:

* **variant** (required): either full or basic, matching the Quick and Full export options available in the dashboard.
* **segment\_id** (optional): limits the export to a specific segment. Leave this out to export all subscribers.

Exports process asynchronously. The response returns an export object with a status field (for example, "pending") and a download\_url field that populates once the export finishes. If you send an identical request while a matching export is already in progress, the API returns that existing export instead of starting a duplicate.

> The Subscription Export API currently supports subscriber data only. To export post content, use the **Export All Posts** option described above.

For full parameter and response details, see beehiiv's [API reference for the Create Export endpoint](https://developers.beehiiv.com/api-reference/exports/create).

---