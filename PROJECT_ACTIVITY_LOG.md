# PROJECT_ACTIVITY_LOG.md — Izkor (יזכור)

> Auto-maintained log. Update after every significant change.

---

## Project Overview

**Izkor** is a Hebrew-language PWA for Jewish memorial prayers (Yizkor).  
Users enter the name/gender/details of a deceased person → the app guides them through a prayer sequence (Psalms, Kaddish, El Male Rahamim, etc.) one screen at a time.

- **Repo:** `C:\priv\MyDevelop\izkor\izkor`  
- **CloudFront/S3:** `https://d5ajvage8yosb.cloudfront.net`  
- **Stack:** React 18 + TypeScript, Redux Toolkit, MUI v5 (RTL), HashRouter, LZ-string URL compression, `@react-pdf/renderer`, Web NFC API, `@hebcal/core`
- **Deploy:** `npm run deploy` → builds + syncs to S3 + CloudFront invalidation

---

## Commit History

| Hash | Date | Summary |
|------|------|---------|
| `9916cb8` | 2026-12-06 | Replace prayer texts with openly licensed sources (MAM, Wikisource, Sefaria); nusach-specific credits; deployed |
| `f5f23df` | 2026-06-28 | Change splash text to "התחל" |
| `d496126` | 2026-06-28 | Skip splash screen when opening shared WhatsApp link |
| `0792669` | 2026-06-28 | Add splash screen: tap to enter triggers fullscreen |
| `df9d637` | 2026-06-28 | Go fullscreen on first user interaction (removed, replaced by splash) |
| `b23d65e` | 2026-06-28 | Request fullscreen on first navigation (MainForm + PrayerDetails) |
| `1c21ac5` | 2026-06-28 | Remove requestFullscreen; revert TWA to standalone |
| `33b1d16` | 2026-06-27 | Restore original fullscreen order (requestFullscreen before navigate) |
| `5773b4f` | 2026-06-27 | Fix fullscreen timing; clear default death date |
| `78bf436` | 2026-06-27 | Add grave location capture + Waze navigation icon (official SVG) |
| `31a2338` | 2026-06-27 | Revert Waze/location feature; fix WhatsApp URL encoding (URL-safe Base64) |
| `383479a` | 2026-06-27 | Fix WhatsApp link + Waze icon (superseded by revert) |
| `fb0768c` | 2026-06-27 | Add grave location + Waze share (reverted) |
| `1d47992` | 2026-06-27 | MainForm: gender-aware title, today as default date, future-date validation |
| `8096395` | 2026-06-27 | Update activity log: OG image fix and copy link fix |
| `38edab2` | 2026-06-27 | Copy Link: include deceased name in clipboard text like WhatsApp share |
| `7859307` | 2026-06-27 | Fix WhatsApp OG preview: replace 1.6MB PNG with 44KB JPEG og-image |
| `58efa3e` | 2026-06-27 | Add Android TWA app via Bubblewrap |
| `6ff3022` | 2026-06-27 | Round image on last prayer page (PrayerEnd) |
| `7af9c63` | 2026-06-27 | Replace app icon with new candle/Star of David design |
| `ad5490e` | 2026-06-27 | Replace green WhatsApp image icon with MUI WhatsApp icon |
| `cf58971` | 2026-06-27 | Migrate deployment from GitHub Pages to S3/CloudFront |
| `a9a8e4a` | 2026-06-26 | Fix המשך button gradient: opaque dark-to-white via Box backgroundImage |
| `eb07c62` | 2026-06-26 | Improve PrayerDetails layout: centered rows, name+ז"ל on one line |
| `884d6e7` | 2026-06-26 | Fix NFC write: use scan() first to prevent Android OS interception |
| `8e1f725` | 2026-06-26 | Add deceased name to WhatsApp share; fix OG image meta tags |
| `ffadc74` | 2026-06-26 | NFC dialog with instructions/states; SwipeableDrawer; remove X button |
| `9048e73` | 2026-06-26 | Redesign print cover page: full-page border, name+ז"ל, בן/בת, תנצב"ה |
| `9b1c8fa` | 2026-06-26 | Add death date field (Hebrew/Gregorian), print cover page, URL sharing |
| `2c48f33` | 2026-06-26 | Add close button and opaque background to share drawer |
| `c6a578c` | 2026-06-26 | Show NFC always in share drawer, hide Waze |
| `82d7b8e` | 2026-06-26 | Replace share buttons with Share icon + bottom drawer |
| `554ce8b` | 2026-06-26 | Remove redundant logo192/512 from public/images |
| `949dca2` | 2026-06-26 | Fix zoom buttons visibility; update PWA app icons |
| `7de4f00` | 2026-06-26 | Replace A+/A- text buttons with ZoomIn/ZoomOut icons |
| `8678ced` | 2026-06-26 | Remove dead code from TTS removal |
| `2feebbb` | 2026-06-26 | UI overhaul; add CLAUDE.md, activity log, todo.txt |

