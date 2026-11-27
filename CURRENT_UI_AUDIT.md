# CURRENT UI/UX AUDIT — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Audit Phase:** PHASE 0 – PROJECT DISCOVERY  
> **Target Audience:** Children aged 5–15  
> **Art Direction Goal:** Colorful, friendly, futuristic toy robot universe (2.5D + 3D Hybrid)

---

## 1. Overview of Existing UI Implementation

The game currently renders as a **Landscape Single-Page Application (SPA)** divided into two primary top-level viewports and five modal overlays:
1. **Main Hub (`#app-shell`):** A persistent 3-column dashboard combining Character Selection + Workshop Upgrades (Left), Tournament Progression Map (Center), and Toy Store + Parental Gate (Right).
2. **Battle Ring Screen (`#arena-screen`):** A full-viewport overlay (`z-index: 80`) containing a top fighter HUD bar (`.arena-hud-top`), a central stage wrapper (`.arena-stage-wrap`) housing the 1280×620 `#arena-canvas` and floating camera/referee toolbar (`.floating-camera-dock`), and a bottom control overlay (`.arena-controls-bottom`).

---

## 2. Screen-by-Screen UI/UX Audit

### 2.1. Top Navigation Header (`.top-header-bar`)
- **Current Structure:**
  - **Left Group:** `⬅ Hikaye` (Story Comic trigger), `Çekirdek Atıcılar` title, `🌐 TR/EN` language toggle, `🔊/🔇` audio mute toggle.
  - **Right Group:** Gold Coins counter (`#hud-coins` + `+` daily bonus button), Crystal Gems counter (`#hud-gems` + `+` parental-gated gem button), `🎁 HEDİYELER` (Daily Gift modal trigger).
- **Strengths:** Instant access to language, sound, currencies, and daily rewards without leaving the hub.
- **UX Pain Points for Ages 5–15:**
  - The red `⬅ Hikaye` button uses a back-arrow icon (`⬅`), which children often mistake for an "Exit Game" or "Back" button rather than a Story Comic button.
  - No dedicated **Settings (⚙️)** button exists; sound and language are loose pills next to the title.
  - The game title says `"Çekirdek Atıcılar"` instead of the flagship brand identity **`"YILDIZ BİLYELER: BÜYÜK TURNUVA"`**.

### 2.2. Left Column: Character Selection & Robot Workshop (`.heroes-panel`)
- **Current Structure:**
  - Displays 2 primary hero cards (`Mavi Fırtına` and `Ateş Yumruk`) with 3D card illustrations (`hero_card_blue.png`, `hero_card_red.png`) and a `📖 Hikayesi` button.
  - Displays a bottom `.hero-upgrade-control-box` that combines the locked/unlocked 3rd hero (`Prizma`) silhouette with 6-segment `Hız` (Speed) and `Güç` (Power) bars and two `YÜKSELT (★ 500)` buttons.
- **UX Pain Points:**
  - **Conflated Mental Model:** The bottom box mixes *Hero 3 (Prizma) selection* on the left with the *active hero's Hız/Güç stat bars* and *two identical-looking Upgrade buttons* on the right (one upgrades the active hero, the second upgrades `hero_prisma`). For a 6–10 year old child, it is visually ambiguous which button upgrades which robot.
  - **Missing Dedicated Robot Workshop Feel:** Upgrades and equipped parts (`part_fast_launcher`, `part_balance_legs`) are not visually reflected as equipped badges on the robot card.

### 2.3. Center Column: Tournament Map (`.tournaments-panel`)
- **Current Structure:**
  - Vertical scrolling list (`#tournaments-road-container`) of 10 chapter islands (`.tour-stage-island`), showing chapter icon, `3 RAUND` badge, title, rival boss name & HP, unlocked item text, story description, and action button (`🥊 Oyna`, `✔ TAMAMLANDI`, or `🔒 +Coins`).
- **UX Pain Points:**
  - **Information Density:** Each island card packs 4 lines of dense text (chapter title, round range, rival boss HP, unlocked item, and a 2-line paragraph story). Younger players (ages 5–8) scan icons and visual progress bars much faster than dense text blocks.
  - **Scrolling & Progression Direction:** All 10 cards look like flat horizontal strips stacked vertically rather than a connected toy-world tournament bracket or winding stadium road with clear chapter milestones (e.g., Chapter 5 Prisma Unlock Milestone, Chapter 10 Grand Finale Trophy).

### 2.4. Right Column: Toy Store & Parental Gate (`.toy-shop-panel`)
- **Current Structure:**
  - Pink/Gold/Purple striped awning header (`MAĞAZA`), 2x2 grids for `ÖZEL PARÇALAR` (`shop_flame_nozzle.png`, `shop_armored_boot.png`) and `BİLYE PAKETLERİ` (`shop_marble_pouch1.png`, `shop_marble_pouch2.png`), bottom `Altın Sandık veya REKLAMSIZ` banner, and floating bottom-right round red `EBEVEYN KAPISI` button.
