"""Inventory the immutable source commit; indexing does not certify review.

Run with Python 3. Optional Pillow adds image dimensions. No network or writes
to source files. The output manifest is reproducible from the selected commit.
"""
import argparse
import collections
import hashlib
import json
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[2]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--ref', default='f30e250ea430087094600d7b811bf5cfe925e0e9')
    parser.add_argument('--output', default='archive/process/audit-inventory.json')
    args = parser.parse_args()
    commit = subprocess.check_output(['git', 'rev-parse', args.ref], cwd=ROOT, text=True).strip()
    raw = subprocess.check_output(['git', 'ls-tree', '-rlz', commit], cwd=ROOT)
    entries = []
    for line in raw.split(b'\0'):
        if not line:
            continue
        meta, name = line.split(b'\t', 1)
        mode, kind, oid, size = meta.decode().split()
        path = name.decode()
        suffix = Path(path).suffix.lower()
        entries.append({'path': path, 'git_blob': oid, 'bytes': int(size),
                        'kind': 'image' if suffix in ('.png', '.jpg', '.jpeg', '.gif', '.webp') else
                                'pdf' if suffix == '.pdf' else
                                'markdown' if suffix == '.md' else 'other',
                        'review_status': 'indexed_only'})
    counts = collections.Counter(e['kind'] for e in entries)
    unique = {k: len({e['git_blob'] for e in entries if e['kind'] == k}) for k in counts}
    data = {'source_commit': commit, 'file_count': len(entries), 'counts': dict(counts),
            'unique_blobs_by_kind': unique,
            'meaning': 'Complete Git tree inventory. Review receipts are separate; indexed_only is not read or viewed.',
            'files': entries}
    target = ROOT / args.output
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(data, indent=2) + '\n')
    print(json.dumps({k: v for k, v in data.items() if k != 'files'}, indent=2))

if __name__ == '__main__':
    main()
