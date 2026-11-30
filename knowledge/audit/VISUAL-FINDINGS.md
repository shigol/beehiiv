# What the screenshots add to the text

Reviewed November 30, 2026. These are observations of archived images, not a current live usability study. A help article's edit date does not date its screenshots. Blurred identities and cropped content cannot be recovered. The [visual receipt](../../archive/process/audit-visual-coverage.json) lists the actual images examined individually. Confidence is high about the visible controls, while user comprehension and business impact remain unmeasured.

## Publishing: action labels and separate states

The Review screenshots show a primary **Schedule** button. The next dialog offers **Schedule for later** and **Publish now**. The scheduling example displays April 30, 2025, so it cannot alone establish today's default or satisfy the repository's freshness requirement for a proposed design. It supplies a precise question for a current walkthrough: does an intending first-time publisher understand that the first button also leads to immediate publication? A screenshot does not answer that question. Sources: [Review overview](../../archive/raw/product/articles/31813557023255/img18.png), [scheduled option](../../archive/raw/product/articles/31813557023255/img19.png), [immediate option](../../archive/raw/product/articles/31813557023255/img20.png).

Review separately exposes email recipients, included and excluded segments, web audience, subject line, preview text and visibility of title or authors. The published success dialog supplies a public URL, social sharing and an AI social-post helper. A new confirmation or sharing proposal must account for these existing controls. Sources: [audiences](../../archive/raw/product/articles/31813557023255/img06.png), [subject](../../archive/raw/product/articles/31813557023255/img13.png), [success](../../archive/raw/product/articles/31813557023255/img21.png).

The Compose screenshots show title and subtitle controls, hidden-state icons, a web-only thumbnail explanation, inline creation of content tags, a command palette and an AI entry point. This is evidence of capability and discoverability affordances, not proof that people notice them or understand them. The visible grey tab labels cannot establish disabled navigation; the article text permits jumping directly to Review. Sources: [thumbnail explanation](../../archive/raw/product/articles/31326914767639/img06.png), [tag creation](../../archive/raw/product/articles/31326914767639/img07.png), [command palette](../../archive/raw/product/articles/31326914767639/img17.png), [Compose text](../../archive/raw/product/articles/31326914767639/article.md).

## Importing: accepted does not mean available to send

The import screenshots show both CSV upload and pasted addresses, a downloadable template, field preview, inline custom-field creation, optional automation enrollment, tagging and newsletter-list selection. A recommendation to add any of these must specify the remaining problem. Sources: [upload](../../archive/raw/product/articles/4412705350679/img02.png), [paste](../../archive/raw/product/articles/4412705350679/img03.png), [field creation](../../archive/raw/product/articles/4412705350679/img07.png), [optional onboarding](../../archive/raw/product/articles/4412705350679/img11.png).

The overwrite toggle visibly explains replacement of existing values. The final review repeats that existing data will be overwritten, but the screenshot does not separately explain the blank-cell erasure described in the article. This is a candidate comprehension check, not an observed data-loss incident. Sources: [overwrite explanation](../../archive/raw/product/articles/4412705350679/img09.png), [review](../../archive/raw/product/articles/4412705350679/img14.png), [source text](../../archive/raw/product/articles/4412705350679/article.md).

One historical-import row simultaneously shows **Completed**, **On hold**, 2,552 uploaded and 2,552 accepted. This is a useful warning for analytics: processing completion and acceptance do not establish an available sending audience. The article explains the plan-limit hold. Any activation analysis based on an import-completed event needs its actual semantic definition; the image does not establish how internal events are implemented. Source: [held completed import](../../archive/raw/product/articles/4412705350679/img15.png).

The subscriber screen also displays a claim that publications setting up recommendations grow 2.75 times faster. It is a company claim presented in the interface; the screenshot contains no cohort, window or causal design. It must not become an estimated lift for our case. Source: [recommendation banner](../../archive/raw/product/articles/4412705350679/img01.png).

