#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
សារអញ្ជើញសម្រាប់ Telegram / Messenger
=====================================
បង្កើតសារពេញលេញ (អត្ថបទ + តំណផ្ទាល់ខ្លួន) សម្រាប់ភ្ញៀវម្នាក់ៗ

    /usr/bin/python3 tools/make-messages.py          # ភ្ញៀវទាំងអស់ -> ឯកសារ .txt
    /usr/bin/python3 tools/make-messages.py 12       # ភ្ញៀវលេខ 12 តែម្នាក់ -> អេក្រង់
    bash tools/send.sh 12                            # លេខ 12 -> ចម្លងចូល clipboard ភ្លាម
    /usr/bin/python3 tools/make-messages.py --en     # ជាភាសាអង់គ្លេស

អត្ថបទសារកែក្នុង js/i18n.js ត្រង់ 'msg.invite'
"""
import io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT  = os.path.join(os.path.dirname(ROOT), 'Guest-Messages-Davin-Socheat.txt')

KH_DIGITS = '០១២៣៤៥៦៧៨៩'
KH_DAYS   = ['អាទិត្យ','ចន្ទ','អង្គារ','ពុធ','ព្រហស្បតិ៍','សុក្រ','សៅរ៍']
KH_MONTHS = ['មករា','កុម្ភៈ','មីនា','មេសា','ឧសភា','មិថុនា',
             'កក្កដា','សីហា','កញ្ញា','តុលា','វិច្ឆិកា','ធ្នូ']
EN_DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
EN_MONTHS = ['January','February','March','April','May','June',
             'July','August','September','October','November','December']


def read(name):
    return io.open(os.path.join(ROOT, name), encoding='utf-8').read()


def guests():
    """js/guests.js -> {'1': 'ឈ្មោះ', ...} តាមលំដាប់ដើម"""
    src = read('js/guests.js')
    out = []
    for code, name in re.findall(r'"(\d+)"\s*:\s*"([^"]*)"', src):
        if name.strip():
            out.append((code, name))
    return out


def strings(lang):
    """ដក 'msg.*' ចេញពី js/i18n.js តាមប្លុកភាសា"""
    src = read('js/i18n.js')
    cut = src.index('\n  en: {')
    block = src[:cut] if lang == 'km' else src[cut:]
    got = {}
    for key in ('msg.invite', 'msg.greet', 'msg.greetAll'):
        m = re.search(r"'" + re.escape(key) + r"'\s*:\s*'(.*?)',\n", block, re.S)
        if not m:
            sys.exit("រកមិនឃើញ '%s' ក្នុង js/i18n.js (%s)" % (key, lang))
        got[key] = (m.group(1)
                    .replace('\\n', '\n')
                    .replace("\\'", "'")
                    .replace('\\\\', '\\'))
    return got


def wedding_date(lang):
    iso = re.search(r"ceremonyDate\s*:\s*'([\d-]+)'", read('js/config.js')).group(1)
    y, m, d = [int(x) for x in iso.split('-')]
    import datetime
    dt = datetime.date(y, m, d)
    if lang == 'en':
        return '%s, %d %s %d' % (EN_DAYS[(dt.weekday() + 1) % 7], d, EN_MONTHS[m - 1], y)
    kh = lambda n: ''.join(KH_DIGITS[int(c)] for c in str(n))
    # ទម្រង់សារ៖ ថ្ងៃអាទិត្យទី០៣ ខែមករា ឆ្នាំ២០២៧
    return 'ថ្ងៃ%sទី%s ខែ%s ឆ្នាំ%s' % (
        KH_DAYS[(dt.weekday() + 1) % 7], kh('%02d' % d), KH_MONTHS[m - 1], kh(y))


def base_url():
    m = re.search(r'property="og:url"\s+content="([^"]+)"', read('index.html'))
    return m.group(1) if m else 'https://davin-rom.github.io/davin-socheat/'


def build(tpl, name, link, date, lang):
    hello = (tpl['msg.greet'] + ' ' + name) if name else tpl['msg.greetAll']
    return (tpl['msg.invite']
            .replace('{hello}', hello)
            .replace('{date}', date)
            .replace('{link}', link))


def main():
    args = sys.argv[1:]
    lang = 'en' if '--en' in args else 'km'
    copy = '--copy' in args or '-c' in args
    args = [a for a in args if not a.startswith('-')]
    only = args[0] if args else None

    tpl  = strings(lang)
    date = wedding_date(lang)
    base = base_url().rstrip('/') + '/'
    rows = guests()

    def link_for(code):
        # ទំព័រ g/<កូដ>/ មានឈ្មោះភ្ញៀវក្នុងប្រអប់មើលជាមុន Telegram
        return base + 'g/' + code + '/' + ('?lang=en' if lang == 'en' else '')

    if only:
        hit = [r for r in rows if r[0] == only]
        if not hit:
            sys.exit('រកមិនឃើញលេខកូដ ' + only)
        code, name = hit[0]
        msg = build(tpl, name, link_for(code), date, lang)
        if copy:
            import subprocess
            pb = subprocess.Popen(['pbcopy'], stdin=subprocess.PIPE)
            pb.communicate(msg.encode('utf-8'))
            print(msg)
            print('\n' + '─' * 46)
            print('📋 ចម្លងចូល clipboard រួច — ចុច ⌘V ក្នុង Telegram / Messenger')
            print('   កូដ %s · %s' % (code, name))
        else:
            print(msg)
        return

    blocks = []
    for code, name in rows:
        blocks.append(
            '═' * 46 + '\n'
            + 'កូដ ' + code + ' · ' + name + '\n'
            + '─' * 46 + '\n'
            + build(tpl, name, link_for(code), date, lang) + '\n')

    head = ('សារអញ្ជើញសម្រាប់ Telegram / Messenger (%s)\n'
            'ចម្លងប្លុកនីមួយៗ (អត្ថបទក្រោមបន្ទាត់ ─────) ផ្ញើទៅភ្ញៀវម្នាក់ៗ\n'
            'ភ្ញៀវសរុប %d នាក់ · កែអត្ថបទក្នុង js/i18n.js ត្រង់ msg.invite\n\n'
            % ('ខ្មែរ' if lang == 'km' else 'English', len(rows)))

    out = OUT if lang == 'km' else OUT.replace('.txt', '-EN.txt')
    io.open(out, 'w', encoding='utf-8').write(head + '\n\n'.join(blocks))
    print('✅ សរសេររួច៖ %s' % out)
    print('   ភ្ញៀវ %d នាក់ · ភាសា %s' % (len(rows), lang))


if __name__ == '__main__':
    main()
