"""Best-guess answers to the six migrator questions (3 December 2026).

Case inputs (case PDF, table 1): 1,500 migrator signups, 1,200 finish onboarding,
690 publish, 250 pay within 90 days. Model input (value-per-publisher.md, rows 9 and 10):
about 200 migrator payers publish and 50 do not.
Guesses are labelled G1 to G4. Change them and rerun.
"""
import sys

def run(asked_share=0.60, payers_asked=0.90, notasked_publish=0.58, cancel_nopub=0.60, quiet=False):
    onboarded, publishers, payers = 1200, 690, 250
    paid_pub, paid_nopub = 200, 50                    # model, rows 9 and 10
    asked = onboarded * asked_share                   # G1
    notasked = onboarded - asked
    pay_asked = payers * payers_asked                 # G2
    pay_notasked = payers - pay_asked
    pub_share_paid = paid_pub / payers
    pay_asked_pub = pay_asked * pub_share_paid
    pay_asked_nopub = pay_asked - pay_asked_pub
    pay_notasked_pub = pay_notasked * pub_share_paid
    nonpay_asked = asked - pay_asked
    nonpay_notasked = notasked - pay_notasked
    notasked_pub = nonpay_notasked * notasked_publish # G3
    workaround = publishers - pay_asked_pub - pay_notasked_pub - notasked_pub
    leave = nonpay_asked - workaround
    cancel = paid_nopub * cancel_nopub                # G4
    still_paying = payers - cancel
    r = dict(asked=asked, pay=pay_asked, workaround=workaround, leave=leave,
             paid_never_published=paid_nopub, cancel=cancel,
             still_paying_share=still_paying / 1500, notasked_stalled=nonpay_notasked - notasked_pub
                 + pay_notasked - pay_notasked_pub)
    if not quiet:
        for k, v in r.items():
            print(f"{k:24s} {v:8.3f}" if k.endswith('share') else f"{k:24s} {v:8.0f}")
    return r

if __name__ == "__main__":
    print("Base case"); run()
    for s in (0.40, 0.50, 0.70):
        r = run(asked_share=s, quiet=True)
        print(f"asked share {s:.0%}: asked {r['asked']:.0f}, pay {r['pay']:.0f}, workaround {r['workaround']:.0f}, leave {r['leave']:.0f}")
