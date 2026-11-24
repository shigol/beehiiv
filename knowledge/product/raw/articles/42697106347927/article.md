# Troubleshooting post scheduling and audience selection issues
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/42697106347927-Troubleshooting-post-scheduling-and-audience-selection-issues
Category: Newsletter > Section: Writing & Publishing
Updated: 2026-10-09T18:03:15Z  Images: 0

Getting a newsletter out the door should feel routine, but every once in a while something in the scheduling or audience steps doesn't behave the way you'd expect. This article walks you through the most common causes and the specific checks that usually get you unstuck, grouped into three problem areas:

* Scheduling errors that prevent you from setting a future send time
* Audience or segment selection showing zero recipients when the segment contains subscribers
* Email footer links generating 404 errors or failing to resolve correctly

---

## Cannot schedule a post for a future date and time

When you reach the Review page and attempt to schedule a post, the scheduling interface may not accept your chosen date and time, display an error, or fail to save the schedule.

### Check your plan send limits

If you're on the Free plan, your account includes a sending limit of 2,500 active subscribers. If your active subscriber count exceeds your current plan tier capacity, your sends may be delayed until you upgrade. If you'd rather not monitor this manually, toggle on **Auto-upgrade my plan tier when I reach my subscriber limit** under **Settings > Billing & Plan** to have this handled automatically. See [How to change your beehiiv plan type and plan tier](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092031997847) for details.

**To check your subscriber count:**

1. From the left panel, go on **Dashboard**.
2. Review the active subscriber count displayed on your workspace dashboard.
3. Compare that count to your current plan tier limit.
4. If your subscriber count exceeds your plan limit, upgrade your plan tier to match your list size before scheduling the post.

### Verify the scheduled date and time are in the future

beehiiv will not accept a scheduled send time that has already passed. If you selected a date and time combination that is earlier than the current moment in your publication's timezone, the schedule will fail.

**To correct this:**

1. On the Review page, click on **Schedule** at the bottom.
2. Click the calendar icon to choose a date and time, then click on the **Publish** button to schedule your post.
3. Confirm the timezone displayed matches your intended send timezone.
4. Select a future date and time, then attempt to schedule again.

### Confirm you have at least one recipient selected

Your total number of recipients will display up top next to Email Audience. If the recipient count shows zero, beehiiv will not allow you to schedule the post because there are no subscribers to receive it.

**To resolve a zero-recipient count:**

1. Navigate to the **Audience** page in the Post Builder.
2. Under Email Audience, check the boxes to select which audiences to include from All Free Subscribers, All Paid Subscribers, or individual tiers.
3. Verify at least one audience group is checked and displays a non-zero subscriber count.
4. If using segments, see the next section for segment-specific troubleshooting.

### Check for browser or connectivity issues

Scheduling relies on your browser communicating successfully with beehiiv's servers. Connection interruptions, outdated browser cache, or conflicting browser extensions can prevent the schedule from saving.

**To rule out browser issues:**

1. Refresh the page and attempt to schedule again.
2. Clear your browser cache and cookies, then reload the Post Builder.
3. Disable browser extensions temporarily, especially ad blockers and privacy tools, then try scheduling.
4. If the issue persists, try a different browser or device to confirm whether the problem is environment-specific.

---

## Segment shows subscribers but displays zero when selected as post audience

A static segment forms a fixed group of subscribers based on the conditions you set at the time of creation and doesn't update on its own. A dynamic segment continually updates based on the conditions you set and automatically refreshes daily. When you select a segment on the Audience page, the recipient count should reflect the subscribers in that segment. If the segment shows a non-zero count in the Segments dashboard but displays zero recipients in the post flow, one of the following is usually the cause.

### Confirm the segment conditions match active subscribers

The segment may contain subscribers whose status has changed since the segment was created or last updated. Your send count will be lower than your total subscriber count when your list includes Inactive subscribers, Pending subscribers, or Suppressed addresses.

**To verify subscriber status:**

1. Go to **Subscribers > Segments** and open the segment in question.
2. Review the subscriber list in the Overview tab.
3. Check whether the subscribers shown have an Active status or are marked Inactive, Pending, or Suppressed.
4. If most or all subscribers in the segment are ineligible to receive emails, the post audience count will correctly show zero.

### Recalculate or reactivate the segment

If a dynamic segment becomes inactive (no users added or removed in 30 days), click **Reactivate** to enable it again, and while dynamic segments update daily, clicking **Recalculate** triggers an immediate update.

**To refresh the segment:**

