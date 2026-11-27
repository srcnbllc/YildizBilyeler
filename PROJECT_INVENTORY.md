# SPRINT 0: PROJE ANALİZİ VE ENVANTER RAPORU (`PROJECT_INVENTORY.md`)

> **Proje Adı:** Yıldız Bilyeler: Büyük Turnuva (*Star Marbles: Toy League*)  
> **Paket Kimliği (App ID):** `com.starmarbles.toyleague`  
> **Sprint Durumu:** **SPRINT 0 — PROJE ANALİZİ TAMAMLANDI (Salt-Okunur / Hiçbir Oyun Mekaniğine Dokunulmadı)**  
> **Denetim Sonucu:** `node test_rea_audit.js` ➔ **62 / 62 (%100 PASS)**

---

## 1. Yönetici Özeti ve Mevcut Teknoloji Yığını

**Yıldız Bilyeler: Büyük Turnuva**, 5–15 yaş grubu çocuklar için geliştirilmiş; **COPPA, GDPR-K, Google Play Families Policy ve Apple Kids Category (Guideline 1.3)** standartlarına %100 uyumlu, hibrit **HTML5 Canvas (2.5D/3D Perspektif Projeksiyon) + DOM/CSS3 UI + Capacitor 8.5.2 (Android & iOS)** mimarisiyle çalışan bir oyuncak robot bilye turnuva oyunudur.

- **Tek Kaynak (Single-Source-of-Truth):** Tüm oyun mantığı, arayüz ve varlıklar `www/` klasöründe bulunur.
- **Çapraz Platform Dağıtım Zinciri:** `node sync_distribution_targets.js` betiği, `www/` altındaki dosyaları SHA-256 bit-perfect doğrulamasıyla Android (`android/app/src/main/assets/public/`) ve iOS (`ios/App/App/public/`) WebView hedeflerine senkronize eder.
- **Harici Ağ Bağımlılığı Yoktur (100% Offline-First):** Ses efektleri WebAudio API ile prosedürel sentezlenir (`playCartoonSfx`), yazı tipleri sistem destekli yuvarlatılmış çocuk dostu font ailesiyle çalışır.

---

## 2. Klasör Yapısı ve Dosya Envanteri

### 2.1. Kök Dizin ve Otomasyon Araçları
| Dosya Yolu | Boyut / Tür | Görevi ve Bağlantı Zinciri |
| :--- | :--- | :--- |
| [package.json](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/package.json) | 964 B (JSON) | Capacitor 8.5.2 bağımlılıkları (`@capacitor/android`, `@capacitor/ios`, `@capacitor/haptics`, `@capacitor/screen-orientation`) ve `sync`, `test:rea`, `build:apk` komutları. |
| [capacitor.config.json](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/capacitor.config.json) | 786 B (JSON) | `com.starmarbles.toyleague` yapılandırması, yatay (`landscape`) ekran kilidi ve `#29B6F6` açılış ekranı ayarları. |
| [sync_distribution_targets.js](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/sync_distribution_targets.js) | 2.6 KB (Node.js) | `www/` içeriğini Android ve iOS `public/` klasörlerine kopyalayan ve SHA-256 özetlerini doğrulayan dağıtım aracı. |
| [test_rea_audit.js](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/test_rea_audit.js) | 7.8 KB (Node.js) | 62 maddelik otomatik mimari, COPPA kelime güvenliği, локаlizasyon (`TR`/`EN`), 4 kamera açısı, hakem seremonisi ve mobil yaşam döngüsü denetim betiği. |
| `backups/pre_ui_redesign/` | Klasör | Orijinal `index.html`, `style.css` ve `app.js` dosyalarının güvenli yedek kopyaları. |

