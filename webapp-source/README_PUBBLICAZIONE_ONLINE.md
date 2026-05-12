# BESS Arbitraggio Web App — Pubblicazione online

Questa versione è pronta per essere pubblicata come **web app online**: un unico servizio Node/Express serve sia la dashboard React compilata sia le API `/api/energy-prices`.

## Opzione consigliata: Render Web Service

1. Crea un repository GitHub, GitLab o Bitbucket.
2. Carica dentro il repository tutti i file di questa cartella.
3. Apri Render e crea un nuovo **Web Service** collegando il repository.
4. Imposta:
   - Build command: `npm install && npm run build`
   - Start command: `npm start`
   - Health check path: `/api/health`
5. Aggiungi le variabili ambiente:
   - `NODE_ENV=production`
   - `PRICE_CACHE_MINUTES=15`
   - `GME_API_BASE_URL=https://api.mercatoelettrico.org/request`
   - `GME_ZONE=PUN`
   - `GME_GRANULARITY_TYPE=PT60`
   - `GME_FLOW_DATE_OFFSET_DAYS=0`
   - `GME_API_LOGIN=<username API GME>`
   - `GME_API_PASSWORD=<password API GME>`
   - `ENTSOE_SECURITY_TOKEN=<opzionale>`
6. Avvia il deploy.
7. Al termine, Render fornisce un URL pubblico tipo:
   - `https://bess-arbitraggio-webapp.onrender.com`

## Deploy con Blueprint Render

Nel pacchetto è incluso `render.yaml`. Dopo aver caricato il repository, puoi usare Render Blueprint. Le variabili `GME_API_LOGIN`, `GME_API_PASSWORD` e `ENTSOE_SECURITY_TOKEN` sono impostate come segrete e vanno compilate nel pannello Render.

## Test dopo il deploy

Apri:

```text
https://TUO-LINK/api/health
```

Deve rispondere con JSON:

```json
{ "ok": true, "service": "bess-arbitraggio-webapp" }
```

Poi apri il link principale:

```text
https://TUO-LINK/
```

## Prezzi energia

- Con credenziali GME configurate, l'app usa l'API ufficiale GME.
- Se GME non è configurato o non risponde, prova ENTSO-E.
- Se nessuna fonte è disponibile, usa una curva demo/fallback per mantenere funzionante la dashboard.

## Avvio locale per test

```bash
npm install
npm run build
npm start
```

Apri:

```text
http://localhost:8787
```

Per sviluppo locale:

```bash
npm install
npm run local
```

Frontend Vite:

```text
http://localhost:5173
```

Backend API:

```text
http://localhost:8787/api/energy-prices
```
