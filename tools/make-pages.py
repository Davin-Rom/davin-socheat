#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ទំព័រតំណផ្ទាល់ខ្លួនរបស់ភ្ញៀវ — g/<លេខកូដ>/index.html
==================================================
បង្កើតទំព័រតូចមួយសម្រាប់ភ្ញៀវម្នាក់ៗ ដើម្បីឲ្យ Telegram / Messenger
បង្ហាញ «សូមគោរពអញ្ជើញ <ឈ្មោះភ្ញៀវ>» ក្នុងប្រអប់មើលជាមុន
ពេលផ្ញើតែតំណ ដោយមិនបាច់វាយអត្ថបទ។

ទំព័រនេះបង្វែរទៅធៀបពិតភ្លាមៗ (../../?g=<លេខកូដ>)

    /usr/bin/python3 tools/make-pages.py
"""
import html, io, os, shutil, sys
from importlib.machinery import SourceFileLoader

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
MM   = SourceFileLoader('mm', os.path.join(HERE, 'make-messages.py')).load_module()
GDIR = os.path.join(ROOT, 'g')

TPL = u"""<!DOCTYPE html>
<html lang="km">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>

<!-- ប្រអប់មើលជាមុន Telegram / Messenger / Facebook -->
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rom Davin &amp; Sin Socheat">
<meta property="og:url" content="{page_url}">
<meta property="og:title" content="{og_title}">
<meta property="og:description" content="{og_desc}">
<meta property="og:locale" content="km_KH">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:image" content="{img}">
<meta property="og:image:secure_url" content="{img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Rom Davin &amp; Sin Socheat">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{og_title}">
<meta name="twitter:description" content="{og_desc}">
<meta name="twitter:image" content="{img}">
<meta name="description" content="{og_desc}">
<link rel="image_src" href="{img}">
<link rel="icon" type="image/svg+xml" href="../../assets/images/favicon.svg">
<link rel="canonical" href="{page_url}">

<!-- បង្វែរទៅធៀបពិត — JS ប៉ុណ្ណោះ
     （មិនប្រើ meta refresh ទេ — crawler របស់ Facebook ដើរតាមវា
       រួចយក og tags ពីទំព័រគោល ធ្វើឲ្យបាត់ឧ្មោះភ្ញៀវក្នុង preview） -->
<script>
/* យក ?lang=en តាមទៅផង */
var q = location.search ? '&' + location.search.slice(1) : '';
location.replace('{target}' + q + location.hash);
</script>
<style>
body{{font-family:'Kantumruy Pro','Khmer OS',sans-serif;background:#FFF8F4;color:#4A3238;
  display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center}}
a{{color:#A85F6B;font-size:1rem;line-height:2}}
</style>
</head>
<body>
<p><a href="{target}">កំពុងបើកធៀបអញ្ជើញ… សូមចុចទីនេះបើមិនបើកដោយខ្លួនឯង</a></p>
</body>
</html>
"""


def main():
    rows = MM.guests()
    base = MM.base_url().rstrip('/') + '/'
    img  = base + 'assets/images/share-v6.jpg'
    d_km = MM.wedding_date('km')
    d_en = MM.wedding_date('en')
    t_km = MM.strings('km')
    time_km = u'វេលាម៉ោង ៥:០០ ល្ងាច'
    time_en = u'5:00 PM'

    if os.path.isdir(GDIR):
        shutil.rmtree(GDIR)
    os.makedirs(GDIR)

    esc = lambda s: html.escape(s, quote=True)
    for code, name in rows:
        target = u'../../?g=' + code
        og_title = u'%s %s · Wedding of Rom Davin & Sin Socheat' % (t_km['msg.greet'], name)
        og_desc  = u'%s · %s&#10;%s · %s' % (esc(d_km), esc(time_km), esc(d_en), esc(time_en))
        page = TPL.format(
            title=esc(u'មង្គលការ រុំ ដាវីន & ស៊ិន សុជាតិ'),
            og_title=esc(og_title),
            og_desc=og_desc,
            page_url=esc(base + 'g/' + code + '/'),
            img=esc(img),
            target=esc(target),
        )
        d = os.path.join(GDIR, code)
        os.makedirs(d)
        io.open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(page)

    print(u'✅ បង្កើតទំព័រ %d សម្រាប់ភ្ញៀវ %d នាក់' % (len(rows), len(rows)))
    print(u'   ឧទាហរណ៍៖ %sg/%s/' % (base, rows[0][0]))


if __name__ == '__main__':
    main()
