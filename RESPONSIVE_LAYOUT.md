# RESPONSIVE LAYOUT & ASPECT RATIO SPECIFICATION — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Deliverable:** `RESPONSIVE_LAYOUT.md` (Phase 1–2 Technical Deliverable)  
> **Target Devices:** Android Phones/Tablets (API 24–34+), iPhones/iPads (iOS 15+), Desktop/Web Landscape  
> **Core Principle:** 100% Separation between **2D/2.5D UI Layer** (Fixed Screen-Space Safe Coordinates) and **3D World Layer** (Perspective Ring Canvas `#arena-canvas`).

---

## 1. Screen Aspect Ratio Matrix & Adaptive Grid

Children aged 5–15 play across a wide range of mobile and tablet aspect ratios in **Landscape Orientation**:

| Device Category | Aspect Ratio | Typical Viewport (CSS px) | Hub 3-Column Grid (`main.hub-grid`) | Ring Battle HUD Perimeter (`#arena-screen`) |
| :--- | :--- | :--- | :--- | :--- |
| **Ultra-Wide Android / iPhone Pro Landscape** | `20:9` / `19.5:9` | `844 × 390` / `915 × 412` | `grid-template-columns: 235px 1fr 235px; gap: 8px;` | Top HUD `52px`, Bottom Controls `74px`, Center Ring Stage `264px` (Zero top overlap!). |
| **Standard Mobile / HD Landscape** | `16:9` | `1280 × 720` / `960 × 540` | `grid-template-columns: clamp(255px, 26vw, 315px) 1fr clamp(255px, 26vw, 315px); gap: 10px;` | Top HUD `64px`, Bottom Controls `88px`, Center Ring Stage `568px`. |
| **Tablet / iPad Landscape** | `4:3` / `16:10` | `1024 × 768` / `1180 × 820` | `grid-template-columns: 320px 1fr 320px; gap: 14px;` | Top HUD `70px`, Bottom Controls `96px`, Center Ring Stage `602px` with centered `16:9` aspect canvas. |

---

## 2. Safe-Area & Display Cutout (Notch / Dynamic Island) Handling

Both Android (`WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS` in `MainActivity.java`) and iOS (`viewport-fit=cover` in `index.html`) expose hardware cutouts via CSS environment variables:

```css
:root {
  --safe-top: env(safe-area-inset-top, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --safe-left: env(safe-area-inset-left, 0px);
  --safe-right: env(safe-area-inset-right, 0px);
}
```

- **Left & Right Thumb Safe Zones:** `#app-shell` and `#arena-screen` enforce `padding-left: max(8px, var(--safe-left))` and `padding-right: max(8px, var(--safe-right))` so neither the Left 4-Way D-Pad nor the Right Super Shot button is ever clipped by a camera notch or curved display edge.
- **Minimum Touch Target Rule (Ages 5–15):**
  - Primary Action Buttons (`🥊 Oyna`, `⬆️ Yükselt`, `Özel Vuruş`, `Zıpla / Kaç`, `Savunma`): Minimum **`48px × 48px`** up to **`88px × 88px`**.
  - Utility Icon Pills (`🌐 TR`, `🔊`, `⚙️`): Minimum **`40px × 40px`** with `8px` gap between adjacent touch targets.

---

## 3. Strict 2D UI Layer vs. 3D World Layer Decoupling

```mermaid
flowchart LR
    subgraph UI_2D["2D / 2.5D UI LAYER (Fixed Screen Coordinates)"]
        TOP_HUD["Top Bar (.arena-hud-top)\nMAVİ FIRTINA HP | 1 - 0 (Round 1/3) | RAKİP HP"]
        STATUS_PILL["Fixed Status Banner (#arena-turn-indicator)\n'HAKEM MAÇI BAŞLATIYOR' / 'SIRA SENDE'"]
        BOT_HUD["Bottom Controls (.arena-controls-bottom)\nHEDEFLE (D-Pad) | SAVUN | BİLYE GÜCÜ (5⚡) | ÖZEL VURUŞ"]
    end

    subgraph WORLD_3D["3D WORLD LAYER (#arena-canvas Perspective Projection)"]
        CAM["transformRingPointForCamera(wx, wy)\n(GTA_TPS / FPS_COCKPIT / BROADCAST / FIGHT_SIDE)"]
        RING["3D Perspective Ring + 4 Laser Ropes + Emotional Grandstands"]
        ACTORS["3D Blue Mecha (Left) | 3D Striped Referee Mecha (Center) | 3D Red Autobot (Right)"]
    end

    UI_2D -. "Independent of Camera Matrix" .- WORLD_3D
```

- When the camera changes (`GTA_TPS`, `FPS_COCKPIT`, `BROADCAST`, `FIGHT_SIDE`) or when 4D screen-shake (`screenShakeFrames`) triggers on heavy impact, **only the 3D World Layer (`#arena-canvas`)** transforms.
- The **2D UI Layer** (`.arena-hud-top`, `#arena-turn-indicator`, `.arena-controls-bottom`) remains 100% locked to fixed screen coordinates, ensuring buttons, HP bars, and text never shift, warp, or overlap the 3D ring.