---

## Current State (as of 2026-06-28)

### Uncommitted Changes
None — branch fully committed and pushed (through `f5f23df`).

### Google Play Publishing Status
- Developer account (`zwickelg@gmail.com`, ID: `5848737244631385419`) created **Dec 8, 2020**; closed Mar 14, 2024 due to inactivity; appeal submitted June 2026.
- **Reinstated as of 2026-07-10.** Account is active — ready to upload AAB + store listing.
- Account predates Google's Nov 2023 "new personal developer account" policy, so the 12-testers/14-day closed-testing requirement likely does **not** apply — confirm in Play Console (Testing → Closed testing) before assuming a direct-to-production release is possible.

### Play Store Assets (`play-store-assets/`)
| File | Description |
|------|-------------|
| `screenshot_01_home.png` | Entry form — dark mode |
| `screenshot_03_details.png` | Prayer details — dark mode, male (דוד לוי) |
| `screenshot_04_prayer.png` | Prayer text — dark mode |
| `screenshot_05_prayer2.png` | Psalm 16 — dark mode |
| `screenshot_07_details_light.png` | Prayer details — light mode, female (מרים כהן / אסתר) |
| `screenshot_08_prayer_light.png` | Prayer text — light mode |
| `screenshot_share_drawer.png` | Share drawer open — dark mode |
| `store_icon.png` | App icon |

**All screenshots complete** including share drawer (dark mode, `screenshot_share_drawer.png`). `images/Izkor.png` re-uploaded to S3 and CF invalidation submitted 2026-06-27.

### Privacy Policy
Live at `https://d5ajvage8yosb.cloudfront.net/privacy.html` — bilingual (Hebrew + English). Also in `public/privacy.html`.

### Android TWA Setup
| File | Purpose |
|------|---------|
| `twa-manifest.json` | Bubblewrap configuration (package: `com.izkor.app`) |
| `build.gradle`, `settings.gradle`, `gradle.properties` | Android/Gradle build config |
| `gradlew`, `gradlew.bat` | Gradle wrapper scripts |
| `gradle/` | Gradle wrapper jar + properties |
| `app/` | Android app source (Java + resources) |
| `assetlinks.json` | Digital Asset Links — deployed to `s3://izkor/.well-known/assetlinks.json` |
| `android.keystore` | Signing keystore — **NOT in git**, keep backed up |

**To rebuild the APK:**
```
$env:JAVA_HOME = "C:\Users\zwick\.bubblewrap\jdk\jdk-17.0.11+9"
bubblewrap build
# Enter keystore password when prompted
# Output: app-release-signed.apk (side-load) and app/build/outputs/bundle/release/app-release.aab (Play Store)
```

---

## TODO List

| # | Item | Status |
|---|------|--------|
| 13 | Upload image | ⬜ Pending |
| 15 | Link to download the app | ⬜ Pending |
| 16 | How to quit the app | ⬜ Pending |
| 17 | Adjust screen size to fit | ⬜ Pending |
| 20 | Allow X usage or unlimited usage | ⬜ Pending |

### Completed Items
| # | Item |
|---|------|
| 2 | Android TWA via Bubblewrap — `app-release-signed.apk` + Digital Asset Links at `/.well-known/assetlinks.json` |
| 1 | Make המשך button bigger in app (same as readonly) |
| 4 | Read-only mode: text not selectable |
| 5 | Divider between prayers |
| 6 | Title spacing |
| 7 | Remove selectable text in prayer text |
| 8 | Titles in bright background change color |
| 9 | Replace A+/A- text buttons with zoom icons |
| 12 | Round corners picture (print last page) |
| 19 | WhatsApp share includes deceased's name |

---

## Key Architecture Decisions

