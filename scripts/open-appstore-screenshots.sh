#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
APP_ID="${ASC_APP_ID:-6807076624}"
IPHONE_DIR="$ROOT_DIR/store-screenshots/iphone-6.5"
IPAD_DIR="$ROOT_DIR/store-screenshots/ipad-13"

if [[ ! -d "$IPHONE_DIR" ]] || [[ -z "$(find "$IPHONE_DIR" -maxdepth 1 -name '*.png' -print -quit)" ]]; then
  echo "Missing iPhone screenshots. Run: npm run maestro:screenshots"
  exit 1
fi

if [[ ! -d "$IPAD_DIR" ]] || [[ -z "$(find "$IPAD_DIR" -maxdepth 1 -name '*.png' -print -quit)" ]]; then
  echo "Missing iPad screenshots. Run: npm run maestro:screenshots"
  exit 1
fi

echo "Upload screenshots in App Store Connect:"
echo "https://appstoreconnect.apple.com/apps/$APP_ID/distribution/ios/version/inflight"
echo ""
echo "iPhone 6.5-inch (1284×2778):"
ls "$IPHONE_DIR"/*.png
echo ""
echo "iPad 13-inch (2064×2752):"
ls "$IPAD_DIR"/*.png
echo ""
echo "Open the page above, choose iOS 1.0, then drag each PNG set into:"
echo "  - 6.5-inch Display"
echo "  - 13-inch Display"

if command -v open >/dev/null 2>&1; then
  open "https://appstoreconnect.apple.com/apps/$APP_ID/distribution/ios/version/inflight"
  open "$IPHONE_DIR"
  open "$IPAD_DIR"
fi
