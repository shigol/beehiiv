#!/usr/bin/env python3
"""Fetch a URL and save its verbatim visible text as markdown, with URL and fetch time on top.
Usage: python3 -I tools/fetch_raw.py <url> <out.md>
Prints the HTTP status and the text length. Text is verbatim page text (scripts/styles removed)."""
import sys, re, html, datetime, urllib.request
url, out = sys.argv[1], sys.argv[2]
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (research)"})
try:
    r = urllib.request.urlopen(req, timeout=40); status = r.status; raw = r.read().decode("utf-8", "ignore")
except Exception as e:
    print("ERROR", e); sys.exit(1)
t = re.sub(r"(?is)<(script|style|noscript|svg).*?</\1>", "", raw)
t = re.sub(r"(?i)<br\s*/?>|</(p|div|h\d|li|tr|section|article)>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", " ", t))
t = "\n".join(l for l in (re.sub(r"[ \t]+", " ", x).strip() for x in t.splitlines()) if l)
now = datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC")
open(out, "w").write(f"# Raw extract\n\nURL: {url}\nFetched: {now}\nHTTP: {status}\nMethod: direct fetch, verbatim visible text (scripts/styles stripped)\n\n---\n\n{t}\n")
print(status, len(t))
