@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"
title BESS Arbitraggio - Simulatore

echo =====================================================
echo BESS Arbitraggio - Avvio simulatore
echo =====================================================
echo Cartella: %CD%
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo ERRORE: Node.js non risulta installato.
  echo.
  echo Soluzione 1: pubblica la web app online seguendo README_PUBBLICAZIONE_ONLINE.md
  echo Soluzione 2: installa Node.js LTS e poi rilancia questo file.
  echo.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo ERRORE: npm non risulta installato correttamente.
  echo Reinstalla Node.js LTS includendo npm.
  echo.
  pause
  exit /b 1
)

echo Node trovato:
node -v
echo npm trovato:
call npm -v
echo.

if not exist .env (
  if exist .env.example (
    copy .env.example .env >nul
    echo File .env creato da .env.example
  )
)

if not exist package.json (
  echo ERRORE: package.json non trovato.
  echo Probabilmente stai avviando il file dalla cartella sbagliata oppure dallo ZIP non estratto.
  echo Estrai tutto lo ZIP, entra nella cartella bess_online e rilancia AVVIA_WINDOWS.bat.
  echo.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installazione dipendenze in corso. Puo' richiedere qualche minuto...
  call npm install
  if errorlevel 1 goto errore
) else (
  echo Dipendenze gia' presenti.
)

echo.
echo Build produzione in corso...
call npm run build
if errorlevel 1 goto errore

echo.
echo =====================================================
echo App pronta.
echo Apri il browser su: http://localhost:8787
echo API prezzi:          http://localhost:8787/api/energy-prices
echo Health check:        http://localhost:8787/api/health
echo.
echo NON chiudere questa finestra mentre usi il simulatore.
echo =====================================================
echo.

call npm start

echo.
echo Il server si e' fermato.
echo Se non era voluto, copia il messaggio qui sopra e mandamelo.
echo.
pause
exit /b 0

:errore
echo.
echo =====================================================
echo ERRORE durante l'avvio.
echo Copia o fotografa le righe sopra questo messaggio e mandamele.
echo =====================================================
echo.
pause
exit /b 1
