# UI/UX SCREEN SPECIFICATION (10 SCREENS) — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Phase:** PHASE 2 – UI/UX REDESIGN  
> **Coverage:** All 10 Required Screens & Modals with Component Hierarchy, Tokens, Interaction States, and Responsive Layout

---

## Screen 1: Main Menu / 3-Column Hub (`#app-shell`)
- **Purpose:** Central command center where players ages 5–15 view their currencies, switch/upgrade heroes, pick a tournament arena, or buy toy parts in one zero-loading view.
- **Component Hierarchy:**
  - `header.top-header-bar`
    - `.header-left`: `#btn-open-story` (`📖 Hikaye`), `h1#header-main-title` (`YILDIZ BİLYELER`), `#btn-lang-toggle` (`🌐 TR`), `#btn-sound-toggle` (`🔊`), `#btn-open-settings` (`⚙️`).
    - `.header-right`: `.currency-pill` (`#hud-coins` + `+`), `.currency-pill` (`#hud-gems` + `+`), `#btn-daily-gifts` (`🎁 HEDİYELER`).
  - `main.hub-grid` (`Left: .heroes-panel` | `Center: .tournaments-panel` | `Right: .shop-outer-col`).
- **Colors & Typography:** Sky Hub Radial Gradient (`#24D4CF -> #159FE8 -> #11233D`), `--yb-text-h1` headers.

---

## Screen 2: Character Selection (`.heroes-panel` Upper Deck)
- **Purpose:** Select between the 3 iconic Iron-Mecha heroes (`Mavi Fırtına - Can`, `Ateş Yumruk - Efe`, `Prizma - Kuantum`).
- **Component Hierarchy:**
  - `h2.panel-header-title` (`KAHRAMANLAR`)
  - `#heroes-list-container`
    - `#card-hero_blue.mecha-hero-card.blue-theme` (Uses `hero_card_blue.png`)
    - `#card-hero_red.mecha-hero-card.red-theme` (Uses `hero_card_red.png`)
    - `#card-hero_prisma.mecha-hero-card.purple-theme` (Uses `hero_card_prisma.png` when unlocked, or Mystery Silhouette + Lock badge before Chapter 5).
- **Interaction States:** Selected card displays `#FFD43B` 4px outline, `#63D957` "✔ SEÇİLİ" badge, and plays `playCartoonSfx('upgrade')`.

---

## Screen 3: Tournament Progression Screen (`.tournaments-panel`)
- **Purpose:** Display the 10 themed 3-round tournament chapters (30 total rounds) from Playroom Table to Digital Finals.
- **Component Hierarchy:**
  - `h2.panel-header-title` (`TURNUVALAR • 10 BÖLÜM`)
  - `.map-scroll-viewport > #tournaments-road-container`
    - 10 × `.tour-stage-island` (`#tour-island-1` .. `#tour-island-10`)
      - Left `.island-visual` (Themed ring color preview + Chapter Icon + `3 RAUND` pill)
      - Center `.island-meta` (Chapter Title, Boss VS Pill `🤖 Rakip + HP`, Reward Pill `🎁 Açılan Parça`)
      - Right CTA (`#btn-play-tour-{id}` pulsing green `#63D957` button or Completed/Locked badge).

---

## Screen 4: Toy Store (`.toy-shop-panel`)
- **Purpose:** Spend earned tournament gold coins (`★`) on special robot parts and glowing marble packs, with Parental Gate protection on real-money/no-ads bundles.
- **Component Hierarchy:**
  - `.shop-awning-roof` (`MAĞAZA` striped toy awning in `#FF573D`, `#FFD43B`, `#A96BEB`)
  - `.shop-body`
    - Section 1 (`ÖZEL PARÇALAR`): `#shop-card-fast-launcher` (`Ateş Namlusu +10💥`, `★ 150`) & `#shop-card-balance-legs` (`Zırhlı Ayak +25🛡️`, `★ 150`).
    - Section 2 (`BİLYE PAKETLERİ`): `#shop-card-marble-star` (`Alev Küresi`, `★ 500`) & `#shop-card-marble-rainbow` (`Prizma Küre`, `★ 500`).
    - Bottom Banner: `#btn-treasure-noads` (`Altın Sandık veya REKLAMSIZ`) + non-overlapping docked `#btn-parental-gate-main` (`🔒 EBEVEYN KAPISI`).

---

