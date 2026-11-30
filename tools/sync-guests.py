#!/usr/bin/env python3
"""ផ្ទេរឈ្មោះដែលកែក្នុង js/guests.js ត្រឡប់ចូលឯកសារ Excel រួចបង្កើត guests.js ឡើងវិញ

ដំណើរការ៖  /usr/bin/python3 tools/sync-guests.py

កែឈ្មោះក្នុង js/guests.js ដោយផ្ទាល់បាន — រួចរត់ពាក្យបញ្ជានេះ ។
កុំកែលេខកូដ ("1", "2", …) — វាចងនឹងតំណដែលផ្ញើទៅភ្ញៀវរួចហើយ ។
"""
import json, os, sys
import openpyxl
from importlib.machinery import SourceFileLoader

HERE = os.path.dirname(os.path.abspath(__file__))
BG   = SourceFileLoader('bg', os.path.join(HERE, 'build-guests.py')).load_module()

def read_js(path):
    s = open(path, encoding='utf-8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])

def main():
    live = read_js(BG.OUT)
    changed, unknown = [], dict(live)

    for fname, offset in BG.BOOKS:
        path = os.path.join(BG.DATA, fname)
        if not os.path.exists(path):
            continue
        wb = openpyxl.load_workbook(path)
        ws = wb['បញ្ជីភ្ញៀវ']
        hit = False
        for row in range(5, ws.max_row + 1):
            cur = ws.cell(row, 2).value
            if not cur:
                continue
            code = str(row - 4 + offset)
            unknown.pop(code, None)
            new = live.get(code)
            if new is None:
                print('  ⚠️  កូដ %s «%s» មានក្នុង Excel តែគ្មានក្នុង guests.js — ទុកដដែល'
                      % (code, cur))
                continue
            if str(cur).strip() != new:
                changed.append((code, str(cur).strip(), new))
                ws.cell(row, 2).value = new
                hit = True
        if hit:
            wb.save(path)

    # ឈ្មោះថ្មីក្នុង guests.js ដែលមិនទាន់មានក្នុង Excel -> បន្ថែមចូលសៀវភៅត្រឹមត្រូវ
    books = sorted(BG.BOOKS, key=lambda b: -b[1])
    added = {}
    for code, name in sorted(unknown.items(), key=lambda kv: int(kv[0])):
        n = int(code)
        for fname, offset in books:
            row = n - offset + 4
            if offset <= n and 5 <= row <= BG.LAST_ROW:
                added.setdefault(fname, []).append((row, code, name))
                break
        else:
            print('  ⚠️  កូដ %s «%s» មិនចូលជួរសៀវភៅណាមួយ — រំលង' % (code, name))

    for fname, items in added.items():
        path = os.path.join(BG.DATA, fname)
        wb = openpyxl.load_workbook(path)
        ws = wb['បញ្ជីភ្ញៀវ']
        for row, code, name in items:
            cur = ws.cell(row, 2).value
            if cur:
                print('  ⚠️  កូដ %s៖ ជួរ %d មាន «%s» រួច — រំលង' % (code, row, cur))
                continue
            ws.cell(row, 2).value = name
            print('  ➕ បន្ថែមចូល %s ជួរ %d៖ កូដ %s «%s»' % (fname, row, code, name))
        wb.save(path)

    if changed:
        print('ផ្ទេរចូល Excel %d ឈ្មោះ៖' % len(changed))
        for code, old, new in changed:
            print('  %5s  %s  ->  %s' % (code, old, new))
    else:
        print('គ្មានអ្វីប្ដូរទេ — Excel និង guests.js ដូចគ្នារួចហើយ')

    print()
    BG.main()

if __name__ == '__main__':
    main()