- **UX Pain Points:**
  - **Missing Price & Label Clarity on Top Row:** The first two shop cards (`#shop-card-fast-launcher` and `#shop-card-balance-legs`) only render an `<img>` tag without a visible price button (`★ 150`), item title, or owned-level badge (`Sv. 1`), whereas the bottom two marble cards have `★ 500` buttons.
  - **Overlap Risk:** The absolute-positioned `.btn-parental-circle` (`right: -4px; bottom: -4px`) overlaps the right side of the `Altın Sandık veya REKLAMSIZ` banner on compact mobile screens.

### 2.5. Battle HUD & Ring Interface (`#arena-screen`)
- **Current Structure:**
  - **Top HUD (`.arena-hud-top`):** Left Player fighter box (Avatar, Name, Round Pips, HP Bar, 3 mini stat pills: Güç, Hız, Taraftar Mood), Center Scoreboard (`BÖLÜM X • RAUND Y/3`, Score `0 - 0`, Timer `45sn`, Turn Indicator), Right Rival box (Round Pips, Rival Name, HP Bar, Rival Role Pill, Avatar, `✖` exit button).
  - **Top Stage Overlays:** `.floating-camera-dock` (6 buttons: `📘 NASIL OYNANIR?`, `🏁 HAKEM MOLASI`, `🎮 3D RİNG`, `🥽 KASKTAN İZLE`, `🏟️ FIFA TV`, `🥊 YAN RİNG`) + `#onboarding-step-banner` directly beneath it at `top: 42px`.
  - **Bottom Controls (`.arena-controls-bottom`):** Left virtual D-Pad (96×96px) + `💨 ZIPLA / KAÇ` + `🛡️ SAVUNMA`; Center 5-cell skewed energy bar; Right 3 marble buttons (`Ağır`, `Hızlı`, `Falso`) + circular `ÖZEL VURUŞ` button.
- **UX Pain Points:**
  - **Top-of-Canvas Occlusion:** Having `.arena-hud-top` (68px), `.floating-camera-dock` (at `top: 6px` inside stage), and `#onboarding-step-banner` (at `top: 42px` inside stage) stacks three horizontal bars at the top of the screen, partially covering the stadium crowd, hanging golden bell, and referee speech bubble on 16:9 / 20:9 phones.
  - **Pause Menu Absence:** Clicking `🏁 HAKEM MOLASI (DURAKLAT)` pauses physics and brings out the 3D Referee Robot, but there is no clean **Pause Menu Card** offering quick actions like *Devam Et (Resume)*, *Raundu Yeniden Başlat (Restart)*, *Ses Ayarı (Sound)*, *Kamera Seçimi*, or *Ana Menüye Dön (Exit to Hub)*.
  - **Defeat / Round Loss Flow:** When a match ends, `completeArenaVictory()` is always called (even after Round 3 if rival wins 2 rounds, per line 2067). There is no distinct, encouraging **Defeat / Try Again Screen** with a "Tekrar Dene (Retry)" or "Atölyede Güçlen (Upgrade Robot)" CTA.

---

## 3. Summary of Key UI/UX Opportunities for Phase 1–3

| Area | Current State | Target UI/UX Improvement (No Gameplay Change) |
| :--- | :--- | :--- |
| **Color & Typography** | Ad-hoc hex values (`#29B6F6`, `#1565C0`, `#0F172A`) scattered across inline styles and CSS. | Unified Design Token system using the exact 12-color palette (`#159FE8`, `#FF573D`, `#FFD43B`, `#63D957`, `#A96BEB`, `#24D4CF`, `#FF9C38`, `#F5F7FF`, `#11233D`, `#203D60`, `#EAF5FF`, `#FFC857`). |
| **Inline Styles Cleanup** | Over 65 inline `style="..."` attributes in `index.html` and template strings in `app.js`. | Clean, reusable component classes (`.ui-card`, `.ui-btn-primary`, `.ui-badge`, `.ui-stat-meter`, `.ui-modal`) while preserving every existing DOM `id`. |
| **Store Cards** | Top 2 part cards lack visible price buttons and owned counters. | Add clear title badges, owned level pills,stat bonus badges (`+10 Hasar`, `+25 Zırh`), and `★ 150` buy buttons to all store cards. |
| **Workshop & Heroes** | Prizma unlock box and active hero upgrade bars are cramped together. | Clear separation between the 3 Hero Selection Cards and a dedicated **Robot Atölyesi (Workshop Upgrade Drawer/Panel)** showing active hero stats, equipped parts, and a single unambiguous Upgrade CTA. |
| **Battle HUD & Ring UI** | Top floating camera bar + onboarding banner crowd the top of the ring canvas. | Ergonomic, camera-independent perimeter HUD: compact collapsible camera pill, unobstructed center referee presentation zone, chunkier kid-friendly Defense & Marble action buttons, and dedicated Pause / Victory / Defeat / Settings modals. |
