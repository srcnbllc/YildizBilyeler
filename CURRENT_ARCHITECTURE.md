# CURRENT ARCHITECTURE — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Audit Phase:** PHASE 0 – PROJECT DISCOVERY  
> **Architecture Type:** Hybrid HTML5 Canvas 2.5D/3D Projection Engine + DOM/CSS3 UI Overlay + Capacitor Native Mobile Bridge

---

## 1. High-Level System Architecture

```mermaid
flowchart TD
    subgraph Native_Containers["Native Mobile Containers (Capacitor 8.5.2)"]
        AND["Android MainActivity.java\n(WebView + AndroidNativeTTS + Vibrator + Immersive Mode)"]
        IOS["iOS AppDelegate.swift\n(WKWebView + AVAudioSession + Landscape Lock)"]
    end

    subgraph Web_Bundle["Single-Source Web Bundle (www/)"]
        HTML["www/index.html\n(DOM Shell: Hub Grid + Arena HUD + Modals)"]
        CSS["www/css/style.css\n(Responsive Toy-Mecha Theme & Layout)"]
        JS["www/js/app.js\n(IIFE Game Engine & State Controller)"]
        JSON["www/data/*.json\n(levels_config, game_config_3d, localization)"]
        ASSETS["www/assets/sprites/*.png\n(24 Robot, Pilot, UI & Shop Sprites)"]
    end

    subgraph Build_Audit["Distribution & Verification"]
        SYNC["sync_distribution_targets.js\n(SHA-256 Bit-Perfect Sync)"]
        REA["test_rea_audit.js\n(62-Check Compliance & Architecture Suite)"]
    end

    HTML --> CSS
    HTML --> JS
    JS --> JSON
    JS --> ASSETS
    SYNC --> Web_Bundle
    SYNC --> AND
    SYNC --> IOS
    REA --> Web_Bundle
    REA --> Native_Containers
```

---

## 2. Actual Rendering Engine Analysis

The project does **not** use an external heavy WebGL dependency (such as Three.js or Babylon.js). Instead, it uses a **zero-dependency, 60 FPS Custom 2.5D/3D Perspective Canvas 2D Engine** inside [www/js/app.js](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/js/app.js) combined with hardware-accelerated **DOM/CSS3 UI Overlays**.

### 2.1. Coordinate Space & Perspective Projection
- **Logical Canvas Resolution:** `960 × 470` logical units (scaled dynamically to physical `#arena-canvas` dimensions `1280 × 620` via `ctx.scale(scaleX, scaleY)`).
- **Logical Ring Boundaries:**
  - Horizontal (`wx`): `110` (Left Turnbuckle) to `850` (Right Turnbuckle), with center duel divider at `wx = 480`.
  - Depth (`wy`): `225` (Back/Top Rope) to `370` (Front/Bottom Rope), with center ring at `wy = 298`.
- **Camera Projection Function (`transformRingPointForCamera(wx, wy)`):**
  - Converts logical ring coordinates `(wx, wy)` into screen coordinates `(sx, sy, scale)` using normalized depth `ny = (wy - 298) / 72` (`-1` back rope to `+1` front rope):
    1. `GTA_TPS` (Default 3D Ring Perspective): `perspScale = 0.94 + ny * 0.22`, wide foreground, deep background.
    2. `BROADCAST` (FIFA/PES Stadium TV): High-angle overview (`perspScale = 0.85 + ny * 0.14`).
    3. `FIGHT_SIDE` (Classic Side Ring): Minimal foreshortening (`perspScale = 0.96 + ny * 0.14`).
    4. `FPS_COCKPIT` (First-Person Helmet Visor): Dedicated 3D Z-depth corridor projection (`renderFirstPersonHelmet3DArena` + `projectWorldToFPS(wx, wy, heightOffset)`).

