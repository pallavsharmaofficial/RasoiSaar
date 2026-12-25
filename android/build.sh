#!/bin/bash
# Builds the signed demo APK on a Mac with Android Studio installed. No Gradle needed.
# Usage: android/build.sh   (key: ~/keystores/rasoisaar-upload.jks, password in the .txt beside it)
set -euo pipefail
cd "$(dirname "$0")"
SDK="$HOME/Library/Android/sdk"; BT="$SDK/build-tools/36.0.0"; JAR="$SDK/platforms/android-35/android.jar"
export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"; export PATH="$JAVA_HOME/bin:$PATH"
KS="$HOME/keystores/rasoisaar-upload.jks"; PW="$HOME/keystores/rasoisaar-upload.txt"
rm -rf out; mkdir -p out/classes out/assets/fonts
cp ../site/{app.html,app.css,app.js,art.js,data.js,fonts.css,icon.svg,icon-192.png,icon-512.png,manifest.webmanifest} out/assets/; cp ../site/fonts/* out/assets/fonts/
"$BT/aapt2" compile --dir res -o out/res.zip
"$BT/aapt2" link -o out/base.apk -I "$JAR" --manifest AndroidManifest.xml -A out/assets out/res.zip
javac -nowarn -source 11 -target 11 -classpath "$JAR" -d out/classes $(find java -name '*.java') 2>&1 | grep -v warning || true
"$BT/d8" --release --min-api 24 --lib "$JAR" --output out $(find out/classes -name '*.class')
(cd out && zip -q base.apk classes.dex)
"$BT/zipalign" -f 4 out/base.apk out/aligned.apk
"$BT/apksigner" sign --ks "$KS" --ks-pass "file:$PW" --out out/RasoiSaar-demo.apk out/aligned.apk
"$BT/apksigner" verify --print-certs out/RasoiSaar-demo.apk | head -2
"$BT/aapt2" dump badging out/RasoiSaar-demo.apk | grep -E '^package|targetSdk|uses-permission' || true
cp out/RasoiSaar-demo.apk ../site/RasoiSaar-demo.apk
