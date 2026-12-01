"""Builds 8x-explained.xlsx: a step-by-step teaching workbook for the 8.4x and the 4.7x."""
import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.comments import Comment

out = sys.argv[1]
F = "Arial"
title = Font(name=F, size=16, bold=True)
h = Font(name=F, size=11, bold=True)
txt = Font(name=F, size=11)
note = Font(name=F, size=10, italic=True, color="555555")
blue = Font(name=F, size=11, color="0000FF")
bold = Font(name=F, size=11, bold=True)
big = Font(name=F, size=13, bold=True)
yellow = PatternFill("solid", fgColor="FFFF00")
head = PatternFill("solid", fgColor="E8E4F7")
res = PatternFill("solid", fgColor="E6F4EA")
thin = Side(style="thin", color="BBBBBB")
box = Border(top=thin, bottom=thin, left=thin, right=thin)
wrap = Alignment(wrap_text=True, vertical="top")
SRC = "Source: case PDF, Tables 1 and 3 (one weekly cohort of 10,000 signups)."

wb = Workbook()

# ---------- Sheet 1 ----------
s = wb.active; s.title = "The 8.4x"
s.column_dimensions["A"].width = 44; s.column_dimensions["B"].width = 14; s.column_dimensions["C"].width = 70
s["A1"] = "Where the 8.4x comes from"; s["A1"].font = title
s["A2"] = "Blue numbers come straight from the case. Black numbers are formulas. Change a blue number and everything updates."; s["A2"].font = note
for c, v in zip("ABC", ["Step", "Number", "What it means in plain English"]):
    s[f"{c}4"] = v; s[f"{c}4"].font = h; s[f"{c}4"].fill = head; s[f"{c}4"].border = box
rows = [
    ("1. People who published a real post", 1900, "#,##0", "Out of 10,000 signups, 1,900 sent a real (not test) post.", True),
    ("2. Of them, people who later paid", 297, "#,##0", "297 of those publishers bought a paid beehiiv plan within 90 days.", True),
    ("3. People who never published", 8100, "#,##0", "Everyone else: 10,000 minus 1,900.", True),
    ("4. Of them, people who later paid", 150, "#,##0", "Only 150 of the non-publishers paid.", True),
    ("5. Paid rate of publishers", "=B6/B5", "0.0%", "Step 2 divided by step 1. About 16 in every 100 publishers paid.", False),
    ("6. Paid rate of non-publishers", "=B8/B7", "0.0%", "Step 4 divided by step 3. About 2 in every 100 non-publishers paid.", False),
    ("7. The ratio", "=B9/B10", '0.0"x"', "Step 5 divided by step 6. Publishers paid 8.4 times as often. This is the famous 8.4x.", False),
]
for i, (lab, val, fmt, expl, inp) in enumerate(rows, start=5):
    s[f"A{i}"] = lab; s[f"B{i}"] = val; s[f"C{i}"] = expl
    s[f"B{i}"].number_format = fmt
    s[f"A{i}"].font = txt; s[f"C{i}"].font = txt; s[f"B{i}"].font = blue if inp else txt
    for c in "ABC": s[f"{c}{i}"].border = box; s[f"{c}{i}"].alignment = wrap
s["A11"].font = big; s["B11"].font = big; s["B11"].fill = res
s["A13"] = "The catch"; s["A13"].font = h
s["A14"] = ("The 8.4x compares two different crowds. Migrators (people moving an existing newsletter) publish a lot AND pay a lot anyway. "
            "So some of the 8.4x is just about who publishes, not what publishing does. The next two tabs pull those two parts apart.")
s["A15"] = SRC
s.merge_cells("A14:C14"); s["A14"].alignment = wrap; s["A14"].font = txt; s.row_dimensions[14].height = 48
s["A15"].font = note

# ---------- segment table helper ----------
segs = [("Beginners (no experience)", 5300, 740, 106),
        ("Experienced", 1400, 350, 77),
        ("Migrators (moving a newsletter)", 1500, 690, 250),
        ("Business", 500, 70, 8),
        ("Just exploring", 1300, 50, 6)]

