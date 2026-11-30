"""Bounded image-review queue. Print paths, inspect images, then explicitly acknowledge.

No image is marked reviewed merely because its path was printed. The saved
queue records the parent's original and subsequently delegated intervals.
"""
from pathlib import Path
import argparse
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
STATE = ROOT/'archive/process/audit-visual-reader-state.json'
RECEIPT = ROOT/'archive/process/audit-visual-coverage.json'


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--ack', action='store_true')
    parser.add_argument('--next', action='store_true')
    parser.add_argument('--count', type=int, default=12)
    args = parser.parse_args()
    assert 1 <= args.count <= 16
    receipt = json.loads(RECEIPT.read_text())
    if STATE.exists():
        state = json.loads(STATE.read_text())
    else:
        done = {r['path'] for r in receipt['files']}
        images = json.loads((ROOT/'archive/process/audit-product-coverage.json').read_text())['raw_images']
        queue = [r for r in images if 36314026489239 <= int(Path(r['path']).parent.name) <= 41830646352535
                 and r['path'] not in done and r['review_depth'] != 'close_view']
        state = {'queue': queue, 'position': 0, 'pending': [], 'scope': 'Parent middle numeric article interval; individual image review, not contact sheet.'}
    if args.ack:
        assert state['pending'], 'Nothing pending'
        for row in state['pending']:
            assert hashlib.sha256((ROOT/row['path']).read_bytes()).hexdigest() == row['sha256']
            receipt['files'].append({'path': row['path'], 'sha256': row['sha256'], 'depth': 'close_view',
                                     'note': 'Individually displayed and visually inspected. Original screenshot date, source-blurred details and current-live equivalence not established.'})
        state['position'] += len(state['pending'])
        state['pending'] = []
        RECEIPT.write_text(json.dumps(receipt, indent=2)+'\n')
    if args.next:
        assert not state['pending'], 'Inspect and acknowledge pending images first'
        state['pending'] = state['queue'][state['position']:state['position']+args.count]
    STATE.write_text(json.dumps(state, indent=2)+'\n')
    print(json.dumps([str(ROOT/r['path']) for r in state['pending']]))


if __name__ == '__main__':
    main()
