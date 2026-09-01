#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

if [[ ! -f .env.production ]]; then
  cp .env.production.example .env.production
fi

set -a
source .env.production
set +a

npm run build
npx cap sync ios

ARCHIVE_PATH="$ROOT_DIR/ios/build/BrainBattle.xcarchive"
EXPORT_PATH="$ROOT_DIR/ios/build/export"
PROJECT="$ROOT_DIR/ios/App/App.xcodeproj"
TEAM_ID="${APPLE_TEAM_ID:-9N54Y9732J}"

rm -rf "$ROOT_DIR/ios/build"
mkdir -p "$ROOT_DIR/ios/build"

xcodebuild archive \
  -project "$PROJECT" \
  -scheme App \
  -configuration Release \
  -destination 'generic/platform=iOS' \
  -archivePath "$ARCHIVE_PATH" \
  DEVELOPMENT_TEAM="$TEAM_ID" \
  -allowProvisioningUpdates

xcodebuild -exportArchive \
  -archivePath "$ARCHIVE_PATH" \
  -exportPath "$EXPORT_PATH" \
  -exportOptionsPlist "$ROOT_DIR/ios/ExportOptions.plist" \
  -allowProvisioningUpdates

echo ""
echo "Uploaded to App Store Connect / TestFlight."
echo "Check: https://appstoreconnect.apple.com → TestFlight"
