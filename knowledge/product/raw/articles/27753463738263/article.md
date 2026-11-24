# Workspace user roles and permissions overview
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/27753463738263-Workspace-user-roles-and-permissions-overview
Category: Getting Started > Section: Account Setup
Updated: 2026-10-09T18:03:28Z  Images: 1

Every beehiiv account has its own workspace, where you manage publications, team members, API access, and billing information. Within this workspace, you can [assign team members](https://beehiivhelp.zendesk.com/hc/en-us/articles/9362967481367) to be an Admin, Member, or Contributor.

In this article, we’ll explain the responsibilities and capabilities of each role, along with some practical use cases. We’ll also provide detailed charts outlining the permissions for different features within beehiiv.

> Looking for user roles within your beehiiv community? Read [Community member roles and permissions](https://beehiivhelp.zendesk.com/hc/en-us/articles/42006151112983) for details.

---

## Types of user roles

### Owner

The Admin who originally created the publication is automatically assigned the role of Owner. There can be only one Owner for each publication/workspace.

[IMAGE 1: img01.png alt='']

> Reassigning the Owner role internally doesn’t change that person’s permissions, and the ‘Owner’ title will remain on their team profile. To transfer ownership of a publication or workspace, review our [article on transferring ownership](https://www.beehiiv.com/support/article/31434899303447), then go to [**Help**](https://app.beehiiv.com/help) (in the top navbar) to submit a support ticket.

---

### Admin

Admins have full account access: Subscriber lists, the wallet, revenue data, settings, and all other areas.

* Only one Admin role can hold the Owner title.
* Grant Admin access only to trusted [team members in your workspace](https://beehiivhelp.zendesk.com/hc/en-us/articles/9362967481367).

---

### Member

The Member role is designed for team members who need access to most features but should not have access to more sensitive settings, typically reserved for Admins.

**Members can perform all tasks except the following:**

* Members cannot update Stripe accounts, bank accounts, billing, or domains.
* Members cannot export data, access the API, or change workspace settings.

---

### Contributor

This Contributor role is dedicated to content creation, with access limited to the post editor and automations. It’s ideal for freelance writers or content creators who don’t need access to data or settings.

**Contributors can:**

* Create and design posts, post templates, and automations.
* However, they *cannot* publish posts or activate automations.

---

## Team seat limits based on plan

The number of team members in your workspace depends on your [beehiiv plan](https://www.beehiiv.com/pricing). Each seat includes the workspace Owner, and pending invites count toward your limit until they're accepted or canceled.

|  |  |
| --- | --- |
| **Plan** | **Team seats** |
| Free or Pro trial | 1 (the Owner) |
| Lite | 2 (the Owner + 1 team member) |
| Pro | 10 (the Owner + 9 team members) |
| Enterprise | Unlimited |

> During a free trial, your workspace is limited to 1 team seat (the Owner). To invite team members, upgrade to a paid plan. For steps, see [How to add team members to your publication or workspace](https://beehiivhelp.zendesk.com/hc/en-us/articles/9362967481367).

---

## Types of access levels

### Publication access

This type of access allows a team member to fulfill their role in a specific publication to which they are assigned.

For example, if your workspace includes three publications (A, B, and C) and you want this user to have access only to publications A and C, you would invite them as a 'publication' member twice — once for each publication.

### Workspace member access

Workspace Member access grants permissions across *all publications* within the workspace.

For example, if a user is added as a ‘Workspace Member,’ they will have Member access to every publication in the workspace. This access automatically extends to any future publications you add to the workspace, providing streamlined permissions across the board.

> **Workspace Admins** and **Owners** are the only users who have permissions to access workspace settings, including creating a publication. Additionally, only the **workspace Owner** can delete subscriber tags, delete a publication, or delete the workspace.

---

## Example roles and use cases

**Freelancer Access**  
“I’m hiring a freelancer to write posts across all publications, but I don’t want them to see my revenue or access the subscriber list.”

*Solution:* Assign this user as a *Workspace Contributor*.

**Automation Coordinator**  
“I have a team member who manages our automations and publishes posts, but I don’t want them to have access to export our full subscriber list, and their work is limited to one specific newsletter.”

*Solution:* Assign this user as a *Publication Member* for that specific publication.

**Mixed role across publications**  
“I want this person to be an Admin for our first publication but a Member for the other two. How can I set this up?”

*Solution:* Add them as a *Publication Admin* in the first publication, and as a *Publication Member* in the other two.

---

## Permission Access Charts

***Key: ✓ means this role has access to the feature.***

### Top Navigation Menu

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| **View site** | | | |
| View site | ✓ | ✓ | ✓ |
| **Wallet** | | | |
| Wallet |  |  | ✓ |
| **Partner Dashboard** | | | |
| Partner Dashboard |  |  | ✓ |
| **Help** | | | |
| Help | ✓ | ✓ | ✓ |
| **Calendar** | | | |
| Calendar |  | ✓ | ✓ |
| **Notifications** | | | |
| Notifications | ✓ | ✓ | ✓ |
| **User Account** | | | |
| Personal Info | ✓ | ✓ | ✓ |
| Account Security | ✓ | ✓ | ✓ |
| Notification Preferences | ✓ \*Can only see editor & comments | ✓ | ✓ |

### Account Dashboard

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| Publication Stats (Across the top) | ✓ \*Can't see Earnings | ✓ | ✓ |
| Subscriber growth chart | ✓ | ✓ | ✓ |
| Last post performance | ✓ \*Can’t access post performance | ✓ | ✓ |
| Subscriber acquisition sources | ✓ | ✓ | ✓ |
| Ad Network opportunities (when enabled) |  | ✓ | ✓ |
| Active subscribers chart | ✓ | ✓ | ✓ |

### Newsletter

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| **Posts & Editor** | | | |
| Create | ✓ | ✓ | ✓ |
| Edit | ✓ | ✓ | ✓ |
| Delete | ✓ \*Can only delete drafts of posts they create. Cannot delete live posts | ✓ | ✓ |
| Archive |  | ✓ | ✓ |
| Preview | ✓ | ✓ | ✓ |
| Send Test | ✓ | ✓ | ✓ |
| Simulate Subscriber | ✓ | ✓ | ✓ |
| Schedule | ✓ \*Visible, but disabled | ✓ | ✓ |
| Publish | ✓ \*Visible, but disabled | ✓ | ✓ |
| Create template | ✓ | ✓ | ✓ |
| Compose page | ✓ | ✓ | ✓ |
| Audience page | ✓ | ✓ | ✓ |
| Email page | ✓ | ✓ | ✓ |
| Web page | ✓ | ✓ | ✓ |
| Comments |  | ✓ | ✓ |
| Backlinks |  | ✓ | ✓ |
| Post editor | ✓ \*Except the Advertisement block | ✓ | ✓ |
| Bulk post actions | ✓ \*Only on their own post drafts | ✓ | ✓ |
| Media Library | ✓\*\* | ✓\*\* | ✓ |
| **Template library** | | | |
| Template library | ✓ | ✓ | ✓ |
| **Guest authors** | | | |
| Manage guest authors | ✓ | ✓ | ✓ |
| **Content tags** | | | |
| Content tags | ✓ \*\*Read only access | ✓ | ✓ |
| **Posts report** | | | |
| Posts report |  | ✓ | ✓ |
| **Clicks report** | | | |
| Clicks report |  | ✓ | ✓ |

*\*\*Publication contributors and members will only see images saved to the media library for the publication they are added to.*

### Website

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| **Overview** | | | |
| Website overview |  | ✓ | ✓ |
| Website analytics |  | ✓ | ✓ |
| Resources and links |  | ✓ | ✓ |
| Needs attention |  | ✓ | ✓ |
| **Website Builder** | | | |
| Elements |  | ✓ | ✓ |
| Pages |  | ✓ | ✓ |
| Layers |  | ✓ | ✓ |
| Navigation |  | ✓ | ✓ |
| Modals |  | ✓ | ✓ |
| Media Library |  | ✓ | ✓ |
| **Website Builder (Legacy)\*\*** | | | |
| **Legacy website options** | | | |
| Home Page |  | ✓ | ✓ |
| Signup Page |  |  | ✓ |
| Upgrade Page |  |  | ✓ |
| Custom Pages |  | ✓ | ✓ |
| Styles Tab |  | ✓ | ✓ |
| Layout Tab |  |  | ✓ |
| Settings Tab |  | ✓ | ✓ |
| **Legacy website settings** | | | |
| Pixels |  | ✓ | ✓ |
| SEO |  | ✓ | ✓ |
| Social Links |  | ✓ | ✓ |
| Email Capture |  | ✓ | ✓ |
| Signup Flow |  | ✓ | ✓ |
| Comments |  | ✓ | ✓ |
| Notifications |  | ✓ | ✓ |
| Mobile App |  | ✓ | ✓ |
| Security |  | ✓ | ✓ |
| Static Pages |  | ✓ | ✓ |
| Embed Recommendation Widget |  | ✓ | ✓ |
| Theme Reset |  | ✓ | ✓ |
| **Contact requests** | | | |
| Contact requests |  | ✓ | ✓ |
| **Website analytics** | | | |
| Website analytics |  | ✓ | ✓ |
| **Website settings** | | | |
| Settings |  | ✓ | ✓ |
| Custom Fonts |  |  | ✓ |

> The legacy Website Builder is only available to publications created before
> July 15, 2025. The legacy Website Builder is no longer being updated. Please
> [migrate your site to the new Website Builder](https://www.beehiiv.com/support/article/37899364248983-using-the-1-click-migration-tool-for-a-legacy-site)
> for the best use of beehiiv.

### Podcasts

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| Create podcast show |  | ✓ | ✓ |
| Create podcast episode |  | ✓ | ✓ |
| Delete podcast show |  |  | ✓ |
| Delete podcast episode |  |  | ✓ |
| Edit podcast episode |  | ✓ | ✓ |
| Submit to listening platforms |  | ✓ | ✓ |
| Import existing podcast |  | ✓ | ✓ |

### Community

> Workspace user roles differ from Community user roles. For more information on Community User roles, read [Community member roles and permissions.](https://beehiivhelp.zendesk.com/hc/en-us/articles/42006151112983)

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| See Community in side navigation and open in beehiiv |  | ✓ | ✓ |
| Create Community |  |  | ✓ |
| View Community Dashboard |  | ✓ | ✓ |
| Create Channels |  |  | ✓ |
| Update Channels |  |  | ✓ |
| Delete Channels |  |  | ✓ |
| Manage members |  |  | ✓ |
| Update Community Settings |  |  | ✓ |
| Manage Community User roles |  |  | ✓ |
| Sync Podcast |  | ✓ | ✓ |
| Unsync Podcast |  | ✓ | ✓ |
| Create & Publish Onboarding Automation |  | ✓ | ✓ |

### The beehiiv Agent & MCP

The beehiiv Agent & MCP access is scoped to the specific access that their user role gives. A user will not be able to access anything via either AI tool that they couldn’t access from the beehiiv dashboard. 

### Subscribers

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| **Subscribers** | | | |
| Subscribers page |  | ✓ | ✓ |
| Custom fields |  | ✓ | ✓ |
| Tags |  | ✓ \*\*Only the Owner can delete tags | ✓ \*\*Only the Owner can delete tags |
| Preferences |  | ✓ \*\*Only the Owner can delete preferences | ✓ \*\*Only the Owner can delete preferences |
| Suppression list |  |  | ✓ |
| **Surveys** | | | |
| Surveys |  | ✓ | ✓ |
| **Polls** | | | |
| Polls |  | ✓ | ✓ |
| **Subscribers report** | | | |
| Subscribers report |  | ✓ | ✓ |
| **Subscribe forms** | | | |
| Subscribe forms |  | ✓ | ✓ |
| **Magic links** | | | |
| Magic links |  | ✓ | ✓ |

*\*\*Only the primary account holder (Owner) has the authority to delete subscriber tags. Workspace Admins can create subscriber tags but do not have the ability to delete them.*

### Automations

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| New Automation | ✓ \*Can create but not publish | ✓ | ✓ |
| View Overview |  | ✓ | ✓ |
| Edit Workflow | ✓ \*Can only edit drafts they create | ✓ | ✓ |
| Duplicate | ✓ | ✓ | ✓ |
| Launch Automation |  | ✓ | ✓ |
| Delete Automation |  | ✓ | ✓ |

### Ad Network

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| **Ad Network** | | | |
| Overview |  | ✓ | ✓ |
| Preferences |  | ✓ | ✓ |
| **Direct Sponsorship** | | | |
| Overview |  | ✓ | ✓ |
| Products |  | ✓ | ✓ |
| Partners |  | ✓ | ✓ |
| Storefront Builder |  | ✓ | ✓ |

### Products

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| Overview |  | ✓ \*Only Admin can create or edit products | ✓ |
| Orders |  | ✓ | ✓ |
| Discounts |  | ✓ | ✓ |
| Reviews |  | ✓ | ✓ |
| Settings |  | ✓ | ✓ |

### Subscriptions

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| Paid Subscriptions |  | ✓ | ✓ |

### Recommendations

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| Free Recommendations |  | ✓ | ✓ |
| Paid Recommendations |  | ✓ | ✓ |

### Referral program

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| Referral program |  | ✓ | ✓ |

### Settings

|  |  |  |  |
| --- | --- | --- | --- |
| **Option** | **Contributor** | **Member** | **Admin** |
| **Publication** | | | |
| General Info |  | ✓ | ✓ |
| Emails |  | ✓ | ✓ |
| Content Import |  |  | ✓ |
| Subscribers Import |  | ✓ | ✓ |
| Export Data |  |  | ✓ |
| Domains |  |  | ✓ |
| Webhooks |  | ✓ \*Only admin can edit webhooks | ✓ |
| Payment Accounts |  |  | ✓ |
| RSS |  | ✓ | ✓ |
| Send API (Enterprise only) |  |  | ✓ |
| **Workspace** | | | |
| Overview |  |  | ✓ |
| Team |  |  | ✓ |
| Billing & Plan |  |  | ✓ |
| API |  |  | ✓ |
| Media Library |  |  | ✓ |
| Integrations |  |  | ✓ |

---

## Frequently asked questions about user roles and permissions

Can I change a team member's role after inviting them?

Yes. You can change any team member's role at any time by going to **Settings > Workspace Settings > Team**, clicking the **3 dots menu** next to their name, and selecting **Edit Team Member**. The only exception is the Owner role, which requires a formal ownership transfer process. Read [How to add team members to your publication or workspace](https://www.beehiiv.com/support/article/9362967481367) for more information.

What happens if I accidentally make someone an Admin?

You can immediately change their role back to Member or Contributor using the edit process described above, unless they are the Owner. Admins have full access to billing, domains, exports, and all workspace settings, so it's best to review and adjust roles promptly.

Can I give someone access to view analytics only, without editing content?

Not at this time. The Member role includes access to analytics, data, and most settings, along with the ability to create and edit content. If you need someone to only view data without editing, consider using screen sharing or regular reporting instead.

Can I assign different role levels per publication (for example, Admin on one publication but Member on another)?

Yes. When inviting a team member or editing their access, choose **Publication** as the permission level instead of **Workspace**. Then add them separately to each publication with the appropriate role. For example, you can add someone as a Publication Admin for publication A and as a Publication Member for publication B. Each publication assignment is independent.