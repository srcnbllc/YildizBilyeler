# ASSET INVENTORY — YILDIZ BİLYELER: BÜYÜK TURNUVA

> **Audit Phase:** PHASE 0 – PROJECT DISCOVERY  
> **Asset Root:** `www/assets/sprites/` (Mirrored to Android `assets/public/assets/sprites/` & iOS `App/public/assets/sprites/`)  
> **Total Image Assets:** 24 PNG files (~3.07 MB total)

---

## 1. Character & Pilot Sprite Assets

| Filename | Size (Bytes) | Usage Status | Referenced In | Description |
| :--- | :--- | :--- | :--- | :--- |
| [hero_card_blue.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/hero_card_blue.png) | 82,546 B | **Active (Hub)** | `app.js` (`HEROES_CONFIG[0].card_img`) | 3D card illustration of Can & Blue Storm Aero Iron-Mecha. |
| [hero_card_red.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/hero_card_red.png) | 77,862 B | **Active (Hub)** | `app.js` (`HEROES_CONFIG[1].card_img`) | 3D card illustration of Efe & Blaze Dash Crimson Iron-Mecha. |
| [hero_card_prisma.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/hero_card_prisma.png) | 43,596 B | **Partially Used** | `app.js` (`HEROES_CONFIG[2].card_img`), `sync_distribution_targets.js` | 3D card illustration of Prisma Quantum Iron-Mecha (currently `.silhouette-mystery-box` renders an emoji `🤖` instead of this image when unlocked—**opportunity for UI redesign!**). |
| [pilot_blue_avatar.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/pilot_blue_avatar.png) | 24,449 B | **Active (Arena HUD)** | `index.html`, `app.js` (`SpriteAtlas.pilotBlue`) | Portrait avatar of Pilot Can for top-left Battle HUD. |
| [pilot_red_avatar.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/pilot_red_avatar.png) | 21,333 B | **Active (Arena HUD)** | `index.html`, `app.js` (`SpriteAtlas.pilotRed`) | Portrait avatar of Rival / Pilot Efe for top-right Battle HUD. |
| [mecha_blue_3d.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/mecha_blue_3d.png) | 137,284 B | **Preloaded / Audit Checked** | `app.js` (`Arena3DTextures.mechaBlue`), `test_rea_audit.js` | High-detail 3D render of Blue Iron-Mecha with golden chest gear core. |
| [mecha_red_3d.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/mecha_red_3d.png) | 48,531 B | **Synced / Audit Checked** | `test_rea_audit.js`, `sync_distribution_targets.js` | High-detail 3D render of Red Iron-Mecha. |
| [iron_mecha_blue.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/iron_mecha_blue.png) | 43,310 B | **Reserve Asset** | `www/assets/sprites/` | Alternative 3D blue robot sprite. |
| [iron_mecha_red.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/iron_mecha_red.png) | 41,653 B | **Preloaded** | `app.js` (`Arena3DTextures.mechaRed`) | Alternative 3D red robot sprite. |

---

## 2. Store & Equipment Sprite Assets

| Filename | Size (Bytes) | Usage Status | Referenced In | Description |
| :--- | :--- | :--- | :--- | :--- |
| [shop_flame_nozzle.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/shop_flame_nozzle.png) | 22,064 B | **Active (Shop)** | `index.html`, `test_rea_audit.js` | Ateş Namlusu / Alev Başlığı (`part_fast_launcher`). |
| [shop_armored_boot.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/shop_armored_boot.png) | 20,889 B | **Active (Shop)** | `index.html`, `test_rea_audit.js` | Zırhlı Ayak (`part_balance_legs`). |
| [shop_marble_pouch1.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/shop_marble_pouch1.png) | 19,839 B | **Active (Shop)** | `index.html`, `sync_distribution_targets.js` | Yıldız Bilye Kesesi 1 (`marble_star_pack`). |
| [shop_marble_pouch2.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/shop_marble_pouch2.png) | 20,199 B | **Active (Shop)** | `index.html`, `sync_distribution_targets.js` | Gökkuşağı / Prizma Bilye Kesesi 2 (`marble_rainbow_pack`). |
| [shop_gold_chest.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/shop_gold_chest.png) | 12,503 B | **Active (Shop)** | `index.html`, `sync_distribution_targets.js` | Altın Hazine Sandığı (`no_ads_bundle`). |

---

## 3. Battle UI & Arena Assets

| Filename | Size (Bytes) | Usage Status | Referenced In | Description |
| :--- | :--- | :--- | :--- | :--- |
| [star_core_3d.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/star_core_3d.png) | 25,688 B | **Preloaded / Audit Checked** | `app.js` (`Arena3DTextures.starCore`), `test_rea_audit.js` | 3D glowing star core orb. |
| [btn_heavy_3d.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/btn_heavy_3d.png) | 8,977 B | **Synced (Available for Battle UI)** | `sync_distribution_targets.js` | 3D Heavy Marble button icon (currently CSS gradient sphere is used; can be integrated into Ring UI!). |
| [btn_fast_3d.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/btn_fast_3d.png) | 9,249 B | **Synced (Available for Battle UI)** | `sync_distribution_targets.js` | 3D Fast Flame Marble button icon. |
| [btn_curve_3d.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/btn_curve_3d.png) | 9,190 B | **Synced (Available for Battle UI)** | `sync_distribution_targets.js` | 3D Curve Plasma Marble button icon. |
| [btn_super_3d.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/btn_super_3d.png) | 39,583 B | **Synced (Available for Battle UI)** | `sync_distribution_targets.js` | 3D Flaming Super Shot button emblem. |
| [tournament_map_bg.png](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites/tournament_map_bg.png) | 351,321 B | **Available Background** | `www/assets/sprites/` | Winding toy-world tournament map background illustration. |

---

## 4. Reference Mockup Boards Stored in Sprites Folder

The following 4 large reference boards exist in `www/assets/sprites/` (not loaded by `sync_distribution_targets.js` into mobile builds, keeping mobile APK/IPA lean):
- `hub_full_ref.png` (857,973 B)
- `arena_reference_full.png` (733,344 B)
- `panel_heroes_ref.png` (214,385 B)
- `panel_shop_ref.png` (263,262 B)

---

## 5. Audio & Font Assets

- **Audio:** 100% procedural WebAudio API synthesis (`playCartoonSfx` in `app.js`: `'bell'`, `'whistle'`, `'cheer'`, `'launch'`, `'bang'`, `'shield'`, `'goal'`, `'upgrade'`) + Native TTS (`AndroidNativeTTS` / `window.speechSynthesis`). Zero external `.mp3`/`.wav` network requests, eliminating audio loading failures offline.
- **Typography:** Uses system-safe rounded kids display fallback stack (`'Fredoka', 'Lilita One', 'Nunito', 'Segoe UI', Tahoma, sans-serif`) for instant zero-latency offline rendering in Android/iOS WebViews.
