#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ទំព័រផ្ញើធៀប — Send-Invitations.html
====================================
បង្កើតទំព័រមួយមានភ្ញៀវទាំងអស់ ចុចម្ដងចម្លងសារ ឬបើក Telegram ដែលវាយសារស្រេច

    /usr/bin/python3 tools/make-sender.py

ទំព័រចេញនៅ៖ /Users/soramitsukh/Documents/Playwright/Send-Invitations.html
(នៅក្រៅថត git — មិនឡើងអ៊ីនធឺណិតទេ)
"""
import io, json, os, sys
from importlib.machinery import SourceFileLoader

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
MM   = SourceFileLoader('mm', os.path.join(HERE, 'make-messages.py')).load_module()
OUT  = os.path.join(os.path.dirname(ROOT), 'Send-Invitations.html')

PAGE = u"""<!DOCTYPE html>
<html lang="km">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ផ្ញើធៀប — ដាវីន & សុជាតិ</title>
<link href="https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Kantumruy Pro',sans-serif;background:#FDF6F3;color:#4A3238;line-height:1.9;padding:0 0 60px}
header{position:sticky;top:0;z-index:10;background:linear-gradient(135deg,#C4808C,#A85F6B);color:#fff;
  padding:14px 16px calc(14px + env(safe-area-inset-top));box-shadow:0 4px 18px rgba(120,80,85,.25)}
h1{font-size:1.1rem;font-weight:700;line-height:1.9}
.sub{font-size:.8rem;opacity:.85;line-height:1.7}
.bar{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
input[type=search]{flex:1;min-width:150px;padding:8px 12px;border:none;border-radius:999px;
  font-family:inherit;font-size:.9rem;line-height:1.8;background:rgba(255,255,255,.95);color:#4A3238}
.lang{display:flex;background:rgba(255,255,255,.22);border-radius:999px;padding:3px}
.lang button{border:none;background:none;color:#fff;font-family:inherit;font-size:.8rem;font-weight:600;
  padding:3px 12px;border-radius:999px;cursor:pointer;line-height:1.8}
.lang button.on{background:#fff;color:#A85F6B}
.count{font-size:.78rem;opacity:.9;margin-top:6px;line-height:1.7}
.wrap{max-width:640px;margin:0 auto;padding:14px}
.row{background:#fff;border:1px solid #F0DCD6;border-radius:14px;padding:12px 14px;margin-bottom:10px;
  box-shadow:0 2px 8px rgba(150,100,105,.07)}
.row.done{opacity:.5;border-color:#D8E8D8;background:#F7FBF7}
.top{display:flex;align-items:center;gap:10px}
.code{flex:none;min-width:48px;font-size:.72rem;font-weight:700;color:#A85F6B;
  background:#FBEDE9;border-radius:8px;padding:2px 7px;text-align:center;line-height:1.9}
.name{flex:1;font-size:.96rem;font-weight:600;line-height:1.85;word-break:break-word}
.btns{display:flex;gap:7px;margin-top:9px;flex-wrap:wrap}
button.act{border:none;border-radius:999px;padding:6px 14px;font-family:inherit;font-size:.82rem;
  font-weight:600;cursor:pointer;line-height:1.8;white-space:nowrap}
.copy{background:linear-gradient(135deg,#C4808C,#A85F6B);color:#fff}
.tg{background:#2AABEE;color:#fff}
.mark{background:#F3EAE7;color:#8A6670}
.row.done .mark{background:#DFF0DF;color:#3E7A3E}
.prev{display:none;margin-top:10px;padding:10px 12px;background:#FBF4F1;border-radius:10px;
  font-size:.8rem;white-space:pre-wrap;color:#6B4A50;border:1px dashed #E8CFC8;line-height:1.85}
.row.open .prev{display:block}
.eye{background:none;border:none;color:#A85F6B;font-family:inherit;font-size:.8rem;cursor:pointer;
  text-decoration:underline;padding:0;line-height:1.8}
.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:24px;background:#4A3238;color:#fff;
  padding:9px 20px;border-radius:999px;font-size:.85rem;opacity:0;transition:.3s;pointer-events:none;z-index:50;line-height:1.8}
.toast.show{opacity:1}
.note{font-size:.8rem;color:#8A6670;background:#FFF8F4;border:1px solid #F0DCD6;border-radius:12px;
  padding:10px 13px;margin-bottom:12px;line-height:1.9}
</style>
</head>
<body>
<header>
  <h1>ផ្ញើធៀបអញ្ជើញ — ដាវីន &amp; សុជាតិ</h1>
  <p class="sub">ចុច «ចម្លងសារ» រួចបិទភ្ជាប់ក្នុង Telegram ឬ Messenger</p>
  <div class="bar">
    <input type="search" id="q" placeholder="ស្វែងរកឈ្មោះ ឬលេខកូដ…">
    <div class="lang">
      <button data-l="km" class="on">ខ្មែរ</button><button data-l="en">EN</button>
    </div>
  </div>
  <p class="count" id="count"></p>
</header>

<div class="wrap">
  <p class="note">🔒 ទំព័រនេះនៅក្នុងកុំព្យូទ័របងប៉ុណ្ណោះ — មិនឡើងអ៊ីនធឺណិតទេ។<br>
  ✅ ចុច «ផ្ញើរួច» ដើម្បីកត់ទុក — បើកលើកក្រោយនៅចាំ។</p>
  <div id="list"></div>
</div>

<div class="toast" id="toast"></div>

<script>
const DATA = __DATA__;
let LANG = 'km', DONE = {};
try { DONE = JSON.parse(localStorage.getItem('sent') || '{}'); } catch (e) {}

function msg(g) {
  const d = DATA[LANG];
  const hello = g.name ? (d.greet + ' ' + g.name) : d.greetAll;
  const link = DATA.base + 'g/' + g.code + '/' + (LANG === 'en' ? '?lang=en' : '');
  return d.invite.split('{hello}').join(hello).split('{date}').join(d.date).split('{link}').join(link);
}
function toast(t) {
  const el = document.getElementById('toast');
  el.textContent = t; el.classList.add('show');
  clearTimeout(window._tt); window._tt = setTimeout(() => el.classList.remove('show'), 1800);
}
function save() { try { localStorage.setItem('sent', JSON.stringify(DONE)); } catch (e) {} count(); }
function count() {
  const n = Object.keys(DONE).filter(k => DONE[k]).length;
  document.getElementById('count').textContent =
    'ផ្ញើរួច ' + n + ' / ' + DATA.guests.length + ' នាក់';
}

function render() {
  const q = document.getElementById('q').value.trim().toLowerCase();
  const list = document.getElementById('list');
  list.innerHTML = '';
  DATA.guests.filter(g => !q || g.name.toLowerCase().includes(q) || g.code.includes(q))
  .forEach(g => {
    const row = document.createElement('div');
    row.className = 'row' + (DONE[g.code] ? ' done' : '');
    const text = msg(g);
    row.innerHTML =
      '<div class="top"><span class="code">' + g.code + '</span>' +
      '<span class="name"></span></div>' +
      '<div class="btns">' +
        '<button class="act copy">📋 ចម្លងសារ</button>' +
        '<button class="act tg">✈️ Telegram</button>' +
        '<button class="act mark">' + (DONE[g.code] ? '✅ ផ្ញើរួច' : '☐ ផ្ញើរួច') + '</button>' +
        '<button class="eye">មើលសារ</button>' +
      '</div><div class="prev"></div>';
    row.querySelector('.name').textContent = g.name;
    row.querySelector('.prev').textContent = text;
    row.querySelector('.copy').onclick = async () => {
      try { await navigator.clipboard.writeText(text); toast('ចម្លងរួច — ចុច ⌘V ក្នុង Telegram'); }
      catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove(); toast('ចម្លងរួច');
      }
    };
    row.querySelector('.tg').onclick = () => {
      window.open('https://t.me/share/url?url=&text=' + encodeURIComponent(text), '_blank');
    };
    row.querySelector('.mark').onclick = () => { DONE[g.code] = !DONE[g.code]; save(); render(); };
    row.querySelector('.eye').onclick = () => row.classList.toggle('open');
    list.appendChild(row);
  });
  count();
}
document.getElementById('q').addEventListener('input', render);
document.querySelectorAll('.lang button').forEach(b => {
  b.onclick = () => {
    LANG = b.dataset.l;
    document.querySelectorAll('.lang button').forEach(x => x.classList.toggle('on', x === b));
    render();
  };
});
render();
</script>
</body>
</html>
"""


def main():
    rows = MM.guests()
    data = {
        'base': MM.base_url().rstrip('/') + '/',
        'guests': [{'code': c, 'name': n} for c, n in rows],
    }
    for lang in ('km', 'en'):
        t = MM.strings(lang)
        data[lang] = {
            'invite'  : t['msg.invite'],
            'greet'   : t['msg.greet'],
            'greetAll': t['msg.greetAll'],
            'date'    : MM.wedding_date(lang),
        }
    html = PAGE.replace('__DATA__', json.dumps(data, ensure_ascii=False))
    io.open(OUT, 'w', encoding='utf-8').write(html)
    print(u'✅ សរសេររួច៖ %s' % OUT)
    print(u'   ភ្ញៀវ %d នាក់ · បើកដោយ៖ open "%s"' % (len(rows), OUT))


if __name__ == '__main__':
    main()
