#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

if [[ -z "${JAVA_HOME:-}" ]]; then
  if [[ -d "/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home" ]]; then
    export JAVA_HOME="/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home"
  elif command -v /usr/libexec/java_home >/dev/null 2>&1; then
    export JAVA_HOME="$(/usr/libexec/java_home 2>/dev/null || true)"
  fi
fi
export PATH="${JAVA_HOME:+$JAVA_HOME/bin:}$PATH"

IOS_RUNTIME="${IOS_RUNTIME:-com.apple.CoreSimulator.SimRuntime.iOS-26-2}"
IPHONE_DEVICE_TYPE="${IPHONE_DEVICE_TYPE:-com.apple.CoreSimulator.SimDeviceType.iPhone-14-Plus}"
IPHONE_SIM_NAME="${IPHONE_SIM_NAME:-BrainBattle iPhone 6.5}"
DERIVED_DATA="$ROOT_DIR/ios/build/DerivedData"
APP_PATH="$DERIVED_DATA/Build/Products/Debug-iphonesimulator/App.app"
OUT_DIR="$ROOT_DIR/store-screenshots/iap"

if ! command -v maestro >/dev/null 2>&1; then
  echo "Maestro not found. Install: curl -Ls https://get.maestro.mobile.dev | bash"
  exit 1
fi

if [[ ! -f .env.production ]]; then
  cp .env.production.example .env.production
fi

set -a
source .env.production
set +a

VITE_SCREENSHOT_SEED=true npm run build
npx cap sync ios

udid="$(xcrun simctl list devices available | grep "$IPHONE_SIM_NAME (" | head -1 | sed -E 's/.*\(([A-F0-9-]+)\).*/\1/')"
if [[ -z "$udid" ]]; then
  udid="$(xcrun simctl create "$IPHONE_SIM_NAME" "$IPHONE_DEVICE_TYPE" "$IOS_RUNTIME")"
fi

mkdir -p "$OUT_DIR"
find "$OUT_DIR" -maxdepth 1 -name '*.png' -delete

xcrun simctl boot "$udid" 2>/dev/null || true
xcrun simctl bootstatus "$udid" -b

xcodebuild build \
  -project "$ROOT_DIR/ios/App/App.xcodeproj" \
  -scheme App \
  -configuration Debug \
  -destination "platform=iOS Simulator,id=$udid" \
  -derivedDataPath "$DERIVED_DATA" \
  DEVELOPMENT_TEAM=9N54Y9732J \
  -quiet

xcrun simctl install "$udid" "$APP_PATH"

rel_out="${OUT_DIR#$ROOT_DIR/}"
maestro test \
  --device "$udid" \
  -e "SCREENSHOT_DIR=$rel_out" \
  "$ROOT_DIR/.maestro/flows/iap-screenshots.yaml"

if [[ "$(find "$OUT_DIR" -maxdepth 1 -name '*.png' | wc -l | tr -d ' ')" -eq 0 ]]; then
  latest_run="$(find "$HOME/.maestro/tests" -maxdepth 1 -type d -name '20*' 2>/dev/null | sort | tail -1)"
  if [[ -n "$latest_run" ]]; then
    src_dir="$latest_run/iap-screenshots/takeScreenshot/$rel_out"
    if [[ -d "$src_dir" ]]; then
      cp "$src_dir"/*.png "$OUT_DIR/" 2>/dev/null || true
    fi
    if [[ "$(find "$OUT_DIR" -maxdepth 1 -name '*.png' | wc -l | tr -d ' ')" -eq 0 ]]; then
      find "$latest_run" -path "*/takeScreenshot/*/$rel_out/*.png" -exec cp {} "$OUT_DIR/" \; 2>/dev/null || true
    fi
  fi
fi

echo ""
echo "IAP screenshots saved to $OUT_DIR"
ls -la "$OUT_DIR"
for f in "$OUT_DIR"/*.png; do
  echo "=== $(basename "$f") ==="
  sips -g pixelWidth -g pixelHeight "$f" 2>/dev/null | grep pixel
done
