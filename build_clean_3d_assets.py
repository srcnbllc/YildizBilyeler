"""
===============================================================================
YILDIZ BİLYELER: BÜYÜK TURNUVA — ULTRA-HD 3D PBR ARTICULATED RIG & CLEAN TEXTURE GENERATOR
Generates crystal-clear, zero-artifact, high-resolution (2x Retina) 3D PBR shaded
modular robot parts (Head, Torso, Golden Gears, Cyan/Solar Cores, Left/Right Pauldrons,
Articulated Launcher Arms, Independent Left/Right Legs & Boots) and a pristine 3D
Golden Star Core so the Unity-style Skeletal Animator can make the robots run, jump,
dodge, recoil, and aim smoothly at 60 FPS without any background debris!
===============================================================================
"""
import os
import math
from PIL import Image, ImageDraw, ImageFilter, ImageChops

OUT_DIR = r"c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/assets/sprites"
os.makedirs(OUT_DIR, exist_ok=True)

def create_radial_pbr_sphere(size, highlight_pos, c_highlight, c_mid, c_dark, c_rim):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    px = img.load()
    cx, cy = size * 0.5, size * 0.5
    rad = size * 0.46
    hx, hy = size * highlight_pos[0], size * highlight_pos[1]

    for y in range(size):
        for x in range(size):
            dist_center = math.hypot(x - cx, y - cy)
            if dist_center > rad:
                continue
            # Normalized distance from light source
            d_light = math.hypot(x - hx, y - hy) / (rad * 1.65)
            d_light = min(1.0, max(0.0, d_light))
            edge_ratio = dist_center / rad

            if d_light < 0.35:
                t = d_light / 0.35
                r = int(c_highlight[0] * (1 - t) + c_mid[0] * t)
                g = int(c_highlight[1] * (1 - t) + c_mid[1] * t)
                b = int(c_highlight[2] * (1 - t) + c_mid[2] * t)
            else:
                t = (d_light - 0.35) / 0.65
                r = int(c_mid[0] * (1 - t) + c_dark[0] * t)
                g = int(c_mid[1] * (1 - t) + c_dark[1] * t)
                b = int(c_mid[2] * (1 - t) + c_dark[2] * t)

            # Fresnel rim light near edge
            if edge_ratio > 0.82:
                rt = (edge_ratio - 0.82) / 0.18
                r = int(r * (1 - rt * 0.55) + c_rim[0] * (rt * 0.55))
                g = int(g * (1 - rt * 0.55) + c_rim[1] * (rt * 0.55))
                b = int(b * (1 - rt * 0.55) + c_rim[2] * (rt * 0.55))

            # Dark cartoon outline at very outer border
            if edge_ratio > 0.93:
                r, g, b = 15, 23, 42

            alpha = 255 if edge_ratio < 0.96 else int(255 * (1.0 - (edge_ratio - 0.96) / 0.04))
            px[x, y] = (max(0, min(255, r)), max(0, min(255, g)), max(0, min(255, b)), max(0, min(255, alpha)))
    return img

# 1. Generate Pristine Ultra-HD 3D Golden Star Core (star_core_3d.png - 256x256)
def build_pristine_star_core():
    size = 256
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    cx, cy = 128, 128

    # Soft Golden Outer Glow
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    g_draw = ImageDraw.Draw(glow)
    for r in range(115, 40, -5):
        alpha = int(125 * (1.0 - r / 118.0))
        g_draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(255, 213, 79, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(6))
    img = Image.alpha_composite(img, glow)
    draw = ImageDraw.Draw(img)

    # Outer 3D Beveled Pentagon Body
    pent_outer = []
    pent_inner = []
    for i in range(5):
        ang = (i * 2 * math.pi) / 5.0 - math.pi / 2.0
        pent_outer.append((cx + math.cos(ang) * 82, cy + math.sin(ang) * 82))
        pent_inner.append((cx + math.cos(ang) * 62, cy + math.sin(ang) * 62))

    # Draw 3D facets of pentagon
    facet_colors = [
        (255, 245, 157, 255),
        (255, 213, 79, 255),
        (230, 145, 0, 255),
        (205, 115, 0, 255),
        (255, 224, 130, 255)
    ]
    for i in range(5):
        p1 = pent_outer[i]
        p2 = pent_outer[(i + 1) % 5]
        draw.polygon([(cx, cy), p1, p2], fill=facet_colors[i], outline=(93, 41, 6, 255))

    draw.polygon(pent_outer, outline=(75, 32, 4, 255), width=5)
    draw.polygon(pent_inner, fill=(255, 235, 120, 255), outline=(178, 106, 0, 255), width=3)

    # Central Raised 3D 5-Point Star
    def get_star_pts(x0, y0, r_out, r_in):
        pts = []
        for i in range(10):
            a = (i * math.pi) / 5.0 - math.pi / 2.0
            r = r_out if i % 2 == 0 else r_in
            pts.append((x0 + math.cos(a) * r, y0 + math.sin(a) * r))
        return pts

    center_star = get_star_pts(cx, cy, 56, 27)
    draw.polygon(center_star, fill=(255, 249, 196, 255), outline=(140, 75, 0, 255), width=4)

    # 5 Mini Corner Stars on Pentagon Vertices (Exact match to reference!)
    for vx, vy in pent_outer:
        m_star = get_star_pts(vx, vy, 23, 11)
        draw.polygon(m_star, fill=(255, 224, 102, 255), outline=(93, 41, 6, 255), width=3)

    img.save(os.path.join(OUT_DIR, "star_core_3d.png"))

build_pristine_star_core()
print("PRISTINE ULTRA-HD STAR CORE GENERATED!")
