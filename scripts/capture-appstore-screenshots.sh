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
IPAD_DEVICE_TYPE="${IPAD_DEVICE_TYPE:-com.apple.CoreSimulator.SimDeviceType.iPad-Pro-13-inch-M5-12GB}"
IPHONE_SIM_NAME="${IPHONE_SIM_NAME:-BrainBattle iPhone 6.5}"
IPAD_SIM_NAME="${IPAD_SIM_NAME:-BrainBattle iPad 13}"
DERIVED_DATA="$ROOT_DIR/ios/build/DerivedData"
APP_PATH="$DERIVED_DATA/Build/Products/Debug-iphonesimulator/App.app"
OUT_IPHONE="$ROOT_DIR/store-screenshots/iphone-6.5"
OUT_IPAD="$ROOT_DIR/store-screenshots/ipad-13"

ensure_sim() {
  local name="$1"
  local type="$2"
  local udid
  udid="$(xcrun simctl list devices available | grep "$name (" | head -1 | sed -E 's/.*\(([A-F0-9-]+)\).*/\1/')"
  if [[ -z "$udid" ]]; then
    udid="$(xcrun simctl create "$name" "$type" "$IOS_RUNTIME")"
  fi
  echo "$udid"
}

build_app() {
  local udid="$1"
  echo "Building app for simulator $udid..."
  xcodebuild build \
    -project "$ROOT_DIR/ios/App/App.xcodeproj" \
    -scheme App \
    -configuration Debug \
    -destination "platform=iOS Simulator,id=$udid" \
    -derivedDataPath "$DERIVED_DATA" \
    DEVELOPMENT_TEAM=9N54Y9732J \
    -quiet
}

capture_on_sim() {
  local udid="$1"
  local out_dir="$2"
  local label="$3"

  mkdir -p "$out_dir"
  rm -f "$out_dir"/*.png

  xcrun simctl boot "$udid" 2>/dev/null || true
  xcrun simctl bootstatus "$udid" -b

  build_app "$udid"
  xcrun simctl install "$udid" "$APP_PATH"

  local rel_out="${out_dir#$ROOT_DIR/}"
  echo "Capturing $label screenshots..."
  maestro test \
    --device "$udid" \
    -e "SCREENSHOT_DIR=$rel_out" \
    "$ROOT_DIR/.maestro/flows/appstore-screenshots.yaml"

  if [[ "$(find "$out_dir" -maxdepth 1 -name '*.png' | wc -l | tr -d ' ')" -eq 0 ]]; then
    latest_run="$(find "$HOME/.maestro/tests" -maxdepth 1 -type d -name '20*' 2>/dev/null | sort | tail -1)"
    if [[ -n "$latest_run" ]]; then
      src_dir="$latest_run/appstore-screenshots/takeScreenshot/$rel_out"
      if [[ -d "$src_dir" ]]; then
        cp "$src_dir"/*.png "$out_dir/" 2>/dev/null || true
      fi
    fi
  fi

  local count
  count="$(find "$out_dir" -maxdepth 1 -name '*.png' | wc -l | tr -d ' ')"
  echo "$label: saved $count screenshots to $out_dir"
}

prepare_fastlane_screenshots() {
  local fastlane_dir="$ROOT_DIR/ios/fastlane/screenshots/en-US"
  mkdir -p "$fastlane_dir"
  rm -f "$fastlane_dir"/iPhone*.png "$fastlane_dir"/iPad*.png
  cp "$OUT_IPHONE"/01-home.png "$fastlane_dir/iPhone 14 Plus-01_home.png"
  cp "$OUT_IPHONE"/02-inventory.png "$fastlane_dir/iPhone 14 Plus-02_inventory.png"
  cp "$OUT_IPHONE"/03-shop.png "$fastlane_dir/iPhone 14 Plus-03_shop.png"
  cp "$OUT_IPHONE"/04-frames.png "$fastlane_dir/iPhone 14 Plus-04_frames.png"
  cp "$OUT_IPHONE"/05-quests.png "$fastlane_dir/iPhone 14 Plus-05_quests.png"
  cp "$OUT_IPHONE"/06-rating.png "$fastlane_dir/iPhone 14 Plus-06_rating.png"
  cp "$OUT_IPHONE"/07-friends.png "$fastlane_dir/iPhone 14 Plus-07_friends.png"
  cp "$OUT_IPHONE"/08-settings.png "$fastlane_dir/iPhone 14 Plus-08_settings.png"
  cp "$OUT_IPHONE"/09-versus.png "$fastlane_dir/iPhone 14 Plus-09_versus.png"
  cp "$OUT_IPHONE"/10-battle.png "$fastlane_dir/iPhone 14 Plus-10_battle.png"
  cp "$OUT_IPAD"/01-home.png "$fastlane_dir/iPad Pro (13-inch) (M4)-01_home.png"
  cp "$OUT_IPAD"/02-inventory.png "$fastlane_dir/iPad Pro (13-inch) (M4)-02_inventory.png"
  cp "$OUT_IPAD"/03-shop.png "$fastlane_dir/iPad Pro (13-inch) (M4)-03_shop.png"
  cp "$OUT_IPAD"/04-frames.png "$fastlane_dir/iPad Pro (13-inch) (M4)-04_frames.png"
  cp "$OUT_IPAD"/05-quests.png "$fastlane_dir/iPad Pro (13-inch) (M4)-05_quests.png"
  cp "$OUT_IPAD"/06-rating.png "$fastlane_dir/iPad Pro (13-inch) (M4)-06_rating.png"
  cp "$OUT_IPAD"/07-friends.png "$fastlane_dir/iPad Pro (13-inch) (M4)-07_friends.png"
  cp "$OUT_IPAD"/08-settings.png "$fastlane_dir/iPad Pro (13-inch) (M4)-08_settings.png"
  cp "$OUT_IPAD"/09-versus.png "$fastlane_dir/iPad Pro (13-inch) (M4)-09_versus.png"
  cp "$OUT_IPAD"/10-battle.png "$fastlane_dir/iPad Pro (13-inch) (M4)-10_battle.png"
}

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

IPHONE_UDID="$(ensure_sim "$IPHONE_SIM_NAME" "$IPHONE_DEVICE_TYPE")"
IPAD_UDID="$(ensure_sim "$IPAD_SIM_NAME" "$IPAD_DEVICE_TYPE")"

capture_on_sim "$IPHONE_UDID" "$OUT_IPHONE" "iPhone 6.5-inch"
capture_on_sim "$IPAD_UDID" "$OUT_IPAD" "iPad 13-inch"

prepare_fastlane_screenshots

echo ""
echo "Done."
echo "iPhone 6.5-inch: $OUT_IPHONE"
echo "iPad 13-inch:     $OUT_IPAD"
ls -la "$OUT_IPHONE" "$OUT_IPAD"
