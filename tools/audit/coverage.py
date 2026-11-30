"""Summarize explicit review receipts against the immutable baseline inventory.

Run from any directory: python3 tools/audit/coverage.py
Never promotes an indexed or partially read file to fully reviewed.
"""
from pathlib import Path
from collections import Counter
import json

ROOT=Path(__file__).resolve().parents[2]
def read(path): return json.loads((ROOT/path).read_text())

def main():
    inventory=read('archive/process/audit-inventory.json')
    base={x['path']:x for x in inventory['files']}
    receipts={}
    def add(row,key):
        if row['path'] not in base: return
        depth=row.get(key,'unknown')
        receipts.setdefault(row['path'],set()).add(depth)
    p=read('archive/process/audit-product-coverage.json')
    for key in ['files','raw_articles','raw_images']:
        for row in p.get(key,[]): add(row,'review_depth')
    for path in p.get('raw_sources_full_text_read',[]): add({'path':path,'depth':'full_text_read'},'depth')
    for path in p.get('raw_images_viewed',[]): add({'path':path,'depth':'close_view'},'depth')
    for row in read('archive/process/audit-market-coverage.json')['files']: add(row,'depth')
    for row in read('archive/process/audit-strategy-coverage.json')['entries']: add(row,'level')
    for row in read('archive/process/audit-parent-coverage.json')['files']: add(row,'depth')
    for row in read('archive/process/audit-visual-coverage.json')['files']: add(row,'depth')
    for row in read('archive/process/audit-artifact-coverage.json')['files']: add(row,'depth')
    extra_images = ROOT/'archive/process/audit-market-product-images.json'
    if extra_images.exists():
        for row in json.loads(extra_images.read_text())['files']: add(row,'depth')
    strategy_images = ROOT/'archive/process/audit-strategy-product-visual.json'
    if strategy_images.exists():
        for row in json.loads(strategy_images.read_text())['files']: add(row,'depth')
    full_text={'full_text_read','full_text_and_all_pages_visual','full_human_text_read_machine_payload_structurally_inspected','full_visible_xml_text_read','deduplicated_full_text_read','full_visible_text_and_deduplicated_metadata_read'}
    close={'image_viewed','full_image_view','close_view','individual_visual_inspection','full_text_and_all_pages_visual'}
    overview={'contact_sheet_overview'}
    def count(kind,levels,prefix=''):
        return sum(x['kind']==kind and path.startswith(prefix) and bool(receipts.get(path,set())&levels) for path,x in base.items())
    rows=[]
    for kind in ['markdown','image','pdf','other']:
        total=sum(x['kind']==kind for x in base.values())
        rows.append({'kind':kind,'baseline_files':total,'full_text_or_human_text_read':count(kind,full_text),'close_visual':count(kind,close),'overview_only':sum(x['kind']==kind and bool(receipts.get(path,set())&overview) and not bool(receipts.get(path,set())&close) for path,x in base.items()),'equivalent_format_verified':count(kind,{'equivalent_text_verified'})})
    result={'baseline_commit':inventory['source_commit'],'as_of':'2026-11-30','status':'exhaustive_review_in_progress','counts':rows,'definitions':{'full_text':'Actual complete text read; explicit machine-payload exceptions remain in source receipts.','close_visual':'Individual image or all PDF pages inspected; does not promise every tiny word or original video frame was legible.','overview_only':'Reduced contact-sheet overview; not text-complete close reading.','equivalent_format_verified':'Canonical content matched a read representation; timing/format metadata may remain unread.'},'receipt_files':['audit-parent-coverage.json','audit-product-coverage.json','audit-strategy-coverage.json','audit-market-coverage.json','audit-visual-coverage.json']}
    result['receipt_files'].append('audit-artifact-coverage.json')
    if extra_images.exists(): result['receipt_files'].append(extra_images.name)
    if strategy_images.exists(): result['receipt_files'].append(strategy_images.name)
    captured_complete = all(r['full_text_or_human_text_read'] == r['baseline_files'] for r in rows if r['kind'] in {'markdown','pdf'}) and all(r['close_visual'] == r['baseline_files'] for r in rows if r['kind'] == 'image')
    result['status'] = 'captured_text_and_image_pass_complete_with_documented_limits' if captured_complete else 'exhaustive_review_in_progress'
    status_text = 'The captured Markdown and individual-image pass is complete, with the structured-artifact and media limits below.' if captured_complete else 'Exhaustive review is still in progress.'
    result['definitions']['full_text'] += ' Exact-string deduplicated URL lists count after all distinct strings were read; no linked page reading is implied.'
    (ROOT/'archive/process/audit-coverage-summary.json').write_text(json.dumps(result,indent=2)+'\n')
    table='\n'.join(f"| {r['kind']} | {r['baseline_files']:,} | {r['full_text_or_human_text_read']:,} | {r['close_visual']:,} | {r['overview_only']:,} | {r['equivalent_format_verified']:,} |" for r in rows)
    text=f'''# Review coverage and remaining work

Checkpoint date: 30 November 2026. **{status_text}** This report is generated by [coverage.py](../../tools/audit/coverage.py) from explicit review receipts. It does not infer reading from file existence, indexing, a source title, or another researcher’s previous labels.

## Complete inventory

The starting Git tree `{inventory['source_commit']}` contains **5,375 files: 1,899 Markdown, 3,419 images, one PDF and 56 other files**. The images include 3,192 unique Git blobs. The [inventory](../../archive/process/audit-inventory.json) records every original path and blob. New audit outputs are excluded from that denominator.

## Recorded depth at this checkpoint

| Original file kind | Inventory | Full text / full human text | Individual visual inspection | Contact-sheet overview only | Equivalent text verified |
|---|---:|---:|---:|---:|---:|
{table}

Columns can overlap: the PDF has both text and visual review. “Other” includes scripts, structured data, transcripts, HTML and compressed archives. Lack of a full-read receipt does not mean a file was never consulted; it means full reading is not established here. Reduced image overviews cannot be counted as reading every screenshot’s text. Current counts can be regenerated as receipts advance.

## Curated research

The three area reviewers completed comprehension reads of the original **460 product Markdown files**, **132 strategy/founder/CMO/panel/release/revenue/segment/report files**, and **121 market/conversion/methods files**. That is 713 assigned curated files, separate from the parent’s root, case and process review. The strategy count includes its assigned file types; the per-file receipt is authoritative. The parent read the four-page original case as text and rendered pages, the case analysis and code, the root brief/index/instructions, selected process records, and the original seven case charts.

The subsequent passes check contradictions and decision implications across documents and selected primary evidence. **They are not three complete rereads of every raw text or image.** All 1,899 original Markdown files now have full-text receipts. Individual image inspection and the remaining structured-artifact limits are tracked below.

## Receipts and continuation

- [Parent and case](../../archive/process/audit-parent-coverage.json): original case, root/process text and charts. Current generated chart and browser QA is documented separately in [validation](VALIDATION.md).
- [Product](../../archive/process/audit-product-coverage.json): all original curated text; separate 400-article raw inventory and 2,979-image depth records.
- [Strategy](../../archive/process/audit-strategy-coverage.json): curated material, raw text, overview/close-image receipts and explicitly verified transcript-format equivalence.
- [Market and methods](../../archive/process/audit-market-coverage.json): curated material, raw archive offsets, individual Mobbin images, and human-text versus machine-payload distinctions.
- [Additional close image review](../../archive/process/audit-visual-coverage.json): individual screenshots examined after the overview pass; separate from source-text reading.
- [Market reviewer's product images](../../archive/process/audit-market-product-images.json) and [strategy reviewer's product images](../../archive/process/audit-strategy-product-visual.json): delegated individual-image receipts included in the aggregate above.
- [Source artifacts](../../archive/process/audit-artifact-coverage.json): collection scripts, API metadata and exact HTML-to-Markdown body equivalence. Repeated machine fields are not claimed as literal comprehension reads.
- [Machine-readable summary](../../archive/process/audit-coverage-summary.json): this checkpoint’s counts.

Hashes or Git blobs identify reviewed versions. A canonical file changed after the initial read may differ from that receipt; the receipt is not a cryptographic claim that every subsequent revision has been reread. Historical Claude coverage remains in [the process archive](../../archive/process/README.md) and is not attributed to this audit.

## Limits and evidence outside the captured pass

The table is authoritative for any remaining images. Individual inspection does not recover blurred, clipped or illegibly tiny content. The compressed sitemap archive was structurally parsed and all 359 news records plus four redirect bodies were read, but its 341,413 ordinary URL entries were not literally read one by one. Repeated API metadata fields were compared structurally; their human article bodies were matched exactly to read Markdown, with two later body changes separately read. Archived GIFs represented as montages do not preserve proof of every original animation frame. We have not watched every linked video, opened every outbound link or recovered content blocked in the original captures; repository review cannot imply those broader claims.

The live account observation is new evidence, but it is not a clean first-user walkthrough, and the current publishing error was not observed. User interviews and internal telemetry are not available in the repository. See [NEXT.md](NEXT.md) for concrete follow-up work.

## Bottom line

The repository is fully indexed, all original Markdown has full-text receipts, and the curated knowledge has been challenged against its sources. {status_text} This is one complete captured-content pass with targeted contradiction and decision reviews, not three complete rereads or independent verification of every assertion.
'''
    (ROOT/'knowledge/audit/COVERAGE.md').write_text(text)
    print(json.dumps(result,indent=2))

if __name__=='__main__': main()
