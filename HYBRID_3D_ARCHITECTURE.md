# HYBRID 2.5D + 3D ARCHITECTURE — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Phase:** PHASE 4 – HYBRID VISUAL PROTOTYPE SPECIFICATION  
> **Constraint:** Preserve existing HTML5 Canvas + DOM engine and all working gameplay systems (`app.js`)

---

## 1. 2.5D + 3D Hybrid Layering Model

The game achieves a high-performance 60 FPS 3D toy-arena look on mobile WebViews without heavy WebGL memory overhead by combining **5 synchronized depth layers**:

| Layer Z-Order | Layer Name | Technology | Camera Coupling | Content |
| :--- | :--- | :--- | :--- | :--- |
| **Layer 0 (Far Background)** | Stadium Sky & Curved 3-Tier Grandstands | Canvas 2D Gradients & Bezier Arches | Parallax Pan (`viewPanX * 0.25` in FPS, static in TV/Ring) | Deep cyber-stadium dome (`#11233D -> #203D60`), 84 animated 3D emotional spectators (`stadiumSpectators`), volumetric laser spotlights, and overhead golden boxing bell. |
| **Layer 1 (3D Perspective Ring)** | Trapezoidal Ring Mat, Apron & 4-Sided Laser Ropes | Canvas 2D Perspective Projection (`transformRingPointForCamera`) | **Camera-Projected** (`GTA_TPS`, `BROADCAST`, `FIGHT_SIDE`, `FPS_COCKPIT`) | 3D under-ring apron skirt, hex-grid metallic mat, blue/red duel territory tints, center hologram crest, 4 cylindrical turnbuckle posts, and double-layered neon ropes. |
| **Layer 2 (3D Actors & Projectiles)** | Depth-Sorted Mecha Fighters, Referee Mecha & Marbles | Canvas 2D Procedural 3D Prisms + Radial Shaded Spheres + 3D PNG Textures | **Camera-Projected & Z-Sorted** (`ny` / `zNorm` foreshortening) | Player Iron-Mecha (with rotating 10-tooth golden belly cannon), Rival Autobot Boss, Full-Sized Black & White Striped 3D Referee Mecha Robot, 3D Glass Marbles, and Gyroscope Buff Orbs. |
| **Layer 3 (4D Screen-Space VFX)** | Explosions, Comic "BANG!" Bursts & Helmet Visor Glass | Canvas 2D Particle Systems & Foreground HUD Frame | Camera-Projected + Screen-Shake (`screenShakeFrames`) | Plasma flame trails, impact sparks, comic starbursts (`K.O.! ★`, `-45 HP!`), and 1st-person curved helmet frame in `FPS_COCKPIT` mode. |
| **Layer 4 (2D Perimeter UI)** | Top Fighter HUD, Camera Dock, Bottom Controls & Modals | Hardware-Accelerated DOM / CSS3 (`z-index: 20..100`) | **100% Camera-Independent** | `.arena-hud-top`, `.floating-camera-dock`, `.arena-controls-bottom`, and modal dialogs. |

---

## 2. Perspective Camera Modes (Preserved & Verified)

1. **`GTA_TPS` (Default 3D Ring Perspective):**
   - Low-angle 3D perspective (`perspScale = 0.94 + ny * 0.22`) that emphasizes foreground depth, renders the 3D under-ring apron skirt, and keeps all 4 laser ring ropes 100% visible.
2. **`FPS_COCKPIT` (First-Person Helmet Visor `🥽 KASKTAN İZLE`):**
   - True 3D Z-depth corridor projection (`projectWorldToFPS`) from inside the pilot's helmet looking down the ring at the front-facing Rival Autobot, complete with 4D head-bob, visor tilt on dodge, foreground 3D robot gauntlets, and bottom-center spinning golden-gear belly turret.
3. **`BROADCAST` (FIFA / PES Stadium TV Camera `🏟️ FIFA TV`):**
   - High-angle wide stadium television camera (`perspScale = 0.85 + ny * 0.14`) ideal for viewing the full crowd emotional waves and center Referee Robot ceremonies.
4. **`FIGHT_SIDE` (Classic Side Ring Camera `🥊 YAN RİNG`):**
   - Balanced 1v1 fighting-game side perspective (`perspScale = 0.96 + ny * 0.14`) for precision dodging and direct belly-core shots.

---

## 3. Mobile Performance Guardrails

- **Zero Dynamic DOM Allocation in 60 FPS Loop:** `stepArenaPhysics()` and `renderArenaCanvas()` run entirely on pre-allocated arrays inside `#arena-canvas`. DOM updates (`updateArenaHudUI()`, `updateEnergyMagazineUI()`) are triggered **only on discrete state transitions** (shot fired, hit landed, turn changed, 1-second timer tick).
- **Preloaded Sprite Atlas:** `preload3DSpriteAtlas()` and `ensureArena3DTextures()` decode all PNG textures once at startup (`initApp()`).
