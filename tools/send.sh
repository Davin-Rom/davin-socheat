#!/bin/bash
# ចម្លងសារអញ្ជើញរបស់ភ្ញៀវម្នាក់ចូល clipboard — រួចចុច ⌘V ក្នុង Telegram / Messenger
#   bash tools/send.sh 2034          (ខ្មែរ)
#   bash tools/send.sh 2034 --en     (អង់គ្លេស)
cd "$(dirname "$0")/.."
if [ -z "$1" ]; then
  echo "ប្រើ៖ bash tools/send.sh <លេខកូដភ្ញៀវ> [--en]"
  echo "ឧ.  bash tools/send.sh 2034"
  exit 1
fi
/usr/bin/python3 tools/make-messages.py "$@" --copy
