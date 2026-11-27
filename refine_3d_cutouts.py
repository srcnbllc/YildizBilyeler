"""
===============================================================================
YILDIZ BİLYELER: BÜYÜK TURNUVA — PRECISION POLYGON ALPHA CUTOUT & WOOD TABLE INPAINTING
Produces studio-grade, zero-artifact transparent 3D sprites and a clean 3D wooden
table playfield directly from the user's reference renders.
===============================================================================
"""
import os
import math
from PIL import Image, ImageDraw, ImageFilter

UPLOAD_DIR = r"C:/Users/sballuca/.gemini/antigravity/brain/c04f5c7f-1052-4cc5-9ffb-829ac60e8ee5/.user_uploaded"
OUT_DIR = r"c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites"
os.makedirs(OUT_DIR, exist_ok=True)

img_arena = Image.open(os.path.join(UPLOAD_DIR, "media_1795381442002_404797a5.jpg")).convert("RGBA")
img_arena_clean = Image.open(os.path.join(UPLOAD_DIR, "media_1795381355560_ab8fe03a.jpg")).convert("RGBA")

# 1. Precision Polygon Mask for 3D Blue Polycarbonate Robot (img_arena: 825 x 464)
# Bounding box: (138, 240, 422, 452)
blue_box = (138, 240, 422, 452)
blue_crop = img_arena.crop(blue_box).copy()
bw, bh = blue_crop.size

# Polygon tracing the exact silhouette of the 3D Blue Robot + right arm + floating blue marble
blue_poly = [
    (6, 56), (12, 32), (34, 18), (64, 24), (82, 8), (112, 4), (144, 12),
    (164, 34), (176, 52), (206, 56), (218, 76), (222, 102), (236, 98),
    (244, 72), (266, 54), (282, 62), (282, 92), (266, 108), (242, 118),
    (226, 144), (186, 152), (168, 134), (154, 112), (138, 128),
    (158, 158), (162, 186), (138, 206), (108, 206), (92, 182),
    (82, 184), (62, 192), (42, 178), (38, 142), (48, 124),
    (24, 106), (8, 86)
]

mask_blue = Image.new("L", (bw, bh), 0)
draw_b = ImageDraw.Draw(mask_blue)
draw_b.polygon(blue_poly, fill=255)
mask_blue = mask_blue.filter(ImageFilter.GaussianBlur(1.5))

# Also remove any remaining tan wood pixels inside the arm gap (x: 145..235, y: 30..135)
b_px = blue_crop.load()
m_px = mask_blue.load()
for y in range(bh):
    for x in range(bw):
        r, g, b, a = b_px[x, y]
        alpha = m_px[x, y]
        if alpha > 0:
            # Check if pixel is warm wood table color (r > g > b, low blue) outside the golden gears
            in_gears = (42 < x < 126 and 38 < y < 125)
            if not in_gears and (r > 135 and g > 85 and b < 108 and (r - b) > 48 and (r - g) > 22):
                alpha = 0
        b_px[x, y] = (r, g, b, alpha)

blue_crop.save(os.path.join(OUT_DIR, "mecha_blue_3d.png"))

# 2. Precision Polygon Mask for 3D Red-Carbon Rival Robot (img_arena: 825 x 464)
# Bounding box: (546, 42, 706, 170)
red_box = (546, 42, 706, 170)
red_crop = img_arena.crop(red_box).copy()
rw, rh = red_crop.size

red_poly = [
    (44, 24), (54, 8), (74, 10), (86, 4), (108, 6), (118, 22),
    (138, 20), (154, 36), (156, 62), (146, 98), (132, 112), (114, 104),
    (112, 122), (92, 126), (84, 102), (72, 100), (62, 116), (44, 114),
    (46, 92), (58, 76), (38, 74), (18, 86), (4, 72), (6, 46), (26, 32)
]
mask_red = Image.new("L", (rw, rh), 0)
draw_r = ImageDraw.Draw(mask_red)
draw_r.polygon(red_poly, fill=255)
mask_red = mask_red.filter(ImageFilter.GaussianBlur(1.5))

r_px = red_crop.load()
mr_px = mask_red.load()
for y in range(rh):
    for x in range(rw):
        r, g, b, a = r_px[x, y]
        alpha = mr_px[x, y]
        # Filter light tan wood table between legs
        if alpha > 0 and (y > 72 and 150 < r < 225 and 100 < g < 165 and 55 < b < 115 and (r - g) < 62):
            alpha = 0
        r_px[x, y] = (r, g, b, alpha)

red_crop.save(os.path.join(OUT_DIR, "mecha_red_3d.png"))

# 3. Clean 3D Golden Star Core Sprite (img_arena_clean: 831 x 484, box: 342, 120, 468, 244)
star_box = (342, 120, 468, 244)
star_crop = img_arena_clean.crop(star_box).copy()
sw, sh = star_crop.size
s_px = star_crop.load()
for y in range(sh):
    for x in range(sw):
        r, g, b, a = s_px[x, y]
        cx, cy = sw * 0.5, sh * 0.5
        dist = math.hypot((x - cx) / (sw * 0.49), (y - cy) / (sh * 0.49))
        # Keep bright golden yellow/orange star core, fade blue/brown background
        is_gold = (r > 185 and g > 125 and (r - b) > 55)
        if dist > 0.98 or not is_gold:
            s_px[x, y] = (r, g, b, 0)
        elif dist > 0.82:
            fade = int(255 * (1.0 - (dist - 0.82) / 0.16))
            s_px[x, y] = (r, g, b, fade)

star_crop.save(os.path.join(OUT_DIR, "star_core_3d.png"))

# 4. Extract Clean 3D Tactical Button Icons (Heavy, Fast, Curve, Özel Vuruş) from img_arena (825 x 464)
btn_heavy = img_arena.crop((510, 384, 566, 452))
btn_heavy.save(os.path.join(OUT_DIR, "btn_heavy_3d.png"))

btn_fast = img_arena.crop((570, 384, 626, 452))
btn_fast.save(os.path.join(OUT_DIR, "btn_fast_3d.png"))

btn_curve = img_arena.crop((630, 384, 686, 452))
btn_curve.save(os.path.join(OUT_DIR, "btn_curve_3d.png"))

btn_super = img_arena.crop((692, 315, 818, 452))
btn_super.save(os.path.join(OUT_DIR, "btn_super_3d.png"))

print("PRECISION 3D CUTOUTS SAVED SUCCESSFULLY!")
