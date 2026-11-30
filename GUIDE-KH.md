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

| ចង់ប្ដូរ | ឯកសារ | កន្លែង |
|---|---|---|
| ថ្ងៃខែ · ម៉ោង · ឈ្មោះកូនកំលោះក្រមុំ · ទីតាំង · លេខទូរស័ព្ទ · ចម្រៀង | `js/config.js` | ទាំងមូល |
| ឈ្មោះមាតាបិតា | `index.html` | ជួរ ១១៧–១៣២ |
| អត្ថបទសេចក្ដីអញ្ជើញ | `index.html` | ជួរ ១៣៥–១៤៨ |
| កម្មវិធី (ម៉ោង + ឈ្មោះពិធី) | `index.html` | ជួរ ១៦៩–២០២ |
| អាសយដ្ឋាន + តំណផែនទី | `index.html` | ជួរ ២១០–២២៧ |
| អាល់ប៊ុមរូបភាព | `index.html` | ជួរ ២២៩–២៤១ |
| KHQR អំណោយ | `index.html` | ជួរ ២៤៣–២៥៣ |
| ពណ៌ · ទំហំអក្សរ · រចនា | `css/style.css` | — |
| **ឈ្មោះភ្ញៀវ** | ឯកសារ Excel (មើលផ្នែក ៤) | — |

---

## ៣. កែអត្ថបទក្នុង `index.html`

រកពាក្យដែលចង់ប្ដូរ រួចកែ **តែអត្ថបទនៅចន្លោះ `>` និង `<`** ។

```html
<div class="t-name">ពិធីពិសាភោជនាហារ</div>
                    └──── កែត្រង់នេះ ────┘
```

កុំលុប `<div class="...">` និង `</div>` ។

### បន្ថែមពិធីថ្មីក្នុងកម្មវិធី
ចម្លងប្លុក ៤ ជួរនេះទាំងស្រុង រួចប្ដូរម៉ោង និងឈ្មោះ៖
```html
<li class="reveal"><span class="dot"></span>
  <div class="t-time">០៥:០០ ល្ងាច</div>
  <div class="t-name">ឈ្មោះពិធី</div>
</li>
```

### ប្ដូររូបភាពអាល់ប៊ុម
ដាក់រូបក្នុង `assets/images/` រួចប្ដូរឈ្មោះឯកសារក្នុង `src="..."`៖
```html
<figure class="g-item reveal"><img src="assets/images/រូបថ្មី.jpg" ...></figure>
```

> ⚠️ **កុំដាក់ `letter-spacing` លើអក្សរខ្មែរ** ក្នុង CSS — វាកាត់ជើងអក្សរ (ង្គ ្រ ្ប) ឲ្យខូច

---

## ៤. ឈ្មោះភ្ញៀវ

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

## ៥. ផ្សាយឡើង live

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
បើកែ CSS/JS ត្រូវប្ដូរលេខ `?v=11` ក្នុង `index.html` ទៅ `?v=12` ។

---

## ៦. ខុសអ្វីមួយ → ត្រឡប់ក្រោយ

```bash
cd /Users/soramitsukh/Documents/Playwright/WeddingMobile2
git status                  # មើលអ្វីខ្លះប្ដូរ
git diff                    # មើលលម្អិត
git checkout -- index.html  # ត្រឡប់ឯកសារមួយទៅដើមវិញ
git log --oneline -10       # មើលប្រវត្តិ
```

បើ push ទៅហើយ កុំព្យាយាមកែដោយខ្លួនឯង — ប្រាប់ខ្ញុំ ខ្ញុំជួយដោះស្រាយ។
