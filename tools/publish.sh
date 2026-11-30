#!/bin/bash
# ផ្សាយធៀបឡើងអ៊ីនធឺណិត — ផ្ទេរឈ្មោះ → commit → push → រង់ចាំ build
# ដំណើរការ៖  bash tools/publish.sh  ឬ  bash tools/publish.sh "សេចក្ដីពន្យល់"

set -e
cd "$(dirname "$0")/.."

echo "① ផ្ទេរឈ្មោះភ្ញៀវចូល Excel និងបង្កើត guests.js ឡើងវិញ"
/usr/bin/python3 tools/build-guests.py >/dev/null 2>&1 || true
/usr/bin/python3 tools/sync-guests.py
echo

if [ -z "$(git status --porcelain)" ]; then
  echo "✅ គ្មានអ្វីប្ដូរទេ — គេហទំព័រថ្មីរួចហើយ"
  exit 0
fi

echo "② អ្វីដែលនឹងផ្សាយ"
git status --short
echo

echo "③ Commit និង push"
git add -A
git commit -q -m "${1:-កែព័ត៌មានធៀប}"
git push -q origin main
echo "   ផ្ញើរួច"
echo

echo "④ រង់ចាំ GitHub Pages បង្កើតគេហទំព័រ"
for i in $(seq 1 15); do
  s=$(gh api repos/Davin-Rom/davin-socheat/pages/builds/latest --jq '.status' 2>/dev/null || echo '?')
  printf "   %2d) %s\n" "$i" "$s"
  [ "$s" = "built" ] && break
  sleep 12
done
echo
echo "🎉 ឡើង live រួច — https://davin-rom.github.io/davin-socheat/"
