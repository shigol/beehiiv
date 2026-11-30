#!/usr/bin/env python3
"""Read bounded source batches; record receipts only after actual review.

python3 archive/process/strategy_review.py read 251 252
python3 archive/process/strategy_review.py record 251 252
The record action is a manual attestation, not an automated review.
"""
from pathlib import Path
import argparse
import collections
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
QUEUE = ROOT / 'archive/process/strategy-review-batches.json'
LEDGER = ROOT / 'archive/process/audit-strategy-coverage.json'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['read', 'record'])
    parser.add_argument('batches', nargs='+', type=int)
    args = parser.parse_args()
    batches = json.loads(QUEUE.read_text())
    ledger = json.loads(LEDGER.read_text())
    completed = ledger.setdefault('raw_batches_completed', [])
    for index in args.batches:
        if not 0 <= index < len(batches):
            raise ValueError(f'Unknown batch {index}')
        for chunk in batches[index]:
            path = ROOT / chunk['path']
            lines = path.read_text(errors='replace').splitlines()
            start, end = chunk['start'], chunk['end']
            if args.action == 'read':
                print(f'BATCH {index} FILE {chunk["path"]} LINES {start} {end}')
                print('\n'.join(lines[start - 1:end]))
                continue
            if index in completed:
                continue
            entry = next((e for e in ledger['entries'] if e['path'] == chunk['path']), None)
            if entry is None:
                entry = {'path': chunk['path'], 'level': 'partial_text_read', 'line_ranges': []}
                ledger['entries'].append(entry)
            entry.setdefault('line_ranges', []).append([start, end])
            entry['sha256'] = hashlib.sha256(path.read_bytes()).hexdigest()
            covered = set()
            for a, b in entry['line_ranges']:
                covered.update(range(a, b + 1))
            if set(range(1, len(lines) + 1)).issubset(covered):
                entry['level'] = 'full_text_read'
        if args.action == 'record' and index not in completed:
            completed.append(index)
    if args.action == 'record':
        completed.sort()
        summary = ledger.setdefault('checkpoint_summary', {})
        summary['raw_batch_count_completed'] = len(completed)
        summary['review_level_counts'] = dict(collections.Counter(e['level'] for e in ledger['entries']))
        LEDGER.write_text(json.dumps(ledger, indent=2) + '\n')


if __name__ == '__main__':
    main()
