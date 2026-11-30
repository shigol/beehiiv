"""Check local file targets in changed/new Markdown; external URLs and anchors excluded.

This validates navigability, not source truth or completeness. Run from repo root.
"""
from pathlib import Path
import re, subprocess, urllib.parse
ROOT=Path(__file__).resolve().parents[2]
def paths():
    changed=subprocess.check_output(['git','diff','--name-only','HEAD','--','*.md'],cwd=ROOT,text=True).splitlines()
    new=subprocess.check_output(['git','ls-files','--others','--exclude-standard','--','*.md'],cwd=ROOT,text=True).splitlines()
    return sorted(set(changed+new))
def main():
    errors=[];checked=0
    for name in paths():
        p=ROOT/name
        if not p.exists(): continue
        s=re.sub(r'```[\s\S]*?```','',p.read_text())
        for m in re.finditer(r'\[[^\]]*\]\(([^\n)]+)\)',s):
            target=m.group(1).strip().split(' "')[0].strip('<>')
            if re.match(r'^[a-zA-Z][a-zA-Z0-9+.-]*:',target) or target.startswith('#'):continue
            target=urllib.parse.unquote(target.split('#')[0].split('?')[0])
            if not target:continue
            checked+=1
            dest=(ROOT/target.lstrip('/')) if target.startswith('/') else p.parent/target
            if not dest.exists():errors.append(f'{name}: {target}')
    print(f'Checked {checked} local file links in {len(paths())} changed/new Markdown files.')
    for e in errors: print('MISSING '+e)
    raise SystemExit(bool(errors))
if __name__=='__main__':main()
