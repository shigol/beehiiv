"""Search selected source phrases used by knowledge/revenue/README.md.

This is a retrieval smoke check, not validation of all numbers, definitions or inferences.

Run: python3 -I tools/revenue/verify_sources.py > knowledge/revenue/SOURCES-CHECK.md
Each row: claim, source link, the exact phrase we look for, and FOUND or MISSING today.
Help-center articles are read through the public Zendesk API (same text as the help pages).
"""
import json, re, subprocess, sys, datetime, html

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36"

def get(url, tries=4):
    import time
    for i in range(tries):
        r = subprocess.run(["curl", "-sL", "-A", UA, "--max-time", "40", url], capture_output=True)
        t = r.stdout.decode("utf-8", "ignore")
        if t.strip().startswith("{") or "zendesk" not in url:
            time.sleep(0.5)
            return t
        time.sleep(3 * (i + 1))
    return t

def _unused(url):
    r = subprocess.run(["curl", "-sL", "-A", UA, "--max-time", "40", url], capture_output=True)
    return r.stdout.decode("utf-8", "ignore")

def norm(t):
    t = html.unescape(re.sub(r"<[^>]+>", " ", t))
    t = t.replace("’", "'").replace("—", "-").replace("–", "-").replace("\xa0", " ")
    return re.sub(r"\s+", " ", t)

ZD = "https://beehiivhelp.zendesk.com/hc/en-us/articles/"
HELP = [
 ("Boosts (paid recommendations): beehiiv keeps 20%", "14194737991319", "20% fee"),
 ("Boosts: money in the wallet can move from earnings to Boost spend", "14194737991319", "transfer available earnings from outgoing paid recommendations"),
 ("Boosts: buyers prepay and are charged only for verified subscribers", "14492963616279", "only charged for subscribers who pass verification"),
 ("Direct sponsorship storefront: $10 beehiiv fee per deal", "30651400536727", "$10 beehiiv service fee"),
 ("Direct sponsorships: beehiiv is the Merchant of Record", "31674987552535", "Merchant of Record"),
 ("Programmatic podcast ads: creator keeps 50%, 55%, 60%", "44481899429783", "50% on Lite, 55% on Pro, and 60% on Enterprise"),
 ("Downgrade to Free loses programmatic ads", "44481899429783", "lose access to programmatic advertising"),
 ("Podcast overage: $1.25 per 1,000 extra downloads", "44993555085719", "$1.25 per 1,000 additional downloads"),
 ("Podcast allowance: Free 5,000, Lite 15,000, Pro 50,000", "44993555085719", "50,000"),
 ("Enterprise: S3 storage sync is a paid add-on", "39319369945367", "paid add-on"),
 ("Ad Network: paid on the 20th for the prior month", "17507491038231", "20th"),
 ("Plans: auto-upgrade charges a prorated amount for the next tier", "13092031997847", "prorated amount for the next tier"),
 ("Plans: all sales are final, no refunds", "13092084756631", "All sales are final"),
 ("Partners: 50% of referred revenue for 12 months", "23352219299095", "50% of all referred revenue for 12 months"),
 ("Partners: 14-day trial and 30-day wait before commission", "13091611134103", "30-day provisioning window"),
 ("Wallet: ad and Boost earnings still paid after a downgrade", "14194157250583", "will still be paid out"),
]
WEB = [
 ("Pricing: 0% take rate on paid subscriptions", "https://www.beehiiv.com/pricing", "0% take rate"),
 ("Pricing: Stripe 2.9% plus 30 cents", "https://www.beehiiv.com/pricing", "2.9% + $0.30"),
 ("Pricing: yearly billing saves up to 20%", "https://www.beehiiv.com/pricing", "saves up to 20%"),
 ("Pricing: Lite $49 and Pro $95 a month on yearly billing at 1,000 subscribers", "https://www.beehiiv.com/pricing", "$95"),
 ("Partners: up to 60% commission", "https://www.beehiiv.com/partners", "up to 60% commission"),
 ("Partners: referred users get 20% off their first 3 months", "https://www.beehiiv.com/partners", "20% off their first 3 months"),
 ("Talent page: 'no platform cut' on ad network earnings", "https://www.beehiiv.com/talent", "no platform cut on subscriptions, sponsorships, or ad network earnings"),
 ("Direct sponsorships page: $10 flat fee", "https://www.beehiiv.com/features/direct-sponsorships", "$10 flat fee"),
 ("Advertisers: $20k minimum over 6 weeks", "https://www.beehiiv.com/i-want-to/advertise", "$20k minimum spend over a 6 week campaign period"),
 ("Ad Network counter: $37,872,727 earned so far", "https://www.beehiiv.com/ad-network", "$37,872,727"),
 ("Media Collective: health insurance stipend", "https://www.beehiiv.com/media-collective", "health insurance stipend"),
 ("Digital products: 0% commission", "https://www.beehiiv.com/features/digital-products", "0% commission"),
 ("Tyler: Ad Network and Boosts add about $15M (2026-06-09)", "https://mail.bigdeskenergy.com/p/10-lessons-from-30m-arr", "~$15M in revenue"),
 ("Tyler: $3M MRR (2026-11-17)", "https://mail.bigdeskenergy.com/p/chapter-5", "$3M MRR"),
 ("Tyler: $50M of annualized revenue (2026-11-17)", "https://mail.bigdeskenergy.com/p/chapter-5", "$50M of annualized revenue"),
 ("Tyler: Nov 2025 over $3M including ads, closer to $4M", "https://mail.bigdeskenergy.com/p/black-friday-2025", "closer to $4M"),
 ("Tyler: annual plans are much less likely to churn", "https://mail.bigdeskenergy.com/p/black-friday-2025", "much less likely to churn"),
 ("Tyler: Nov 2024 $1.7M, up 70% on the month, from the promotion", "https://mail.bigdeskenergy.com/p/black-friday-2025", "$1.7M"),
 ("Tyler: $35M ARR (2026-10-13)", "https://mail.bigdeskenergy.com/p/founder-death-spiral", "$35M ARR"),
 ("Price rise: existing customers move at first renewal on or after 2026-11-01", "https://www.beehiiv.com/blog/beehiiv-pricing-2026", "first renewal on or after November 1, 2026"),
 ("Price rise: Lite at 10,000 subscribers $109 to $139 a month", "https://www.netinfluencer.com/beehiiv-raises-prices-faces-pushback-from-creators/", "$139"),
 ("Tyler: 2025 revenue $27M", "https://mail.bigdeskenergy.com/p/hacker-house-mexico", "2025: $27M"),
 ("Tyler: Ad Network pays creators more than $1M every month", "https://mail.bigdeskenergy.com/p/hacker-house-mexico", "more than $1M every month"),
 ("Tyler: enterprise and ad sales had record quarters", "https://mail.bigdeskenergy.com/p/we-almost-sold", "had record quarters"),
 ("Tyler: advertisers complained about lower-quality clicks", "https://mail.bigdeskenergy.com/p/founder-death-spiral", "lower-quality clicks"),
 ("Tyler: Nov 2024 baseline roughly $1M a month", "https://mail.bigdeskenergy.com/p/black-friday-2025", "roughly $1M per month"),
 ("beehiiv 2025 report: Ad Network and Boosts earnings in 2024", "https://www.beehiiv.com/blog/2025-state-of-email-newsletters-by-beehiiv", "3,726,453"),
 ("NetInfluencer: 'sponsor choices and ad rates have tanked'", "https://www.netinfluencer.com/beehiiv-raises-prices-faces-pushback-from-creators/", "tanked"),
 ("AdExchanger: beehiiv takes 20% to 25% of programmatic newsletter ads", "https://www.adexchanger.com/audio/beehiiv-brings-dynamically-inserted-podcast-ads-to-its-publisher-platform/", "20% to 25%"),
 ("beehiiv report: creator paid subscriptions $19M in 2025, $8M in 2024", "https://www.beehiiv.com/blog/the-state-of-newsletters-2026", "generated $19M in 2025 vs. $8M in 2024"),
 ("Sacra: ads and Boosts about 33% of revenue (June 2025)", "https://sacra.com/research/beehiiv-at-30m-year/", "33%"),
]