1. Go to **Subscribers > Segments**.
2. Locate the segment and click the 3 dots menu next to it.
3. If the segment is inactive, select **Reactivate**.
4. If the segment is active, select **Recalculate** to force an immediate refresh.
5. Return to the Post Builder, navigate to the Audience page, and reselect the segment.

### Check for conflicting include/exclude logic

You can include and exclude a combined total of up to 5 segments. If you have both included and excluded segments, and the exclusion rules eliminate all subscribers from the included segments, the recipient count will be zero.

**To review your segment logic:**

1. On the Audience page, expand the **Include and exclude segments** section.
2. Check which segments are included and which are excluded.
3. Verify the excluded segments are not removing all subscribers from the included segments.
4. Adjust your segment selections or exclusions to ensure a non-zero recipient pool remains.

### Verify the segment still exists and contains subscribers

Segments can be deleted by other team members, or the segment conditions may no longer match any subscribers in your list.

**To confirm the segment is valid:**

1. Go to **Subscribers > Segments**.
2. Verify the segment appears in the list and displays a subscriber count greater than zero.
3. If the segment does not appear or shows zero subscribers, recreate the segment with updated conditions that match your current subscriber base.

---

## Email footer preferences link generates 404 errors

By default there is a link to the Preference Center that is included in the footer of your emails, appearing as "Update your email preferences or unsubscribe here." If subscribers click on this link and encounter a 404 error, the link parameters may be malformed or the custom domain configuration may be incomplete.

### Check custom domain DNS verification status

The message "Your branded links verification is in progress" means your branded links setup isn't fully verified yet, and until verification is complete, links in your outgoing emails may not work as expected.

For a related take on this same symptom, see the Pro Tip in [Website redirect options](https://beehiivhelp.zendesk.com/hc/en-us/articles/35125612289303): a 404 on an unsubscribe or preferences link is usually a domain or publication URL misconfiguration, not a missing redirect.

**To verify custom domain status:**

1. From the left panel, go to **Settings > Domains**.
2. Review the verification status for your web domain and email domain.
3. If verification is pending or incomplete, follow the DNS setup instructions displayed in beehiiv.

DNS updates can take time to go live, and depending on your provider, it may take up to 72 hours for all records to fully propagate.

### Confirm the preferences link uses correct merge tags

You can add this to the end of the URL: /subscribe/{{subscriber\_id}}/preferences?jwt\_token={{jwt\_token}}. If you manually inserted a preferences link using merge tags and the link is generating a 404, the merge tags may not be rendering correctly.

**To validate the link:**

1. Send yourself a test email from the Post Builder.
2. Open the test email and inspect the preferences link URL in your email client.
3. Confirm the URL includes an actual subscriber ID and JWT token, not the literal text {{subscriber\_id}} or {{jwt\_token}}.
4. If the merge tags did not render, remove the manual link and rely on the default footer preferences link instead.

### Check for 404 redirect misconfiguration

A 404 redirect lets you set a fallback destination when someone lands on a page that doesn't exist, and setting up a 404 redirect helps prevent dead ends and protects your SEO. If you configured a 404 redirect for your publication website, it may be redirecting the preferences link incorrectly.

**To review your 404 redirect:**

1. From the left panel, go to **Website**.
2. Open **Website settings**, then click on **Redirects** from the left panel.
3. Under **404 Redirect**, verify the redirect URL is appropriate and not intercepting subscriber-specific pages.

If you are receiving a 404 error or your page is redirecting unexpectedly, verify that all of your pages have been published.

### Test with a different subscriber account

The 404 error may be specific to one subscriber's account state or a malformed link unique to that subscriber's email.

**To isolate the issue:**

1. Send a test email to multiple addresses you control.
2. Open each test email and click on the preferences link.
3. If all links generate 404 errors, the issue is systematic (custom domain or configuration).
4. If only one link fails, the issue may be specific to that subscriber's record. Please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## Additional checks for scheduling and send issues

If you've worked through the relevant troubleshooting steps above and the issue persists, these additional checks can help narrow down the cause.

### Verify domain authentication is complete

See the domain authentication checks in [Troubleshooting post publishing, scheduling, and delivery issues](https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207) for SPF, DKIM, and DMARC verification steps.

### Review workspace and publication permissions

If you are a team member on a publication, your role may restrict scheduling or audience selection permissions. Contact the workspace admin to confirm your account has the necessary permissions to schedule posts.

### Check for ongoing platform incidents

In rare cases, a platform-wide issue may temporarily affect scheduling or audience selection. If you suspect a broader service disruption, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---