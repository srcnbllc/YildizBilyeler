# ASSET PRODUCTION & INTEGRATION PLAN — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Phase:** PHASE 1–4 ASSET PLAN  
> **Rule #4 Compliance:** Zero existing assets will be deleted. All 24 existing PNG sprites in `www/assets/sprites/` are preserved and maximized.

---

## 1. Existing Assets to Newly Surface in UI Redesign

Our Phase 0 Asset Inventory revealed **5 existing, already-synced 3D PNG assets** in `www/assets/sprites/` that are currently under-utilized in the DOM UI and can immediately elevate visual quality without adding APK/IPA size:

| Existing Asset Path | Current State | Planned Integration in UI/UX Redesign |
| :--- | :--- | :--- |
| `assets/sprites/hero_card_prisma.png` (43.5 KB) | Unused in DOM (`.silhouette-mystery-box` renders a plain `🤖` emoji when Prisma is unlocked). | Render `hero_card_prisma.png` inside the 3rd Hero Card (`#card-hero_prisma`) once unlocked, with a dark silhouette filter (`filter: brightness(0.12) contrast(1.2)`) when locked before Chapter 5! |
| `assets/sprites/btn_heavy_3d.png` (8.9 KB) | Synced to Android/iOS, but `.marble-type-sphere.heavy` uses a plain CSS circle. | Display `btn_heavy_3d.png` inside `#btn-marble-heavy_steel` in the Battle HUD. |
| `assets/sprites/btn_fast_3d.png` (9.2 KB) | Synced to Android/iOS, but `.marble-type-sphere.fast` uses a CSS circle + emoji. | Display `btn_fast_3d.png` inside `#btn-marble-fast_wind` in the Battle HUD. |
| `assets/sprites/btn_curve_3d.png` (9.1 KB) | Synced to Android/iOS, but `.marble-type-sphere.curve` uses a CSS circle + emoji. | Display `btn_curve_3d.png` inside `#btn-marble-curve_star` in the Battle HUD. |
| `assets/sprites/btn_super_3d.png` (39.5 KB) | Synced to Android/iOS, unused in `#btn-super-shot`. | Integrate `btn_super_3d.png` as the glowing reactor emblem on `#btn-super-shot` (`ÖZEL VURUŞ`). |
| `assets/sprites/tournament_map_bg.png` (351 KB) | Present in `www/assets/sprites/`, unused in `.tournaments-panel`. | Use as a subtle toy-world map backdrop inside `.tournaments-panel` behind `#tournaments-road-container`. |

---

## 2. Inline SVG & Vector Icon System (Zero Network Overhead)

For crisp scaling across all mobile DPI ratios (`1x` to `3.5x` Retina/AMOLED) without extra HTTP requests, UI badges use lightweight inline SVG / CSS vector badges styled with the 12-color design tokens:
- **Currency Badges:** Star Coin (`★` on `#FFD43B` -> `#FF9C38` radial medal) & Crystal Gem (`💎` on `#24D4CF` -> `#159FE8` facet badge).
- **Referee Badge:** Checkered Black & White Referee Shield (`🏁`) on `#btn-referee-pause` and Referee Speech Banner.
- **Emotional Crowd Badges:** `😄 Destek` (`#63D957`), `😡 Kızgın` (`#FF573D`), `😒 Küstü` (`#203D60`), `😢 Üzgün` (`#159FE8`).
