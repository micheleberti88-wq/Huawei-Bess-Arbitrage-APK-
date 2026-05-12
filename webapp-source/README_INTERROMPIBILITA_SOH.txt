BESS Arbitraggio v0.6.2 - Interrompibilità Terna + Degrado SOH

Questa versione riparte dalla v0.6.1 Windows Fix e aggiunge:

1) Servizio Terna / modulazione straordinaria istantanea a salire
- Checkbox per inserire il servizio nei calcoli ROI/payback.
- Prodotto a durata limitata BESS con comando di massima erogazione.
- Prodotto senza limiti/distacco come opzione da verificare tecnicamente.
- Area Terna: Continente, Sicilia, Sardegna.
- Premio annuo €/MW modificabile.
- Default premio di riserva: 105.000 €/MW/anno Continente, 126.000 €/MW/anno Sicilia/Sardegna.
- Potenza contrattuale MW, mesi, disponibilità, costi annui servizio, offerta €/MW/intervento, interventi attesi e test non remunerati.
- Pre-check automatico: soglia minima 1 MW, potenza contrattuale vs potenza installata, energia minima per 30 minuti.
- Ricavo netto servizio incluso in EBITDA, ROI e payback.

2) Degrado economico basato su SOH
- Rimosso il vecchio degrado in €/MWh scaricato.
- Nuovo modello in €/anno basato su:
  * SOH iniziale
  * SOH fine vita
  * cicli equivalenti EFC a fine vita/garanzia
  * quota batteria sul CAPEX
  * calendar aging %/anno
  * DoD operativo
  * stress C-rate e temperatura/sito
- Output: perdita SOH annua, SOH fine anno, anni stimati a EOL, EFC annui, valore batteria stimato, costo degrado €/anno.

3) Export aggiornati
- PDF, Excel e JSON includono ora Servizio Terna e modello SOH.

Note tecniche:
- Le formule Terna sono inserite come pre-valutazione economica/commerciale, non come certificazione di idoneità.
- La qualifica A.40/A.41/A.42, UPDC, collegamenti, test e certificazioni devono essere validati con Terna, tecnico abilitato e partner/EPC.
- Il modello SOH è finanziario e parametrico: aggiornare i parametri con garanzia e offerta Huawei definitive.

Avvio Windows:
1. Estrai tutto lo ZIP.
2. Entra nella cartella bess_online.
3. Doppio click su AVVIA_WINDOWS.bat.
4. Apri http://localhost:8787

Per pubblicazione online:
- Caricare su GitHub e pubblicare su Render come da README_PUBBLICAZIONE_ONLINE.md.
