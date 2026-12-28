#!/usr/bin/env bash
set -euo pipefail
BASE="${BASE_URL:-http://127.0.0.1:3000}"
for locale in sr de en; do
  html=$(curl -fsS -H 'Host: danininet.daninihub.com' "$BASE/$locale")
  grep -qi "<html lang=\"$locale\"" <<<"$html"
  grep -qi DaniniNet <<<"$html"
done
root=$(curl -sS -H 'Host: danininet.daninihub.com' -D - -o /dev/null "$BASE/")
grep -qi '^location: /sr' <<<"$root"
for path in sr/proizvodi/digitalna-prodaja-lokacije de/produkte/digitaler-verkauf-von-standorten en/products/digital-location-sales; do
  html=$(curl -fsS -H 'Host: danininet.daninihub.com' "$BASE/$path")
  grep -qi "<html lang=\"${path%%/*}\"" <<<"$html"
done
echo 'DaniniNet SSR locale and independent custom host OK'
