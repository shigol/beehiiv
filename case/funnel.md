# Case funnel: facts and derived math

Source: [Growth_PM_Case_study.pdf](Growth_PM_Case_study.pdf), the beehiiv Growth PM case ("directionally representative of a typical week, not exact"). All percentages below are computed from the case tables. No conclusions here: interpretations go in `../archive/process/insights-inbox/`.

## The metric
- North-star for the case: % of new users who publish a first non-test post (a real post sent or published to an audience, not a test email).
- Publishers convert to paid at 15.6% (297 of 1,900), against 1.85% for non-publishers (150 of 8,100). That is the 8.4x.
- Test-only users convert at 3.0% (45 of 1,500); never-sent users at 1.6% (105 of 6,600).

## Funnel by intent (weekly, 10,000 signups)
| Segment | Signups/wk | Onboarded | Created (of onboarded) | Published (of signups) | Published (of created) | Not published after creating | Paid (of signups) | Paid ARPU | Publishers x ARPU ($/wk proxy) |
|---|---|---|---|---|---|---|---|---|---|
| No experience | 5,300 | 64% | 68% | 14.0% | 32% | 1,562 | 2.0% | $49 | 36,260 |
| Experienced | 1,400 | 70% | 77% | 25.0% | 46% | 408 | 5.5% | $82 | 28,700 |
| Migrating | 1,500 | 80% | 88% | 46.0% | 66% | 360 | 16.7% | $118 | 81,420 |
| Business / brand | 500 | 60% | 67% | 14.0% | 35% | 130 | 1.6% | $135 | 9,450 |
| Just exploring / skipped | 1,300 | 40% | 50% | 3.8% | 19% | 210 | 0.5% | $45 | 2,250 |

## Funnel by product
| Segment | Signups/wk | Onboarded | Created (of onboarded) | Published (of signups) | Published (of created) | Not published after creating | Paid (of signups) | Paid ARPU | Publishers x ARPU ($/wk proxy) |
|---|---|---|---|---|---|---|---|---|---|
| Newsletter | 7,800 | 66% | 76% | 21.8% | 44% | 2,200 | 4.9% | $91 | 154,700 |
| Podcast | 900 | 52% | 62% | 10.6% | 33% | 195 | 3.8% | $112 | 10,640 |
| Digital products | 1,300 | 58% | 50% | 8.1% | 28% | 275 | 2.5% | $125 | 13,125 |

## Equation
Published % = sum over segments of share x P(onboard) x P(create | onboard) x P(publish | create). The steps aren't strictly sequential: some users publish without a test send, and some pay without publishing.

## What-if arithmetic (not recommendations)
| If... | Extra publishers/wk | Overall publish % |
|---|---|---|
| Baseline | 0 | 19.0% |
| No-experience publish-given-create rises from 32% to the experienced rate (46%) | ~318 | 22.2% |
| No-experience onboarding rises from 64% to 70%, rest of funnel unchanged | ~69 | 19.7% |
| Everyone who created a post publishes at the migrators' rate (66%) | ~1102 | 30.0% |

## Other signals from the case (verbatim facts)
- Timing: 85% of first non-test posts happen in the first 14 days. After day 14, the chance a user ever publishes falls below 5%.
- Median time to first post: 3 days (migrators), 6 (experienced), 7 (businesses), 9 (from scratch).
- Median audience at first send: 4,800 (migrators), 250 (experienced), 60 (businesses), 12 (from scratch).
- Device: 57% of signups happen on mobile; 84% of first non-test posts are sent from desktop.
- Median time from first post to paid: 19 days.
- Starting from a template: 1.6x more likely to publish. AI writing tools in the first draft: 1.3x. Using the beehiiv MCP via an AI assistant during onboarding: 3x.
- Exit survey (n=1,200), why people didn't publish: don't know what to write 31%, too few subscribers to bother 24%, just exploring 19%, editor or design felt complex 14%, still setting up website or branding 12%.

## Caveats to keep in mind
- All the multipliers (8.4x, 1.6x, 1.3x, 3x) are correlations. Self-selection is likely (migrators publish and pay by default).
- The exit survey covers non-publishers who answered (n=1,200), not all 8,100.
- Weekly figures are "directionally representative", not exact.
