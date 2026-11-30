#!/usr/bin/env python3
"""Extract every RSS XML metadata field and deduplicated HTML attribute for review.

Visible body text was independently read in full; this complements that receipt.
Generation is not a receipt. Asset URLs are not image inspections.
"""
from pathlib import Path
from collections import Counter
import hashlib, json, xml.etree.ElementTree as ET
from bs4 import BeautifulSoup
ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'archive/raw/founder/rss-feed-2026-11-24.xml'
OUT = ROOT / 'archive/process/strategy-rss-metadata.json'
root = ET.fromstring(SOURCE.read_text())
channel = root.find('channel')
attributes = {}
styles = {}
items = []
channel_metadata = []
def meta(e):
    return {'tag':e.tag,'attributes':e.attrib,'text':e.text,'children':[meta(c) for c in e]}
for e in channel:
    if e.tag != 'item':
        channel_metadata.append(meta(e))
        continue
    item = {'metadata':[], 'html_tag_counts':{}, 'html_attributes':[], 'style_ids':[]}
    tags = Counter()
    for child in e:
        if child.tag != '{http://purl.org/rss/1.0/modules/content/}encoded':
            item['metadata'].append(meta(child)); continue
        soup = BeautifulSoup(child.text or '', 'html.parser')
        for tag in soup.find_all(True):
            tags[tag.name] += 1
            for k,v in tag.attrs.items():
                if isinstance(v,list):v=' '.join(v)
                key = json.dumps([k,v],ensure_ascii=False)
                if key not in attributes:attributes[key]={'id':len(attributes)+1,'name':k,'value':v,'occurrences':0}
                attributes[key]['occurrences']+=1
                item['html_attributes'].append(attributes[key]['id'])
            if tag.name=='style':
                content=tag.get_text()
                if content not in styles:styles[content]={'id':len(styles)+1,'text':content}
                item['style_ids'].append(styles[content]['id'])
        item['html_tag_counts']=dict(tags)
        item['html_attributes']=sorted(set(item['html_attributes']))
    items.append(item)
OUT.write_text(json.dumps({'source':str(SOURCE.relative_to(ROOT)),'sha256':hashlib.sha256(SOURCE.read_bytes()).hexdigest(),'method':'Every XML metadata field, distinct HTML attribute name/value pair, stylesheet content; HTML body text has separate prior full-read receipt. Exact duplicate attributes summarized with occurrence count.','channel':channel_metadata,'items':items,'styles':list(styles.values()),'attributes':list(attributes.values())},indent=2,ensure_ascii=False)+'\n')
print(f'{len(items)} items; {len(attributes)} distinct attribute values; {len(styles)} stylesheets; {OUT}')
