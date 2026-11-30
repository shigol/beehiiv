"""Independent checks transcribed from all four original case PDF pages.

Checks arithmetic and supplies counterexamples to unsupported interpretations.
Run: python3 tools/audit/check_case.py
"""
import json

INTENT = {
    'No experience': [5300, 3380, 2302, 1452, 740, 106, 49],
    'Experienced': [1400, 980, 758, 548, 350, 77, 82],
    'Migrating': [1500, 1200, 1050, 900, 690, 250, 118],
    'Business': [500, 300, 200, 140, 70, 8, 135],
    'Exploring or skipped': [1300, 520, 260, 110, 50, 6, 45],
}
PRODUCT = [
    [7800, 5150, 3900, 2750, 1700, 380, 91],
    [900, 470, 290, 170, 95, 34, 112],
    [1300, 760, 380, 230, 105, 33, 125],
]

def main():
    expected = [10000, 6380, 4570, 3150, 1900, 447]
    for rows in (list(INTENT.values()), PRODUCT):
        assert [sum(r[i] for r in rows) for i in range(6)] == expected
    both = 3150 - 1500
    no_test = 1900 - both
    assert both == 1650 and no_test == 250
    examples = {
        'experienced_rate_higher': [490, 350, 690, 70, 50],
        'beginner_rate_higher': [700, 140, 690, 70, 50],
    }
    for values in examples.values():
        assert sum(values) == both
        for row, intersection in zip(INTENT.values(), values):
            assert 0 <= intersection <= min(row[3], row[4])
            assert row[3] + row[4] - intersection <= row[2]
        assert sum(row[3] - v for row, v in zip(INTENT.values(), values)) == 1500
    rates = {k: {'beginner': v[0] / 1452, 'experienced': v[1] / 548}
             for k, v in examples.items()}
    assert rates['experienced_rate_higher']['experienced'] > rates['experienced_rate_higher']['beginner']
    assert rates['beginner_rate_higher']['experienced'] < rates['beginner_rate_higher']['beginner']
    # All desktop first publications could come from the 4,300 desktop signups.
    assert 0.84 * 1900 <= 4300
    assert 0.16 * 1900 <= 5700
    # A greater number of MCP organizations than payers does not imply a majority.
    minimum_nonpaid = [(24233 - n) / 24233 for n in (20000, 15000)]
    assert all(p < 0.5 for p in minimum_nonpaid)
    output = {
        'case_tables_reconcile': True,
        'paid_weighted_arpu_intent': sum(v[5] * v[6] for v in INTENT.values()) / 447,
        'publish_paid_ratio': (297 / 1900) / (150 / 8100),
        'users_who_both_tested_and_published': both,
        'publishers_without_test': no_test,
        'test_and_publish_event_order': 'not established by the tables',
        'opposite_segment_rankings_both_fit': rates,
        'newbie_test_only_bounds': [1452 - 740, 1452 - (740 - 250)],
        'unconditional_minimum_mobile_to_desktop_switchers': 0,
        'no_experience_onboarding_to_70pct_extra_publishers': 5300 * .70 * (740 / 3380) - 740,
        'no_experience_publish_given_create_to_exact_experienced_rate': 2302 * (350 / 758) - 740,
        'no_experience_publish_given_create_to_46pct': 2302 * .46 - 740,
        'mcp_minimum_nonpaying_shares_if_populations_match': minimum_nonpaid,
    }
    print(json.dumps(output, indent=2))

if __name__ == '__main__':
    main()
