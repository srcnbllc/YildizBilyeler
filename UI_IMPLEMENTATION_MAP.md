# UI IMPLEMENTATION MAP — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Deliverable:** `UI_IMPLEMENTATION_MAP.md` (Phase 1–3 Design-to-Code Mapping)  
> **Purpose:** Maps every visual specification from the 2D/2.5D UI Layer and 3D World Layer directly to the actual DOM IDs, CSS classes, and JavaScript functions in `www/index.html`, `www/css/style.css`, and `www/js/app.js`.

---

## 1. Architecture Layer Mapping

| Architectural Layer | Target Component | HTML / DOM Selector (`www/index.html`) | CSS Class / Token (`www/css/style.css`) | JS Controller / Renderer (`www/js/app.js`) |
| :--- | :--- | :--- | :--- | :--- |
| **2D/2.5D UI Layer (Priority 1)** | **Main Menu & Top Bar** | `#app-shell`, `header.top-header-bar`, `#hud-coins`, `#hud-gems`, `#btn-daily-gifts`, `#btn-open-settings` | `.top-header-bar`, `.currency-pill`, `.btn-gold-gifts`, `--yb-blue-primary`, `--yb-amber-coin` | `updateAllHubUI()`, `openDailyGiftModal()`, `openSettingsModal()`, `toggleLanguage()`, `toggleAudioMute()` |
| **2D/2.5D UI Layer (Priority 1)** | **Character Selection (3D Robot Cards)** | `section.heroes-panel`, `#heroes-list-container`, `#card-hero_blue`, `#card-hero_red`, `#card-hero_prisma` | `.mecha-hero-card.blue-theme`, `.red-theme`, `.purple-theme`, `.selected` | `renderHeroesPanel()`, `window.selectHero(heroId)`, `window.showHeroStorySpotlight(heroId)` |
| **2D/2.5D UI Layer (Priority 1)** | **Robot Workshop (3D Preview & Stats)** | `#robot-workshop-box` | `.hero-upgrade-control-box`, `.segmented-stat-row`, `.seg-cell.active-cyan`, `.active-orange`, `.active-green`, `.btn-upgrade-big` | `renderHeroesPanel()`, `window.upgradeHero(heroId)` |
| **2D/2.5D UI Layer (Priority 1)** | **Tournament Screen (10 Chapters)** | `section.tournaments-panel`, `#tournaments-road-container`, `#tour-island-1..10` | `.tournaments-panel`, `.tour-stage-island.active-tour`, `.locked-tour`, `.btn-play-tour.active-pulse` | `renderTournamentsMap()`, `window.startTournamentChapter(chapterId)` |
| **2D/2.5D UI Layer (Priority 1)** | **Toy Store & Parental Gate** | `section.toy-shop-panel`, `#shop-card-fast-launcher`, `#shop-card-balance-legs`, `#shop-card-marble-star`, `#shop-card-marble-rainbow`, `#btn-treasure-noads`, `#btn-parental-gate-main` | `.shop-awning-roof`, `.shop-item-card`, `.shop-bonus-badge`, `.btn-buy-gold`, `.shop-footer-dock`, `.btn-parental-circle` | `window.buyShopItem(itemKey, cost)`, `window.openParentalProtectedAction(key)`, `ParentalGateManager` |
| **2D/2.5D UI Layer (Priority 2 - Ring UI)** | **Clean Ring Top HUD (HP, Round, Score, Status)** | `.arena-hud-top`, `#player-balance-bar`, `#arena-score-text`, `#arena-round-badge`, `#arena-turn-indicator`, `#rival-balance-bar` | `.hud-fighter-box`, `.sp-bar-shell`, `.sp-bar-fill`, `.hud-scoreboard-center`, `--yb-green-play`, `--yb-red-coral` | `updateArenaHudUI()` |
| **2D/2.5D UI Layer (Priority 2 - Ring UI)** | **Fixed Bottom Ring Controls (Hedefle, Savun, Bilye Gücü, Özel Vuruş)** | `.arena-controls-bottom`, `.virtual-dpad-ring`, `#btn-stance-dodge`, `#btn-stance-guard`, `#energy-magazine-bar`, `#btn-marble-heavy_steel`, `#btn-marble-fast_wind`, `#btn-marble-curve_star`, `#btn-super-shot` | `.virtual-dpad-ring`, `.energy-magazine-bar`, `.marble-type-btn`, `.btn-super-shot.ready` | `startHeroMove()`, `activateTacticalStance()`, `updateEnergyMagazineUI()`, `selectMarbleType()`, `launchStarMarble()`, `triggerSuperShot()` |
| **2D/2.5D UI Layer (Priority 1)** | **Result & Pause Screens (Zafer, Teşvik Edici Yenilgi, Mola)** | `#modal-victory`, `#modal-defeat`, `#referee-pause-menu-bar` | `.modal-backdrop`, `.modal-card` | `completeArenaVictory()`, `showFriendlyArenaDefeat()`, `retryCurrentChapterFromDefeat()`, `toggleRefereePause()` |
| **3D World Layer (Priority 2)** | **Perspective Ring, 3D Mecha Robots, 3D Referee, Emotional Fans & Marbles** | `canvas#arena-canvas` (`1280×620` physical / `960×470` logical) | `#arena-canvas` | `renderArenaCanvas()`, `transformRingPointForCamera()`, `draw3DTekkenBattleRing()`, `drawIronMechaFighter()`, `drawRefereeBot()`, `draw3DGlassMarble()` |

---

## 2. Decluttered Ring UI Layout Mapping (Phase 2 Ring Screen Diagram Match)

Per your Phase 2 Ring UI diagram:

```text
+-----------------------------------------------------------------------+
| [MAVİ FIRTINA HP]          1 - 0  (Round 1 / 3)           [RAKİP HP]  |
|                     [ ⚖️ HAKEM MAÇI BAŞLATIYOR ]                      |
+-----------------------------------------------------------------------+
|                                                                       |
|                            3D PERSPECTIVE RING                        |
|                                                                       |
|             🤖 (Mavi Takım)        ⚖️ (3D Hakem)       🤖 (Kırmızı)   |
|                                                                       |
+-----------------------------------------------------------------------+
| [🕹️ HEDEFLE] [🛡️ SAVUN]     [⚡ BİLYE GÜCÜ]    [3 BİLYE] [💥 ÖZEL VURUŞ] |
+-----------------------------------------------------------------------+
```

1. **Top Menu & Camera Clutter Removed from Ring Center:**
   - The 6-button floating camera bar that previously sat across the top-center of `#arena-canvas` is compacted into a sleek, non-intrusive corner toggle pill so the **3D Ring, Emotional Spectators, Golden Bell, and Center 3D Referee Robot** have zero visual clutter over them.
   - The match status banner (`HAKEM MAÇI BAŞLATIYOR` / `SIRA SENDE: HEDEFLE VE VUR` / `RAKİP SALDIRIYOR: SAVUN!`) is integrated cleanly into the fixed top scoreboard HUD (`#arena-turn-indicator`).
2. **Essential Combat Controls Only in Fixed Bottom UI Layer:**
   - **Left:** `🕹️ HEDEFLE` (4-Way Movement D-Pad) + `💨 KAÇ` & `🛡️ SAVUN` buttons.
   - **Center:** `⚡ BİLYE GÜCÜ` (5-Cell Belly Core Energy Bar).
   - **Right:** 3 Direct Belly-Core Marble Cards (`Ağır`, `Hızlı`, `Falso`) + `💥 ÖZEL VURUŞ`.
