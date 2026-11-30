"""Set only worksheet visibility, a capability absent from the artifact API.

All cells, formulas, formatting and charts are authored by artifact-tool.
This ZIP/XML pass preserves the other package members byte-for-byte.
"""
import sys
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET

target = Path(sys.argv[1])
ns = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
with ZipFile(target) as source:
    entries = [(item, source.read(item.filename)) for item in source.infolist()]
output = target.with_suffix('.visibility.xlsx')
with ZipFile(output, 'w') as dest:
    for item, content in entries:
        if item.filename == 'xl/workbook.xml':
            root = ET.fromstring(content)
            for sheet in root.findall('m:sheets/m:sheet', ns):
                sheet.set('state', 'visible' if sheet.get('name') in ['Revenue model', 'Source data'] else 'hidden')
            content = ET.tostring(root, encoding='utf-8', xml_declaration=True)
        elif item.filename == 'xl/worksheets/sheet1.xml':
            root = ET.fromstring(content)
            for row in root.findall('m:sheetData/m:row', ns):
                if 24 <= int(row.get('r')) <= 31:
                    row.set('hidden', '1')
                    row.set('outlineLevel', '1')
                elif int(row.get('r')) == 32:
                    row.set('collapsed', '1')
            content = ET.tostring(root, encoding='utf-8', xml_declaration=True)
        dest.writestr(item, content)
output.replace(target)
