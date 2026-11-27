# RISK AND COMPATIBILITY REPORT — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Audit Phase:** PHASE 0 – PROJECT DISCOVERY  
> **Target Platforms:** Android (API 24–34+ WebView), iOS (iOS 15+ WKWebView), Modern Desktop/Mobile Browsers

---

## 1. Automated Audit & Regression Constraints (`test_rea_audit.js`)

The project includes an automated 62-check verification script ([test_rea_audit.js](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/test_rea_audit.js)). To ensure **100% backward compatibility (62/62 PASS)** during UI/UX upgrades, the following invariants **MUST NEVER BE BROKEN**:

1. **COPPA & Families Policy Terminology Filter:**
   - The regex `/\b(silah|mermi|kan|ölüm|okul|ateş etme|weapon|bullet|blood|death|ammo)\b/i` is scanned across `www/index.html`, `www/js/app.js`, `www/data/levels_config.json`, and `www/data/localization.json`.
   - **Rule:** Never use prohibited combat words in any Turkish or English UI label, comment, or code identifier. Always use toy/sport terminology (`fırlatıcı`, `bilye`, `enerji küresi`, `göbek çekirdeği`, `nakavt`, `kalkan`, `zırh`).
2. **Mandatory File & Asset Existence:**
   - All 28 checked files (including `www/assets/sprites/mecha_blue_3d.png`, `mecha_red_3d.png`, `star_core_3d.png`, `hero_card_blue.png`, `hero_card_red.png`, `shop_flame_nozzle.png`, `shop_armored_boot.png`) must remain at their exact paths.
3. **Mandatory Code Identifiers in `app.js`:**
   - `REFEREE_CALL`, `HANDSHAKE`, `playCartoonSfx('bell')`
   - `FIGHT_SIDE`, `BROADCAST`, `GTA_TPS`, `FPS_COCKPIT`
   - `stadiumSpectators`, `triggerCrowdCheerWave`
   - `bellyMuzzleX`, `GÖBEK ÇEKİRDEĞİ ATIŞI`
   - `ringCoverBarriers`, `toggleCoverHide`, `AUTOBOT_ENEMY_PROFILES`
   - `CanvasRenderingContext2D.prototype.roundRect`, `unlockMobileWebAudio`, `onMobileAppPause`, `onMobileAppResume`
4. **Bit-Perfect Triple-Target Synchronization:**
   - Every change to `www/index.html`, `www/css/style.css`, `www/js/app.js`, or `www/data/*.json` **must** be synchronized to `android/app/src/main/assets/public/` and `ios/App/App/public/` using `node sync_distribution_targets.js`.

---

## 2. DOM ID & Global Function Contract Risks

Because `app.js` binds directly to DOM element IDs and `index.html` uses inline `onclick="window.*"` handlers, any UI/UX redesign must preserve:
- **Hub Element IDs:** `#app-shell`, `#btn-open-story`, `#header-main-title`, `#btn-lang-toggle`, `#lang-badge-text`, `#btn-sound-toggle`, `#hud-coins`, `#hud-gems`, `#btn-daily-gifts`, `#heroes-list-container`, `#tournaments-road-container`, `#shop-card-fast-launcher`, `#shop-card-balance-legs`, `#shop-card-marble-star`, `#shop-card-marble-rainbow`, `#btn-treasure-noads`, `#btn-parental-gate-main`.
- **Arena Element IDs:** `#arena-screen`, `#arena-hero-badge`, `#arena-player-face-img`, `#arena-hero-name`, `#player-round-pips`, `#player-balance-bar`, `#player-castle-hp-text`, `#stat-pill-dmg`, `#stat-pill-spd`, `#stat-pill-cov`, `#arena-round-badge`, `#arena-score-text`, `#arena-timer-text`, `#arena-turn-indicator`, `#rival-round-pips`, `#arena-rival-name`, `#rival-balance-bar`, `#rival-castle-hp-text`, `#rival-theme-pill`, `#arena-rival-face-img`, `#floating-camera-dock`, `#btn-referee-pause`, `#btn-cam-GTA_TPS`, `#btn-cam-FPS_COCKPIT`, `#btn-cam-BROADCAST`, `#btn-cam-FIGHT_SIDE`, `#onboarding-step-banner`, `#duel-rules-overlay`, `#round-splash-overlay`, `#round-splash-title`, `#round-splash-sub`, `#arena-canvas`, `#btn-stance-dodge`, `#btn-stance-guard`, `#energy-magazine-bar`, `#energy-cells-container`, `#btn-marble-heavy_steel`, `#btn-marble-fast_wind`, `#btn-marble-curve_star`, `#lbl-marble-heavy`, `#lbl-marble-fast`, `#lbl-marble-curve`, `#btn-super-shot`, `#super-charge-text`.
- **Modal Element IDs:** `#modal-story-comic`, `#modal-parental-gate`, `#parental-question-label`, `#parental-answer-input`, `#modal-daily-gift`, `#modal-victory`, `#victory-modal-title`, `#victory-stars-row`, `#victory-summary-text`, `#stat-rounds-won`, `#stat-damage-dealt`, `#stat-blocks-made`, `#stat-total-score`, `#toast-banner`.

---

## 3. Mobile Performance & Aspect Ratio Risks

| Risk Category | Observation | Mitigation Strategy in UI/UX Redesign |
| :--- | :--- | :--- |
| **Ultra-Wide Phones (20:9 / 21:9 Landscape, e.g., 844×390px)** | Vertical height is limited to `360px–414px` in landscape. Stacking 3 top bars (`.arena-hud-top` + `.floating-camera-dock` + `#onboarding-step-banner`) consumes >140px of vertical height. | Dock camera controls & pause into a slim, integrated perimeter bar and auto-collapse the tutorial banner after 4 seconds or into a non-intrusive top-corner pill. |
| **Tablets / iPad (4:3 Landscape, e.g., 1024×768px)** | Side columns (`295px` fixed width) leave a very tall center area where `#arena-canvas` letterboxes vertically. | Use responsive `clamp()` column widths (`clamp(250px, 26vw, 330px)`) and flexible aspect-ratio scaling for the arena stage container. |
| **Android Low-End GPU Overdraw** | Heavy CSS `backdrop-filter: blur()` on multiple simultaneous overlays can cause frame drops on budget Android tablets (Mali-G52 / Adreno 610). | Restrict `backdrop-filter: blur()` strictly to active modal backdrops (when the 60 FPS canvas loop is paused or backgrounded), never on permanent HUD elements over the running canvas. |
| **Offline Font Rendering** | External Google Fonts `<link>` tags fail when a child plays offline on a tablet without Wi-Fi (or trigger console network errors). | Use a zero-network CSS font stack with SVG/Canvas rounded stroke rendering so the game boots in <100ms offline with zero console errors. |
| **Backup & Rollback Safety** | Rule #7 requires never overwriting original files without a backup and approval. | During Phase 0–1, original files (`www/index.html`, `www/css/style.css`, `www/js/app.js`) remain 100% untouched; visual proposals are built in a standalone preview prototype (`www/ui_ux_proposal_preview.html`) first. |
