#!/usr/bin/env python3
"""Rebuild strategy contact sheets from durable source-path manifest.

Requires Pillow. Output defaults to a disposable local directory; the manifest
and source files in Git are sufficient to recreate it. Generation is not review.
"""
from pathlib import Path
import argparse
import json
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=Path('/tmp/beehiiv-strategy-images'))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    manifest = json.loads((ROOT / 'archive/process/strategy-image-overview-index.json').read_text())
    for entry in manifest:
        cols, width, height = 3, 600, 430
        rows = (len(entry['files']) + cols - 1) // cols
        sheet = Image.new('RGB', (cols * width, rows * height), 'white')
        draw = ImageDraw.Draw(sheet)
        for index, source in enumerate(entry['files']):
            x, y = (index % cols) * width, (index // cols) * height
            with Image.open(ROOT / source) as im:
                frame = im.convert('RGB')
                frame.thumbnail((width - 20, height - 50))
                sheet.paste(frame, (x + (width - frame.width) // 2, y))
            label = str(Path(source).relative_to('archive/raw'))
            draw.text((x + 5, y + height - 44), label[:90], fill='black')
            if len(label) > 90:
                draw.text((x + 5, y + height - 29), label[90:], fill='black')
        target = args.output / Path(entry['sheet']).name
        sheet.save(target, quality=90)
        print(target)


if __name__ == '__main__':
    main()
