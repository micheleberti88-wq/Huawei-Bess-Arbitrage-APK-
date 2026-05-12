@echo off
setlocal
cd /d "%~dp0android"
echo ============================================================
echo BESS Arbitraggio - Build APK Android
echo ============================================================
echo.
echo Richiede Android Studio/SDK e Gradle installati.
echo Se non li hai, usa la GitHub Action inclusa nel pacchetto.
echo.
gradle :app:assembleDebug
if errorlevel 1 (
  echo.
  echo Build fallita. Controlla che Android Studio, SDK Android 35 e Gradle siano installati.
  pause
  exit /b 1
)
echo.
echo APK generato in:
echo android\app\build\outputs\apk\debug\app-debug.apk
echo.
pause
