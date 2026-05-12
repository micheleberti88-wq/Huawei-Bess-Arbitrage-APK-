BESS Arbitraggio - Versione Android APK-ready
=============================================

Questa versione contiene:
- Web app BESS Arbitraggio aggiornata
- Lingue Italiano / English / 中文
- Loghi Huawei/FusionSolar integrati nella UI
- Modulo Terna / Interrompibilità
- Modello degrado SOH in €/anno
- Utility: LUNA2000-5015-2S e LUNA2000-2507-2S
- C&I: 241 / 215 / 161 / 107
- Wrapper Android WebView
- Progetto Android Studio
- GitHub Action per generare automaticamente l'APK

IMPORTANTE
----------
Nel pacchetto è incluso il progetto Android, ma l'APK finale va compilato con Android Studio/SDK oppure con la GitHub Action inclusa.
La web app dentro l'APK funziona anche offline con prezzi demo/fallback.
Per prezzi GME live serve un backend online e va configurato nel file:

android/app/src/main/assets/www/app-config.js

Esempio:
window.BESS_CONFIG = {
  API_BASE_URL: 'https://bess-arbitraggio.onrender.com'
};

Se API_BASE_URL resta vuoto, l'APK usa il fallback demo per i prezzi energia.

COME GENERARE APK CON GITHUB ACTION
-----------------------------------
1. Carica tutta questa cartella su GitHub.
2. Apri il repository su GitHub.
3. Vai in Actions.
4. Seleziona "Build Android APK".
5. Premi "Run workflow".
6. Quando finisce, scarica l'artifact:
   BESS-Arbitraggio-debug-apk
7. Dentro trovi:
   app-debug.apk

COME GENERARE APK SU PC
-----------------------
Serve Android Studio con Android SDK e Gradle.

Windows:
1. Apri questa cartella.
2. Esegui BUILD_APK_WINDOWS.bat.
3. L'APK viene creato in:
   android/app/build/outputs/apk/debug/app-debug.apk

Mac/Linux:
1. Apri il terminale in questa cartella.
2. Esegui:
   ./BUILD_APK_MAC_LINUX.sh

INSTALLAZIONE SU ANDROID
------------------------
1. Copia app-debug.apk sul telefono.
2. Aprilo dal telefono.
3. Se Android lo chiede, abilita installazione da origini sconosciute.
4. Installa l'app.

EXPORT
------
- JSON ed Excel vengono salvati nella cartella Download del telefono.
- Il pulsante PDF usa la stampa Android: scegli "Salva come PDF".

NOTE
----
- app-debug.apk è una versione debug per test interno.
- Per Play Store o distribuzione commerciale serve una build release firmata.
- Per prezzi GME reali nell'APK usa un backend online con credenziali GME configurate lato server.
