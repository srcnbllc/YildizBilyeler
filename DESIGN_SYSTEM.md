# DESIGN SYSTEM — YILDIZ BİLYELER: BÜYÜK TURNUVA (TOY-MECHA UI v5.0)

> **Phase:** PHASE 1 – DESIGN SYSTEM  
> **Target Audience:** Children aged 5–15  
> **Art Direction:** Colorful, friendly, tactile 3D toy robot universe (Brawl Stars / Clash Royale / Nintendo Switch Toy-Con tactile clarity)  
> **Technology:** Pure CSS3 Custom Properties (`:root`) + HTML5 DOM + 2.5D/3D Canvas Hybrid (Zero external framework overhead)

---

## 1. Design Philosophy & Principles

1. **Chunky Toy Tactility (3D Extruded Surfaces):** Every interactive element looks like a physical molded toy button with a bright top specular highlight (`inset 0 3px 0 rgba(255,255,255,0.55)`), a bold dark navy outline (`3px solid #11233D`), and a solid bottom 3D extrusion lip (`0 5px 0 <shadow-token>`) that physically depresses (`translateY(3px)`) on touch.
2. **5-Second Kid Readability (Ages 5–15):**
   - Primary actions use **Icon + Short Verb + Numeric Badge** (`🥊 OYNA`, `⬆️ YÜKSELT ★500`, `🔥 HIZLI -30`).
   - Minimum touch target size is **`48px × 48px`** (up to `88px × 88px` for primary battle controls).
3. **Camera-Independent HUD Perimeter:** Battle UI lives strictly in the outer perimeter safe zones (Top 14% and Bottom 18%), leaving the central **68% Ring Stage** and the center **3D Referee Robot presentation zone** 100% unobstructed across all 4 camera angles (`GTA_TPS`, `FPS_COCKPIT`, `BROADCAST`, `FIGHT_SIDE`).

---

## 2. Master CSS Custom Properties (`:root` Tokens)

```css
:root {
  /* === 1. MANDATORY 12-COLOR CORE PALETTE === */
  --yb-blue-primary: #159FE8;      /* Aero Mecha Blue / Primary Brand & Hub Panels */
  --yb-red-coral: #FF573D;         /* Blaze Mecha Coral Red / Rival Accent & Danger CTA */
  --yb-yellow-star: #FFD43B;       /* Star Marble Gold / Highlights, Trophies, Active Borders */
  --yb-green-play: #63D957;        /* Victory & Play Action Green / HP Fill & Upgrade CTA */
  --yb-purple-prisma: #A96BEB;     /* Prisma Quantum Purple / Mystery Hero & Marble Packs */
  --yb-cyan-plasma: #24D4CF;       /* Arc Core Cyan / Energy Shields, Speed Bars & Telemetry */
  --yb-orange-flame: #FF9C38;      /* Flame Orb Orange / Super Charge, Power Bars & Fast Marble */
  --yb-white-cloud: #F5F7FF;       /* Cloud White / Primary Display Text & Card Speculars */
  --yb-navy-ink: #11233D;          /* Deep Toy Ink Navy / 3px Cartoon Outlines & HUD Backplates */
  --yb-navy-panel: #203D60;        /* Structural Slate Navy / Secondary Panels & Track Shells */
  --yb-ice-surface: #EAF5FF;       /* Soft Ice Blue / Card Inner Surfaces & High-Contrast Labels */
  --yb-amber-coin: #FFC857;        /* Warm Coin Amber / Gold Currency, Rewards & Store Cards */

  /* === 2. DERIVED 3D EXTRUSION SHADOW TOKENS === */
  --yb-blue-shadow: #0B5E8F;
  --yb-red-shadow: #A82310;
  --yb-yellow-shadow: #C88A00;
  --yb-green-shadow: #288A1E;
  --yb-purple-shadow: #5E2B96;
  --yb-cyan-shadow: #0E7C78;
  --yb-orange-shadow: #B85900;

  /* === 3. SURFACE GRADIENTS === */
  --yb-grad-sky-hub: radial-gradient(circle at 50% 18%, #24D4CF 0%, #159FE8 55%, #11233D 100%);
  --yb-grad-panel-blue: linear-gradient(180deg, #159FE8 0%, #203D60 100%);
  --yb-grad-panel-dark: linear-gradient(180deg, #203D60 0%, #11233D 100%);
  --yb-grad-btn-green: linear-gradient(180deg, #63D957 0%, #3CB330 100%);
  --yb-grad-btn-gold: linear-gradient(180deg, #FFD43B 0%, #FF9C38 100%);
  --yb-grad-btn-red: linear-gradient(180deg, #FF573D 0%, #D9321A 100%);
  --yb-grad-btn-purple: linear-gradient(180deg, #A96BEB 0%, #7C3AED 100%);
  --yb-grad-btn-cyan: linear-gradient(180deg, #24D4CF 0%, #159FE8 100%);

  /* === 4. BORDERS, RADII & 3D SHADOWS === */
  --yb-border-thick: 3.5px solid var(--yb-navy-ink);
  --yb-border-medium: 2.5px solid var(--yb-navy-ink);
  --yb-border-thin: 2px solid var(--yb-navy-ink);
  --yb-radius-xs: 8px;
  --yb-radius-sm: 12px;
  --yb-radius-md: 16px;
  --yb-radius-lg: 22px;
  --yb-radius-pill: 999px;

  --yb-shadow-card: 0 6px 0 var(--yb-navy-ink), inset 0 2.5px 0 rgba(245, 247, 255, 0.45);
  --yb-shadow-btn: 0 4px 0 var(--yb-navy-ink), inset 0 2px 0 rgba(245, 247, 255, 0.55);
  --yb-shadow-btn-active: 0 1px 0 var(--yb-navy-ink), inset 0 1px 0 rgba(245, 247, 255, 0.35);

  /* === 5. SPACING SCALE (4PX BASE GRID) === */
  --yb-space-1: 4px;
  --yb-space-2: 8px;
  --yb-space-3: 12px;
  --yb-space-4: 16px;
  --yb-space-5: 20px;
  --yb-space-6: 24px;

  /* === 6. ANIMATION DURATIONS & EASING === */
  --yb-anim-fast: 110ms cubic-bezier(0.2, 0.8, 0.2, 1);
  --yb-anim-bounce: 220ms cubic-bezier(0.34, 1.56, 0.64, 1);
  --yb-anim-modal: 260ms cubic-bezier(0.16, 1, 0.3, 1);
}
```

---

## 3. Responsive Breakpoints & Safe-Area Grid

| Device Class | Viewport Range | Hub Layout Grid | Battle HUD Scale |
| :--- | :--- | :--- | :--- |
| **Compact Landscape Phone (20:9 / 16:9)** | `width: 640px–920px`, `height: 360px–450px` | `grid-template-columns: 240px 1fr 240px; gap: 8px;` | Top HUD `52px`, D-Pad `82px`, Marble Deck `52×62px`, Super Shot `76px`. |
| **Standard Mobile / HD Landscape** | `width: 921px–1280px`, `height: 451px–720px` | `grid-template-columns: 295px 1fr 295px; gap: 10px;` | Top HUD `64px`, D-Pad `98px`, Marble Deck `60×70px`, Super Shot `88px`. |
| **Tablet / iPad / Desktop Landscape (4:3 / 16:10)** | `width: 1024px+`, `height: 721px+` | `grid-template-columns: 330px 1fr 330px; gap: 14px;` | Top HUD `72px`, D-Pad `110px`, Marble Deck `68×78px`, Super Shot `96px`. |
