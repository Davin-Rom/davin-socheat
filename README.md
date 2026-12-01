# 💍 ធៀបអញ្ជើញមង្គលការ — រុំ ដាវីន & ស៊ិន សុជាតិ

> 📘 **ចង់កែដោយខ្លួនឯង?** អានឯកសារ [GUIDE-KH.md](GUIDE-KH.md)

ធៀបអាពាហ៍ពិពាហ៍លើទូរស័ព្ទ (Mobile Wedding Invitation) — HTML/CSS/JS សុទ្ធ គ្មាន build, គ្មាន framework។

## ▶️ របៀបបើកមើល
```bash
cd /Users/soramitsukh/Documents/Playwright/WeddingMobile2
python3 -m http.server 8080
# បើក http://localhost:8080  (Chrome DevTools → mobile view)
```

## ⚠️ ត្រូវកែមុនផ្សាយ (សំខាន់)
កែក្នុងឯកសារ **`js/config.js`**៖

| ការកំណត់ | អត្ថន័យ |
|---|---|
| `dateConfirmed` | ប្ដូរទៅ `true` ពេលដឹងថ្ងៃច្បាស់ (បើ `false` គេហទំព័របង្ហាញ «ថ្ងៃ… ខែ… ឆ្នាំ…» និងបិទការរាប់ថយក្រោយ) |
| `ceremonyDate` | ថ្ងៃមង្គលការ (ហែជំនូន → ពិសាភោជនាហារ) ទម្រង់ `YYYY-MM-DD` |
| `rongDate` | ថ្ងៃចូលរោង (សែនក្រុងពាលី) |
| `lunarText` | ថ្ងៃខែច័ន្ទគតិ (ជម្រើស) ឧ. `ថ្ងៃ៦រោច ខែមាឃ ឆ្នាំម្សាញ់…` |

កែ**អត្ថបទទាំងអស់** (ឈ្មោះមាតាបិតា · សេចក្ដីអញ្ជើញ · កម្មវិធី · អាសយដ្ឋាន) ក្នុង **`js/i18n.js`** —
ប្លុក `km:` សម្រាប់ខ្មែរ និងប្លុក `en:` សម្រាប់អង់គ្លេស។

## 🖼 រូបភាព និងចម្រៀង
ដាក់ឯកសារទាំងនេះ (ឈ្មោះត្រូវតែដូចនេះ)៖

```
assets/images/couple.jpg    ← រូបគូស្នេហ៍ (រាងការ៉េ ~1000×1000) សម្រាប់ផ្ទាំងខាងលើ
assets/images/photo1.jpg    ← អាល់ប៊ុម (រាងបញ្ឈរ 3:4)
assets/images/photo2.jpg
assets/images/photo3.jpg
assets/images/photo4.jpg
assets/audio/song.mp3       ← ចម្រៀងផ្ទៃខាងក្រោយ
```
រូបណាដែលមិនមាន វានឹងលាក់ដោយស្វ័យប្រវត្តិ (មិនខូចទំព័រទេ)។

## ✨ មុខងារ
- ផ្ទាំងគម្របធៀប + ប៊ូតុង «បើកធៀបអញ្ជើញ» (animation)
- ចម្រៀងផ្ទៃខាងក្រោយ — ប៊ូតុងបង្ហាញភ្លាមពេលបើកតំណ (ភ្ញៀវចុចលេងបាន) និងចាប់ផ្ដើមដោយខ្លួនឯងពេលចុច «បើកធៀបអញ្ជើញ»
- រាប់ថយក្រោយជាលេខខ្មែរ (០១២៣…)
- កម្មវិធីមង្គលការជា timeline ២ថ្ងៃ
- ប៊ូតុងផែនទី Google Maps / ហៅទូរស័ព្ទ / ចែករំលែក / រក្សាទុកក្នុងប្រតិទិន
- ផ្កាធ្លាក់ + animation ពេលរំកិល
- ដាក់ឈ្មោះភ្ញៀវផ្ទាល់ខ្លួនតាម URL៖ `index.html?g=12` (ឬ `?to=លោក សុខ សំណាង`)
- **ពីរភាសា ខ្មែរ / English** — ប៊ូតុងប្ដូរនៅជ្រុងខាងលើស្ដាំ (`?lang=en` ក៏បាន)

## 🌐 ការផ្សាយ (Hosting ឥតគិតថ្លៃ)
- **GitHub Pages** — push ថត នេះ រួច Settings → Pages
- **Netlify Drop** — អូសថតទាំងមូលទៅ https://app.netlify.com/drop
- **Cloudflare Pages** — ភ្ជាប់ repo ឬ upload ថត

## 📁 រចនាសម្ព័ន្ធ
```
WeddingMobile2/
├── index.html
├── css/style.css
├── js/config.js   ← ថ្ងៃខែ · ឈ្មោះ · ទីតាំង · លេខទូរស័ព្ទ
├── js/i18n.js     ← អត្ថបទទាំងអស់ ខ្មែរ + English
├── js/guests.js   ← ឈ្មោះភ្ញៀវ (បង្កើតដោយ tools/)
├── js/main.js
├── tools/         ← build-guests.py · sync-guests.py · publish.sh
├── assets/images/ (motif.svg + រូបភាពរបស់អ្នក)
└── assets/audio/
```
