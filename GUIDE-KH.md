# 🛠 ការណែនាំកែដោយខ្លួនឯង

ធៀបនេះជា HTML/CSS/JS សុទ្ធ — **គ្មាន build** ។ កែឯកសារ → Save → push → ឡើង live ។

ថតគម្រោង៖ `/Users/soramitsukh/Documents/Playwright/WeddingMobile2`
គេហទំព័រ៖ https://davin-rom.github.io/davin-socheat/

> ⚠️ ថត `WeddingMobile` (គ្មានលេខ ២) ជាកំណែចាស់ — **កុំកែ**

---

## ១. បើកមើលមុនផ្សាយ

```bash
cd /Users/soramitsukh/Documents/Playwright/WeddingMobile2
python3 -m http.server 8080
```
បើក http://localhost:8080 ក្នុង Chrome (ចុច F12 → រូបទូរស័ព្ទ ដើម្បីមើលជា mobile)

មើលឈ្មោះភ្ញៀវ៖ http://localhost:8080/?g=1

---

## ២. ត្រូវកែអ្វី → ទៅឯកសារណា

> 🆕 **អត្ថបទទាំងអស់ឥឡូវនៅក្នុង `js/i18n.js`** (ខ្មែរ + អង់គ្លេស)
> មិនមែនក្នុង `index.html` ទៀតទេ — មើលផ្នែក ៣

| ចង់ប្ដូរ | ឯកសារ | កន្លែង |
|---|---|---|
| ថ្ងៃខែ · ម៉ោង · ឈ្មោះកូនកំលោះក្រមុំ · ទីតាំង · លេខទូរស័ព្ទ · ចម្រៀង | `js/config.js` | ទាំងមូល |
| **អត្ថបទទាំងអស់ (ខ្មែរ)** | `js/i18n.js` | ជួរ ១១–១០៨ |
| **អត្ថបទទាំងអស់ (អង់គ្លេស)** | `js/i18n.js` | ជួរ ១១១–២០៨ |
| ឈ្មោះមាតាបិតា | `js/i18n.js` | `parents.gf` … `parents.bm` |
| អត្ថបទសេចក្ដីអញ្ជើញ | `js/i18n.js` | `invite.*` |
| កម្មវិធី (ម៉ោង + ឈ្មោះពិធី) | `js/i18n.js` | `prog.t1` … `prog.n6` |
| អាសយដ្ឋាន | `js/i18n.js` | `loc.l1`, `loc.l2` |
| តំណផែនទី Google Maps | `js/config.js` | `mapUrl` |
| រូបភាពអាល់ប៊ុម · KHQR | `index.html` | ផ្នែក gallery / khqr |
| ពណ៌ · ទំហំអក្សរ · រចនា | `css/style.css` | — |
| **ឈ្មោះភ្ញៀវ** | ឯកសារ Excel (មើលផ្នែក ៥) | — |

---

## ៣. កែអត្ថបទ (ខ្មែរ + អង់គ្លេស) ក្នុង `js/i18n.js`

ធៀបមានពីរភាសា។ ប៊ូតុង **«ខ្មែរ | EN»** នៅជ្រុងខាងលើស្ដាំប្ដូររវាងពីរ។

ឯកសារ `js/i18n.js` មានពីរប្លុក៖

```js
km: {                              ← អត្ថបទខ្មែរ (ជួរ ១១)
  'cover.title' : 'អាពាហ៍ពិពាហ៍',
  ...
},
en: {                              ← អត្ថបទអង់គ្លេស (ជួរ ១១១)
  'cover.title' : 'Wedding Ceremony',
  ...
}
```

កែ **តែអត្ថបទក្នុងសញ្ញា `' '` ខាងស្ដាំ**៖

```js
'prog.n6'  : 'ពិធីពិសាភោជនាហារ',
             └──── កែត្រង់នេះ ────┘
```