### 2.2. Web Uygulama ve Oyun Motoru Katmanı (`www/`)
| Dosya Yolu | Satır / Boyut | Görevi ve İçerdiği Sistemler |
| :--- | :--- | :--- |
| [www/index.html](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/index.html) | 540 satır (~34 KB) | Tek Sayfa Uygulama (SPA) DOM yapısı: `#app-shell` (Üst Bar + 3 Sütunlu Hub: Kahramanlar/Atölye, Turnuvalar, Mağaza), `#arena-screen` (Üst HUD, `#arena-canvas`, Alt Kontroller, Hakem Molası çubuğu) ve Modal pencereler (`#modal-story-comic`, `#modal-parental-gate`, `#modal-daily-gift`, `#modal-settings`, `#modal-victory`, `#modal-defeat`). |
| [www/css/style.css](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/css/style.css) | 1,288 satır (~31 KB) | Merkezi `:root` renk tokenları (`#159FE8`, `#FF573D`, `#FFD43B`, `#63D957`, `#A96BEB`, `#24D4CF`, `#FF9C38`, `#F5F7FF`, `#11233D`, `#203D60`, `#EAF5FF`, `#FFC857`), 2.5D/3D oyuncak buton ve kart bileşenleri, responsive mobil kurallar. |
| [www/js/app.js](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/js/app.js) | 4,876 satır (~188 KB) | IIFE tabanlı ana oyun motoru: `localStorage` kayıt sistemi (`YILDIZ_BILYELER_TEKKEN_V40`), çift dilli (`TR`/`EN`) dil desteği, WebAudio ses/müzik sentezleyici (`playCartoonSfx`), `ParentalGateManager`, `MarbleLauncherController`, 60 FPS 2.5D/3D perspektif ring çizim motoru (`transformRingPointForCamera`, `draw3DTekkenBattleRing`, `drawIronMechaFighter`, `drawRefereeBot`, `renderFirstPersonHelmet3DArena`), 4 duygulu taraftar sistemi (`crowdMood`) ve 10 Otobot yapay zekâ profili (`AUTOBOT_ENEMY_PROFILES`). |
| [www/data/levels_config.json](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/data/levels_config.json) | JSON Veri | 10 Turnuva Bölümü (1. Ahşap Oyun Masası ➔ 10. Dijital Şampiyona Finalleri), sürtünme katsayıları, ödüller ve AI zorluk seviyeleri. |
| [www/data/game_config_3d.json](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/data/game_config_3d.json) | 111 satır (JSON) | Maç kuralları ve 3 bilye tipi (`heavy_steel`, `fast_wind`, `curve_star`) fizik/enerji parametreleri. |
| [www/data/localization.json](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/www/data/localization.json) | JSON Veri | Türkçe (`tr`) ve İngilizce (`en`) arayüz metin sözlüğü. |

