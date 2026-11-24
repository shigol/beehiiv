# Gamma: free-to-paid moments seen on Mobbin (web)

Read 2026-11-24 via the Mobbin connector (search "Gamma upgrade to paid", 3 flows). Images are Mobbin's low-res previews in `img/gamma/` (Mobbin image URLs expire after 30 days). Facts only; interpretation in `ideas/`.

**Freshness:** captured around December 2025 (a billing screen says "Renews on January 5th, 2026"), so about 11 months old. Checked against the live pricing page on 2026-11-24 in the browser (`sources/raw/gamma-pricing-live.md`):
- Still live: Free, Plus, Pro ("Most popular"), Ultra; same taglines; Individual vs Business tabs (was Individual vs Team); monthly/annual toggle; 10 custom domains on Pro, 100 on Ultra.
- Changed: per-prompt limits are now 10 slides (Free) and 100 (Plus), not 20/60/75 cards; "No credit card required" now shown; Ultra now covers video models.
- Can't verify: prices ($10/$25/$100), monthly credit amounts and the 28% annual saving are not in the page text. The in-app credit meter, onboarding and cancel flow can't be checked without an account.

| Flow | Mobbin link | Screens |
|---|---|---|
| Onboarding | https://mobbin.com/flows/8e0065e3-76f8-476d-8da5-c8a4017a7093 | 16 |
| Upgrading to a pro plan | https://mobbin.com/flows/424a3d40-3246-41fc-ba9e-27e5afd735c0 | 5 |
| Canceling subscription | https://mobbin.com/flows/928d15b4-2bfb-434e-a934-a405d6e8be30 | 10 |

Image key: 01 cancel feedback text, 02 cancel reasons, 03 credits expire notice, 04 paid billing page, 05 pricing modal, 06 role question, 07 confirm email, 08 paid workspace, 09 free workspace at 239 credits, 10 homepage, 11 new free workspace at 400 credits, 12 attribution question.

## What the screens show
- **Signup:** email confirmation screen beside a wall of finished, varied example gammas (img 07). The first thing a new user sees is output, not features.
- **Onboarding questions:** "Which of the following best describes your role?" with 11 tiles, "Creator" among them (img 06); "How did you hear about us?", optional, with "AI tool" as a channel (img 12).
- **Empty state:** a new free workspace already holds one gamma, "Gamma Tips & Tricks", made by the product (img 11). The user never faces an empty list.
- **Credit meter as the upgrade trigger:** a free workspace shows "400 credits" and "Upgrade for more AI" in the top bar (img 11); later the same account shows "239 credits" (img 09). Spending is visible and counts down.
- **Pricing modal:** "Choose the plan that's right for you", Individual/Team tabs, monthly/annual toggle ("Save up to 28%"). Plus $10, Pro $25 (marked "Most popular"), Ultra $100 ("Introductory price"). Every tier says "Unlimited AI creations"; tiers differ by monthly credits (1,000 / 4,000 / 20,000), branding removal, custom domains and cards per prompt (20 / 60 / 75) (img 05).
- **Billing page (paid):** "Switch to annual and save 28%", "Upgrade to Ultra", credits balance with "Buy credits" and "Enable auto-recharge", "Unused credits roll over (up to 8,000 max)" (img 04).
- **Cancel flow:** reasons list includes "It's too expensive", "I liked the old AI editing more" and "Free plan good enough" (img 02), then a free-text "What could we have done better?" (img 01). After cancel: "These credits will expire when your subscription ends... unless you reactivate", with "Reactivate subscription" (img 03).
