"""Read-only audit of the exported case workbook's baseline cached values.

Requires Python 3 and openpyxl. It never edits or saves a workbook and does not
recalculate formulas. Recalculation and input-change tests live in the builder.
Expected inputs were independently transcribed from Growth_PM_Case_study.pdf.

Run with a Python environment containing openpyxl:
    python3 tools/audit/check_case_workbook.py [path/to/workbook.xlsx]
"""

import json
import math
from pathlib import Path
import sys
import warnings

import openpyxl


ROOT = Path(__file__).resolve().parents[2]
DEFAULT_WORKBOOK = (
    ROOT / "outputs/01a22b4f-77c6-76f1-a7de-2976a3ae5e50/beehiiv-case-study.xlsx"
)
CREATOR = [
    [5300, 3380, 2302, 1452, 740, 106, 49],
    [1400, 980, 758, 548, 350, 77, 82],
    [1500, 1200, 1050, 900, 690, 250, 118],
    [500, 300, 200, 140, 70, 8, 135],
    [1300, 520, 260, 110, 50, 6, 45],
]
PRODUCT = [
    [7800, 5150, 3900, 2750, 1700, 380, 91],
    [900, 470, 290, 170, 95, 34, 112],
    [1300, 760, 380, 230, 105, 33, 125],
]


def main():
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_WORKBOOK
    # These warnings concern saving unsupported formatting extensions. This
    # audit only reads values, never saves, and leaves the original file intact.
    with warnings.catch_warnings():
        warnings.filterwarnings("ignore", category=UserWarning,
                                module="openpyxl.worksheet._reader")
        workbook = openpyxl.load_workbook(path, data_only=True)

    checks = 0

    def eq(sheet, row, col, expected):
        nonlocal checks
        cell = sheet.cell(row, col)
        actual = cell.value
        assert isinstance(actual, (float, int)) and math.isclose(
            actual, expected, rel_tol=1e-12, abs_tol=1e-10
        ), f"{sheet.title}!{cell.coordinate}: {actual!r}, expected {expected!r}"
        checks += 1

    for name, data in [("By creator", CREATOR), ("By product", PRODUCT)]:
        sheet = workbook[name]
        totals = [sum(row[i] for row in data) for i in range(6)]
        revenue = sum(row[5] * row[6] for row in data)
        for i, values in enumerate(data):
            row = 10 + i
            for j, value in enumerate(values):
                eq(sheet, row, 3 + j, value)
            eq(sheet, row, 2, values[0] / 10000)
            eq(sheet, row, 10, values[5] * values[6])
            eq(sheet, row, 11, values[5] * values[6] / revenue)
        for i, values in enumerate(data + [totals]):
            for j in range(5):
                eq(sheet, 20 + i, 2 + j, values[j + 1] / values[0])
            nonpublishers = values[0] - values[4]
            for col, value in [
                (2, values[0]), (3, values[4]), (4, nonpublishers),
                (5, nonpublishers / values[0]), (6, nonpublishers / 8100),
            ]:
                eq(sheet, 30 + i, col, value)
        # Matched populations supplied by the case. These rows do not form a
        # sequence and their denominators differ; the groups can overlap.
        for row, people, denominator in [
            (40, 3620, 10000), (41, 1500, 3150), (42, 1603, 1900),
        ]:
            eq(sheet, row, 2, people)
            eq(sheet, row, 3, denominator)
            eq(sheet, row, 4, people / denominator)
        for row in sheet.iter_rows(min_row=28, max_row=49, max_col=6):
            for cell in row:
                assert cell.value not in [
                    'Tested to published', 'Published to paid',
                    'Created to tested', 'Onboarding to created',
                ], f"Misleading funnel label remains at {name}!{cell.coordinate}"
        for j, value in enumerate(totals):
            eq(sheet, 10 + len(data), 3 + j, value)
        eq(sheet, 10 + len(data), 10, revenue)
        eq(sheet, 10 + len(data), 9, revenue / 447)

    sheet = workbook["Publishing and paid"]
    for row, people, paid in [
        (10, 1900, 297), (11, 1500, 45), (12, 6600, 105),
        (13, 8100, 150), (14, 10000, 447),
    ]:
        for col, value in [
            (2, people), (3, paid), (4, paid / people),
            (5, people - paid), (6, (people - paid) / people), (7, paid / 447),
        ]:
            eq(sheet, row, col, value)
    eq(sheet, 18, 4, (297 / 1900) / (150 / 8100))
    eq(sheet, 19, 4, (297 / 1900 - 150 / 8100) * 100)
    for row, people, rate in [
        (24, 1500, 1500 / 3150), (25, 2670, 2670 / 4570),
        (26, 1603, 1603 / 1900),
    ]:
        eq(sheet, row, 2, people)
        eq(sheet, row, 3, rate)

    sheet = workbook["What if"]
    assert sheet["C4"].value == "All creators", "Restore the default simulator group"
    assert sheet["C7"].value is None, "Restore the blank paid-share assumption"
    eq(sheet, 6, 5, 42358)
    eq(sheet, 23, 2, 10000)
    eq(sheet, 23, 5, 447)
    eq(sheet, 24, 5, 42358 / 447)
    # Each milestone is an independent scenario. Blank targets leave it unchanged.
    for row, count in enumerate([6380, 4570, 3150, 1900, 447], start=12):
        eq(sheet, row, 2, count / 10000)
        assert sheet.cell(row, 3).value is None, f"What if!C{row}: target not reset"
        eq(sheet, row, 4, 0)
        eq(sheet, row, 5, 42358)
        eq(sheet, row + 15, 2, 0)
        eq(sheet, row + 15, 3, 0)

    sheet = workbook["Other signals"]
    for row, value in [
        (8, .85), (9, 14), (10, .05), (11, 19), (12, 90), (25, .57),
        (26, .84), (31, 1.6), (32, 1.3), (33, 3), (37, 1200),
    ]:
        eq(sheet, row, 2, value)
    for row, days, audience in [
        (17, 3, 4800), (18, 6, 250), (19, 7, 60), (20, 9, 12),
    ]:
        eq(sheet, row, 2, days)
        eq(sheet, row, 3, audience)
    eq(sheet, 25, 3, .43)
    eq(sheet, 26, 3, .16)
    for row, value in [
        (55, 3), (56, 4), (57, 3), (58, 1), (59, 60),
        (60, 30), (61, 30), (62, 1),
    ]:
        eq(sheet, row, 2, value)
    for row, share in [(40, .31), (41, .24), (42, .19), (43, .14), (44, .12)]:
        eq(sheet, row, 2, share)
        eq(sheet, row, 3, 1200 * share)
    eq(sheet, 45, 2, 1)
    eq(sheet, 45, 3, 1200)

    errors = [(sheet.title, cell.coordinate, cell.value)
              for sheet in workbook for row in sheet for cell in row
              if cell.data_type == "e"]
    assert not errors, f"Cached formula errors: {errors}"
    workbook.close()
    print(json.dumps({
        "checks_passed": checks,
        "all_baseline_cached_values_match": True,
        "cached_formula_errors": 0,
        "monthly_revenue_creator": 42358,
        "monthly_revenue_product": 42513,
        "revenue_difference": 155,
        "publishing_subtotal_people": 8100,
        "publishing_subtotal_paid": 150,
        "scope": "Read-only exported values. Formula recalculation tested separately by builder.",
    }, indent=2))


if __name__ == "__main__":
    main()