### 2.3. Native Mobil Platform Entegrasyonları (`android/` & `ios/`)
| Platform | Dosya Yolu | Görevi ve Köprü (Bridge) Fonksiyonları |
| :--- | :--- | :--- |
| **Android** | [MainActivity.java](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/android/app/src/main/java/com/starmarbles/toyleague/MainActivity.java) | Capacitor `BridgeActivity`. Tam ekran (`Immersive Sticky`), ekran çentiği (`DisplayCutout`) uyumu, fiziksel geri tuşu (`window.handleAndroidBackButton()`), arka plan duraklatma (`window.onMobileAppPause()` / `onMobileAppResume()`) ve `@JavascriptInterface` `AndroidNativeTTS` (`speak`, `stop`, `vibrate` cihaz titreşimi). |
| **Android** | [AndroidManifest.xml](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/android/app/src/main/AndroidManifest.xml) | `sensorLandscape` yatay ekran kilidi ve Google Play Families / COPPA güvenlik bildirimleri. |
| **iOS** | [AppDelegate.swift](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/ios/App/App/AppDelegate.swift) | `AVAudioSession` (`.ambient` çocuk güvenli ses oturumu), `.landscapeLeft / .landscapeRight` yön kilidi ve `onMobileAppPause` / `onMobileAppResume` WKWebView bildirimleri. |
| **iOS** | [Info.plist](file:///c:/Users/sballuca/Desktop/Works/Bogaziciyonetim/Develop/AndroidProjects/YildizBilyeler/ios/App/App/Info.plist) | Apple Kids Category uyumlu, sıfır reklam takip (IDFA içermez) yapılandırması. |

---

## 3. Görsel Varlık (Asset) Envanteri (`www/assets/sprites/`)

Projede toplam **24 adet PNG görsel varlığı** bulunmaktadır:
1. **Kahraman ve Pilot Görselleri (9 Adet):**
   - `hero_card_blue.png` (82.5 KB — Mavi Fırtına Can & Aero Mecha kart görseli)
   - `hero_card_red.png` (77.8 KB — Ateş Yumruk Efe & Magma Mecha kart görseli)
   - `hero_card_prisma.png` (43.5 KB — Prizma Kuantum Mecha kart görseli)
   - `pilot_blue_avatar.png` (24.4 KB — Can pilot portresi)
   - `pilot_red_avatar.png` (21.3 KB — Efe / Rakip pilot portresi)
   - `mecha_blue_3d.png` (137.2 KB — 3D Mavi Iron-Mecha tam boy model renderı)
   - `mecha_red_3d.png` (48.5 KB — 3D Kırmızı Iron-Mecha tam boy model renderı)
   - `iron_mecha_blue.png` (43.3 KB) & `iron_mecha_red.png` (41.6 KB)
2. **Mağaza Ekipman ve Sandık Görselleri (5 Adet):**
   - `shop_flame_nozzle.png` (22.0 KB — Ateş Namlusu `+10 Güç`)
   - `shop_armored_boot.png` (20.8 KB — Zırhlı Ayak `+25 Zırh`)
   - `shop_marble_pouch1.png` (19.8 KB — Alev Küresi Bilye Paketi)
   - `shop_marble_pouch2.png` (20.1 KB — Prizma Küre Bilye Paketi)
   - `shop_gold_chest.png` (12.5 KB — Altın Sandık / Reklamsız Paketi)
3. **3D Bilye Butonları, Çekirdek ve Harita Görselleri (6 Adet):**
   - `btn_heavy_3d.png` (8.9 KB — Ağır Çelik Bilye 3D ikonu)
   - `btn_fast_3d.png` (9.2 KB — Hızlı Alev Bilyesi 3D ikonu)
   - `btn_curve_3d.png` (9.1 KB — Falso Plazma Bilyesi 3D ikonu)
   - `btn_super_3d.png` (39.5 KB — Özel Vuruş 3D amblemi)
   - `star_core_3d.png` (25.6 KB — 3D Yıldız Çekirdeği)
   - `tournament_map_bg.png` (351.3 KB — Turnuva haritası arka plan görseli)
4. **Tasarım Referans Panoları (4 Adet):** `hub_full_ref.png`, `arena_reference_full.png`, `panel_heroes_ref.png`, `panel_shop_ref.png`.

---

## 4. Mevcut Oyun Döngüsü (Game Loop) ve Katman Ayrımı Analizi

```mermaid
sequenceDiagram
    participant UI as 2D/2.5D UI Katmanı (Sabit DOM)
    participant State as GameState & Event Sistemi (app.js)
    participant World as 3D World Katmanı (#arena-canvas 60 FPS)
    participant Audio as WebAudio & Native Haptics

    UI->>State: 1. Kahraman Seç / Yükselt / Mağazadan Parça Al (saveGameState)
    UI->>State: 2. Turnuva Bölümü Başlat (startTournamentChapter(id))
    State->>World: 3. startNewRingRound(1) -> turnPhase = 'REFEREE_CALL'
    World->>Audio: 4. 3D Hakem Robotu Ortada Belirir -> Robotlar Tokalaşır -> 'DONG!' Zili (playCartoonSfx('bell'))
    UI->>State: 5. Oyuncu Hamlesi: HEDEFLE (D-Pad), SAVUN (Zıpla/Kalkan) veya BİLYE ATEŞLE (launchStarMarble)
    State->>World: 6. Göbek Çekirdeğinden Bilye Çıkar -> Darbe & 4D Sarsıntı -> Taraftar Duygusu (crowdMood) Güncellenir
    World->>State: 7. HP <= 0 veya Süre Bitimi -> handleRoundKnockout() -> 3D Hakem Kazananın Kolunu Kaldırır
    State->>UI: 8. 2 Raund Kazanan -> Zafer Ekranı (#modal-victory) veya Teşvik Edici Rövanş Ekranı (#modal-defeat)
```

1. **2D / 2.5D UI Katmanı (Sabit Ekran Koordinatları):**
   - `#app-shell` içindeki üst bar, sol karakter/atölye paneli, orta turnuva listesi ve sağ mağaza paneli tamamen DOM/CSS3 üzerinde çalışır.
   - `#arena-screen` içindeki `.arena-hud-top` (HP barları, skor `0 - 0`, `Round 1 / 3`, hakem durumu) ve `.arena-controls-bottom` (`HEDEFLE`, `KAÇ/ZIPLA`, `SAVUN`, `BİLYE GÜCÜ`, 3 Bilye ve `ÖZEL VURUŞ`) sabit ekran koordinatlarındadır; 3D kamera değişimlerinden veya darbe sarsıntısından etkilenmez.
2. **3D World Katmanı (`#arena-canvas`):**
   - `arenaLoop()` (60 FPS `requestAnimationFrame`) içinde `stepArenaPhysics()` ve `renderArenaCanvas()` çalışır.
   - `transformRingPointForCamera(wx, wy)` fonksiyonu mantıksal ring koordinatlarını 4 farklı 3D perspektif kameraya (`GTA_TPS`, `FPS_COCKPIT`, `BROADCAST`, `FIGHT_SIDE`) izdüşürür.

---

## 5. Sprint 0 Teyidi

- ✅ Mevcut proje dosyaları, motor mimarisi, ekran bileşenleri ve 24 görsel varlık eksiksiz tarandı.
- ✅ Mevcut oyun mekaniklerine, fizik motoruna, kayıt sistemine (`YILDIZ_BILYELER_TEKKEN_V40`) ve Android/iOS entegrasyonlarına **dokunulmadı**.
- ✅ Otomatik REA denetimi **62 / 62 (%100 PASS)** olarak doğrulandı.
