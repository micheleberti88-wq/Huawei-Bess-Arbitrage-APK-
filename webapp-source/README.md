# BESS Arbitraggio - Web App MVP v0.6 Online

Web app tecnico-commerciale per simulazione BESS arbitraggio con configuratore Huawei, prezzi energia aggiornabili e report esportabili.

## Novità v0.6

- Versione produzione online: un unico server Node/Express serve frontend React e API prezzi.
- File `render.yaml`, `Dockerfile` e `Procfile` per deploy cloud.
- Export **PDF** tramite report stampabile/salvabile in PDF dal browser.
- Export **Excel compatibile** in formato `.xls` con fogli Summary, Alternative Huawei, BOQ, Economics e Prezzi energia.
- Export **JSON** completo della simulazione.
- Salvataggio simulazioni in locale con `localStorage`, caricamento e cancellazione.
- Campi cliente/progetto/referente per report commerciali.
- Controlli prezzi energia: zona GME, data prezzi, auto-refresh ogni 15 minuti.
- Blocco “Risultato finale possibile” con soluzione Huawei, capacità, potenza, scostamento e KPI economici.

## Cosa include

- Modalità input: **Solo BESS**, **BESS + PV**, **Budget cliente**.
- Prezzi energia da backend `/api/energy-prices`.
- Fallback demo per sviluppo se non sono ancora configurate API dati energia.
- Calcolo economico: spread, cicli, efficienza, degrado, O&M, EBITDA, ROI, payback e cash flow.
- Grafici interattivi con Recharts.
- Configuratore Huawei:
  - Utility: solo **LUNA2000-5015-2S** e **LUNA2000-2507-2S**.
  - C&I: **BESS 241**, **BESS 215**, **BESS 161**, **BESS 107**.
- Output finale: modello consigliato, numero unità, capacità, potenza, durata, scostamento e BOQ preliminare.

## Avvio locale

```bash
npm install
npm run build
npm start
```

Apri:

```text
http://localhost:8787
```

Backend prezzi:

```text
http://localhost:8787/api/energy-prices
```

## Configurazione prezzi energia

Copia `.env.example` in `.env` e imposta le variabili:

```bash
cp .env.example .env
```

### GME API ufficiale

Se hai le credenziali API GME, imposta:

```text
GME_API_BASE_URL=https://api.mercatoelettrico.org/request
GME_API_LOGIN=...
GME_API_PASSWORD=...
GME_ZONE=PUN
GME_GRANULARITY_TYPE=PT60
GME_FLOW_DATE_OFFSET_DAYS=0
```

La chiamata usata dal backend è:

```json
{
  "Platform": "PublicMarketResults",
  "Segment": "MGP",
  "DataName": "ME_ZonalPrices",
  "IntervalStart": 20260101,
  "IntervalEnd": 20260101,
  "Attributes": { "GranularityType": "PT60" }
}
```

Endpoint locale con data specifica:

```text
http://localhost:8787/api/energy-prices?date=20260101&zone=PUN&granularity=PT60
```

### ENTSO-E

Come fonte alternativa:

```text
ENTSOE_SECURITY_TOKEN=...
ENTSOE_DOMAIN_IT=10YIT-GRTN-----B
```

Ordine fonti: GME API ufficiale, GME feed custom, ENTSO-E, fallback demo.

## Logica configuratore Huawei

### Utility

Prodotti bloccati:

- LUNA2000-5015-2S: 5,015 MWh / 2,5075 MW
- LUNA2000-2507-2S: 2,507 MWh / 1,2535 MW

La funzione `getUtilityRecommendations()` enumera combinazioni di 5015 e 2507 e sceglie la migliore per:

1. scostamento dal target;
2. numero di unità;
3. penalità mix;
4. sovradimensionamento o sottodimensionamento eccessivo.

### C&I

Prodotti bloccati:

- BESS 241: 241 kWh / 108 kW
- BESS 215: 215 kWh / 108 kW
- BESS 161: 161,3 kWh / 108 kW
- BESS 107: 107,5 kWh / 108 kW

La funzione `getCIRecommendations()` propone combinazioni omogenee per prodotto e sceglie per:

1. scostamento dal target;
2. numero cabinet;
3. coerenza con durata target;
4. RTE.

## Export

- **PDF**: apre un report in una nuova finestra. Usa “Stampa / Salva PDF”.
- **Excel**: genera un file `.xls` compatibile con Excel, LibreOffice e Google Sheets.
- **JSON**: salva tutti i dati della simulazione, utili per debug o import futuro.

## File principali

```text
src/App.jsx          UI principale
src/catalog.js       catalogo prodotti e scenari
src/selector.js      configuratore Huawei e BOQ
src/simulator.js     calcolo economico e prezzi
src/exporters.js     export PDF/Excel/JSON
server/server.js     API backend prezzi
server/priceSources.js adapter GME/ENTSO-E/fallback
```

## Note

Questa versione è un MVP tecnico-commerciale. Per produzione servono:

- credenziali/fonte dati ufficiale prezzi energia;
- validazione tecnica Huawei/EPC della BOQ;
- login utenti;
- database simulazioni lato server;
- hosting cloud già predisposto tramite README_PUBBLICAZIONE_ONLINE.md;
- eventuale brandizzazione grafica.