def main():
    today = datetime.date.today().isoformat()
    out = [f"# Live source check for the revenue map ({today})", "",
           "Made by tools/revenue/verify_sources.py. FOUND means the exact phrase is on the live page today; it does not verify the whole claim, its denominator or its interpretation. MISSING means it was not found, so check that line by hand (a page may block scripts, or the number may have changed).", "",
           "| Claim | Source | Phrase we look for | Today |", "|---|---|---|---|"]
    cache = {}
    for claim, aid, phrase in HELP:
        if aid not in cache:
            try:
                a = json.loads(get(f"https://beehiivhelp.zendesk.com/api/v2/help_center/en-us/articles/{aid}.json"))["article"]
                cache[aid] = (norm(a["body"]), a["title"], a["updated_at"][:10])
            except Exception:
                cache[aid] = ("", aid, "?")
        body, title, upd = cache[aid]
        ok = "FOUND" if phrase in body else "MISSING"
        out.append(f"| {claim} | [{title}]({ZD}{aid}) (updated {upd}) | \"{phrase}\" | {ok} |")
    for claim, url, phrase in WEB:
        if url not in cache:
            cache[url] = norm(get(url))
        ok = "FOUND" if phrase in cache[url] else "MISSING"
        out.append(f"| {claim} | [{url.split('//')[1][:60]}]({url}) | \"{phrase}\" | {ok} |")
    # price ladder lives in the pricing page JavaScript
    page = get("https://www.beehiiv.com/pricing")
    scripts = sorted(set(re.findall(r'src="([^"]+\.js)"', page)))
    ladder = None
    for s in scripts:
        u = s if s.startswith("http") else "https://www.beehiiv.com" + s
        js = get(u)
        m = re.search(r"let t=\[1e3,2500[^;]{0,900}", js)
        if m:
            ladder = (u, m.group(0)); break
    out += ["", "## Price ladder in the pricing page code", ""]
    if ladder:
        out += [f"Found in {ladder[0]}", "", "```", ladder[1][:700], "```"]
    else:
        out.append("MISSING: the ladder was not found in today's pricing page scripts. Check https://www.beehiiv.com/pricing by hand.")
    print("\n".join(out))

main()