### 2.2. 2.5D + 3D Hybrid Drawing Pipeline (`renderArenaCanvas`)
1. **Stadium Sky & 3-Tier Curved Amphitheater (`draw3DTekkenBattleRing`):** Renders radial/linear gradients, curved stadium balconies, and 84 emotional spectators (`stadiumSpectators`) reacting to `crowdMood` (`SUPPORT`, `ANGRY`, `SULKING`, `SAD`).
2. **4D Volumetric Spotlights & Golden Ring Bell:** Animated sweeping spotlight cones and a vibrating top-center bell with expanding soundwave rings.
3. **3D Perspective Ring Apron, Hex Grid Floor & 4-Sided Laser Ropes:** Trapezoidal perspective floor with blue/red territory zones, dashed yellow center line, 4 cylindrical corner posts, and double-layered neon laser ropes.
4. **In-Ring Stat Buff Gyroscope Orbs (`drawRingCoversAndStatNodes`):** Bobbing 3D spheres (`+%25 GÜÇ KÜRESİ`, `+%25 HIZ KÜRESİ`).
5. **Depth-Sorted 3D Mecha Fighters (`drawIronMechaFighter`):** Procedural 3D extruded prism legs (`draw3DPrismBlock`), spherical-shaded chassis torso, rotating 10-tooth golden belly cannon core, helmet visor, and tactical stance shields (`guard`, `armor`, `dodge` thruster plumes).
6. **Full-Sized 3D Referee Mecha Robot (`drawRefereeBot`):** Black-and-white vertical striped 3D Mecha-Robot appearing at `(480, 294)` on Round Start (`CALL` / `HANDSHAKE`), Pause (`PAUSE` T-sign), and Round Conclusion (`WIN_PLAYER` / `WIN_RIVAL`).
7. **Projectiles & VFX:** `draw3DGlassMarble`, `flameTrailParticles`, `explosionParticles`, `drawComicBangStarburst`, and `floatingPopups`.

---

## 3. State Management & Persistence

- **Storage Key:** `localStorage.getItem('YILDIZ_BILYELER_TEKKEN_V40')`
- **State Schema (`gameState`):**
  - `language`: `'tr' | 'en'`
  - `audioMuted`: `boolean`
  - `coins`: `number` (default `2450`)
  - `gems`: `number` (default `120`)
  - `selectedHeroId`: `'hero_blue' | 'hero_red' | 'hero_prisma'`
  - `selectedMarbleType`: `'heavy_steel' | 'fast_wind' | 'curve_star'`
  - `unlockedTours`: `1..10` (default `2`)
  - `completedTours`: `{ [chapterId]: { stars: 3 } }`
  - `heroLevels`: Per-hero `{ level, speed, power, balance, bonusHp, bonusDmg, unlocked }`
  - `ownedParts`: `{ part_fast_launcher, part_balance_legs, marble_star_pack, marble_rainbow_pack }`
  - `noAdsActive`: `boolean`

---

## 4. Public Global API & Event Bindings

The HTML UI communicates with `app.js` through `window.*` functions and `window.StarMarblesApp`:
- **Hub & Navigation:** `openStoryComicModal`, `closeStoryComicModal`, `narrateStoryAloud`, `toggleLanguage`, `toggleAudioMute`, `requestDailyBonusCoins`, `openDailyGiftModal`, `closeDailyGiftModal`, `claimDailyGiftReward`.
- **Heroes & Store:** `selectHero(id)`, `upgradeHero(id)`, `showHeroStorySpotlight(id)`, `buyShopItem(key, cost)`, `selectVictoryPerk(perkKey)`.
- **Parental Gate:** `openParentalProtectedAction(key, cb)`, `verifyParentalGateAnswer()`, `closeParentalGate()`, `ParentalGateManager`.
- **Arena & Combat:** `startTournamentChapter(id)`, `exitArenaToHub()`, `setArenaCameraMode(mode)`, `toggleRefereePause()`, `openDuelRulesModal()`, `closeDuelRulesModal()`, `startHeroMove(dx, dy)`, `stopHeroMove()`, `nudgeMechaPosition(dx, dy)`, `activateTacticalStance(type)`, `toggleCoverHide()`, `selectMarbleType(id)`, `launchStarMarble(isSuper)`, `triggerSuperShot()`, `triggerCrowdCheerWave()`, `claimDoubleVictoryCoins()`, `advanceToNextTourFromVictory()`.
- **Mobile Lifecycle:** `onMobileAppPause()`, `onMobileAppResume()`, `handleAndroidBackButton()`.
