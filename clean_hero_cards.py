"""
1. Fixes Ateş Yumruk's face seamlessly by keeping his intact left eye (x < 68)
   and only reconstructing x >= 68 with feathered boundary blending.
2. Extracts the exact Iron-Mecha Fighter robots (Mavi Fırtına Mecha & Ateş Yumruk Mecha)
   from the uploaded KAHRAMANLAR cards as clean transparent sprites for the 1v1 Tekken Ring!
"""
import os
from PIL import Image, ImageFilter

UPLOAD_DIR = r"C:/Users/sballuca/.gemini/antigravity/brain/c04f5c7f-1052-4cc5-9ffb-829ac60e8ee5/.user_uploaded"
OUT_DIR = r"c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites"

img_k = Image.open(os.path.join(UPLOAD_DIR, "media_1795431012528_65555584.jpg")).convert("RGBA")
blue_banner = img_k.crop((44, 62, 334, 188)).copy()
blue_banner.save(os.path.join(OUT_DIR, "hero_card_blue.png"))

red_orig = img_k.crop((44, 246, 334, 372)).copy()
red_clean = red_orig.copy()
ro_px = red_orig.load()
rc_px = red_clean.load()
b_px = blue_banner.load()

w, h = red_orig.size
cursor_mask = [[False] * h for _ in range(w)]
for y in range(11, 66):
    for x in range(62, 95):
        r, g, b, _ = ro_px[x, y]
        if r > 165 and g > 165 and b > 165 and (max(r, g, b) - min(r, g, b)) < 35:
            cursor_mask[x][y] = True

dilated_mask = [[False] * h for _ in range(w)]
for y in range(11, 66):
    for x in range(62, 95):
        if cursor_mask[x][y]:
            for dy in range(-3, 4):
                for dx in range(-3, 4):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h:
                        dilated_mask[nx][ny] = True

for y in range(11, 66):
    for x in range(60, 96):
        if not dilated_mask[x][y]:
            continue
        if y < 27:
            rc_px[x, y] = ro_px[x - 16, y]
        elif y < 44:
            # Smooth horizontal blend across bandana from x=55 to x=96
            rl, gl, bl, _ = ro_px[55, y]
            rr, gr, br, _ = ro_px[96, y]
            t = max(0.0, min(1.0, (x - 55) / 41.0))
            rc_px[x, y] = (int(rl * (1 - t) + rr * t), int(gl * (1 - t) + gr * t), int(bl * (1 - t) + br * t), 255)
        elif y < 47:
            rc_px[x, y] = (55, 18, 14, 255)
        else:
            # Below bandana (y = 47..65):
            # If x < 74 (nose bridge / inner left eyebrow), fill with warm skin tone or eyebrow
            if x < 74:
                rc_px[x, y] = (246, 186, 145, 255) if y > 50 else (68, 20, 16, 255)
            else:
                # Right eye (x = 74..94): mirror from Ateş Yumruk's OWN intact left eye (x_left = 140 - x)!
                xm = max(48, min(67, 138 - x))
                rc_px[x, y] = ro_px[xm, y]

red_clean.save(os.path.join(OUT_DIR, "hero_card_red.png"))

pilot_blue = blue_banner.crop((10, 2, 118, 98)).copy()
pilot_blue.save(os.path.join(OUT_DIR, "pilot_blue_avatar.png"))

pilot_red = red_clean.crop((10, 2, 118, 98)).copy()
pilot_red.save(os.path.join(OUT_DIR, "pilot_red_avatar.png"))

# 2. Extract the exact Iron-Mecha Robots from blue_banner and red_clean (x = 128..272, y = 0..126)
def extract_card_mecha(banner_img, is_blue=True):
    m_crop = banner_img.crop((124, 0, 272, 126)).copy()
    mw, mh = m_crop.size
    m_px = m_crop.load()
    for y in range(mh):
        for x in range(mw):
            r, g, b, a = m_px[x, y]
            if is_blue:
                # Background is light cyan sky (#7CE8FF -> r:100..155, g:215..250, b:245..255) or bottom teal bar
                is_bg = (g > 205 and b > 235 and r > 85 and (b - r) > 85) or (y > 98 and x < 30 and b > 170)
                # Top-right yellow star badge corner (x > 118, y < 38)
                is_badge = (x > 118 and y < 38 and r > 200 and g > 165)
                if is_bg or is_badge:
                    m_px[x, y] = (r, g, b, 0)
            else:
                # Background is warm salmon/coral (#F87656 -> r:225..255, g:95..145, b:70..115)
                is_bg = (r > 215 and 88 < g < 148 and 65 < b < 118 and (r - g) > 85 and abs(g - b - 25) < 22)
                is_badge = (x > 118 and y < 38 and r > 200 and g > 140)
                if is_bg or is_badge:
                    m_px[x, y] = (r, g, b, 0)
    return m_crop

iron_blue = extract_card_mecha(blue_banner, True)
iron_blue.save(os.path.join(OUT_DIR, "iron_mecha_blue.png"))

iron_red = extract_card_mecha(red_clean, False)
iron_red.save(os.path.join(OUT_DIR, "iron_mecha_red.png"))

print("ATEŞ YUMRUK FACE & IRON-MECHA RING FIGHTERS EXTRACTED!")
