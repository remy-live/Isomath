#!/usr/bin/env bash
# Fabrique android/IsoMacro.apk à partir de dist/isomacro.html, avec les outils du SDK Android (aapt2, d8, zipalign, apksigner) — sans Gradle.
# Usage : ANDROID_HOME=… android/build.sh <code de version> <nom de version>
set -euo pipefail
cd "$(dirname "$0")"
CODE="${1:-1}"; NAME="${2:-dev}"
BT="$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)"
PLAT="$(ls -d "$ANDROID_HOME"/platforms/android-* | sort -V | tail -1)/android.jar"
rm -rf out && mkdir -p out/assets out/classes
cp ../dist/isomacro.html out/assets/index.html
"$BT/aapt2" compile --dir res -o out/res.zip
"$BT/aapt2" link -o out/base.apk -I "$PLAT" --manifest AndroidManifest.xml -A out/assets --min-sdk-version 21 --target-sdk-version 34 --version-code "$CODE" --version-name "$NAME" out/res.zip
javac -source 8 -target 8 -nowarn -cp "$PLAT" -d out/classes src/fr/remy/isomacro/*.java
"$BT/d8" --lib "$PLAT" --min-api 21 --output out $(find out/classes -name '*.class')
(cd out && zip -q -j base.apk classes.dex)
"$BT/zipalign" -f 4 out/base.apk out/aligned.apk
# une clé fixe, dans le dépôt : chaque version s'installe par-dessus la précédente sans perdre la partie ni le rapport
"$BT/apksigner" sign --ks isomacro.keystore --ks-pass pass:isomacro --key-pass pass:isomacro --ks-key-alias isomacro --out IsoMacro.apk out/aligned.apk
"$BT/apksigner" verify IsoMacro.apk
ls -la IsoMacro.apk
