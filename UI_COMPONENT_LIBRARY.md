# UI COMPONENT LIBRARY — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Phase:** PHASE 1 – DESIGN SYSTEM  
> **Scope:** Reusable DOM/CSS3 Components compatible with existing `www/index.html` and `www/js/app.js` hooks

---

## 1. Button Components (`.yb-btn`)

All buttons share a tactile 3D toy press mechanic:
- **Default State:** 3px `#11233D` border, `0 4px 0` bottom extrusion shadow, top specular highlight (`inset 0 2px 0 rgba(245,247,255,0.55)`).
- **Hover / Focus State:** `filter: brightness(1.06)`, subtle scale `1.02`.
- **Active (Pressed) State:** `transform: translateY(3px)`, bottom shadow reduced to `0 1px 0 #11233D`.
- **Disabled / Locked State:** Background `#203D60`, border `#11233D`, opacity `0.75`, lock icon `🔒`.

### Variants:
1. **Primary Action Green (`.yb-btn-green` / `.btn-play-tour.active-pulse`):**
   - Gradient: `linear-gradient(180deg, #63D957 0%, #3CB330 100%)`
   - Bottom Lip: `0 4px 0 #288A1E`
   - Used for: Active Tournament `🥊 OYNA`, Hero `⬆️ YÜKSELT`, Modal `Başla! 🔔`.
2. **Gold Coin Purchase (`.yb-btn-gold` / `.btn-buy-gold`):**
   - Gradient: `linear-gradient(180deg, #FFD43B 0%, #FFC857 50%, #FF9C38 100%)`
   - Text Color: `#11233D` (High-contrast dark navy on gold)
   - Bottom Lip: `0 3px 0 #B85900`
   - Used for: Store price buttons (`★ 150`, `★ 500`), Daily Gift button (`🎁 HEDİYELER`), `🎬 2x Altın Kazan`.
3. **Aero Blue Utility Pill (`.yb-btn-blue` / `.btn-blue-pill`):**
   - Gradient: `linear-gradient(180deg, #24D4CF 0%, #159FE8 100%)`
   - Bottom Lip: `0 3px 0 #0B5E8F`
   - Used for: Language (`🌐 TR`), Audio (`🔊`), Settings (`⚙️`), Defense Guard (`🛡️ SAVUNMA`).
4. **Coral Red Alert / Close Pill (`.yb-btn-red` / `.btn-red-pill`):**
   - Gradient: `linear-gradient(180deg, #FF573D 0%, #D9321A 100%)`
   - Bottom Lip: `0 3px 0 #A82310`
   - Used for: Modal Close (`✖`), Arena Exit (`✖`), Parental Gate badge.

---

## 2. Card Components

### 2.1. Hero Mecha Card (`.mecha-hero-card`)
- **Structure:**
  - Corner Emblem Badge (`.mecha-badge-corner`): `30×30px` gold circle (`⭐`, `🔥`, `💎`) + Level Badge (`Sv. 1`).
  - Visual Stage (`.mecha-card-top`): `96px` tall framed 3D artwork (`hero_card_blue.png`, `hero_card_red.png`, `hero_card_prisma.png`) with subtle inner glow.
  - Footer Bar (`.mecha-card-footer`): Hero Name + `📖 Hikaye` pill + Equipped Parts mini-icons (`🔥`, `🦿`).
- **Selection State (`.selected`):** `4px solid #FFD43B` outer ring + glowing `#63D957` "✔ SEÇİLİ" pill badge.

### 2.2. Robot Workshop Upgrade Panel (`.hero-upgrade-control-box`)
- **Structure:**
  - Displays the currently selected robot's **3 core stats** with 6-segment LED meters:
    - `⚡ Hız (Speed)` -> Cyan Plasma (`#24D4CF`) segments.
    - `💥 Güç (Power)` -> Flame Orange (`#FF9C38`) segments.
    - `🛡️ Zırh (HP/Armor)` -> Play Green (`#63D957`) segments.
  - Clear single primary CTA: `⬆️ SEÇİLİ ROBOTU YÜKSELT (★ 500)` + secondary Prizma Unlock/Select card.

### 2.3. Tournament Arena Island Card (`.tour-stage-island`)
- **3 States:**
  1. **Completed (`.completed-tour`):** Ice Blue surface (`#EAF5FF`), 3 gold stars (`⭐⭐⭐`), `✔ TAMAMLANDI` green badge, and replay `Oyna` button.
  2. **Active Current Chapter (`.active-tour`):** Highlighted with `#FFD43B` border glow, chapter ring preview box (`86×64px`), Boss VS badge (`🤖 Rakip: MK-2 • 135 HP`), Unlock reward pill (`🎁 Zırhlı Ayak`), and pulsing green `🥊 OYNA` CTA.
  3. **Locked Future Chapter (`.locked-tour`):** Muted Slate Navy (`#203D60`), lock badge (`🔒 +250 ★`), clear preview of what unlocks at that chapter.

### 2.4. Toy Store Item Card (`.shop-item-card`)
- **Structure:**
  - Top Owned Level Badge (`Sv. 1`) + Stat Bonus Tag (`+10💥` or `+25🛡️`).
  - Center 3D Product Sprite (`shop_flame_nozzle.png`, `shop_armored_boot.png`, `shop_marble_pouch1.png`, `shop_marble_pouch2.png`).
  - Item Title (`Ateş Namlusu`, `Zırhlı Ayak`, `Alev Küresi`, `Prizma Küre`).
  - Bottom tactile Gold Purchase Button (`★ 150` / `★ 500`).

---

## 3. Battle HUD & Ring UI Components

1. **Fighter Status Pod (`.hud-fighter-box`):**
   - Framed `48×48px` Pilot Avatar (`pilot_blue_avatar.png` / `pilot_red_avatar.png`) with colored team border (`#24D4CF` vs `#FF573D`).
   - Fighter Name + Best-of-3 Round Pips (`🟢⚪`).
   - Chunky `20px` tall bevelled HP Bar (`.sp-bar-shell`) with animated fill (`#63D957` player / `#FF573D` rival) and crisp centered text (`HP 140 / 140`).
   - Live Stat & Crowd Emotion Strip (`💥 Güç: %100`, `⚡ Hız: %100`, `😄 Taraftar: Destek!`).
2. **Center Broadcast Scoreboard (`.hud-scoreboard-center`):**
   - Trapezoid TV broadcast header displaying `BÖLÜM 1 • RAUND 1/3`, Big Score `(0 - 0)`, Countdown Timer `⏱ 45sn`, and Turn Banner (`🎯 SIRA SENDE!` / `🏁 HAKEM MOLASI`).
3. **Tactical Marble Deck (`.tactical-marbles-deck`):**
   - 3 ergonomic vertical cards using actual 3D sphere sprites (`btn_heavy_3d.png`, `btn_fast_3d.png`, `btn_curve_3d.png`), top-right energy cost badge (`2⚡`, `1⚡`), and bottom live damage badge (`Ağır -45`, `Hızlı -30`, `Falso -35`).
4. **Flaming Super Shot Orb (`.btn-super-shot`):**
   - `88×88px` circular reactor button with radial charge ring (`0% -> 100%`) and `btn_super_3d.png` emblem when ready.