def seg_sheet(ws, k_value, k_editable, heading, intro):
    ws.column_dimensions["A"].width = 34
    for c, w in zip("BCDEF", [12, 13, 13, 12, 22]): ws.column_dimensions[c].width = w
    ws.column_dimensions["G"].width = 46
    ws["A1"] = heading; ws["A1"].font = title
    r = 2
    for line in intro:
        ws[f"A{r}"] = line; ws[f"A{r}"].font = txt; ws.merge_cells(f"A{r}:G{r}")
        ws[f"A{r}"].alignment = wrap; ws.row_dimensions[r].height = 32; r += 1
    r += 1
    krow = r
    ws[f"A{krow}"] = "k = how many times more likely a publisher is to pay than a non-publisher in the SAME group"
    ws[f"A{krow}"].font = bold; ws.merge_cells(f"A{krow}:E{krow}"); ws[f"A{krow}"].alignment = wrap
    ws.row_dimensions[krow].height = 32
    ws[f"F{krow}"] = k_value; ws[f"F{krow}"].number_format = "0.00"; ws[f"F{krow}"].border = box
    if k_editable:
        ws[f"F{krow}"].fill = yellow; ws[f"F{krow}"].font = Font(name=F, size=13, bold=True, color="0000FF")
        ws[f"G{krow}"] = "<- Yellow cell. Type a new k here."
    else:
        ws[f"F{krow}"].font = Font(name=F, size=13, bold=True, color="0000FF")
        ws[f"G{krow}"] = "<- Fixed at 1: publishing makes no difference."
    ws[f"G{krow}"].font = note
    K = f"$F${krow}"
    hr = krow + 2
    hdr = ["Group", "Signups", "Published", "Publish rate", "Paid (all)", "Estimated paying publishers", "How the estimate works"]
    for j, v in enumerate(hdr):
        c = ws.cell(row=hr, column=j + 1, value=v); c.font = h; c.fill = head; c.border = box; c.alignment = wrap
    ws.row_dimensions[hr].height = 32
    first = hr + 1
    for i, (name, su, pub, paid) in enumerate(segs):
        rr = first + i
        ws.cell(row=rr, column=1, value=name).font = txt
        for col, v in ((2, su), (3, pub), (5, paid)):
            c = ws.cell(row=rr, column=col, value=v); c.font = blue; c.number_format = "#,##0"
        ws.cell(row=rr, column=4, value=f"=C{rr}/B{rr}").number_format = "0.0%"
        ws.cell(row=rr, column=6, value=f"=E{rr}*({K}*D{rr})/({K}*D{rr}+1-D{rr})").number_format = "#,##0.0"
        for col in range(1, 8):
            ws.cell(row=rr, column=col).border = box
            if col in (4, 6): ws.cell(row=rr, column=col).font = txt
    ws.cell(row=first, column=7, value=("Split each group's paying users between publishers and non-publishers. "
                                        "Publishers get k times the weight. Formula: paid x (k x p) / (k x p + 1 - p), where p is the publish rate.")).font = note
    ws.merge_cells(start_row=first, start_column=7, end_row=first + 4, end_column=7)
    ws.cell(row=first, column=7).alignment = wrap
    last = first + 4
    tr = last + 1
    ws.cell(row=tr, column=1, value="Total").font = bold
    for col, L in ((2, "B"), (3, "C"), (5, "E"), (6, "F")):
        c = ws.cell(row=tr, column=col, value=f"=SUM({L}{first}:{L}{last})"); c.font = bold
        c.number_format = "#,##0.0" if col == 6 else "#,##0"
    ws.cell(row=tr, column=4, value=f"=C{tr}/B{tr}").number_format = "0.0%"
    for col in range(1, 8): ws.cell(row=tr, column=col).border = box
    return K, first, last, tr

def results(ws, start, tr, rows):
    ws.cell(row=start, column=1, value="What this gives").font = h
    for i, (lab, f, fmt, expl, hl) in enumerate(rows):
        rr = start + 1 + i
        ws.cell(row=rr, column=1, value=lab).font = txt
        c = ws.cell(row=rr, column=6, value=f); c.number_format = fmt; c.font = bold if hl else txt
        if hl: c.fill = res
        ws.cell(row=rr, column=7, value=expl).font = note
        ws.cell(row=rr, column=7).alignment = wrap
        ws.merge_cells(start_row=rr, start_column=1, end_row=rr, end_column=5)
        for col in (1, 6, 7): ws.cell(row=rr, column=col).border = box
    return start + 1 + len(rows)

# ---------- Sheet 2 ----------
s2 = wb.create_sheet("The fair gap (4.7x)")
K, first, last, tr = seg_sheet(s2, 4.7, True, "The fair gap: compare publishers with non-publishers inside the same group",
    ["The case tells us how many people in each group published, and how many in each group paid. It does not tell us how many of the paying people in each group had published.",
     "So we estimate it. We assume one number, k, that says how much more often a publisher pays than a non-publisher in the same group, and use it for every group.",
     "The right k is the one that makes our estimate add up to the 297 paying publishers the case reports. Comparing inside groups removes the 'who publishes' effect."], )
