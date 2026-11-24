# Connecting your Webflow site to beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/45016256127383-Connecting-your-Webflow-site-to-beehiiv
- Section: Integrations & API > Native Integrations
- Updated: 2026-11-13 | Images: 0 | Video: yes
- One-line summary: Two ways to collect Webflow-site subscribers in beehiiv: an embedded subscribe form (quickest) or Make/automation sending existing form submissions via API.

## Key facts
- Option 1: beehiiv embedded subscribe form pasted into Webflow; needs no automation tool and no API key; described as quickest.
- Option 2: keep existing Webflow form, send submissions to beehiiv through the API with Make (or Zapier template).
- Embedded forms are for external sites; Website Builder users should use the builder's own subscribe form.
- Create form: Subscribers > Subscribe forms > Create new form. Form pulls publication title and description by default; Title/Subtitle editable or off on Content tab.
- Style tab: Background > Transparent background; Embed > Layout > Slim (email field and submit only; Slim does not support additional fields; Regular does). Save changes > Get embed code.
- Webflow: Designer > plus icon > Code Embed > paste code > Save & Close > Publish. Form may not display in Webflow preview; check published site.
- Optional attribution: copy "Attribution tracking" script from embed code window; paste in Webflow Site Settings > Custom code > Head code; publish. Carries UTM parameters into beehiiv.
- Option 2 prerequisites: Make account, Webflow site with form, beehiiv API key (only workspace Owner or Admin can create; shown once).
- Make: Templates > beehiiv > "Create new beehiiv subscribers from new Webflow form submissions" > Start guided setup; Webflow webhook with Form submission trigger; beehiiv connection with API key; email mapped by default; test entry.
- Only email is sent by default; extra fields map to beehiiv custom fields (must exist first).
- Scenario toggle must be set to Active.
- Troubleshooting: publish site; full embed code pasted; script only once per page (popup duplicates); test with an email not already in audience.
- Support: "Ask beehiiv" in left panel (beehiiv Agent) or Help page.

## First-post relevance
- None directly; about subscriber acquisition from an external site.
- Relevant to migrating/business users with an existing Webflow site.

## Insight lines
- Webflow users can start collecting subscribers with a pasted embed code, no API key | onboarding | migrating; business | https://beehiivhelp.zendesk.com/hc/en-us/articles/45016256127383-Connecting-your-Webflow-site-to-beehiiv | med
