"""Read the parent's assigned raw-product queue in bounded, attestable ranges.

--next prints a range. Only after reading the whole, untruncated output use
--ack. Neither command independently establishes comprehension. Source hashes
are checked before displaying or acknowledging a range.
"""
from pathlib import Path
import hashlib
import json
import sys

ROOT = Path(__file__).resolve().parents[2]
STATE = ROOT / 'archive/process/audit-parent-reader-state.json'
MANIFEST = ROOT / 'archive/process/audit-parent-coverage.json'

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def main():
    state = json.loads(STATE.read_text())
    if '--ack' in sys.argv:
        for index, start, end in state['pending']:
            row = state['files'][index]
            assert digest(ROOT / row['path']) == row['sha256'], 'Source changed'
            assert row['read_chars'] == start
            row['read_chars'] = end
            row.setdefault('acknowledged_ranges', []).append({'start': start, 'end': end, 'reviewer': '/root/product_risks_evidence', 'depth': 'full_range_read'})
        state['pending'] = []
        manifest = json.loads(MANIFEST.read_text())
        known = {r['path'] for r in manifest['files']}
        for row in state['files']:
            if row['read_chars'] == row['chars'] and row['path'] not in known:
                manifest['files'].append({
                    'path': row['path'], 'sha256': row['sha256'],
                    'depth': 'full_text_read',
                    'note': 'Complete raw article text read in acknowledged bounded ranges; images require separate receipts.'
                })
        MANIFEST.write_text(json.dumps(manifest, indent=2) + '\n')
    if '--next' in sys.argv:
        assert not state['pending'], 'Read and acknowledge the pending range first'
        remaining = 24000
        for index, row in enumerate(state['files']):
            if row['read_chars'] >= row['chars'] or not remaining:
                continue
            path = ROOT / row['path']
            assert digest(path) == row['sha256'], 'Source changed'
            start = row['read_chars']
            end = min(row['chars'], start + remaining)
            print(f"\nFILE {row['path']} CHARACTERS {start}:{end} OF {row['chars']}")
            print(path.read_text()[start:end])
            state['pending'].append([index, start, end])
            remaining -= end - start
    STATE.write_text(json.dumps(state, indent=2) + '\n')

if __name__ == '__main__':
    main()
