# BrainBattle — App Store Connect Guide

> Apple-only submission instructions. Do **not** reference Google Play anywhere.

---

## 1. Key identifiers

| Field                  | Value                           |
| ---------------------- | ------------------------------- |
| Bundle ID              | `com.rabin.brainbattle.mobile`  |
| SKU                    | `brainbattle-ios-rabin-2026-01` |
| App Store display name | **BrainBattle**                 |
| Primary language       | Ukrainian (uk)                  |
| Platform               | iOS                             |

---

## 2. App Store Connect — App Information

| Field                | Value                                             |
| -------------------- | ------------------------------------------------- |
| Name                 | BrainBattle                                       |
| Subtitle             | Quiz & Battle Game                                |
| Privacy Policy URL   | `https://brainbattle.cashnova.website/privacy`    |
| Support URL          | `https://brainbattle.cashnova.website/support`    |
| Marketing URL        | `https://brainbattle.cashnova.website` (optional) |
| Category (Primary)   | Games → Trivia                                    |
| Category (Secondary) | Education                                         |

### Description (up to 4000 chars)

```
BrainBattle — the ultimate quiz battle game! Challenge your knowledge across hundreds of questions, climb the season ranking, and collect rare skins and frames.

🧠 Game modes
• Quick Battle — fast solo questions against the clock
• 1 vs 1 — real-time duel with a friend via direct link
• Tournament — 3-way bracket, highest score wins
• Series & Duel — streak and head-to-head variants

⭐ Collect & customise
• Common → Legendary → Mythical → Divine → Cosmic rarities
• Animated skins: Solar System (8 rotating planets!), Astral Archon, Seraph and more
• Animated avatar frames

🏆 Progress & rewards
• Season rating system with ELO-style scoring
• Daily login streak rewards (up to 400 coins/day)
• Quests refreshed every 2 days

💎 Optional coin packs available via In-App Purchase
```

### Keywords (100 chars max)

`quiz,trivia,battle,questions,multiplayer,ranking,skins,cosmetics,brain,knowledge`

### What's New (Version 1.0)

```
Initial release — BrainBattle is here! Play, compete, and collect.
```

---

## 3. Age Rating

Fill in the Age Rating questionnaire in App Store Connect:

| Question                    | Answer  |
| --------------------------- | ------- |
| Cartoon or fantasy violence | No      |
| Realistic violence          | No      |
| Sexual content              | No      |
| Profanity or crude humour   | No      |
| Horror/fear themes          | No      |
| Medical/treatment info      | No      |
| Alcohol, tobacco, drugs     | No      |
| Gambling                    | No      |
| Contests                    | No      |
| **In-App Purchases**        | **Yes** |

Expected rating: **4+**

---

## 4. Pricing & Availability

- **Price**: Free (free with In-App Purchases)
- **Availability**: All territories (or limit as needed)

---

## 5. In-App Purchases

Create the following **Consumable** IAP products in App Store Connect  
(App Store Connect → Your App → In-App Purchases → Create):

| Product ID                                | Reference Name   | Price Tier        | Coins  |
| ----------------------------------------- | ---------------- | ----------------- | ------ |
| `com.rabin.brainbattle.mobile.coins1000`  | Small Coin Pack  | Tier 1 (~$0.99)   | 1 000  |
| `com.rabin.brainbattle.mobile.coins5000`  | Medium Coin Pack | Tier 4 (~$3.99)   | 5 000  |
| `com.rabin.brainbattle.mobile.coins15000` | Large Coin Pack  | Tier 10 (~$9.99)  | 15 000 |
| `com.rabin.brainbattle.mobile.coins50000` | Mega Coin Pack   | Tier 25 (~$24.99) | 50 000 |

For each product:

- **Display name**: e.g. "Small Coin Pack"
- **Description**: e.g. "1,000 BrainBattle coins"
- **Screenshot**: a screenshot of the donate/coin shop screen showing the pack

> ⚠️ Apple requires a **screenshot** of the IAP flow for App Review. Use the screenshot from the in-game donate modal showing the confirmation step.

---

## 6. Capabilities to enable in the App ID

In **Certificates, Identifiers & Profiles** → your App ID, enable:

| Capability          | Enable?  | Notes                     |
| ------------------- | -------- | ------------------------- |
| **In-App Purchase** | ✅ Yes   | Required for coin packs   |
| Push Notifications  | Optional | For future battle invites |
| Sign In with Apple  | Optional | Future login option       |

