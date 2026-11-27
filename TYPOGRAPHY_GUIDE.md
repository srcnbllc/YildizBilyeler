# TYPOGRAPHY GUIDE — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Phase:** PHASE 1 – DESIGN SYSTEM  
> **Target Audience:** Children aged 5–15 (Bilingual Turkish `TR` & English `EN` support including `Ğ, Ü, Ş, İ, Ö, Ç`)

---

## 1. Font Stack Architecture

To guarantee **zero network errors offline** on Android and iOS WebViews while maintaining a friendly, chunky cartoon look:

```css
:root {
  --yb-font-display: 'Fredoka', 'Lilita One', 'Nunito', 'Rounded Mplus 1c', 'Segoe UI Rounded', 'Arial Rounded MT Bold', sans-serif;
  --yb-font-body: 'Nunito', 'Fredoka', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}
```

- **Turkish Character Compliance:** Every typographic style supports full Turkish diacritics (`İ, ı, Ş, ş, Ğ, ğ, Ü, ü, Ö, ö, Ç, ç`) without fallback glyph mismatch.
- **No Small Unreadable Text:** No text anywhere in the game is smaller than `11px` on compact phones or `12px` on standard viewports.

---

## 2. Type Scale & Hierarchy Specification

| Style Token | Font Size (Responsive `clamp`) | Weight | Line Height | Letter Spacing | Text Outline / Shadow | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero (`--yb-text-hero`)** | `clamp(28px, 4.2vw, 46px)` | `900` | `1.08` | `0.8px` | `3px` stroke `#11233D` + `0 5px 0 #11233D` | Round Splash (`🔔 RAUND 1`), Victory/Defeat Titles (`🏆 RİNG ŞAMPİYONU!`). |
| **Screen / Panel Title (`--yb-text-h1`)** | `clamp(18px, 2.2vw, 24px)` | `900` | `1.15` | `0.6px` | `2px` stroke `#11233D` + `0 3px 0 #11233D` | Top Header Title, Column Headers (`KAHRAMANLAR`, `TURNUVALAR`, `MAĞAZA`). |
| **Card Header (`--yb-text-h2`)** | `clamp(15px, 1.6vw, 18px)` | `900` | `1.2` | `0.4px` | `1.5px` stroke `#11233D` | Hero Card Names (`Mavi Fırtına`), Tournament Chapter Titles, Modal Subheaders. |
| **Button CTA Label (`--yb-text-btn`)** | `clamp(13px, 1.4vw, 16px)` | `900` | `1.1` | `0.5px` | `1.5px` stroke `#11233D` | `🥊 OYNA`, `⬆️ YÜKSELT`, `ÖZEL VURUŞ`, `SAVUNMA`, `ZIPLA / KAÇ`. |
| **HUD Numeric Counter (`--yb-text-hud`)** | `clamp(13px, 1.4vw, 17px)` | `900` | `1.0` | `0.3px` | `1.5px 1.5px 0 #11233D` | Coin/Gem values (`2450`), HP Bar counters (`HP 140 / 140`), Round Timer (`45sn`). |
| **Body & Story Copy (`--yb-text-body`)** | `clamp(12px, 1.2vw, 14px)` | `800` | `1.38` | `0.1px` | None (High-contrast `#11233D` on `#EAF5FF` or `#F5F7FF` on `#203D60`) | Chapter descriptions, Story Comic panels, Duel Rules explanations. |
| **Badge / Pill Tag (`--yb-text-badge`)** | `clamp(11px, 1.05vw, 12.5px)` | `900` | `1.1` | `0.3px` | `1px 1px 0 #11233D` | Energy cost (`1⚡`, `2⚡`), Damage tags (`-45 HP`), Live Stat Pills (`💥 Güç: %100`). |

---

## 3. Cartoon Outline Text Utility Classes

```css
/* High-impact 3D Toy Title Outline */
.yb-title-3d {
  font-family: var(--yb-font-display);
  font-weight: 900;
  color: var(--yb-white-cloud);
  letter-spacing: 0.6px;
  text-shadow:
    -2px -2px 0 var(--yb-navy-ink),
     2px -2px 0 var(--yb-navy-ink),
    -2px  2px 0 var(--yb-navy-ink),
     2px  2px 0 var(--yb-navy-ink),
     0px  4px 0 var(--yb-navy-ink);
}

/* Gold Championship Title Variant */
.yb-title-gold {
  color: var(--yb-yellow-star);
  text-shadow:
    -2px -2px 0 var(--yb-navy-ink),
     2px -2px 0 var(--yb-navy-ink),
    -2px  2px 0 var(--yb-navy-ink),
     2px  2px 0 var(--yb-navy-ink),
     0px  4px 0 var(--yb-orange-shadow);
}
```