> 🔴 **កុំកែឈ្មោះគ្រាប់ចុចខាងឆ្វេង** (`'prog.n6'`) និង**កុំលុបសញ្ញាក្បៀស `,` ខាងចុង**
> បើប្ដូរអត្ថបទខ្មែរ **ត្រូវប្ដូរអង់គ្លេសដែរ** — បើភ្លេច ភាសាអង់គ្លេសនៅអត្ថបទចាស់

**ការប្ដូរឈ្មោះពិធី ឬម៉ោង** — កែទាំង `km` និង `en`៖

| គ្រាប់ចុច | ខ្មែរ | អង់គ្លេស |
|---|---|---|
| `prog.t2` | `០៧:០០ ព្រឹក` | `07:00 AM` |
| `prog.n2` | `ពិធីហែជំនូន` | `Groom's Procession` |

### បន្ថែមពិធីថ្មីក្នុងកម្មវិធី
ត្រូវធ្វើ **២ កន្លែង**៖

១. ក្នុង `js/i18n.js` បន្ថែមគ្រាប់ចុចថ្មីទាំងក្នុង `km` និង `en`៖
```js
'prog.t7' : '០៥:០០ ល្ងាច',      /* ក្នុង km */
'prog.n7' : 'ឈ្មោះពិធី',
```
២. ក្នុង `index.html` ចម្លងប្លុក ៤ ជួរនេះទាំងស្រុងទៅក្នុង `<ul class="timeline">`៖
```html
<li class="reveal"><span class="dot"></span>
  <div class="t-time" data-i18n="prog.t7">០៥:០០ ល្ងាច</div>
  <div class="t-name" data-i18n="prog.n7">ឈ្មោះពិធី</div>
</li>
```

### ប្ដូររូបភាពអាល់ប៊ុម
ដាក់រូបក្នុង `assets/images/` រួចប្ដូរឈ្មោះឯកសារក្នុង `src="..."` នៃ `index.html`៖
```html
<figure class="g-item reveal"><img src="assets/images/រូបថ្មី.jpg" ...></figure>
```

> ⚠️ **កុំដាក់ `letter-spacing` លើអក្សរខ្មែរ** ក្នុង CSS — វាកាត់ជើងអក្សរ (ង្គ ្រ ្ប) ឲ្យខូច
> (សម្រាប់អង់គ្លេសប្រើបាន — មើលប្លុក `body[data-lang="en"]` ក្នុង `css/style.css`)

---

## ៤. ភាសា ខ្មែរ / English

- ប៊ូតុងប្ដូរនៅ **ជ្រុងខាងលើស្ដាំ** បង្ហាញគ្រប់ទំព័រ
- លំនាំដើម = **ខ្មែរ**
- ជម្រើសរក្សាទុកក្នុង browser (បើភ្ញៀវជ្រើស EN ម្ដង បើកលើកក្រោយនៅ EN)
- ផ្ញើតំណជាភាសាអង់គ្លេសដោយផ្ទាល់៖ `...?g=12&lang=en`
- ឈ្មោះភ្ញៀវ **នៅជាអក្សរខ្មែរជានិច្ច** ទោះជ្រើស EN ក៏ដោយ

> បើចង់បិទភាសាអង់គ្លេសទាំងស្រុង — ប្រាប់ខ្ញុំ ខ្ញុំដកប៊ូតុងចេញ

---

## ៥. ឈ្មោះភ្ញៀវ

ឯកសារ Excel នៅថត `/Users/soramitsukh/Documents/Playwright/`

| ឯកសារ | លេខកូដ |
|---|---|
| `Guest-List-Davin-Socheat.xlsx` | 1 ឡើង |
| `Guest-List-Davin-Socheat-2.xlsx` | 1001 ឡើង |
| `Guest-List-Davin-Socheat-3.xlsx` | 2001 ឡើង |

មានវិធី **ពីរ** — ជ្រើសយកមួយណាក៏បាន លទ្ធផលដូចគ្នា។