- **HashRouter** — required for GitHub Pages (no server-side routing)
- **URL sharing** — Redux state → LZ-string URL-safe Base64 (RFC 4648: `+→-`, `/→_`, no `=`) → `?data=` param; `mode: "readonly"` disables Back/Edit on shared links; decompressor falls back through old formats for backward compat
- **RTL** — `stylis-plugin-rtl` + `@emotion/react` CacheProvider; `<html dir="rtl" lang="he">`
- **Hebrew dates** — `@hebcal/core` with `gematriya()` / `gematriyaStrToNum()`; year displayed as `gematriya(fullYear % 1000)` (drops 5000 prefix)
- **Share drawer** — `shareDialogBridge.ts` singleton connects App.tsx Share button → PrayerDetails drawer
- **NFC** — `scan()` must be called first (before `write()`) to prevent Android OS from intercepting the tag
- **Fonts** — `Assistant`, `FrankRuehl`, `nrkis` in `src/fonts/` and `public/fonts/`
- **Theming** — MUI v5 dark/light toggle; dark bg: `linear-gradient(135deg, #1a1c20 0%, #0f1013 100%)`
- **TWA** — Bubblewrap-generated Android project; Digital Asset Links at `/.well-known/assetlinks.json` on CloudFront; Gradle heap reduced to 512m; Bubblewrap JDK at `C:\Users\zwick\.bubblewrap\jdk\jdk-17.0.11+9`

---

## Key Files

| File | Role |
|------|------|
| `src/Main.tsx` | Routes: `/`, `/page1`, `/page2`, `/print`, `/nfc` |
| `src/features/izkor/izkorSlice.ts` | Redux slice: `firstName, lastName, gender, parentName, version, mode, theme, deathDate` |
| `src/App.tsx` | MUI theme, RTL cache, dark/light toggle, zoom buttons (page2 only), Share button (page1 only) |
| `src/shareDialogBridge.ts` | Cross-component bridge: App.tsx Share button → PrayerDetails drawer |
| `src/components/utils/compressUtil.ts` | LZ-string compress (URL-safe Base64) / decompress (with fallback to old formats) |
| `src/components/utils/hebrewDate.ts` | Hebrew calendar utilities (`@hebcal/core`) |
| `src/components/utils/NfcHandler.ts` | Web NFC API wrapper; scan() + write() pattern |
| `src/components/prayers/MainForm.tsx` | Route `/` — name/details entry form; decodes `?data=` on load |
| `src/components/prayers/PrayerDetails.tsx` | Route `/page1` — review details; share drawer (WhatsApp/Copy/Print/NFC) |
| `src/components/prayers/PrayerAll.tsx` | Route `/page2` — scroll-paged prayer sequence |
| `src/components/prayers/PrayerAllPrint.tsx` | Route `/print` — print view with cover page |
| `twa-manifest.json` | Bubblewrap TWA config |
| `android.keystore` | APK signing key (NOT in git — back up separately) |
| `assetlinks.json` | Digital Asset Links (also deployed to S3) |

---

## Resume Prompt

> Paste this into a new Claude Code session to continue exactly where we left off.

---

**Project:** Izkor (`C:\priv\MyDevelop\izkor\izkor`) — Hebrew PWA for Jewish memorial prayers.  
**Stack:** React 18 + TypeScript, Redux Toolkit, MUI v5 RTL, HashRouter, `@hebcal/core`, `@react-pdf/renderer`, Web NFC API.  
**Live:** `https://d5ajvage8yosb.cloudfront.net` (S3 + CloudFront; deploy with `npm run deploy`)  
**GitHub:** `https://github.com/zwickelg/izkor` — branch `main`, fully committed and pushed.

**Recent completed work (this session):**
- **Psalms text replaced with MAM (2026-12-06, commit `9916cb8`, deployed):** All 7 `PrayerThilim*.tsx` (Ps 16, 17, 33, 72, 91, 104, 130) regenerated from *Miqra according to the Masorah* (CC BY-SA 4.0, source `bdenckla/MAM-basics` → `MAM-simple/json-vtrad-mam/Ps.json`). App style: no cantillation/meteg, maqaf → space, qere only, divine name `יְיָ`/`לַיָי`. Fixed ~20 typos of the old text (e.g. תִרְמֹשׂ, אֶחֱזֶה, הַיּוֹם). Attribution line (Wikisource + CC BY-SA link) added at bottom of `PrayerEnd.tsx` (shown in app + print).
- **Kaddish + El Male Rahamim replaced with open sources (2026-12-06, commit `9916cb8`, deployed):** Kaddish Yatom (both nusachim) and Ashkenazi El Male Rahamim from Hebrew Wikisource (CC BY-SA 4.0); Sephardic Hashkava (male/female) from Sefaria Siddur Edot HaMizrach "Shaliehsaboo Edition" (CC0). User decisions: El Male uses Wikisource wording (`עַל כַּנְפֵי`, `שֶׁנָּדְבוּ`); Sephardic Kaddish keeps `וּגְאֻלָּה` + `עַמּוֹ`; inline congregational `אמן` responses removed; divine name `יְיָ` everywhere (Hashkava previously used `אֲדֹנָי`). Credit line in `PrayerEnd.tsx` now lists all sources. Avoid Torat Emet texts on Sefaria (CC BY-NC).
- **Grave location + Waze:** Added geolocation button ("שמור מיקום נוכחי") to MainForm; `graveLocation` stored in Redux and serialized into shared URL; Waze icon (official SVG from uxwing.com) shown in PrayerDetails when location is set; clicking opens Waze navigation to coordinates.
- **Fullscreen (TWA/Android):** `requestFullscreen()` is called on navigation from MainForm and PrayerDetails. TWA stays `display: "standalone"` (fullscreen mode caused Android nav bar to disappear). Splash screen on app open triggers fullscreen on first tap; skipped for shared WhatsApp links. Death date fields now start empty (no default to today).
- **Splash screen:** Logo + "יזכור" + pulsing "התחל". Tap → fullscreen + fade out. Not shown on print page or shared links.