All other capabilities: leave disabled.

---

## 7. Apple Sandbox Tester (App Review account)

### Create a Sandbox account

1. App Store Connect → Users and Access → **Sandbox Testers** → `+`
2. Fill in:
   - First name: `Review`
   - Last name: `Tester`
   - Email: a unique email you control, e.g. `brainbattle.review@gmail.com`
   - Password: Strong password (save it — you'll give it to Apple)
   - Date of birth: any adult date
   - App Store territory: **United States**
3. Check your email and verify the sandbox account.

### App Review login credentials

In App Store Connect → your app version → **App Review Information**:

| Field              | Value                                           |
| ------------------ | ----------------------------------------------- |
| Sign-in required   | Yes                                             |
| Username           | The login you register in-app (e.g. `reviewer`) |
| Password           | The password for that in-app account            |
| Notes for reviewer | (see section 9)                                 |

> The in-app login is **separate** from the Apple Sandbox account. The App Review team needs the **BrainBattle in-app** credentials to log in and test the app. Use the app's Register flow to create `reviewer` / `Test1234` before submitting.

---

## 8. TestFlight

1. Build the iOS archive in Xcode (Product → Archive).
2. Upload via Xcode Organizer or `xcrun altool`.
3. In App Store Connect → TestFlight, add internal testers (your Apple ID).
4. Test all game modes, the coin shop flow, and account deletion on a real device.
5. Verify IAP with a Sandbox account on the test device:
   - Sign out of App Store on device.
   - When the IAP purchase prompt appears, sign in with the Sandbox account.

---

## 9. Notes for App Review

Paste this verbatim in **Review Notes** on the submission page:

```
BrainBattle is a trivia quiz game. To test the full app please use these in-app credentials:

Login: reviewer
Password: Test1234

Steps to test:
1. Open the app → enter the above login and password → tap Continue → set any nickname.
2. From the home screen, tap any game mode (Quick Battle recommended) to play a round.
3. Tap the coin icon (top right) to open the donate/coin shop and view IAP options.
4. Navigate to Settings (⚙️ icon) → scroll to the bottom to find "Delete account" — this permanently removes the account and clears local data.
5. The Privacy Policy is accessible from Settings → Privacy Policy.

In-App Purchases: coin packs are consumable. No subscription. No auto-renewal.
No account is required to play; registration only saves a username.

If there are any issues accessing the app, please contact: support@cashnova.website
```

---

## 10. Export Compliance

- Does the app use encryption? **No** (HTTPS standard transport only).
- Select "No" for encryption exemption — standard HTTPS/TLS does not require an export compliance document.

---

## 11. Content Rights

- Does your app contain, display, or access third-party content? **No**
- All content (questions, art, music) is original.

---

## 12. iOS Build steps (Mac required)

```bash
# 1. Build the web app
npm run build

# 2. Sync to iOS
npx cap sync ios

# 3. Open Xcode
npx cap open ios

# 4. In Xcode:
#    - Set Team (your Apple Developer account)
#    - Set Bundle Identifier: com.rabin.brainbattle.mobile
#    - Set Version: 1.0.0, Build: 1
#    - Product → Archive
#    - Distribute App → App Store Connect → Upload
```

### Required iOS assets

| Asset         | Size                        | Where                               |
| ------------- | --------------------------- | ----------------------------------- |
| App Icon      | 1024×1024 px PNG (no alpha) | Xcode → Assets.xcassets → AppIcon   |
| Launch Screen | Storyboard or 1x/2x/3x PNGs | ios/App/App/LaunchScreen.storyboard |

Generate app icons from a single 1024×1024 source using **makeappicon.com** or Xcode's icon slicing.

---

## 13. Screenshots required

Apple requires screenshots for every device class you support.

| Device                  | Size         | Count                  |
| ----------------------- | ------------ | ---------------------- |
| iPhone 6.9" (Pro Max)   | 1320×2868 px | min 1, recommend 5     |
| iPhone 6.5" (Plus/Max)  | 1284×2778 px | min 1                  |
| iPad Pro 13" (optional) | 2064×2752 px | only if iPad supported |

### Recommended screenshot sequence

1. **Home screen** — showing the profile card, coins, and game mode buttons
2. **Quick Battle in progress** — a question on screen with the timer
3. **Battle result** — showing coins earned and rating change
4. **Shop / Skins** — grid of skins with rarities
5. **Account deletion** — Settings page showing the Delete Account button

Capture screenshots using the iOS Simulator in Xcode:

```
Device: iPhone 16 Pro Max (for 6.9")
File → Take Screenshot (or Cmd+S in Simulator)
```

---

## 14. Domain setup (cashnova.website + DigitalOcean)

**Droplet IP:** `68.183.77.29`

| Purpose        | URL                                             |
| -------------- | ----------------------------------------------- |
| Web app        | `https://brainbattle.cashnova.website`          |
| Privacy Policy | `https://brainbattle.cashnova.website/privacy/` |
| Support        | `https://brainbattle.cashnova.website/support/` |
| Backend API    | `https://api.brainbattle.cashnova.website`      |

### DNS (registrar or Cloudflare)

| Type | Name              | Value          |
| ---- | ----------------- | -------------- |
| A    | `brainbattle`     | `68.183.77.29` |
| A    | `api.brainbattle` | `68.183.77.29` |

If using Cloudflare, set proxy to **DNS only** (grey cloud) until SSL is working, or use Full SSL after certbot.

### One-time server setup (SSH into droplet)

```bash
ssh root@68.183.77.29
git clone https://github.com/T-PTeam/BrainBattle.git /opt/brainbattle-src
cd /opt/brainbattle-src
bash deploy/setup-droplet.sh
```

Create backend env on the server:

```bash
cp /opt/brainbattle-src/backend/.env.example /opt/brainbattle/backend/.env
nano /opt/brainbattle/backend/.env
```

Set at minimum:

```
PORT=4000
DATABASE_URL=postgresql://postgres:YOUR_PG_PASSWORD@localhost:5432/brainbattle
JWT_SECRET=<random-32+-char-string>
APPLE_BUNDLE_ID=com.rabin.brainbattle.mobile
NODE_ENV=production
```

Set postgres password:

```bash
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'YOUR_PG_PASSWORD';"
```

Enable HTTPS:

```bash
certbot --nginx -d brainbattle.cashnova.website -d api.brainbattle.cashnova.website
```

### Deploy from your Mac

```bash
cp .env.production.example .env.production
bash deploy/deploy-remote.sh root@68.183.77.29
```

Static pages at `/privacy/` and `/support/` are included in `public/` and work without the app hash route.

---

## 15. Privacy Policy hosting

Apple requires a public URL. With the DigitalOcean setup above, use:

`https://brainbattle.cashnova.website/privacy/`

No extra hosting needed.

---

## 16. Backend deployment (Node/PostgreSQL)

```bash
cd backend
cp .env.example .env
# Edit .env: set DATABASE_URL, JWT_SECRET, PORT

npm install
npm run migrate     # create tables
npm run build       # compile TypeScript
npm start           # production server
```

Recommended hosting: **Railway.app** or **Render.com** (both have free tiers and PostgreSQL add-ons).

After deploying, set `VITE_API_URL=https://api.brainbattle.cashnova.website` in the frontend `.env` before running `npm run build`.

---

## 17. Environment files

### Frontend `.env` (create at project root, not committed)

```
VITE_API_URL=https://api.brainbattle.cashnova.website
```

### Backend `.env` (create inside `backend/`, not committed)

```
PORT=4000
DATABASE_URL=postgresql://user:password@host:5432/brainbattle
JWT_SECRET=<min-32-char-random-string>
APPLE_BUNDLE_ID=com.rabin.brainbattle.mobile
NODE_ENV=production
```

---

## 18. Submission checklist

- [ ] All IAP products created and marked "Ready to Submit" in App Store Connect
- [ ] App icon (1024×1024) added in Xcode
- [ ] Screenshots uploaded for iPhone 6.9" and 6.5"
- [ ] Age rating questionnaire completed
- [ ] Privacy Policy URL set
- [ ] Support URL set
- [ ] App Review login credentials entered (reviewer / Test1234)
- [ ] Review notes pasted (section 9)
- [ ] Export compliance answered (No encryption)
- [ ] Content rights answered
- [ ] TestFlight internal test passed on real device
- [ ] IAP tested with Apple Sandbox account
- [ ] Account deletion tested end-to-end
- [ ] `npm run build` passes with no TypeScript errors
- [ ] Backend deployed and reachable
