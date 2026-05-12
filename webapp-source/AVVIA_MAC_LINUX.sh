#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
echo "==============================================="
echo "BESS Arbitraggio - Avvio locale produzione"
echo "==============================================="
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js non risulta installato. Per uso senza installazioni pubblica la web app online seguendo README_PUBBLICAZIONE_ONLINE.md."
  exit 1
fi
if ! command -v npm >/dev/null 2>&1; then
  echo "npm non risulta installato correttamente."
  exit 1
fi
if [ ! -f .env ] && [ -f .env.example ]; then
  cp .env.example .env
fi
if [ ! -d node_modules ]; then
  echo "Installazione dipendenze in corso. Può richiedere qualche minuto..."
  npm install
fi
echo "Build produzione in corso..."
npm run build
echo
echo "Avvio app produzione. Apri il browser su http://localhost:8787"
echo "API prezzi: http://localhost:8787/api/energy-prices"
echo
npm start