- Built Android TWA app using Bubblewrap (package: `com.izkor.app`)
- Fixed `public/manifest.json`: split icon purposes into separate entries, `start_url: /`
- Generated `assetlinks.json` and deployed to `s3://izkor/.well-known/assetlinks.json` — enables full-screen TWA (no browser bar)
- Configured `gradle.properties`: Bubblewrap JDK path + reduced heap to 512m (was failing with 1536m)
- APK signed with `android.keystore` (alias: `android`, keystore NOT in git)
- Created privacy policy at `public/privacy.html` — deployed to `https://d5ajvage8yosb.cloudfront.net/privacy.html`
- Uploaded new `images/Izkor.png` to S3; re-uploaded and invalidated CF again 2026-06-27
- All Play Store screenshots complete in `play-store-assets/` including share drawer (`screenshot_share_drawer.png`)
- Retook `screenshot_03_details.png` (dark, דוד לוי) and `screenshot_07_details_light.png` (light, מרים כהן) with correct app icon
- Fixed WhatsApp OG preview: replaced 1.6MB PNG with 44KB JPEG (`public/images/og-image.jpg`, 1200×630)
- Fixed "העתק קישור": copies `תפילות לעילוי נשמת [name] ז״ל\n[URL]` (same format as WhatsApp share)
- Google Play developer account appeal submitted (account closed for inactivity since Mar 2024)
- **MainForm improvements:** title changes to פרטי המנוחה/המנוח based on gender; Gregorian and Hebrew date fields default to today; future-date validation with single error line below date row
- **WhatsApp URL fix:** switched to URL-safe Base64 (RFC 4648) — `?data=` param now contains only `A-Za-z0-9-_`, no `%2B`/`%3D`; WhatsApp recognizes it as a hyperlink. Decompressor falls back through EncodedURIComponent and plain Base64 for old URLs.
- Note: Service Worker caches old JS — users need to close+reopen app (or clear site data) to get new version

**Deployment:**
- AWS CLI at `C:\Program Files\Amazon\AWSCLIV2\aws.exe`
- S3 bucket: `izkor`; CloudFront distribution: `E32DMA5MLELYS2`
- IAM user `galit-claude` (account `471924179650`; sign in as "IAM user", not root) — credentials valid 12 hours after `aws login`
- `npm run deploy` = build + S3 sync + CloudFront invalidation

**To rebuild APK:**
```
$env:JAVA_HOME = "C:\Users\zwick\.bubblewrap\jdk\jdk-17.0.11+9"
bubblewrap build
```

**Maintenance rules for Claude:**
- After every significant change, update `PROJECT_ACTIVITY_LOG.md`: add commit to table, update TODO statuses, refresh Resume Prompt.
- Only run `git commit`, `git push`, or `npm run deploy` when the user explicitly says those exact words.
- Never read or write `todo.txt` — it's the user's private notes.

**Pending TODO items:** image upload, download link, quit instructions, screen size adjustment, X usage limits.

**Play Store next steps:**
1. ✅ Google appeal approved — account reinstated (2026-07-10)
2. ✅ Retake `screenshot_03` and `screenshot_07` — done (2026-06-27)
3. ✅ Take share drawer screenshot — done (`screenshot_share_drawer.png`, dark mode, 2026-06-27)
4. ✅ AAB rebuilt (v3) — `app-release-bundle.aab` + `app-release-signed.apk` at repo root (2026-07-10)
5. Upload AAB to Play Console + fill in store listing (assets in `play-store-assets/`)

---

*Last updated: 2026-12-06*
