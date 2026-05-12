#!/usr/bin/env bash
set -e
cd "$(dirname "$0")/android"
echo "BESS Arbitraggio - Build APK Android"
echo "Richiede Android Studio/SDK e Gradle installati."
gradle :app:assembleDebug
echo "APK generato in android/app/build/outputs/apk/debug/app-debug.apk"
