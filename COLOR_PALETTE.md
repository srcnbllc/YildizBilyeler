# COLOR PALETTE SPECIFICATION — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Phase:** PHASE 1 – DESIGN SYSTEM  
> **Palette Standard:** Mandatory 12-Color Futuristic Toy Robot Palette

---

## 1. Core 12-Color Token Matrix

| Token Name | Hex Code | RGB | Primary UI & Game Role | Contrast / Pairing Rule |
| :--- | :--- | :--- | :--- | :--- |
| `--yb-blue-primary` | `#159FE8` | `21, 159, 232` | Primary Brand Sky Blue, Mavi Fırtına (Can) theme, Hub Top Bar, Panel Headers | Pair with `#F5F7FF` text outlined in `#11233D`. |
| `--yb-red-coral` | `#FF573D` | `255, 87, 61` | Ateş Yumruk (Efe) theme, Rival HP bar, Close/Cancel buttons, Parental Gate badge | Pair with `#F5F7FF` text + `#11233D` 3px outline. |
| `--yb-yellow-star` | `#FFD43B` | `255, 212, 59` | Star Marble Gold, Active selection border, Trophy stars, Referee highlights, Super Ready ring | Pair with `#11233D` dark text or white text with `#11233D` stroke. |
| `--yb-green-play` | `#63D957` | `99, 217, 87` | Primary "OYNA / PLAY" CTA, "YÜKSELT / UPGRADE" button, Player HP bar fill, Dodge/Jump button | Pair with `#F5F7FF` bold text + `#11233D` outline. |
| `--yb-purple-prisma` | `#A96BEB` | `169, 107, 235` | Prizma Quantum Mecha theme, Marble Pack store cards, Epic Perk cards | Pair with `#F5F7FF` or `#FFD43B` badges. |
| `--yb-cyan-plasma` | `#24D4CF` | `36, 212, 207` | Belly Core Reactor glow, Guard Shield button (`🛡️ SAVUNMA`), Speed stat segments, Curve Marble | Pair with `#11233D` background tracks for high neon pop. |
| `--yb-orange-flame` | `#FF9C38` | `255, 156, 56` | Fast Flame Marble (`🔥 HIZLI`), Power stat segments, Super Shot charge gradient, Active Tour pulse | Pair with `#11233D` border and `#FFD43B` top highlight. |
| `--yb-white-cloud` | `#F5F7FF` | `245, 247, 255` | Primary display typography, Referee Mecha stripes, Specular highlights, Icon glyphs | Never use pure `#FFFFFF` without `#11233D` stroke on bright surfaces. |
| `--yb-navy-ink` | `#11233D` | `17, 35, 61` | Universal 3px–4px cartoon outline, deep HUD backplates, Referee stripes, shadow base | Replaces harsh `#000000` with rich toy-box navy ink. |
| `--yb-navy-panel` | `#203D60` | `32, 61, 96` | Secondary container background, stat bar empty slots, camera dock frame, modal sub-cards | Provides depth layering between `#11233D` and `#159FE8`. |
| `--yb-ice-surface` | `#EAF5FF` | `234, 245, 255` | Tournament stage card inner surface, readable story/rule cards, high-contrast light panels | Pair with `#11233D` body text for effortless reading by ages 5–15. |
| `--yb-amber-coin` | `#FFC857` | `255, 200, 87` | Gold Coin counters, Store Buy buttons (`★ 150`, `★ 500`), Daily Gift chest banner | Pair with `#11233D` text for instant price legibility. |

---

## 2. Semantic Screen & State Mapping

### 2.1. Character Themes
- **Mavi Fırtına (Can):** Primary `#159FE8`, Accent `#24D4CF`, Visor `#FFD43B`, Card Base `#203D60`.
- **Ateş Yumruk (Efe):** Primary `#FF573D`, Accent `#FF9C38`, Visor `#FFD43B`, Card Base `#203D60`.
- **Prizma (Kuantum):** Primary `#A96BEB`, Accent `#24D4CF`, Visor `#FFD43B`, Card Base `#11233D`.
- **Hakem Robot (Referee Mecha):** Stripes `#F5F7FF` & `#11233D`, Bowtie `#FF573D`, Whistle Core `#FFD43B`, Visor `#63D957`.

### 2.2. Emotional Crowd Mood Colors (`crowdMood`)
- **😄 SUPPORT (Destek):** Banner `#FFD43B` & `#63D957`, Text `#11233D`.
- **😡 ANGRY (Kızgınlık):** Banner `#FF573D`, Jersey Tint `#FF573D`, Text `#F5F7FF`.
- **😒 SULKING (Küslük):** Banner `#203D60`, Jersey Tint `#203D60`, Text `#EAF5FF`.
- **😢 SAD (Üzgünlük):** Banner `#159FE8`, Tear Drops `#24D4CF`, Text `#F5F7FF`.