## Screen 5: Robot Workshop (`.hero-upgrade-control-box` & Workshop Modal/Drawer)
- **Purpose:** Inspect the active robot's 6-segment `Hız` (Speed), `Güç` (Power), and `Zırh` (Armor HP) bars, view equipped parts, and upgrade the robot with gold coins (`★ 500`).
- **Component Hierarchy:**
  - Active Robot Mini Header (`Seçili Robot: Mavi Fırtına • Sv. 1`)
  - 6-Segment Stat Meters (`Hız` in `#24D4CF`, `Güç` in `#FF9C38`)
  - Equipped Part Slots (`🔥 Ateş Namlusu`, `🦿 Zırhlı Ayak`)
  - Primary Upgrade Button (`⬆️ ROBOTU YÜKSELT • ★ 500`).

---

## Screen 6: Battle HUD & Ring Interface (`#arena-screen`)
- **Purpose:** Camera-independent 1v1 combat HUD surrounding the 2.5D/3D perspective ring canvas (`#arena-canvas`).
- **Component Hierarchy:**
  - `.arena-hud-top`: Left Player Fighter Pod + Center Scoreboard/Timer/Turn Indicator + Right Rival Boss Pod.
  - `.floating-camera-dock`: Compact top bar with `📘 KURALLAR`, `🏁 HAKEM MOLASI`, and 4 camera buttons (`🎮 3D RİNG`, `🥽 KASK (FPS)`, `🏟️ FIFA TV`, `🥊 YAN RİNG`).
  - `#arena-canvas`: 3D Ring, 84 Emotional Spectators (`SUPPORT`, `ANGRY`, `SULKING`, `SAD`), Full-Sized 3D Referee Mecha Robot, and 2 Duelist Robots.
  - `.arena-controls-bottom`: Left 4-way D-Pad + `💨 ZIPLA / KAÇ` + `🛡️ SAVUNMA`; Center 5-cell Energy Magazine (`⚡`); Right 3 Direct Belly-Core Marble Cards (`Ağır -45`, `Hızlı -30`, `Falso -35`) + Circular `ÖZEL VURUŞ (-95 HP)`.

---

## Screen 7: Referee Pause Menu (`#modal-referee-pause` / `window.toggleRefereePause()`)
- **Purpose:** When the player clicks `🏁 HAKEM MOLASI (DURAKLAT)`, the 3D Striped Referee Robot steps into the center of the ring making a "T" time-out gesture while a clean, translucent Pause Overlay bar/card offers:
  - `▶️ DEVAM ET (Zili Çal)`
  - `🔄 RAUNDU YENİDEN BAŞLAT`
  - `📘 NASIL OYNANIR? (Hasar Tablosu)`
  - `🔊 SES AÇ / KAPAT`
  - `🏠 TURNUVA HARİTASINA DÖN`

---

## Screen 8: Victory Screen (`#modal-victory`)
- **Purpose:** Celebrates winning a 3-round chapter with 3 Gold Stars (`⭐⭐⭐`), match statistics (`Kazanılan Raund`, `Toplam Hasar`, `Başarılı Koruma/Kaçma`, `Turnuva Puanı`), 3 permanent Iron-Mecha Perk choices (`🔥 Plazma Namlu +15 Hasar`, `🛡️ Titanyum Zırh +35 HP`, `💨 Turbo Jet +%25 Şarj`), `🎬 2x Altın Kazan`, and `Sonraki Bölüme Geç ➡`.

---

## Screen 9: Defeat / Try Again Screen (Friendly Encouragement State in `#modal-victory` / `#modal-defeat`)
- **Purpose:** Kid-friendly, positive encouragement when the rival Autobot wins 2 rounds in the final decider (`"😢 РАUND KAYBEDİLDİ AMA PES ETME!"`), offering a consolation coin bonus (`+50 ★ Antrenman Ödülü`), a direct `🔄 TEKRAR DENE (Rövanş)` button, and an `🛠️ ATÖLYEDE GÜÇLEN` button to return to the Hub Workshop.

---

## Screen 10: Settings & Parental Gate (`#modal-settings` & `#modal-parental-gate`)
- **Purpose:** Consolidates Audio Mute (`🔊/🔇`), Voice Narrator test (`🗣️ Masalsı Anlatıcı`), Language selection (`🇹🇷 Türkçe` / `🇬🇧 English`), Camera default preference, and COPPA/Apple Kids Category `🔒 Ebeveyn Kapısı` math verification (`7 x 6 = ?`).