## Random sends are not persistent experimental assignment

The audience controls show percentage or fixed-count sampling and exclusion of recipients from up to ten previous posts. These controls support constrained sending. The source text says random cohorts reshuffle, so their existence does not establish stable treatment and control groups across messages. The sample screenshots use different counts and dates; they are not one observed continuous session. Sources: [sampling control](../../archive/raw/product/articles/42467939217431/img03.png), [prior-post exclusion](../../archive/raw/product/articles/42467939217431/img05.png), [source rules](../../archive/raw/product/articles/42467939217431/article.md).

## Orders: payment, access and delivery are separate

A digital-product order visibly has **$0.00** total, a 100%-off code and **Paid** status. This establishes a concrete reason to distinguish order status from positive cash receipts in this product; it says nothing about the hiring case's beehiiv-plan payment definition. Another example shows **Refunded** payment with **Active** access and **Redeemed** status, while a separate order has canceled access. Sources: [zero-dollar paid order](../../archive/raw/product/articles/36793440111127/img10.png), [refunded with access](../../archive/raw/product/articles/36348686700183/img02.png), [canceled access](../../archive/raw/product/articles/36348686700183/img04.png).

A coaching order marked **Delivered** on January 29 contains a meeting scheduled for February 2. Here, delivery cannot establish completion of the coaching session. A separate screenshot visibly uses a staginghiiv.com URL; these examples are documentation evidence, not a production telemetry sample. Sources: [delivery and meeting dates](../../archive/raw/product/articles/36348686700183/img14.png), [staging example](../../archive/raw/product/articles/36348686700183/img13.png).

Product setup already includes an explicit confirmation that the file and product type cannot be changed after publication. Preserve this safeguard when considering a shorter flow. Source: [publication confirmation](../../archive/raw/product/articles/36315392222615/img06.png).

## Migration: preserve continuity while reducing work

Ghost migration screens distinguish importing existing web posts from emailing them, explain ownership, and show a final successful import followed by a further step to cancel old billing. Intermediate screens preserve legacy subscription pricing and may describe time until the next renewal as a free trial. Those migrated billing states should not be counted automatically as newly acquired free-trial demand. Sources: [web-only import](../../archive/raw/product/articles/36458339256727/img02.png), [legacy billing](../../archive/raw/product/articles/36458339256727/img35.png), [renewal timing](../../archive/raw/product/articles/36458339256727/img38.png), [post-import cancellation](../../archive/raw/product/articles/36458339256727/img40.png).

Digital-product embed settings offer **Free selection**, meaning manual selection of a product, alongside Latest, Archive and Featured. This label does not mean that the selected product costs zero. Source: [selection modes](../../archive/raw/product/articles/36476805216535/img06.png).

## Analytics: inspect the denominator behind the label

An automation analytics screenshot labels 16.31% as CTR, alongside 15,617 unique clicks, 95,722 unique opens and 171,725 delivered emails. The displayed rate matches clicks divided by unique opens, approximately 16.31%, rather than clicks divided by deliveries, approximately 9.09%. This is a specific archived labeling/definition mismatch to resolve before comparing rates, not proof of a current production calculation bug. Source: [automation analytics](../../archive/raw/product/articles/37117281443351/img10.png).

The automation interface explicitly says **Completed subscribers** includes subscribers who exited because conditions were not met, and may include email sent but not delivered. Thus, completion alone is not evidence of an email reaching a recipient. The interface already offers a link to email analytics for the distinction. Sources: [email-step completion](../../archive/raw/product/articles/37117281443351/img11.png), [delay-step completion](../../archive/raw/product/articles/37117281443351/img14.png).

## Bottom line

The screenshots make several research questions concrete: understanding immediate publication, distinguishing accepted imports from usable recipients, and recognizing existing inline controls. They support more precise observation and instrumentation questions, while leaving current behavior, incidence and conversion effects unresolved.
