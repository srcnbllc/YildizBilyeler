# Yıldız Bilyeler: Büyük Turnuva (Star Marbles: Toy League) — 3D Edition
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
