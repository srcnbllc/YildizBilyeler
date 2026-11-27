"""
===============================================================================
YILDIZ BİLYELER: BÜYÜK TURNUVA — 3D PBR SPRITE & TEXTURE ATLAS EXTRACTOR
Extracts 1:1 authentic 3D rendered sprites, hero cards, shop parts, and clean
wooden arena playfield textures from the user's reference designs.
===============================================================================
"""
import os
import math
from PIL import Image, ImageDraw, ImageFilter

UPLOAD_DIR = r"C:/Users/sballuca/.gemini/antigravity/brain/c04f5c7f-1052-4cc5-9ffb-829ac60e8ee5/.user_uploaded"
OUT_DIR = r"c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites"
os.makedirs(OUT_DIR, exist_ok=True)

img_hub = Image.open(os.path.join(UPLOAD_DIR, "media_1795379049941_02acd473.jpg")).convert("RGBA")
img_heroes = Image.open(os.path.join(UPLOAD_DIR, "media_1795380251876_f9030cbc.jpg")).convert("RGBA")
img_shop = Image.open(os.path.join(UPLOAD_DIR, "media_1795380267046_d32a6a8a.jpg")).convert("RGBA")
img_arena1 = Image.open(os.path.join(UPLOAD_DIR, "media_1795381355560_ab8fe03a.jpg")).convert("RGBA")
img_arena2 = Image.open(os.path.join(UPLOAD_DIR, "media_1795381442002_404797a5.jpg")).convert("RGBA")

# Save full reference sheets for inspection/fallback
img_arena2.save(os.path.join(OUT_DIR, "arena_reference_full.png"))
img_heroes.save(os.path.join(OUT_DIR, "panel_heroes_ref.png"))
img_shop.save(os.path.join(OUT_DIR, "panel_shop_ref.png"))
img_hub.save(os.path.join(OUT_DIR, "hub_full_ref.png"))

# 1. Extract Hero Cards from img_heroes (263 x 438)
# Blue Storm Card (Mavi Fırtına Pilot + 3D Blue Mecha)
card_blue = img_heroes.crop((32, 118, 240, 212))
card_blue.save(os.path.join(OUT_DIR, "hero_card_blue.png"))

# Blaze Dash Card (Ateş Yumruk Pilot + 3D Red Mecha)
card_red = img_heroes.crop((32, 218, 240, 314))
card_red.save(os.path.join(OUT_DIR, "hero_card_red.png"))

# Locked Mystery Prisma Card + Segmented Upgrade Box
card_prisma = img_heroes.crop((32, 320, 240, 432))
card_prisma.save(os.path.join(OUT_DIR, "hero_card_prisma.png"))

# 2. Extract Shop Items from img_shop (332 x 581)
# Ateş Namlusu / Alev Başlığı
shop_flame = img_shop.crop((62, 154, 156, 250))
shop_flame.save(os.path.join(OUT_DIR, "shop_flame_nozzle.png"))

# Zırhlı Ayak
shop_boot = img_shop.crop((162, 154, 256, 250))
shop_boot.save(os.path.join(OUT_DIR, "shop_armored_boot.png"))

# Bilye Paketi 1 & 2
shop_pouch1 = img_shop.crop((62, 278, 156, 366))
shop_pouch1.save(os.path.join(OUT_DIR, "shop_marble_pouch1.png"))

shop_pouch2 = img_shop.crop((162, 278, 256, 366))
shop_pouch2.save(os.path.join(OUT_DIR, "shop_marble_pouch2.png"))

# Altın Sandık
shop_chest = img_shop.crop((68, 376, 140, 440))
shop_chest.save(os.path.join(OUT_DIR, "shop_gold_chest.png"))

# 3. Extract 3D Arena Sprites with Soft Alpha Masking from img_arena2 (825 x 464)
def remove_wood_bg(crop_img, mode="blue_mecha"):
    w, h = crop_img.size
    px = crop_img.load()
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            # Wood table background has warm orange-brown hue: r > g > b and medium saturation
            is_wood = (r > 110 and g > 65 and b < 115 and (r - b) > 42 and (r - g) > 18 and abs(r - g - 45) < 38)
            if mode == "blue_mecha":
                # Keep cyan/blue/gray/gold gears; fade warm brown wood pixels near edges
                dist_edge = min(x, y, w - 1 - x, h - 1 - y)
                if is_wood and b < 105 and (r > g + 22):
                    # Check if it's internal golden gear (center region of robot back)
                    in_gear_box = (0.22 * w < x < 0.62 * w and 0.18 * h < y < 0.62 * h)
                    if not in_gear_box:
                        px[x, y] = (r, g, b, 0)
            elif mode == "red_mecha":
                # Wood is lighter tan-brown; red mecha is deep crimson/dark gray/bright yellow-orange glow
                is_tan_wood = (145 < r < 228 and 95 < g < 165 and 48 < b < 112 and (r - g) < 68 and (g - b) > 22)
                if is_tan_wood:
                    px[x, y] = (r, g, b, 0)
            elif mode == "star_core":
                # Circular radial falloff + wood removal
                cx, cy = w * 0.5, h * 0.5
                dist = math.hypot((x - cx) / (w * 0.48), (y - cy) / (h * 0.48))
                if dist > 1.0:
                    px[x, y] = (r, g, b, 0)
                elif dist > 0.78:
                    fade = int(255 * (1.0 - (dist - 0.78) / 0.22))
                    px[x, y] = (r, g, b, min(a, max(0, fade)))
    return crop_img

# 3D Blue Polycarbonate Robot (Bottom-Left of img_arena2: x=135..430, y=230..450)
blue_mecha = img_arena2.crop((138, 232, 425, 452)).copy()
blue_mecha = remove_wood_bg(blue_mecha, "blue_mecha")
blue_mecha.save(os.path.join(OUT_DIR, "mecha_blue_3d.png"))

# 3D Red-Carbon Rival Robot (Top-Right of img_arena2: x=545..710, y=42..172)
red_mecha = img_arena2.crop((545, 42, 712, 172)).copy()
red_mecha = remove_wood_bg(red_mecha, "red_mecha")
red_mecha.save(os.path.join(OUT_DIR, "mecha_red_3d.png"))

# 3D Golden Star Core with Swirling Halo (Center of img_arena2: x=335..505, y=102..245)
star_core = img_arena2.crop((335, 102, 505, 245)).copy()
star_core = remove_wood_bg(star_core, "star_core")
star_core.save(os.path.join(OUT_DIR, "star_core_3d.png"))

# HUD Top-Left Blue Pilot & Top-Right Red Pilot Portraits
pilot_blue = img_arena1.crop((30, 22, 86, 82))
pilot_blue.save(os.path.join(OUT_DIR, "pilot_blue_avatar.png"))

pilot_red = img_arena2.crop((755, 0, 822, 65))
pilot_red.save(os.path.join(OUT_DIR, "pilot_red_avatar.png"))

# Extract Tournament Map Center View from img_hub (912 x 521)
tour_map_crop = img_hub.crop((282, 58, 636, 508))
tour_map_crop.save(os.path.join(OUT_DIR, "tournament_map_bg.png"))

print("EXTRACTED ALL 3D SPRITES SUCCESSFULLY:", sorted(os.listdir(OUT_DIR)))