### វិធី ក — កែក្នុង `js/guests.js` (លឿន ពេលកែច្រើនឈ្មោះ)
1. បើក `js/guests.js` ក្នុង VS Code
2. កែ**ឈ្មោះ**ក្នុងសញ្ញា `" "` ខាងស្ដាំ
3. Save រួចរត់៖
```bash
cd /Users/soramitsukh/Documents/Playwright/WeddingMobile2
/usr/bin/python3 tools/sync-guests.py
```
ពាក្យបញ្ជានេះ **ផ្ទេរការកែចូល Excel** រួចបង្កើត `guests.js` ឡើងវិញ។

> 🔴 **កុំកែលេខកូដ** `"1"`, `"2"` … ខាងឆ្វេង — វាចងនឹងតំណដែលផ្ញើទៅភ្ញៀវរួចហើយ

### វិធី ខ — កែក្នុង Excel
1. បើកឯកសារ → វាយឈ្មោះក្នុងជួរឈរ **ឈ្មោះភ្ញៀវ** (B) តែប៉ុណ្ណោះ
2. Save (⌘S) ហើយ **បិទឯកសារ**
3. រត់៖
```bash
cd /Users/soramitsukh/Documents/Playwright/WeddingMobile2
/usr/bin/python3 tools/build-guests.py
```

លេខកូដ និងតំណគណនាស្វ័យប្រវត្តិ — **កុំកែជួរឈរ A និង C**

> ⚠️ បើបានកែ `guests.js` ដោយដៃ ហើយរត់ `build-guests.py` (មិនមែន `sync-guests.py`)
> ការកែនោះនឹង**បាត់** ព្រោះ `build-guests.py` សរសេរពី Excel ទៅ `guests.js` តែម្ខាង។
> ពេលសង្ស័យ — រត់ `sync-guests.py` ដែលសុវត្ថិភាពជាង។

> 🔴 **ដកភ្ញៀវចេញ៖** លុបតែអត្ថបទក្នុងប្រអប់ឈ្មោះ (Delete)
> **កុំលុបទាំងជួរ** (Delete Row) — វារំកិលលេខកូដភ្ញៀវខាងក្រោម ធ្វើឲ្យតំណដែលផ្ញើរួចចង្អុលខុសមនុស្ស

### បង្កើតឯកសារបញ្ជីថ្មី
ប្រើ `tools/make-book.py` ហើយបន្ថែមឈ្មោះឯកសារក្នុង `BOOKS` នៃ `tools/build-guests.py` ដោយប្រើ offset ថ្មី (3000, 4000, …)

---

## ៦. ផ្ញើធៀបតាម Telegram / Messenger

កុំផ្ញើតែតំណទទេ — ផ្ញើ**សារពេញលេញ**ដែលមានឈ្មោះភ្ញៀវ ថ្ងៃខែ ទីតាំង រួចតំណនៅកណ្ដាល។

> ⚠️ **តំណមិនភ្ជាប់អត្ថបទមកជាមួយដោយខ្លួនឯងទេ** — បើបិទភ្ជាប់តែតំណ
> Telegram បង្ហាញតែប្រអប់រូបមើលជាមុន គ្មានសារអញ្ជើញ។ ត្រូវចម្លង**អត្ថបទទាំងមូល**។

### វិធីលឿនបំផុត — បញ្ជាមួយ រួចចុច ⌘V

```bash
cd /Users/soramitsukh/Documents/Playwright/WeddingMobile2
bash tools/send.sh 2034
```
សារចូល clipboard ភ្លាម → បើក Telegram/Messenger → ចុច **⌘V** → Enter
(ជាភាសាអង់គ្លេស៖ `bash tools/send.sh 2034 --en`)

### បង្កើតសារសម្រាប់ភ្ញៀវទាំងអស់
```bash
cd /Users/soramitsukh/Documents/Playwright/WeddingMobile2
/usr/bin/python3 tools/make-messages.py
```
បានឯកសារ៖ `/Users/soramitsukh/Documents/Playwright/Guest-Messages-Davin-Socheat.txt`

