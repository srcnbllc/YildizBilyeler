import os
import zipfile
import json

base_dir = "YildizBilyeler_3D_Pro_Kit"
dirs = [
    f"{base_dir}/docs",
    f"{base_dir}/data",
    f"{base_dir}/scripts/Core",
    f"{base_dir}/scripts/Gameplay",
    f"{base_dir}/scripts/AI",
    f"{base_dir}/scripts/UI"
]
for d in dirs:
    os.makedirs(d, exist_ok=True)

blueprint_3d = """# Yıldız Bilyeler: Büyük Turnuva (Star Marbles: Toy League) — 3D Edition
## Kapsamlı Oyun Tasarım Dokümanı (GDD) & AI Agent Mimari Rehberi

### 1. Genel Bakış ve Teknoloji Yığını (Android & iOS)
- **Oyun Motoru:** Unity 6 (2023.2+ LTS) — Universal Render Pipeline (URP) 3D & Cross-Platform Capacitor Hybrid 3D Engine
- **Görsel Tarz:** 3D Stylized PBR (Yarı saydam polikarbonat zırhlar, sırtında dönen altın dişliler ve turkuaz enerji çekirdeği, cilalı ahşap masa dokuları, cetvel/silgi engelleri).
- **Platformlar:** Android (API 34+, Google Play Families Policy) & iOS (iOS 15+, Apple Kids Category).
- **Dil Desteği:** Türkçe (`tr`) ve İngilizce (`en`) tam yerelleştirme.

### 2. Kesin Oyun Kuralları (3-Rule Core)
1. **Kazanma Koşulu:** Arenanın merkezindeki büyük **Altın Yıldız Çekirdeğini (Star Core)** bilyelerle iterek rakibin enerji kalesine sokmak. İlk **2 Gol** atan oyuncu maçı kazanır (Best of 3). Süre (90 sn) biterse Çekirdek kimin yarı sahasındaysa o oyuncu kaybeder.
2. **5 Bölmeli Enerji Şarjörü ve Karşılıklı Atış:** Oyuncular gerçek zamanlı (Real-Time) oynar. Her oyuncunun **5 Bölmeli Enerji Barı** vardır. Her atış 1 veya 2 enerji harcar (1.2 saniyede 1 enerji yenilenir).
3. **Havada Çarpışma (Clash - BANG!):** Karşılıklı atılan bilyeler havada çarpışabilir. Ağır Çelik Bilye (Heavy) zayıf bilyeyi kırar; eşit bilyeler BANG! kıvılcımı saçarak seker.
4. **Duvar/Cetvel Sekmesi Bonusu (Bank Shot):** Arena kenarlarından veya cetvel/oyuncak engellerden en az 1 kez seken bilye **x1.5 İtme Gücü** kazanır.
"""

with open(f"{base_dir}/docs/PROJECT_BLUEPRINT_3D.md", "w", encoding="utf-8") as f:
    f.write(blueprint_3d)

with open("www/data/game_config_3d.json", "r", encoding="utf-8") as src_json:
    data_content = src_json.read()
with open(f"{base_dir}/data/game_config_3d.json", "w", encoding="utf-8") as f:
    f.write(data_content)

with open("unity_reference/Scripts/ToyLauncher3D.cs", "r", encoding="utf-8") as src_cs1:
    cs1_content = src_cs1.read()
with open(f"{base_dir}/scripts/Gameplay/ToyLauncher3D.cs", "w", encoding="utf-8") as f:
    f.write(cs1_content)

with open("unity_reference/Scripts/OnboardingManager3D.cs", "r", encoding="utf-8") as src_cs2:
    cs2_content = src_cs2.read()
with open(f"{base_dir}/scripts/Core/OnboardingManager3D.cs", "w", encoding="utf-8") as f:
    f.write(cs2_content)

extra_scripts = [
    ("unity_reference/Scripts/GameManager3D.cs", f"{base_dir}/scripts/Core/GameManager3D.cs"),
    ("unity_reference/Scripts/ToyRobotController3D.cs", f"{base_dir}/scripts/Gameplay/ToyRobotController3D.cs"),
    ("unity_reference/Scripts/StarMarbleProjectile3D.cs", f"{base_dir}/scripts/Gameplay/StarMarbleProjectile3D.cs"),
    ("unity_reference/Scripts/GoalZoneTrigger3D.cs", f"{base_dir}/scripts/Gameplay/GoalZoneTrigger3D.cs"),
    ("unity_reference/Scripts/EnemyRivalAI3D.cs", f"{base_dir}/scripts/AI/EnemyRivalAI3D.cs"),
    ("unity_reference/Scripts/BattleHUDController3D.cs", f"{base_dir}/scripts/UI/BattleHUDController3D.cs"),
]
for src_p, dst_p in extra_scripts:
    with open(src_p, "r", encoding="utf-8") as sf:
        with open(dst_p, "w", encoding="utf-8") as df:
            df.write(sf.read())

zip_name = "Yildiz_Bilyeler_3D_Pro_Mimari_ve_Kod_Paketi.zip"
with zipfile.ZipFile(zip_name, "w", zipfile.ZIP_DEFLATED) as zf:
    for root, _, files in os.walk(base_dir):
        for file in files:
            full_p = os.path.join(root, file)
            rel_p = os.path.relpath(full_p, base_dir)
            zf.write(full_p, arcname=rel_p)

print("READY:", zip_name)
