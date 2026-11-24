# Duolingo: freemium control case
Scope: paid conversion of a free consumer app: shareholder materials, trials, Super and Max. Control company (not creator, not AI-first), but AI cost drives its newest tier moves.
Dating rule: Current = source on or after 2026-05-24 or checked live 2026-11-24.

## Model
Free for everyone, funded by ads (one placement, after a lesson) and subscriptions. Cem Kansu (CPO), 2026-01-21 interview: about 10% of monthly active users pay; subscriptions are "above 80%" of revenue. Free users are the "marketing engine" (growth is mostly word of mouth). Stated.

## Current (source on or after 2026-05-24)
- Q3 2026 results, 2026-11-03: DAU 64.9M (+29% y/y, from +23% in Q2 and +21% in Q1); revenue $309M (+13.7%); paid subscribers 13.1M (+14% y/y, per Customer Experience Dive, article dated about 2026-11-05); paid subscriber growth still slowing, management expects a bottom "in a couple of quarters". FY2026 guidance: bookings +12%, revenue +18%. Disclosed. Sources: raw/duolingo-q3-2026-release.md (release has no metrics), raw/duolingo-q3-2026-call-tradingkey.md (call summary, 2026-11-04), raw/duolingo-q3-2026-finviz-paid-subs.md, WebFetch summaries of CX Dive and 247WallSt (no raw, scripts got 403).
- Strategy for 2026: "prioritizing teaching better and user growth"; "strict guardrail inside the company to not degrade the free user experience anymore" (von Ahn, quoted by CX Dive). Monetization levers now: longer free trials, in-app purchases (avatar outfits), higher-quality direct ads, merchandising of Video Call. Super Light (about half price, ad-supported, 2x energy) tested; "not home runs", may be limited to lower-income regions.
- Q2 2026 call, 2026-08-12 (von Ahn): trial moving from 7 days to 1 month, and "we're now shifting most ... to a 1-month free trial ... significantly more people decide to take that trial because it's just a better deal ... we got a larger number of people actually converting to payers"; during the trial energy and ads are off, "so this actually increases daily active users as well". Also: "historically, some of the ways that we have monetized have been by adding friction to the free use of product and that is at odds with user growth." No conversion numbers. Stated. raw/duolingo-q2-2026-call-fool.md
- Max sunset (Q3 call, 2026-11-03): Video Call inference cost fell from about $0.30 to "well under $0.01" per call (open-weight models); A/B tests of giving it to Super "good for revenue" and reaching about 10x as many users; stopped selling Max to new users, moving Max individual subscribers to Super Family at a similar price; Max is a single-digit percent of paid subscribers and bookings; family plans "particularly strong retention". Users who try difficulty-adjusted Video Calls during a free trial "are more likely to subscribe". Stated.
- Cem Kansu on Sub Club (RevenueCat, published 2026-01-21; before the cut-off, so History).

## History (dated)
- 2026-01-21 (Sub Club podcast, Kansu): first monetization tests in 2016: streak repair purchase ("good percentage ... willing to pay a dollar or two"), then ads; ad after lesson only. Reviews said "can I please pay you ... to remove my ads"; tested a one-off ad-free month at $3, $5, $10 ("uptake was good and way more than ... expected"), then built Duolingo Plus (2017: no ads, offline, plus the line "support Duolingo's mission"). He resisted free trials ("the product is free"), was wrong: trials "remove the payment hesitation"; purchase page explains the trial mechanic ("on day five we're going to send you a notification"), which won A/B tests (reduces subscription aversion). About 400 concurrent A/B tests. Button copy: "Subscribe" < "Start my free trial" < "Try for free" < "Try for $0.00", which raised both trial starts and trial-to-paid. Hearts (now energy) tied to the subscription was "a big turning point". Moved Practice Hub and Explain My Answer from paid to free after A/B tests showed revenue loss was acceptable; "if you only always go by positive revenue metrics, you will burn yourself to the ground"; others "nickel and dimed their users ... burned their growth engine". House ads for Super/Max chosen by an ML model maximizing LTV, backing off after repeated ignored ads. Long holdouts (three to six months) rather than year-long. Stated. raw/duolingo-transcript-transistor.md, raw/duolingo-revenuecat-cem-kansu.md
- 2023-02-28 (Lenny's Newsletter, Jorge Mazal): growth model after 2020; read as context only, not mined for conversion (retention focus). raw/duolingo-lenny-reignited-growth.md
- 2026-01-21 also states trial changes already include a seven-day trial as the historical default.

## Aha moment
Habit, not paywall: streak and daily learning; Duolingo grows by word of mouth, so payment is downstream of a retained free user.

## Moves credited
Free trial inside a freemium product; zero-framed CTA; pacing mechanic gated; bundling AI feature into base paid tier once cost falls; internal ML ads; hundreds of A/B tests.

## Failures and reversals
Friction-based monetization hurt DAU (2025-2026 reset to a guardrail); Super Light not a breakout; Max retired; paid subscriber growth lags DAU growth; securities suits allege misleading statements about user growth trends (per press, Nov 2026). Q4 2025 and earlier letters were not obtainable (investors.duolingo.com returned 403), so no longer time series of paid-share is in this file.

Sources read: 8. Skipped: Duolingo IR pages (403), Nasdaq 2025 takeaways (403), Lenny streaks episodes (retention, out of scope).
