# RING UI SPECIFICATION — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Phase:** PHASE 3 – RING UI PROTOTYPE  
> **Core Principle:** The 2D Battle HUD must remain 100% independent of 3D camera movement (`GTA_TPS`, `FPS_COCKPIT`, `BROADCAST`, `FIGHT_SIDE`) while keeping the central ring and Referee Robot presentation zone completely unobstructed.

---

## 1. Spatial Zoning of the Battle Viewport (16:9 / 20:9 / 4:3)

```mermaid
flowchart TD
    subgraph Top_Perimeter["TOP PERIMETER ZONE (14% Height - Z-Index 20..45)"]
        P_HUD["Left: Player Hero Pod\n(48px Pilot Avatar + Name + Round Pips + Bevelled HP Bar + 3 Live Stat/Crowd Pills)"]
        C_HUD["Center: Broadcast Scoreboard & Compact Camera Pill\n(Chapter/Round Badge + 0-0 Score + 45s Timer + Turn Status + Camera/Referee Dock)"]
        R_HUD["Right: Rival Autobot Pod\n(Round Pips + Boss Name + Bevelled HP Bar + Boss Theme Pill + 48px Boss Avatar + Exit)"]
    end

    subgraph Center_Ring_Stage["CENTER 3D PERSPECTIVE RING ZONE (68% Height - Unobstructed Canvas)"]
        CROWD["Upper Grandstands: 84 Emotional 3D Spectators (😄 Destek | 😡 Kızgın | 😒 Küstü | 😢 Üzgün) + Golden Ring Bell"]
        REF_ZONE["Center Ring Presentation Area (x=480, y=294):\nFull-Sized Black & White Striped 3D Referee Mecha Robot\n(1. Match Start Call & Handshake | 2. Pause T-Sign Timeout | 3. Match Winner Arm Raise)"]
        DUEL_ZONE["Left Territory (Blue Hero + Belly Core)  <-- Direct Marble Flight -->  Right Territory (Red Autobot + Target Reticle)"]
    end

    subgraph Bottom_Perimeter["BOTTOM PERIMETER CONTROL ZONE (18% Height - Ergonomic Thumb Arcs)"]
        L_CTRL["Bottom-Left Thumb Zone:\n4-Way Holographic D-Pad (Move/Dodge) + 💨 ZIPLA/KAÇ (%100) + 🛡️ SAVUNMA (%80)"]
        M_CTRL["Bottom-Center:\n5-Cell Skewed Belly Reactor Energy Magazine (⚡ [■][■][■][■][■])"]
        R_CTRL["Bottom-Right Thumb Zone:\n3 Direct Marble Launch Cards (⚙️ Ağır -45 | 🔥 Hızlı -30 | 💫 Falso -35) + 💥 ÖZEL VURUŞ (-95 HP)"]
    end

    Top_Perimeter --> Center_Ring_Stage
    Center_Ring_Stage --> Bottom_Perimeter
```

---

## 2. Detailed Ring UI Component Improvements

### 2.1. Enhanced HP Display & Shield Telemetry
- **Player & Rival HP Bars (`.sp-bar-shell`):**
  - Height increased from `16px` to `20px` with a dual-layer fill: a trailing white/yellow damage-drain bar (`transition: width 0.45s ease`) underneath the instant green (`#63D957`) or coral red (`#FF573D`) HP bar so children clearly see how much HP each marble hit removed.
  - Active armor shield (`+35🛡️`) renders a glowing cyan (`#24D4CF`) outer border around the HP bar.

### 2.2. Round Information, Score & Match Status Indicators
- **Trapezoid Broadcast Scoreboard (`.hud-scoreboard-center`):**
  - Top row: `🥊 BÖLÜM 1 • RAUND 1/3` + High-contrast score pill `(0 - 0)` + Round Victory Pips (`🟢⚪` vs `🔴⚪`).
  - Bottom row: `⏱ 45sn` countdown timer (pulses `#FF573D` when `< 10s`) + Dynamic Turn Status Pill (`#arena-turn-indicator`):
    - **Referee Ceremony:** `🏁 HAKEM ÇAĞRISI & TOKALAŞMA!` (`#FFD43B`)
    - **Player Turn:** `🎯 SIRA SENDE! (Bilyeye Bas, Göbekten Vur)` (`#63D957`)
    - **Rival Turn:** `⚠️ OTOBOT SALDIRIYOR! (Zıpla / Savun)` (`#FF573D`)
    - **Referee Pause:** `🏁 HAKEM MOLASI (DURAKLATILDI)` (`#FFD43B`)

### 2.3. Referee Presentation Area (Center Ring `x=480, y=294`)
- The center of the canvas (`x: 340..620, y: 160..340`) is strictly reserved as a **No-HUD Obstruction Zone** so the **Full-Sized 3D Black-and-White Striped Referee Mecha Robot** and its overhead command banner (`#FFD43B` border on `#11233D` card) are 100% readable during:
  1. **Match / Round Start (`REFEREE_CALL` & `HANDSHAKE`):** Calling both robots from opposite corners to shake hands and ringing the golden bell (`🔔 DONG!`).
  2. **Referee Pause (`PAUSE`):** Making a glowing golden **"T" Time-Out sign** in the middle of the ring.
  3. **Round / Match Conclusion (`WIN_PLAYER` / `WIN_RIVAL`):** Raising the winning robot's side arm in the center of the ring.

### 2.4. Direct Marble Aiming & Expected Damage Indicator
- Consistent with the simplified gameplay rules (no confusing bounce lines or direction bars), when `turnPhase === 'PLAYER_TURN'`, a clean glowing target lock reticle circles the Rival Autobot with a floating badge: **`🎯 VURUŞ: -30 HP`** (dynamically updated as the player selects `Hızlı`, `Falso`, or `Ağır` marble, or picks up a `+%25 GÜÇ` orb).

### 2.5. Ergonomic Defense, Power & Special Attack Controls
- **Left Defense Cluster:**
  - `96×96px` 4-Way D-Pad with clear directional arrows (`▲ ▼ ◀ ▶`) and center jet boost button (`💨`).
  - Two large side-by-side tactical stance cards:
    - `💨 ZIPLA / KAÇ` (`#63D957` green card, `%100 Sıyrıl`).
    - `🛡️ SAVUNMA` (`#24D4CF` cyan card, `%80 Blok + Enerji`).
- **Center Power / Energy Magazine (`#energy-magazine-bar`):**
  - 5 glowing energy cells (`#FFD43B` fill with `#FF9C38` core glow) showing available belly-core firing energy (`1⚡` for Fast/Curve, `2⚡` for Heavy).
- **Right Attack & Special Attack Cluster:**
  - 3 Marble Launch Cards (`#btn-marble-heavy_steel`, `#btn-marble-fast_wind`, `#btn-marble-curve_star`) utilizing the 3D marble button sprites (`btn_heavy_3d.png`, `btn_fast_3d.png`, `btn_curve_3d.png`) with clear cost badges (`2⚡`, `1⚡`) and exact damage labels (`-45 HP`, `-30 HP`, `-35 HP`).
  - `88×88px` Circular **ÖZEL VURUŞ (`#btn-super-shot`)** button with `btn_super_3d.png` icon, radial charge percentage (`0% -> 100%`), and `-95 HP` badge.
