# Re-download the original release images listed in index.json (originals are not committed: 708 MB, mostly GIFs).
# Usage: python3 fetch_images.py   (run from this folder; needs curl). Then: python3 make_previews.py . ../image-previews
import json,subprocess,os
for r in json.load(open('index.json')):
    os.makedirs(os.path.dirname(r['file']),exist_ok=True)
    subprocess.run(['curl','-sL','-m','120','-o',r['file'],r['url']])
