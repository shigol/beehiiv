#!/usr/bin/env python3
"""Bounded human review queue, never an automatic comprehension claim.
Run --next to print up to 32000 characters; read every printed range, then
run --ack to persist those exact receipts. Never acknowledge truncated output.
State and readable projections are committed for cross-agent continuation.
"""
from pathlib import Path
import hashlib,json,sys
ROOT=Path(__file__).resolve().parents[2]; MAN=ROOT/'archive/process/audit-market-coverage.json'; STATE=ROOT/'archive/process/audit-market-reader-state.json'
roots=['archive/conversion','archive/raw/methods','archive/raw/competitors','archive/raw/comparison','archive/raw/market-metrics','archive/raw/media','archive/raw/sentiment','archive/raw/conversion']
if not STATE.exists():
 m=json.loads(MAN.read_text());known={x['path'] for x in m['files'] if x['depth'] in ['full_text_read','full_human_text_read_machine_payload_structurally_inspected']};fs=[];hashes={}
 for d in roots:
  for p in sorted((ROOT/d).rglob('*')):
   if p.is_file() and p.suffix in ['.md','.txt','.json','.jsonl','.csv','.html','.py']:
    rel=str(p.relative_to(ROOT)); h=hashlib.sha256(p.read_bytes()).hexdigest()
    fs.append({'path':rel,'sha256':h,'chars':len(p.read_text(errors='replace')),'read_chars':len(p.read_text(errors='replace')) if rel in known else 0})
 STATE.write_text(json.dumps({'files':fs,'pending':[],'batch':0}))
s=json.loads(STATE.read_text())
if '--ack' in sys.argv:
 for i,start,end in s['pending']: s['files'][i]['read_chars']=end
 s['pending']=[]
 m=json.loads(MAN.read_text());known={x['path'] for x in m['files'] if x['depth'] in ['full_text_read','full_human_text_read_machine_payload_structurally_inspected']}
 for f in s['files']:
  if f['read_chars']==f['chars'] and f['path'] not in known:
   m['files'].append({'path':f['path'],'sha256':f['sha256'],'depth':'full_human_text_read_machine_payload_structurally_inspected' if f.get('excluded_machine_payload') else 'full_text_read','excluded_machine_characters': f.get('raw_chars',f['chars'])-f['chars'],'exclusion_reason':f.get('excluded_machine_payload'),'passes':['comprehension','targeted contradiction check while reading']});known.add(f['path'])
 m['archive_progress']={'complete_files':sum(f['chars']==f['read_chars'] for f in s['files']),'total_files':len(s['files']),'read_characters':sum(f['read_chars'] for f in s['files']),'total_characters':sum(f['chars'] for f in s['files']),'partial_files':[f for f in s['files'] if 0<f['read_chars']<f['chars']]}
 m['pending_archive_roots']=[r for r in roots if any(f['path'].startswith(r+'/') and f['read_chars']<f['chars'] for f in s['files'])]
 MAN.write_text(json.dumps(m,indent=2)+'\n')
if '--next' in sys.argv:
 assert not s['pending'],'ack prior batch first'
 left=32000;s['batch']+=1;print('BATCH',s['batch'])
 for i,f in enumerate(s['files']):
  if f['read_chars']<f['chars'] and left>0 and not any(f['path'].startswith(root+'/') for root in s.get('delegated_roots',[])):
   start=f['read_chars'];end=min(f['chars'],start+left);text=(ROOT/f.get('read_path',f['path'])).read_text(errors='replace');print('\nFILE',f['path'],'CHARACTERS',start,end,'OF',f['chars']);print(text[start:end]);s['pending'].append([i,start,end]);left-=end-start
STATE.write_text(json.dumps(s))