r = results(s2, tr + 2, tr, [
    ("Estimated paying publishers (from the table above)", f"=F{tr}", "#,##0.0", "Our estimate, using your k.", False),
    ("Paying publishers in the case", "='The 8.4x'!B6", "#,##0", "The real number, from the first tab.", False),
    ("Difference (estimate minus case)", f"=F{tr+3}-F{tr+4}", "#,##0.0;-#,##0.0;0.0", "If the difference isn't zero, change k until it is (or use Goal Seek: Data, What-If Analysis, Goal Seek. Set this cell to 0 by changing the yellow cell).", True),
])
s2.cell(row=r + 1, column=1, value="Reading the answer").font = h
lines = [
    ("At k = 4.7 the difference is only 0.3 of a person, so 4.7 is very close. The exact answer is 4.68.", None),
    ("So inside the same group, publishers paid about 4.7 times as often as non-publishers. That is the 'fair gap'.", None),
    ("Why it is smaller than 8.4: the rest of the 8.4x comes from who publishes. Migrators publish most and pay most anyway.", None),
    ("Careful: 4.7x is still a link, not proof that publishing causes payment. Keen people may both publish and pay.", None),
]
for i, (l, _) in enumerate(lines):
    rr = r + 2 + i
    s2.cell(row=rr, column=1, value=l).font = txt
    s2.merge_cells(start_row=rr, start_column=1, end_row=rr, end_column=7)
s2.cell(row=r + 7, column=1, value=SRC + " The single-k method is our assumption, not case data.").font = note

# ---------- Sheet 3 ----------
s3 = wb.create_sheet("If publishing did nothing")
K3, first3, last3, tr3 = seg_sheet(s3, 1, False, "If publishing did nothing: what would the gap look like?",
    ["Same table as the last tab, but now k = 1. That means a publisher pays exactly as often as a non-publisher in the same group.",
     "In other words, publishing itself makes no difference at all. Any gap left over comes only from the mix of people who publish."])
rr0 = tr3 + 2
s3.cell(row=rr0, column=1, value="What this gives").font = h
res_rows = [
    ("Estimated paying publishers", f"=F{tr3}", "#,##0", "About 150, instead of the real 297."),
    ("Paying non-publishers", f"=E{tr3}-F{tr3}", "#,##0", "Everyone else who paid: 447 minus the line above."),
    ("Paid rate of publishers", f"=F{rr0+1}/C{tr3}", "0.0%", "About 7.9 in every 100."),
    ("Paid rate of non-publishers", f"=F{rr0+2}/(B{tr3}-C{tr3})", "0.0%", "About 3.7 in every 100 (out of 8,100 people)."),
    ("The gap you would still see", f"=F{rr0+3}/F{rr0+4}", '0.0"x"', "About 2.2x, even though publishing does nothing here."),
]
for i, (lab, f, fmt, expl) in enumerate(res_rows):
    rr = rr0 + 1 + i
    s3.cell(row=rr, column=1, value=lab).font = txt
    s3.merge_cells(start_row=rr, start_column=1, end_row=rr, end_column=5)
    c = s3.cell(row=rr, column=6, value=f); c.number_format = fmt; c.font = bold if i == 4 else txt
    if i == 4: c.fill = res
    s3.cell(row=rr, column=7, value=expl).font = note
    for col in (1, 6, 7): s3.cell(row=rr, column=col).border = box
r3 = rr0 + 7
s3.cell(row=r3, column=1, value="This part of the gap comes only from who tends to publish.").font = big
s3.merge_cells(start_row=r3, start_column=1, end_row=r3, end_column=7)
s3.cell(row=r3 + 1, column=1, value="Put together: about 2.2x comes from who publishes, and about 4.7x is the gap inside each group (publishing plus whatever else comes with being a publisher). The two parts do not multiply neatly to 8.4 (2.2 times 4.7 is about 10), so treat them as a rough split, not exact pieces.").font = txt
s3.merge_cells(start_row=r3 + 1, start_column=1, end_row=r3 + 1, end_column=7)
s3.cell(row=r3 + 1, column=1).alignment = wrap; s3.row_dimensions[r3 + 1].height = 32
s3.cell(row=r3 + 2, column=1, value=SRC).font = note

for ws in wb.worksheets:
    ws.sheet_view.showGridLines = False
wb.save(out)