ក្នុងឯកសារនោះ ភ្ញៀវម្នាក់មួយប្លុក៖
```
══════════════════════════════════
កូដ 1 · លោក ឈៀងគីម ឈីត និងភរិយា
──────────────────────────────────
សូមគោរពអញ្ជើញ លោក ឈៀងគីម ឈីត និងភរិយា

យើងខ្ញុំ រុំ ដាវីន និង ស៊ិន សុជាតិ ព្រមទាំងមាតាបិតា...
...
https://davin-rom.github.io/davin-socheat/?g=1
...
```
**ចម្លងអត្ថបទក្រោមបន្ទាត់ `─────`** ទាំងស្រុង រួចបិទភ្ជាប់ក្នុង Telegram ឬ Messenger។

### បញ្ជាផ្សេងទៀត
| បញ្ជា | លទ្ធផល |
|---|---|
| `tools/make-messages.py` | ភ្ញៀវទាំងអស់ → ឯកសារ .txt |
| `tools/make-messages.py 12` | ភ្ញៀវលេខ 12 តែម្នាក់ → បង្ហាញលើអេក្រង់ |
| `tools/make-messages.py --en` | ជាភាសាអង់គ្លេស (តំណមាន `&lang=en`) |
| `bash tools/send.sh 12` | លេខ 12 → **ចម្លងចូល clipboard** ភ្លាម |

### កែអត្ថបទសារ
ក្នុង `js/i18n.js` ត្រង់ `'msg.invite'` (មានទាំង `km` និង `en`)៖

| កន្លែងដាក់ស្វ័យប្រវត្តិ | អត្ថន័យ |
|---|---|
| `{hello}` | «សូមគោរពអញ្ជើញ» + ឈ្មោះភ្ញៀវ |
| `{date}` | ថ្ងៃខែពីឯកសារ `js/config.js` |
| `{link}` | តំណផ្ទាល់ខ្លួនរបស់ភ្ញៀវ `?g=…` |

> `\n` = ការចុះបន្ទាត់ — **កុំលុប** បើមិនដូច្នេះសារប្រែជាកំណាត់វែងមួយ
> កែរួច រត់ `tools/make-messages.py` ម្ដងទៀតដើម្បីបង្កើតឯកសារថ្មី

### ប៊ូតុង «ចែករំលែកធៀប» ក្នុងគេហទំព័រ
ភ្ញៀវចុចប៊ូតុងនេះ → បានសារដូចគ្នា តែ**គ្មានឈ្មោះភ្ញៀវ និងគ្មានលេខកូដ**
(ដើម្បីកុំឲ្យបន្តតទៅអ្នកដទៃហើយបង្ហាញឈ្មោះខុសមនុស្ស)

---

## ៧. ផ្សាយឡើង live

```bash
cd /Users/soramitsukh/Documents/Playwright/WeddingMobile2
git add -A
git commit -m "សេចក្ដីពន្យល់ពីអ្វីដែលបានកែ"
git push origin main
```

រង់ចាំ ១–២ នាទី រួចពិនិត្យ៖
```bash
gh api repos/Davin-Rom/davin-socheat/pages/builds/latest --jq '.status'
```
ឃើញ `built` = ឡើង live រួច

### បើគេហទំព័រនៅបង្ហាញរបស់ចាស់
Browser ទុក cache ។ បើកដោយ `?v=2` ខាងចុងតំណ ឬបើក Private Window ។
បើកែ CSS/JS (រួមទាំង `i18n.js`) ត្រូវប្ដូរលេខ `?v=12` ក្នុង `index.html` ទៅ `?v=13` ។

---

## ៨. ខុសអ្វីមួយ → ត្រឡប់ក្រោយ

```bash
cd /Users/soramitsukh/Documents/Playwright/WeddingMobile2
git status                  # មើលអ្វីខ្លះប្ដូរ
git diff                    # មើលលម្អិត
git checkout -- index.html  # ត្រឡប់ឯកសារមួយទៅដើមវិញ
git log --oneline -10       # មើលប្រវត្តិ
```

បើ push ទៅហើយ កុំព្យាយាមកែដោយខ្លួនឯង — ប្រាប់ខ្ញុំ ខ្ញុំជួយដោះស្រាយ។
