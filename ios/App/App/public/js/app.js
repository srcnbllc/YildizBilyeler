/**
 * ============================================================================
 * YILDIZ BİLYELER: BÜYÜK TURNUVA (STAR MARBLES: TOY LEAGUE) v4.0
 * TEKKEN-STYLE 1v1 IRON-MECHA MARBLE BATTLE RING EDITION (10 CHAPTERS x 3 ROUNDS = 30 ROUNDS)
 *
 * 1. HEROES & VISIBLE PILOT FACES (Matches Uploaded KAHRAMANLAR Design 1:1):
 *    - Mavi Fırtına (Can & Aero Iron-Mecha)
 *    - Ateş Yumruk (Efe & Crimson Iron-Mecha)
 *    - Prizma (Mystic Crystal Iron-Mecha)
 *
 * 2. CLEAR TEKKEN-STYLE 1v1 RING COMBAT OBJECTIVE (No confusing center Sheriff Star!):
 *    - Two Iron-Mecha robots face each other inside 10 differently themed 3D Battle Rings!
 *    - Turn-Based Tactical Exchange ("🎯 SIRA SENDE!" vs "⚠️ RAKİP SALDIRIYOR!"):
 *      * On YOUR TURN: Choose Heavy (45 DMG), Fast (30 DMG), Curve (35 DMG), or
 *        ÖZEL VURUŞ (95 DMG Repulsor Beam) to launch energy marbles from your
 *        robot's arm cannon and directly hit the rival Iron-Mecha to drain its HP!
 *      * On RIVAL'S TURN: The rival Iron-Mecha locks on and fires at you! Use
 *        🛡️ KORUMA (Guard - 80% Damage Reduction +30% Super Charge),
 *        💨 KAÇMA (Dodge - Jump over the shot for 100% Evasion!), or
 *        🦾 ZIRHLANMA (Armor Up - +30 Armor Shield & +25% Counter Damage)!
 *
 * 3. 10 CHAPTERS x 3 ROUNDS = 30 ROUNDS WITH DOPAMINE TRANSITIONS & PERK UPGRADES:
 *    - Each chapter is a Best-of-3 Rounds match with a 45-second round clock.
 *    - After winning 2 rounds (or winning Round 3), the player earns a permanent
 *      Iron-Mecha Upgrade Perk (Plazma Namlu +15 DMG, Titanyum Zırh +35 HP, or
 *      Turbo Jet +25% Super Charge) and unlocks chapter-matched Shop equipment!
 * ============================================================================
 */

(function () {
  'use strict';

  /* ==================== 1. LOCALIZATION & 10 THEMED RINGS (30 ROUNDS) ==================== */
  const LOCALIZATION_DATA = {
    UI_GAME_TITLE: { tr: 'Yıldız Bilyeler: Büyük Turnuva', en: 'Star Marbles: Toy League' },
    UI_HEADER_TITLE: { tr: 'Çekirdek Atıcılar', en: 'Core Launchers' },
    UI_BACK: { tr: 'Hikaye', en: 'Story' },
    UI_GIFTS: { tr: 'HEDİYELER', en: 'GIFTS' },
    UI_HEROES: { tr: 'KAHRAMANLAR', en: 'HEROES' },
    UI_TOURNAMENTS: { tr: 'TURNUVALAR', en: 'TOURNAMENTS' },
    UI_TOY_SHOP: { tr: 'MAĞAZA', en: 'TOY SHOP' },
    UI_SPECIAL_PARTS: { tr: 'ÖZEL PARÇALAR', en: 'SPECIAL PARTS' },
    UI_STAR_MARBLES: { tr: 'BİLYE PAKETLERİ', en: 'MARBLE PACKS' },
    UI_PLAY: { tr: 'Oyna', en: 'Play' },
    UI_COMPLETED: { tr: 'TAMAMLANDI', en: 'COMPLETED' },
    UI_UPGRADE: { tr: 'YÜKSELT', en: 'UPGRADE' },
    UI_SPEED: { tr: 'Hız', en: 'Speed' },
    UI_POWER: { tr: 'Güç', en: 'Power' },
    UI_BALANCE: { tr: 'Denge', en: 'Balance' },
    UI_SUPER_SHOT: { tr: 'ÖZEL VURUŞ', en: 'SUPER SHOT' },
    UI_NO_ADS: { tr: 'Altın Sandık veya', en: 'Gold Chest or' },
    UI_PARENTAL_GATE: { tr: 'EBEVEYN KAPISI', en: 'PARENTAL GATE' },
    UI_PARENTAL_QUESTION: { tr: 'Devam etmek için işlemi çözün: 7 x 6 = ?', en: 'Solve to continue: 7 x 6 = ?' }
  };

  const MARBLE_TYPES = {
    heavy_steel: {
      id: 'heavy_steel',
      enumIndex: 0,
      name_tr: 'Ağır Çelik Bilye',
      name_en: 'Heavy Steel Marble',
      energy_cost: 2,
      speed: 17.5,
      damage: 45,
      mass: 2.5,
      curve_factor: 0.0,
      radius: 19,
      coreColor: '#FFFFFF',
      midColor: '#90A4AE',
      outerColor: '#263238',
      trailColor: 'rgba(176, 190, 197, 0.85)'
    },
    fast_wind: {
      id: 'fast_wind',
      enumIndex: 1,
      name_tr: 'Hızlı Alev Bilyesi',
      name_en: 'Fast Flame Marble',
      energy_cost: 1,
      speed: 25.0,
      damage: 30,
      mass: 1.1,
      curve_factor: 0.0,
      radius: 15,
      coreColor: '#FFF9C4',
      midColor: '#FF6D00',
      outerColor: '#D50000',
      trailColor: 'rgba(255, 109, 0, 0.88)'
    },
    curve_star: {
      id: 'curve_star',
      enumIndex: 2,
      name_tr: 'Falso Plazma Bilyesi',
      name_en: 'Curve Plasma Marble',
      energy_cost: 1,
      speed: 20.5,
      damage: 35,
      mass: 1.3,
      curve_factor: 14.0,
      radius: 16,
      coreColor: '#E0F7FA',
      midColor: '#00E5FF',
      outerColor: '#01579B',
      trailColor: 'rgba(0, 229, 255, 0.88)'
    }
  };

  const HEROES_CONFIG = [
    {
      id: 'hero_blue',
      name_tr: 'Mavi Fırtına',
      full_tr: 'Mavi Fırtına (Can & Aero Iron-Mecha)',
      name_en: 'Blue Storm',
      full_en: 'Blue Storm (Can & Aero Iron-Mecha)',
      story_tr: 'Mahallenin dahi mucidi Can; kolundaki dev bilye topu ve göğsündeki Ark-Çekirdeğiyle Mavi Fırtına Iron-Mecha zırhını yönetir. Sırayla yapılan ring düellolarında hızlı bilyeleri ve çevik zıplama kaçışlarıyla rakiplerini nakavt eder!',
      story_en: 'Young inventor Can pilots the Blue Storm Iron-Mecha with a heavy arm-mounted marble cannon and glowing chest arc reactor!',
      speed: 8,
      power: 7,
      balance: 7,
      base_hp: 140,
      super_name_tr: 'Mavi Ark Plazma Yağmuru',
      super_name_en: 'Blue Arc Plasma Barrage',
      unlocked_default: true,
      unlock_tour: 1,
      upgrade_cost: 500,
      theme_class: 'blue-theme',
      badge_icon: '⭐',
      card_img: 'assets/sprites/hero_card_blue.png',
      avatar_img: 'assets/sprites/pilot_blue_avatar.png',
      armor_main: '#1E88E5',
      armor_light: '#64B5F6',
      armor_dark: '#0D47A1',
      visor_color: '#FFEA00',
      chest_glow: '#80D8FF'
    },
    {
      id: 'hero_red',
      name_tr: 'Ateş Yumruk',
      full_tr: 'Ateş Yumruk (Efe & Magma Iron-Mecha)',
      name_en: 'Blaze Dash',
      full_en: 'Blaze Dash (Efe & Magma Iron-Mecha)',
      story_tr: 'Kırmızı bandanalı cesur şampiyon Efe! Kızıl-Altın Iron-Mecha zırhı ve ağır namlulu kol topuyla ringe çıkar. Zırhlanma modunu açtığında hiçbir darbe onu sarsamaz, tek bir Ağır Bilye vuruşuyla rakip robotun zırhını parçalar!',
      story_en: 'Red-bandana champion Efe pilots the Crimson-Gold Magma Iron-Mecha, delivering devastating heavy marble knockouts!',
      speed: 6,
      power: 9,
      balance: 8,
      base_hp: 160,
      super_name_tr: 'Magma Yumruğu & Üçlü Alev',
      super_name_en: 'Magma Fist & Triple Flame',
      unlocked_default: true,
      unlock_tour: 1,
      upgrade_cost: 500,
      theme_class: 'red-theme',
      badge_icon: '🔥',
      card_img: 'assets/sprites/hero_card_red.png',
      avatar_img: 'assets/sprites/pilot_red_avatar.png',
      armor_main: '#E53935',
      armor_light: '#FF8A65',
      armor_dark: '#8E0000',
      visor_color: '#FFEA00',
      chest_glow: '#FFD54F'
    },
    {
      id: 'hero_prisma',
      name_tr: 'Prizma',
      full_tr: 'Prizma (Gizemli Kuantum Iron-Mecha)',
      name_en: 'Prisma',
      full_en: 'Prisma (Mystic Quantum Iron-Mecha)',
      story_tr: '5. Bölümdeki Volkanik Kamp Ringini fethedenlerin açabildiği efsanevi Kuantum Iron-Mecha! Kol topundan aynı anda 3 prizmatik enerji bilyesi ateşler ve enerji kalkanıyla gelen vuruşları yansıtır!',
      story_en: 'Legendary Quantum Iron-Mecha unlocked at Chapter 5! Fires 3 prismatic energy marbles simultaneously!',
      speed: 9,
      power: 9,
      balance: 9,
      base_hp: 185,
      super_name_tr: 'Kuantum Prizma Süpernovası',
      super_name_en: 'Quantum Prism Supernova',
      unlocked_default: false,
      unlock_tour: 5,
      upgrade_cost: 500,
      theme_class: 'blue-theme',
      badge_icon: '💎',
      item_name: 'Prizma',
      card_img: 'assets/sprites/mecha_blue_3d.png',
      avatar_img: 'assets/sprites/pilot_blue_avatar.png',
      armor_main: '#8E24AA',
      armor_light: '#EA80FC',
      armor_dark: '#4A148C',
      visor_color: '#00E5FF',
      chest_glow: '#00E5FF'
    }
  ];

  // 10 Chapters x 3 Rounds = 30 Total Rounds with Unique Rival Iron-Mecha Bosses & Themed Rings!
  const LEVELS_CONFIG = {
    game_id: 'star_marbles_toy_league_3d',
    game_version: '4.0.0-TEKKEN-RING',
    total_chapters: 10,
    total_rounds: 30,
    rounds_per_chapter: 3,
    extensible: true,
    match_rules: {
      rounds_to_win: 2,
      round_time_seconds: 45,
      max_energy: 5,
      energy_regen_per_second: 0.95
    },
    chapters: [
      {
        id: 1,
        rounds_range: 'Raund 1 - 3',
        theme_key: 'chapter_1_wood_table',
        name_tr: '1. BÖLÜM: Ahşap Oda Ringi (Eğitim)',
        name_en: 'CHAPTER 1: Playroom Ring (Onboarding)',
        story_tr: 'Eğitim Düellosu: Sırayla atış yapmayı, 🛡️ Koruma, 💨 Kaçma ve 🦾 Zırhlanma taktiklerini öğrenerek Antrenman Robotunu 2 raundda nakavt et!',
        boss_name_tr: 'MK-1 Antrenman Robotu',
        boss_name_en: 'MK-1 Training Bot',
        boss_hp: 100,
        boss_dmg: 22,
        boss_main: '#E53935',
        boss_light: '#FF8A65',
        boss_dark: '#8E0000',
        ring_floor: '#8D5524',
        ring_mat: '#C68642',
        ring_rope: '#29B6F6',
        unlocks_item_tr: 'Ateş Namlusu (+10 Hasar)',
        is_onboarding: true,
        friction: 0.99,
        obstacles: ['training_ring', 'turn_based_tutorial'],
        reward_coins: 150,
        boss_ai_level: 1,
        ai_difficulty: 0.25,
        icon: '🥊'
      },
      {
        id: 2,
        rounds_range: 'Raund 4 - 6',
        theme_key: 'chapter_2_kids_park',
        name_tr: '2. BÖLÜM: Kum Fırtınası Ringi',
        name_en: 'CHAPTER 2: Sandstorm Battle Ring',
        story_tr: 'Çocuk Parkı kum sahasında Kum Golemi MK-2 seni bekliyor! Ağır çekiç bilyelerine karşı 💨 Kaçma (Zıplama) kullanarak sıyrıl!',
        boss_name_tr: 'MK-2 Kum Golemi Mecha',
        boss_name_en: 'MK-2 Sand Golem Mecha',
        boss_hp: 135,
        boss_dmg: 26,
        boss_main: '#FB8C00',
        boss_light: '#FFE082',
        boss_dark: '#E65100',
        ring_floor: '#2E7D32',
        ring_mat: '#66BB6A',
        ring_rope: '#FFD54F',
        unlocks_item_tr: 'Zırhlı Ayak (+20 Zırh)',
        is_onboarding: false,
        friction: 0.985,
        obstacles: ['sand_ring', 'heavy_guard'],
        reward_coins: 200,
        boss_ai_level: 2,
        ai_difficulty: 0.35,
        icon: '🏜️'
      },
      {
        id: 3,
        rounds_range: 'Raund 7 - 9',
        theme_key: 'chapter_3_toy_workshop',
        name_tr: '3. BÖLÜM: Çelik Dişli Atölye Ringi',
        name_en: 'CHAPTER 3: Steel Gear Workshop Ring',
        story_tr: 'Kıvılcımlar saçan Oyuncak Atölyesi ringinde Çelik Titan MK-3 zırhlanarak dövüşüyor. Ağır (2⚡) bilyelerle kalkanını kır!',
        boss_name_tr: 'MK-3 Çelik Titan',
        boss_name_en: 'MK-3 Steel Titan',
        boss_hp: 165,
        boss_dmg: 30,
        boss_main: '#546E7A',
        boss_light: '#B0BEC5',
        boss_dark: '#263238',
        ring_floor: '#8F561D',
        ring_mat: '#D4893B',
        ring_rope: '#FF7043',
        unlocks_item_tr: 'Çelik Delici Bilye Seti',
        is_onboarding: false,
        friction: 0.99,
        obstacles: ['gear_ring', 'armor_shield'],
        reward_coins: 250,
        boss_ai_level: 3,
        ai_difficulty: 0.45,
        icon: '⚙️'
      },
      {
        id: 4,
        rounds_range: 'Raund 10 - 12',
        theme_key: 'chapter_4_skate_park',
        name_tr: '4. BÖLÜM: Neon Kaykay Ringi',
        name_en: 'CHAPTER 4: Neon Skate Ring',
        story_tr: 'Çok hızlı hareket eden Turbo Jet MK-4, atışlarından kaçmaya çalışır. Falso (Curve) bilyesiyle onu havada yakala!',
        boss_name_tr: 'MK-4 Turbo Jet Mecha',
        boss_name_en: 'MK-4 Turbo Jet Mecha',
        boss_hp: 195,
        boss_dmg: 33,
        boss_main: '#00ACC1',
        boss_light: '#84FFFF',
        boss_dark: '#006064',
        ring_floor: '#263238',
        ring_mat: '#455A64',
        ring_rope: '#00E5FF',
        unlocks_item_tr: 'Manyetik Falso Modülü',
        is_onboarding: false,
        friction: 0.993,
        obstacles: ['neon_ring', 'fast_dodge_ai'],
        reward_coins: 320,
        boss_ai_level: 4,
        ai_difficulty: 0.55,
        icon: '🛹'
      },
      {
        id: 5,
        rounds_range: 'Raund 13 - 15',
        theme_key: 'chapter_5_nature_camp',
        name_tr: '5. BÖLÜM: Kamp Ateşi Volkan Ringi (Prizma)',
        name_en: 'CHAPTER 5: Campfire Volcano Ring (Prisma)',
        story_tr: '15. Raund Boss Savaşı! Bu bölümü kazandığında 3. Efsanevi Kahraman PRİZMA Iron-Mecha takımına katılır!',
        boss_name_tr: 'MK-5 Volkan Muhafızı',
        boss_name_en: 'MK-5 Volcano Guardian',
        boss_hp: 230,
        boss_dmg: 36,
        boss_main: '#D84315',
        boss_light: '#FFAB91',
        boss_dark: '#870000',
        ring_floor: '#1B5E20',
        ring_mat: '#388E3C',
        ring_rope: '#FF6D00',
        unlocks_item_tr: 'Gizemli Kahraman: PRİZMA MECHA!',
        is_onboarding: false,
        friction: 0.99,
        obstacles: ['volcano_ring', 'prisma_unlock'],
        reward_coins: 400,
        boss_ai_level: 5,
        ai_difficulty: 0.62,
        icon: '🌋'
      },
      {
        id: 6,
        rounds_range: 'Raund 16 - 18',
        theme_key: 'chapter_6_funfair',
        name_tr: '6. BÖLÜM: Karnaval Lazer Ringi',
        name_en: 'CHAPTER 6: Carnival Laser Ring',
        story_tr: 'Renkli Lunaparkın ortasındaki ışıklı ringde Palyaço Mecha MK-6 çift falsolu küreler fırlatıyor. 🛡️ Koruma ile enerji topla!',
        boss_name_tr: 'MK-6 Karnaval Ustası',
        boss_name_en: 'MK-6 Carnival Jester',
        boss_hp: 265,
        boss_dmg: 40,
        boss_main: '#AB47BC',
        boss_light: '#F48FB1',
        boss_dark: '#4A148C',
        ring_floor: '#4A148C',
        ring_mat: '#7B1FA2',
        ring_rope: '#FF4081',
        unlocks_item_tr: 'Lazer Nişan Dürbünü',
        is_onboarding: false,
        friction: 0.992,
        obstacles: ['carnival_ring', 'double_curve'],
        reward_coins: 500,
        boss_ai_level: 6,
        ai_difficulty: 0.70,
        icon: '🎪'
      },
      {
        id: 7,
        rounds_range: 'Raund 19 - 21',
        theme_key: 'chapter_7_arcade_hall',
        name_tr: '7. BÖLÜM: Siber Atari Ringi',
        name_en: 'CHAPTER 7: Cyber Arcade Ring',
        story_tr: 'Neon ızgaralı Siber Ringde Siber Samuray MK-7 çok hızlı karşı saldırı yapıyor. 🦾 Zırhlanma ile hasarı emip Özel Vuruş indir!',
        boss_name_tr: 'MK-7 Siber Samuray',
        boss_name_en: 'MK-7 Cyber Samurai',
        boss_hp: 300,
        boss_dmg: 44,
        boss_main: '#283593',
        boss_light: '#7986CB',
        boss_dark: '#0D1B3E',
        ring_floor: '#1A237E',
        ring_mat: '#303F9F',
        ring_rope: '#00E5FF',
        unlocks_item_tr: 'Siber Plazma Kalkanı',
        is_onboarding: false,
        friction: 0.994,
        obstacles: ['cyber_ring', 'counter_ai'],
        reward_coins: 620,
        boss_ai_level: 7,
        ai_difficulty: 0.78,
        icon: '🕹️'
      },
      {
        id: 8,
        rounds_range: 'Raund 22 - 24',
        theme_key: 'chapter_8_crystal_stadium',
        name_tr: '8. BÖLÜM: Büyük Kristal Ring',
        name_en: 'CHAPTER 8: Grand Crystal Ring',
        story_tr: 'Kristal Stadyumun şampiyonu Elmas Zırhlı MK-8! Her raund başında kristal kalkan açar.',
        boss_name_tr: 'MK-8 Kristal Şövalye',
        boss_name_en: 'MK-8 Crystal Knight',
        boss_hp: 340,
        boss_dmg: 48,
        boss_main: '#00838F',
        boss_light: '#80DEEA',
        boss_dark: '#004D40',
        ring_floor: '#004D40',
        ring_mat: '#00796B',
        ring_rope: '#84FFFF',
        unlocks_item_tr: 'Prizmatik Süper Çekirdek',
        is_onboarding: false,
        friction: 0.993,
        obstacles: ['crystal_ring', 'shield_regen'],
        reward_coins: 750,
        boss_ai_level: 8,
        ai_difficulty: 0.85,
        icon: '💎'
      },
      {
        id: 9,
        rounds_range: 'Raund 25 - 27',
        theme_key: 'chapter_9_space_station',
        name_tr: '9. BÖLÜM: Galaktik Uzay Ringi',
        name_en: 'CHAPTER 9: Galactic Space Ring',
        story_tr: 'Yarı final! Yerçekimsiz Uzay Üssü ringinde Kozmik Komutan MK-9 ile 3 raundluk nefes kesen düello!',
        boss_name_tr: 'MK-9 Kozmik Komutan',
        boss_name_en: 'MK-9 Cosmic Commander',
        boss_hp: 385,
        boss_dmg: 52,
        boss_main: '#37474F',
        boss_light: '#90CAF9',
        boss_dark: '#102027',
        ring_floor: '#0D1B3E',
        ring_mat: '#1A237E',
        ring_rope: '#448AFF',
        unlocks_item_tr: 'Kuantum İtici Kanatlar',
        is_onboarding: false,
        friction: 0.996,
        obstacles: ['space_ring', 'zero_g_jump'],
        reward_coins: 920,
        boss_ai_level: 9,
        ai_difficulty: 0.92,
        icon: '🚀'
      },
      {
        id: 10,
        rounds_range: 'Raund 28 - 30 (BÜYÜK FİNAL)',
        theme_key: 'chapter_10_digital_finals',
        name_tr: '10. BÖLÜM: Dijital Şampiyona Final Ringi',
        name_en: 'CHAPTER 10: Grand Finale Championship Ring',
        story_tr: '30. Raund Büyük Final! Yıldız Çekirdeklerini saklayan Gölge Koleksiyoncusu\'nun Dev İmparator Iron-Mecha\'sını yen ve Altın Kupayı kaldır!',
        boss_name_tr: 'GÖLGE İMPARATORU MECHA',
        boss_name_en: 'SHADOW EMPEROR MECHA',
        boss_hp: 440,
        boss_dmg: 58,
        boss_main: '#311B92',
        boss_light: '#FFD54F',
        boss_dark: '#12005E',
        ring_floor: '#1A0836',
        ring_mat: '#311B92',
        ring_rope: '#FFD54F',
        unlocks_item_tr: 'BÜYÜK KRİSTAL ŞAMPİYONLUK KUPASI!',
        is_onboarding: false,
        friction: 0.994,
        obstacles: ['final_ring', 'emperor_boss'],
        reward_coins: 1500,
        boss_ai_level: 10,
        ai_difficulty: 1.0,
        icon: '🏆'
      }
    ]
  };

  /* ==================== 2. FAMILIES POLICY & COPPA AD CONFIGURATION ==================== */
  const FamiliesAdConfig = {
    tagForChildDirectedTreatment: true,
    tagForUnderAgeOfConsent: true,
    maxAdContentRating: 'G',
    nonPersonalizedAdsOnly: true,
    isNoAdsPurchased: false
  };

  /* ==================== 3. LOCAL SAVE SYSTEM ==================== */
  const SAVE_STORAGE_KEY = 'YILDIZ_BILYELER_TEKKEN_V40';

  const defaultGameState = {
    language: 'tr',
    audioMuted: false,
    coins: 2450,
    gems: 120,
    selectedHeroId: 'hero_blue',
    selectedMarbleType: 'fast_wind',
    unlockedTours: 2,
    completedTours: { 1: { stars: 3 } },
    heroLevels: {
      hero_blue: { level: 1, speed: 8, power: 7, balance: 7, bonusHp: 0, bonusDmg: 0, unlocked: true },
      hero_red: { level: 1, speed: 6, power: 9, balance: 8, bonusHp: 0, bonusDmg: 0, unlocked: true },
      hero_prisma: { level: 1, speed: 9, power: 9, balance: 9, bonusHp: 0, bonusDmg: 0, unlocked: false }
    },
    ownedParts: {
      part_fast_launcher: 1,
      part_balance_legs: 1,
      marble_star_pack: 1,
      marble_rainbow_pack: 0
    },
    unlockedPerks: [],
    noAdsActive: false,
    seenOpeningComic: false
  };

  let gameState = loadGameState();

  function loadGameState() {
    try {
      const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultGameState));
      const parsed = JSON.parse(raw);
      return Object.assign({}, JSON.parse(JSON.stringify(defaultGameState)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultGameState));
    }
  }

  function saveGameState() {
    try {
      window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(gameState));
    } catch (e) {
      // Safe offline fallback
    }
  }

  /* ==================== 4. SOUND EFFECTS, MOBILE HAPTICS & CROSS-PLATFORM POLYFILLS ==================== */
  // Polyfill CanvasRenderingContext2D.prototype.roundRect for older iOS Safari/WKWebView & Android WebView
  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, radii) {
      let r = typeof radii === 'number' ? radii : (Array.isArray(radii) ? radii[0] : 6);
      r = Math.max(0, Math.min(r, Math.min(w, h) / 2));
      this.moveTo(x + r, y);
      this.arcTo(x + w, y, x + w, y + h, r);
      this.arcTo(x + w, y + h, x, y + h, r);
      this.arcTo(x, y + h, x, y, r);
      this.arcTo(x, y, x + w, y, r);
      this.closePath();
      return this;
    };
  }

  let audioCtx = null;
  let mobilePausedByLifecycle = false;

  function triggerMobileHaptic(durationMs) {
    try {
      const ms = durationMs || 25;
      if (window.AndroidNativeTTS && typeof window.AndroidNativeTTS.vibrate === 'function') {
        window.AndroidNativeTTS.vibrate(ms);
      } else if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(ms);
      }
    } catch (e) {
      // Safe fallback on devices without vibration hardware
    }
  }

  function unlockMobileWebAudio() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
    } catch (e) {
      // Ignore audio unlock errors
    }
  }

  function playCartoonSfx(type) {
    if (gameState.audioMuted) return;
    if (type === 'bell' || type === 'bang' || type === 'goal') {
      triggerMobileHaptic(45);
    } else if (type === 'launch' || type === 'shield') {
      triggerMobileHaptic(20);
    }
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === 'bell') {
        // Authentic Championship Boxing Ring Bell ("DONG-DONG!")
        const freqs = [880, 1320, 1760];
        freqs.forEach((f, idx) => {
          const bOsc = audioCtx.createOscillator();
          const bGain = audioCtx.createGain();
          bOsc.type = idx === 0 ? 'sine' : 'triangle';
          bOsc.frequency.setValueAtTime(f, now);
          bGain.gain.setValueAtTime(0.24 / (idx + 1), now);
          bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
          bOsc.connect(bGain);
          bGain.connect(audioCtx.destination);
          bOsc.start(now);
          bOsc.stop(now + 0.86);
        });
        return;
      } else if (type === 'whistle') {
        // Referee Call Whistle before Center Handshake
        osc.type = 'sine';
        osc.frequency.setValueAtTime(2200, now);
        osc.frequency.setValueAtTime(2450, now + 0.08);
        osc.frequency.setValueAtTime(2150, now + 0.16);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.29);
        return;
      } else if (type === 'cheer') {
        // Stadium Crowd Roar & Cheering Wave
        const bufferSize = audioCtx.sampleRate * 0.65;
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
        }
        const whiteNoise = audioCtx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(950, now);
        const cGain = audioCtx.createGain();
        cGain.gain.setValueAtTime(0.22, now);
        cGain.gain.exponentialRampToValueAtTime(0.01, now + 0.64);
        whiteNoise.connect(filter);
        filter.connect(cGain);
        cGain.connect(audioCtx.destination);
        whiteNoise.start(now);
        return;
      } else if (type === 'launch') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(740, now + 0.14);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'bang') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.2);
        gain.gain.setValueAtTime(0.24, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.21);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (type === 'shield') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(920, now + 0.16);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (type === 'goal' || type === 'upgrade') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.28);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch (e) {
      // Ignore audio errors
    }
  }

  function showToast(msg) {
    const banner = document.getElementById('toast-banner');
    if (!banner) return;
    banner.textContent = msg;
    banner.classList.add('visible');
    clearTimeout(banner._timer);
    banner._timer = setTimeout(() => {
      banner.classList.remove('visible');
    }, 2500);
  }

  /* ==================== 5. HUB UI: KAHRAMANLAR (EXACT MATCH TO UPLOADED HEROES IMAGE) ==================== */
  const SpriteAtlas = {
    pilotBlue: null,
    pilotRed: null
  };

  function preload3DSpriteAtlas() {
    if (typeof Image === 'undefined') return;
    const pb = new Image();
    pb.src = 'assets/sprites/pilot_blue_avatar.png';
    pb.onload = () => { SpriteAtlas.pilotBlue = pb; };

    const pr = new Image();
    pr.src = 'assets/sprites/pilot_red_avatar.png';
    pr.onload = () => { SpriteAtlas.pilotRed = pr; };
  }

  function t(key) {
    const lang = gameState.language === 'en' ? 'en' : 'tr';
    return (LOCALIZATION_DATA[key] && LOCALIZATION_DATA[key][lang]) || key;
  }

  // Custom Skin Color Override State for Sprint 2 Robot Selection & Workshop
  let heroSkinColorOverrides = {};

  window.setHeroCustomSkinColor = function (heroId, mainHex, lightHex, darkHex) {
    heroSkinColorOverrides[heroId] = { main: mainHex, light: lightHex, dark: darkHex };
    playCartoonSfx('upgrade');
    updateAllHubUI();
    showToast('🎨 Robot Zırh Rengi & Aksesuar Teması Güncellendi!');
  };

  window.focusHubPanel = function (panelKey) {
    document.querySelectorAll('.hub-nav-shortcut').forEach((btn, idx) => {
      const match = (panelKey === 'heroes' && idx === 0) || (panelKey === 'tournaments' && idx === 1) || (panelKey === 'shop' && idx === 2);
      if (match) btn.classList.add('active');
      else btn.classList.remove('active');
    });
    const selectorMap = {
      heroes: '.heroes-panel',
      tournaments: '.tournaments-panel',
      shop: '.toy-shop-panel'
    };
    const el = document.querySelector(selectorMap[panelKey]);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  window.startActiveTournamentQuickPlay = function () {
    const activeTourId = Math.min(LEVELS_CONFIG.total_chapters, Math.max(1, gameState.unlockedTours || 1));
    window.startTournamentChapter(activeTourId);
  };

  function renderHeroesPanel() {
    const container = document.getElementById('heroes-list-container');
    if (!container) return;
    const isTr = gameState.language !== 'en';

    const activeHero = HEROES_CONFIG.find((h) => h.id === gameState.selectedHeroId) || HEROES_CONFIG[0];
    const activeState = gameState.heroLevels[activeHero.id] || {
      level: 1,
      speed: activeHero.speed,
      power: activeHero.power,
      balance: activeHero.balance,
      bonusHp: 0,
      bonusDmg: 0
    };
    const prismaUnlocked = gameState.heroLevels.hero_prisma.unlocked || gameState.unlockedTours > 5;
    if (prismaUnlocked) gameState.heroLevels.hero_prisma.unlocked = true;

    const activeDisplayName = isTr ? activeHero.name_tr : activeHero.name_en;
    const activeTotalHp = (activeHero.base_hp || 140) + (activeState.bonusHp || 0);
    const activeModel3DImg = activeHero.id === 'hero_red' ? 'assets/sprites/mecha_red_3d.png' : 'assets/sprites/mecha_blue_3d.png';
    const faceExpr = activeHero.id === 'hero_red' ? '😤 Cesur & Ateşli' : (activeHero.id === 'hero_prisma' ? '✨ Bilge & Kuantum' : '😄 Neşeli & Çevik');
    const equippedNozzle = (gameState.ownedParts && gameState.ownedParts.part_fast_launcher) || 1;
    const equippedBoots = (gameState.ownedParts && gameState.ownedParts.part_balance_legs) || 1;

    // 1. SPRINT 2: Large 2.5D/3D Robot Preview Stage with Facial Expression, Color Swatches & Equipped Accessories!
    const spotlightStageHtml = `
      <div class="hero-25d-spotlight-stage">
        <img src="${activeModel3DImg}" alt="${activeDisplayName}" class="hero-25d-model-img" />
        <div style="flex:1; display:flex; flex-direction:column; gap:3px;">
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <span class="mecha-hero-name" style="font-size:15px;">${activeDisplayName}</span>
            <span class="hero-expression-pill">${faceExpr}</span>
          </div>
          <div style="font-size:10.5px; font-weight:800; color:#EAF5FF;">
            ⚙️ Aksesuar: 🔥Namlu Sv.${equippedNozzle} • 🦿Ayak Sv.${equippedBoots}
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; margin-top:2px;">
            <div class="color-skin-swatches" title="Robot Zırh Rengi Seç">
              <span class="skin-dot" style="background:#159FE8;" onclick="window.setHeroCustomSkinColor('${activeHero.id}','#159FE8','#24D4CF','#203D60')"></span>
              <span class="skin-dot" style="background:#FF573D;" onclick="window.setHeroCustomSkinColor('${activeHero.id}','#FF573D','#FF9C38','#8E0000')"></span>
              <span class="skin-dot" style="background:#A96BEB;" onclick="window.setHeroCustomSkinColor('${activeHero.id}','#A96BEB','#24D4CF','#11233D')"></span>
              <span class="skin-dot" style="background:#63D957;" onclick="window.setHeroCustomSkinColor('${activeHero.id}','#63D957','#FFD43B','#11233D')"></span>
            </div>
            <button class="btn-story-mini" onclick="window.showHeroStorySpotlight('${activeHero.id}')">📖 Hikaye</button>
          </div>
        </div>
      </div>
    `;

    // 2. Hero Selection Cards
    const cardsHtml = HEROES_CONFIG.map((hero) => {
      const isSelected = gameState.selectedHeroId === hero.id;
      const hState = gameState.heroLevels[hero.id] || { level: 1, unlocked: hero.unlocked_default };
      const isUnlocked = hState.unlocked || hero.unlocked_default || (hero.id === 'hero_prisma' && prismaUnlocked);
      const displayName = isTr ? hero.name_tr : hero.name_en;
      const themeCls = hero.id === 'hero_prisma' ? 'purple-theme' : hero.theme_class;
      const totalHp = (hero.base_hp || 140) + (hState.bonusHp || 0);

      return `
        <div class="mecha-hero-card ${themeCls} ${isSelected ? 'selected' : ''}"
             id="card-${hero.id}"
             onclick="window.selectHero('${hero.id}')">
          <div class="mecha-card-top" style="height:62px;">
            <div class="mecha-badge-corner">${isUnlocked ? `${hero.badge_icon} Sv.${hState.level || 1}` : '🔒 5.Bölüm'}</div>
            ${isSelected ? `<div class="mecha-selected-pill">✔ SEÇİLİ</div>` : ''}
            <img src="${hero.card_img}" alt="${displayName}"
                 style="width:100%; height:62px; object-fit:cover; display:block; ${isUnlocked ? '' : 'filter:brightness(0.22) contrast(1.25);'}" />
          </div>
          <div class="mecha-card-footer">
            <div>
              <div class="mecha-hero-name" style="font-size:14px;">${displayName}</div>
              <div style="font-size:10px; font-weight:800; color:#EAF5FF;">🛡️ ${totalHp} HP • ⚡ Hız ${hState.speed || hero.speed} • 💥 Güç ${hState.power || hero.power}</div>
            </div>
            ${isUnlocked ? `
              <button class="btn-story-mini" onclick="event.stopPropagation(); window.showHeroStorySpotlight('${hero.id}')">
                📖 Tanıtım
              </button>
            ` : `
              <button class="btn-story-mini" style="border-color:#FFD43B; background:#11233D;" onclick="event.stopPropagation(); window.upgradeHero('hero_prisma')">
                ★ 500 Aç
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');

    const speedSegments = Math.min(6, Math.max(2, Math.round((activeState.speed || 8) / 2)));
    const powerSegments = Math.min(6, Math.max(2, Math.round((activeState.power || 7) / 2)));
    const armorSegments = Math.min(6, Math.max(2, Math.round(((activeState.balance || 7) + Math.floor((activeState.bonusHp || 0) / 25)) / 2)));

    let speedCellsHtml = '';
    let powerCellsHtml = '';
    let armorCellsHtml = '';
    for (let i = 1; i <= 6; i++) {
      speedCellsHtml += `<div class="seg-cell ${i <= speedSegments ? 'active-cyan' : ''}"></div>`;
      powerCellsHtml += `<div class="seg-cell ${i <= powerSegments ? 'active-orange' : ''}"></div>`;
      armorCellsHtml += `<div class="seg-cell ${i <= armorSegments ? 'active-green' : ''}"></div>`;
    }

    const workshopPanelHtml = `
      <div class="hero-upgrade-control-box" id="robot-workshop-box">
        <div class="workshop-header-row">
          <span>🛠️ ROBOT ATÖLYESİ (${activeDisplayName})</span>
          <span style="color:#63D957;">Sv.${activeState.level || 1} ➔ Sv.${(activeState.level || 1) + 1}</span>
        </div>

        <div class="stats-upgrade-col">
          <div class="segmented-stat-row">
            <span>⚡ ${t('UI_SPEED')}</span>
            <div class="segments-track">${speedCellsHtml}</div>
            <span style="color:#24D4CF; text-align:right;">${activeState.speed}/12</span>
          </div>
          <div class="segmented-stat-row">
            <span>💥 ${t('UI_POWER')}</span>
            <div class="segments-track">${powerCellsHtml}</div>
            <span style="color:#FF9C38; text-align:right;">${activeState.power}/12</span>
          </div>
          <div class="segmented-stat-row">
            <span>🛡️ Savunma</span>
            <div class="segments-track">${armorCellsHtml}</div>
            <span style="color:#63D957; text-align:right;">${activeTotalHp}</span>
          </div>

          <button class="btn-upgrade-big" onclick="window.upgradeHero('${activeHero.id}')">
            <span>⬆️ ${t('UI_UPGRADE')} (+20 HP &amp; +6 Güç)</span>
            <span style="background:#11233D; color:#FFD43B; padding:2px 8px; border-radius:7px; font-size:11.5px;">★ 500</span>
          </button>
        </div>
      </div>
    `;

    container.innerHTML = spotlightStageHtml + cardsHtml + workshopPanelHtml;
  }

  window.showHeroStorySpotlight = function (heroId) {
    const hero = HEROES_CONFIG.find((h) => h.id === heroId) || HEROES_CONFIG[0];
    const isTr = gameState.language !== 'en';
    const spotlight = document.getElementById('hero-lore-spotlight');
    if (spotlight) {
      spotlight.textContent = isTr
        ? `${hero.full_tr}: ${hero.story_tr}`
        : `${hero.full_en}: ${hero.story_en}`;
    }
    window.openStoryComicModal();
  };

  function renderTournamentsMap() {
    const container = document.getElementById('tournaments-road-container');
    if (!container) return;
    const isTr = gameState.language !== 'en';

    container.innerHTML = LEVELS_CONFIG.chapters.map((ch) => {
      const isCompleted = Boolean(gameState.completedTours[ch.id]);
      const isActive = ch.id === gameState.unlockedTours;
      const isLocked = ch.id > gameState.unlockedTours;

      const title = isTr ? ch.name_tr : ch.name_en;
      const diffStarsCount = Math.min(5, Math.max(1, Math.ceil((ch.boss_ai_level || ch.id) / 2)));
      const diffStarsStr = '★'.repeat(diffStarsCount) + '☆'.repeat(5 - diffStarsCount);
      const diffLabel = ch.id <= 2 ? 'Kolay' : (ch.id <= 5 ? 'Orta' : (ch.id <= 8 ? 'Zor' : 'Şampiyon'));

      let rightActionHtml = '';
      if (isCompleted) {
        rightActionHtml = `
          <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px;">
            <div class="badge-completed">✔ ${t('UI_COMPLETED')}</div>
            <button class="btn-play-tour" style="padding:5px 14px; font-size:13px;" onclick="window.startTournamentChapter(${ch.id})">
              ⭐⭐⭐ ${t('UI_PLAY')}
            </button>
          </div>
        `;
      } else if (isActive) {
        rightActionHtml = `
          <button class="btn-play-tour active-pulse" id="btn-play-tour-${ch.id}" onclick="window.startTournamentChapter(${ch.id})">
            🥊 ${t('UI_PLAY')}
          </button>
        `;
      } else {
        rightActionHtml = `
          <div class="lock-pill">
            🔒 <span>+${ch.reward_coins} ★</span>
          </div>
        `;
      }

      return `
        <div class="tour-stage-island ${isActive ? 'active-tour' : ''} ${isLocked ? 'locked-tour' : ''}"
             id="tour-island-${ch.id}">
          <div class="island-visual" style="background:${ch.ring_floor}; border-color:${ch.ring_rope}; flex-direction:column;">
            <span style="font-size:24px;">${ch.icon}</span>
            <span style="font-size:9px; font-weight:900; color:#F5F7FF; background:rgba(17,35,61,0.75); padding:1px 5px; border-radius:4px;">3 RAUND</span>
          </div>
          <div class="island-meta">
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:4px;">
              <div class="island-title">${title} <span style="font-size:11px; color:#FFD43B;">(${ch.rounds_range})</span></div>
              <span style="background:#11233D; color:#FFD43B; font-size:10px; font-weight:900; padding:1px 7px; border-radius:6px;">⚡ Zorluk: ${diffLabel} (${diffStarsStr})</span>
            </div>
            <div class="island-subtitle" style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-top:2px;">
              <span style="display:inline-flex; align-items:center; gap:4px; background:#203D60; color:#F5F7FF; padding:2px 7px; border-radius:7px; font-size:11px;">
                <img src="assets/sprites/pilot_red_avatar.png" alt="Rakip" style="width:16px; height:16px; border-radius:50%; border:1px solid #FF573D;" />
                Rakip: <strong>${isTr ? ch.boss_name_tr : ch.boss_name_en} (${ch.boss_hp} HP)</strong>
              </span>
              <span style="background:#FFC857; color:#11233D; padding:2px 7px; border-radius:7px; font-size:11px; font-weight:900;">
                🎁 Ödül: ${ch.unlocks_item_tr} (+${ch.reward_coins} ★)
              </span>
            </div>
            <div style="font-size:11px; color:#203D60; font-weight:800;">
              ${ch.story_tr}
            </div>
          </div>
          ${rightActionHtml}
        </div>
      `;
    }).join('');
  }

  function updateLocalizationUI() {
    const isTr = gameState.language !== 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && LOCALIZATION_DATA[key]) {
        el.textContent = LOCALIZATION_DATA[key][isTr ? 'tr' : 'en'];
      }
    });

    const langBadge = document.getElementById('lang-badge-text');
    if (langBadge) langBadge.textContent = isTr ? 'TR' : 'EN';
  }

  function updateAllHubUI() {
    const coinsEl = document.getElementById('hud-coins');
    const gemsEl = document.getElementById('hud-gems');
    if (coinsEl) coinsEl.textContent = String(gameState.coins);
    if (gemsEl) gemsEl.textContent = String(gameState.gems);

    // Update Store Ownership Badges dynamically
    if (gameState.ownedParts) {
      const fEl = document.getElementById('owned-part_fast_launcher');
      if (fEl) fEl.textContent = `Sahip: Sv.${gameState.ownedParts.part_fast_launcher || 1} • Hız & Hasar`;
      const bEl = document.getElementById('owned-part_balance_legs');
      if (bEl) bEl.textContent = `Sahip: Sv.${gameState.ownedParts.part_balance_legs || 1} • Denge & HP`;
      const sEl = document.getElementById('owned-marble_star_pack');
      if (sEl) sEl.textContent = `Sahip: ${gameState.ownedParts.marble_star_pack || 1} • Alev İzi`;
      const rEl = document.getElementById('owned-marble_rainbow_pack');
      if (rEl) rEl.textContent = `Sahip: ${gameState.ownedParts.marble_rainbow_pack || 0} • Gökkuşağı`;
    }

    updateLocalizationUI();
    renderHeroesPanel();
    renderTournamentsMap();
  }

  /* ==================== 6. HERO SELECTION, UPGRADES, PERKS & TOY SHOP ==================== */
  window.selectHero = function (heroId) {
    const hero = HEROES_CONFIG.find((h) => h.id === heroId);
    if (!hero) return;
    const hState = gameState.heroLevels[heroId];

    if (!hState.unlocked && gameState.unlockedTours <= hero.unlock_tour) {
      showToast(
        gameState.language === 'en'
          ? 'Complete Chapter 5 or click UPGRADE (500) to unlock Prisma Iron-Mecha!'
          : 'Prizma Iron-Mecha\'yı açmak için 5. Bölümü geç veya YÜKSELT (500 Altın) butonuna bas!'
      );
      return;
    }

    gameState.selectedHeroId = heroId;
    saveGameState();
    playCartoonSfx('upgrade');
    updateAllHubUI();
    showToast(
      gameState.language === 'en'
        ? `${hero.full_en} ready for the Ring!`
        : `${hero.full_tr} ringe çıkmaya hazır!`
    );
  };

  window.upgradeHero = function (heroId) {
    const hero = HEROES_CONFIG.find((h) => h.id === heroId);
    if (!hero) return;
    const hState = gameState.heroLevels[heroId];

    if (gameState.coins < hero.upgrade_cost) {
      showToast(
        gameState.language === 'en'
          ? 'Not enough gold coins!'
          : 'Yeterli altın yok!'
      );
      return;
    }

    gameState.coins -= hero.upgrade_cost;
    hState.unlocked = true;
    hState.level = (hState.level || 1) + 1;
    hState.speed = Math.min(12, hState.speed + 1);
    hState.power = Math.min(12, hState.power + 1);
    hState.balance = Math.min(12, hState.balance + 1);
    hState.bonusHp = (hState.bonusHp || 0) + 20;
    hState.bonusDmg = (hState.bonusDmg || 0) + 6;
    gameState.selectedHeroId = heroId;

    saveGameState();
    playCartoonSfx('upgrade');
    updateAllHubUI();
    showToast(
      gameState.language === 'en'
        ? `${hero.full_en} upgraded to Lv.${hState.level}! (+20 HP & +6 Marble Damage)`
        : `${hero.full_tr} Seviye ${hState.level} oldu! (+20 HP ve +6 Bilye Hasarı)`
    );
  };

  window.selectVictoryPerk = function (perkKey) {
    const activeHero = gameState.heroLevels[gameState.selectedHeroId];
    if (!activeHero) return;

    if (perkKey === 'perk_plasma') {
      activeHero.bonusDmg = (activeHero.bonusDmg || 0) + 15;
      activeHero.power = Math.min(12, activeHero.power + 1);
      showToast('🔥 Plazma Namlu Seçildi: Kalıcı +15 Bilye Hasarı eklendi!');
    } else if (perkKey === 'perk_titanium') {
      activeHero.bonusHp = (activeHero.bonusHp || 0) + 35;
      activeHero.balance = Math.min(12, activeHero.balance + 1);
      showToast('🛡️ Titanyum Zırh Seçildi: Kalıcı +35 Maksimum HP eklendi!');
    } else if (perkKey === 'perk_thruster') {
      activeHero.speed = Math.min(12, activeHero.speed + 1);
      showToast('💨 Turbo Jet Seçildi: Enerji ve Özel Vuruş +%25 hızlandı!');
    }

    playCartoonSfx('upgrade');
    saveGameState();
    updateAllHubUI();
  };

  window.buyShopItem = function (itemKey, costCoins) {
    if (gameState.coins < costCoins) {
      showToast(
        gameState.language === 'en'
          ? 'Not enough gold coins!'
          : 'Yeterli altın yok!'
      );
      return;
    }

    gameState.coins -= costCoins;
    gameState.ownedParts[itemKey] = (gameState.ownedParts[itemKey] || 0) + 1;

    const activeHero = gameState.heroLevels[gameState.selectedHeroId];
    if (activeHero) {
      if (itemKey === 'part_fast_launcher') {
        activeHero.speed = Math.min(12, activeHero.speed + 1);
        activeHero.bonusDmg = (activeHero.bonusDmg || 0) + 10;
      } else if (itemKey === 'part_balance_legs') {
        activeHero.balance = Math.min(12, activeHero.balance + 1);
        activeHero.bonusHp = (activeHero.bonusHp || 0) + 25;
      } else {
        activeHero.power = Math.min(12, activeHero.power + 1);
        activeHero.bonusDmg = (activeHero.bonusDmg || 0) + 12;
      }
    }

    saveGameState();
    playCartoonSfx('upgrade');
    updateAllHubUI();
    showToast(
      gameState.language === 'en'
        ? 'Iron-Mecha Upgrade Equipped! Ring HP & Marble Power Boosted!'
        : 'Iron-Mecha Parçası Kuşanıldı! Ring Zırhı ve Bilye Hasarı Arttı!'
    );
  };

  /* ==================== 7. PARENTAL GATE MANAGER (COPPA & APPLE KIDS GUIDELINE 1.3) ==================== */
  const ParentalGateManager = {
    factorA: 7,
    factorB: 6,
    correctAnswer: 42,
    pendingActionKey: null,
    onSuccessCallback: null,

    requestAccess: function (actionKey, customCallback) {
      this.pendingActionKey = actionKey;
      this.onSuccessCallback = customCallback || null;

      this.factorA = Math.floor(Math.random() * 6) + 4;
      this.factorB = Math.floor(Math.random() * 5) + 5;
      this.correctAnswer = this.factorA * this.factorB;

      const isTr = gameState.language !== 'en';
      const qLabel = document.getElementById('parental-question-label');
      if (qLabel) {
        qLabel.textContent = isTr
          ? `Ebeveyn Doğrulaması: ${this.factorA} x ${this.factorB} kaçtır?`
          : `Parent Check: What is ${this.factorA} x ${this.factorB}?`;
      }

      const input = document.getElementById('parental-answer-input');
      if (input) input.value = '';

      const modal = document.getElementById('modal-parental-gate');
      if (modal) modal.classList.add('active');
    },

    verify: function (rawValue) {
      const parsed = parseInt(String(rawValue).trim(), 10);
      const modal = document.getElementById('modal-parental-gate');
      if (modal) modal.classList.remove('active');

      if (!Number.isNaN(parsed) && parsed === this.correctAnswer) {
        playCartoonSfx('upgrade');
        if (typeof this.onSuccessCallback === 'function') {
          this.onSuccessCallback();
        } else {
          this.executeApprovedAction(this.pendingActionKey);
        }
        return true;
      } else {
        showToast(
          gameState.language === 'en'
            ? 'Parental check failed. Access remained locked.'
            : 'Ebeveyn doğrulaması başarısız. İşlem kilitli kaldı.'
        );
        return false;
      }
    },

    executeApprovedAction: function (actionKey) {
      if (actionKey === 'no_ads_bundle') {
        gameState.noAdsActive = true;
        FamiliesAdConfig.isNoAdsPurchased = true;
        gameState.coins += 300;
        saveGameState();
        updateAllHubUI();
        showToast('Ebeveyn Onaylandı: REKLAMSIZ Sürüm ve Altın Sandık (+300 Altın) aktif edildi!');
      } else if (actionKey === 'gem_pack') {
        gameState.gems += 50;
        saveGameState();
        updateAllHubUI();
        showToast('Ebeveyn Onaylandı: +50 Kristal Elmas eklendi!');
      } else {
        showToast('Ebeveyn Kapısı Açıldı: COPPA & Çocuk Politikası Kalkanı Aktif.');
      }
    }
  };

  window.ParentalGateManager = ParentalGateManager;

  window.openParentalProtectedAction = function (actionKey, callback) {
    ParentalGateManager.requestAccess(actionKey, callback);
  };

  window.verifyParentalGateAnswer = function () {
    const input = document.getElementById('parental-answer-input');
    const val = input ? input.value : '';
    return ParentalGateManager.verify(val);
  };

  window.closeParentalGate = function () {
    const modal = document.getElementById('modal-parental-gate');
    if (modal) modal.classList.remove('active');
  };

  /* ==================== 8. STORY COMIC & DAILY GIFT MODALS ==================== */
  window.openStoryComicModal = function () {
    const modal = document.getElementById('modal-story-comic');
    if (modal) modal.classList.add('active');
  };

  window.closeStoryComicModal = function () {
    const modal = document.getElementById('modal-story-comic');
    if (modal) modal.classList.remove('active');
    gameState.seenOpeningComic = true;
    saveGameState();
  };

  window.narrateStoryAloud = function () {
    const isTr = gameState.language !== 'en';
    const storyText = isTr
      ? 'Yıldız Bilyeler Iron-Mecha Turnuvası başlıyor! Mavi Fırtına Can, Ateş Yumruk Efe ve Prizma; 10 farklı temadaki 3 boyutlu ringde 30 raund boyunca Gölge Koleksiyoncusu robotlarıyla sırayla bilye düellosu yapıyor! Koruma, Kaçma ve Zırhlanma ile rakip atışları savuştur, kolundaki dev bilye topuyla rakibi nakavt et!'
      : 'Star Marbles Iron-Mecha League begins! Step into 10 themed 3D battle rings across 30 action-packed rounds! Use Guard, Dodge, and Armor Up to counter incoming shots, and unleash Heavy, Fast, and Curve marbles to score a knockout!';

    if (window.AndroidNativeTTS && typeof window.AndroidNativeTTS.speak === 'function') {
      window.AndroidNativeTTS.speak(storyText, isTr ? 'tr-TR' : 'en-US');
      showToast(isTr ? 'Masalsı anlatıcı konuşuyor...' : 'Story narrator speaking...');
      return;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(storyText);
        utter.lang = isTr ? 'tr-TR' : 'en-US';
        utter.rate = 0.95;
        window.speechSynthesis.speak(utter);
        showToast(isTr ? 'Masalsı anlatıcı konuşuyor...' : 'Story narrator speaking...');
      } catch (e) {
        showToast(storyText);
      }
    } else {
      showToast(storyText);
    }
  };

  window.openDailyGiftModal = function () {
    const modal = document.getElementById('modal-daily-gift');
    if (modal) modal.classList.add('active');
  };

  window.closeDailyGiftModal = function () {
    const modal = document.getElementById('modal-daily-gift');
    if (modal) modal.classList.remove('active');
  };

  window.claimDailyGiftReward = function () {
    gameState.coins += 250;
    gameState.gems += 15;
    saveGameState();
    playCartoonSfx('upgrade');
    updateAllHubUI();
    window.closeDailyGiftModal();
    showToast('+250 Altın ve +15 Elmas hediye sandığından kazanıldı!');
  };

  window.requestDailyBonusCoins = function () {
    gameState.coins += 100;
    saveGameState();
    playCartoonSfx('upgrade');
    updateAllHubUI();
    showToast('+100 Bonus Yıldız Altını eklendi!');
  };

  window.toggleLanguage = function () {
    gameState.language = gameState.language === 'en' ? 'tr' : 'en';
    const langSt = document.getElementById('settings-lang-status');
    if (langSt) langSt.textContent = gameState.language === 'en' ? 'ENGLISH (EN)' : 'TÜRKÇE (TR)';
    saveGameState();
    updateAllHubUI();
  };

  window.toggleAudioMute = function () {
    gameState.audioMuted = !gameState.audioMuted;
    const btn = document.getElementById('btn-sound-toggle');
    if (btn) btn.textContent = gameState.audioMuted ? '🔇' : '🔊';
    const audSt = document.getElementById('settings-audio-status');
    if (audSt) audSt.textContent = gameState.audioMuted ? 'KAPALI' : 'AÇIK';
    saveGameState();
  };

  window.openSettingsModal = function () {
    const audSt = document.getElementById('settings-audio-status');
    if (audSt) audSt.textContent = gameState.audioMuted ? 'KAPALI' : 'AÇIK';
    const langSt = document.getElementById('settings-lang-status');
    if (langSt) langSt.textContent = gameState.language === 'en' ? 'ENGLISH (EN)' : 'TÜRKÇE (TR)';
    const modal = document.getElementById('modal-settings');
    if (modal) modal.classList.add('active');
  };

  window.closeSettingsModal = function () {
    const modal = document.getElementById('modal-settings');
    if (modal) modal.classList.remove('active');
  };

  /* ==================== 9. 3D ROBOT ARENA VERSUS ENGINE (CAMERAS, FANS, REFEREE HANDSHAKE & BELLY CANNON) ==================== */
  const AUTOBOT_ENEMY_PROFILES = {
    1: { role_tr: 'Otobot Eğitimci • Dengeli Atış', goal: 'BALANCED', speedMult: 0.9, moveFreq: 0.02, preferCover: false, debuffType: 'none' },
    2: { role_tr: 'Kum Golemi • Ağır Zırh Kırıcı', goal: 'HEAVY_TANK', speedMult: 0.85, moveFreq: 0.025, preferCover: true, debuffType: 'slow' },
    3: { role_tr: 'Çelik Titan • Siper Savunmacı', goal: 'SHIELD_GUARD', speedMult: 0.95, moveFreq: 0.03, preferCover: true, debuffType: 'weaken' },
    4: { role_tr: 'Turbo Jet • Hızlı Kaçış & Yanıltma', goal: 'SPEED_DODGER', speedMult: 1.35, moveFreq: 0.055, preferCover: false, debuffType: 'slow' },
    5: { role_tr: 'Volkan Muhafızı • Alev Göbek Topu', goal: 'PYRO_BLASTER', speedMult: 1.1, moveFreq: 0.035, preferCover: false, debuffType: 'weaken' },
    6: { role_tr: 'Karnaval Ustası • Çift Falsolu Atış', goal: 'TRICKSTER_CURVE', speedMult: 1.2, moveFreq: 0.045, preferCover: true, debuffType: 'slow' },
    7: { role_tr: 'Siber Samuray • Keskin Nişancı', goal: 'SNIPER_LOCK', speedMult: 1.25, moveFreq: 0.04, preferCover: true, debuffType: 'weaken' },
    8: { role_tr: 'Kristal Şövalye • Yansıtıcı Kalkan', goal: 'PRISM_TANK', speedMult: 1.15, moveFreq: 0.038, preferCover: true, debuffType: 'slow' },
    9: { role_tr: 'Kozmik Komutan • Yerçekimi Sıçrayışı', goal: 'ZERO_G_JUMPER', speedMult: 1.35, moveFreq: 0.06, preferCover: false, debuffType: 'weaken' },
    10: { role_tr: 'Gölge İmparatoru • Üçlü Süper Çekirdek', goal: 'EMPEROR_BOSS', speedMult: 1.4, moveFreq: 0.065, preferCover: true, debuffType: 'both' }
  };

  const MarbleLauncherController = {
    maxEnergySlots: 5,
    currentEnergy: 5.0,
    regenPerSecond: 1.25,
    superCharge: 0.0,
    hitsRequiredForSuper: 3,
    currentHits: 0,
    aimDirection: { x: 1, y: -0.05 },
    launcherPos: { x: 210, y: 310 },
    homeCornerPos: { x: 195, y: 310 },
    moveInput: { dx: 0, dy: 0 },
    jumpZ: 0,
    jumpVz: 0,
    runCyclePhase: 0,
    recoilOffset: 0,
    hitFlash: 0,
    activeStance: 'none', // 'none', 'guard', 'dodge', 'armor', 'hide'
    stanceTimer: 0,
    armorShieldHP: 0,
    armorEmpowerBonus: 1.0,
    isBehindCover: false,
    // Dynamic In-Match Buff/Debuff Modifiers (Can increase or decrease during battle!)
    damageMultiplier: 1.0,
    speedMultiplier: 1.0,
    marbleSizeMultiplier: 1.0,

    updateAim: function (dx, dy) {
      const mag = Math.hypot(dx, dy);
      if (mag > 0.01) {
        this.aimDirection.x = dx / mag;
        this.aimDirection.y = dy / mag;
      }
    },

    registerTargetHit: function () {
      this.currentHits = Math.min(this.currentHits + 1, this.hitsRequiredForSuper);
      this.superCharge = Math.min(100, this.superCharge + 35);
      updateSuperShotButtonUI();
    },

    isSuperReady: function () {
      return this.superCharge >= 100 || this.currentHits >= this.hitsRequiredForSuper;
    }
  };

  window.MarbleLauncherController = MarbleLauncherController;

  let activeArenaChapter = LEVELS_CONFIG.chapters[0];
  let arenaRunning = false;
  let arenaAnimFrame = null;
  let arenaTimerInterval = null;

  // Multi-Camera Modes: 'GTA_TPS' (Default 3D Diagonal Shoulder Arena) | 'FPS_COCKPIT' (True 3D First-Person Helmet Visor) | 'BROADCAST' (FIFA/PES Stadium TV) | 'FIGHT_SIDE' (3D Ring Side)
  let arenaCameraMode = 'GTA_TPS';

  // 3-Round Match & Referee Ceremony State
  let currentRoundNumber = 1; // 1, 2, 3
  let playerRoundsWon = 0;
  let rivalRoundsWon = 0;
  let remainingSeconds = 45;
  // Ceremony Phases:
  // 'REFEREE_CALL' (Referee calls bots to center) -> 'HANDSHAKE' (Bots clash/shake gloves in center) ->
  // 'RETURN_CORNERS' (Bots step back to corners & Bell rings DONG!) -> 'PLAYER_TURN' / 'RIVAL_TURN' / 'PROJECTILE_FLIGHT' / 'ROUND_TRANSITION'
  let turnPhase = 'PLAYER_TURN';
  let ceremonyTimer = 0;
  let isRefereePaused = false;
  let refereeBot = {
    x: 480,
    y: 294,
    armAngle: 0,
    pose: 'CALL', // 'CALL' | 'HANDSHAKE' | 'PAUSE' | 'WIN_PLAYER' | 'WIN_RIVAL'
    speechText: 'KÖŞELERİNİZE! ORTADA TOKALAŞIN!',
    bellRingFlash: 0,
    visible: true
  };

  let rivalTurnTimer = 0;
  let onboardingStep = 1;
  let screenShakeFrames = 0;
  let lastVictoryReward = 150;

  // Match Statistics for Post-Match Scoreboard
  let matchTotalDamageDealt = 0;
  let matchSuccessfulBlocks = 0;

  // Player & Rival Iron-Mecha Fighter Health & Position
  let playerMaxHP = 150;
  let playerHP = 150;
  let rivalMaxHP = 100;
  let rivalHP = 100;

  let rivalFighter = {
    x: 750,
    y: 310,
    homeX: 765,
    homeY: 310,
    targetX: 745,
    targetY: 310,
    jumpZ: 0,
    jumpVz: 0,
    runCyclePhase: 0,
    recoilOffset: 0,
    hitFlash: 0,
    activeStance: 'none',
    armorShieldHP: 0,
    isBehindCover: false,
    damageMultiplier: 1.0,
    speedMultiplier: 1.0
  };

  // Kept empty so no sudden cover walls or barriers ever pop up inside the ring!
  let ringCoverBarriers = [];

  // Simplified Direct Aim Mode (No strategic direction bar or dashed bounce lines!)
  let strategicAimMode = 'DIRECT';
  let rivalStrategicAimMode = 'DIRECT';
  let topRopeVibration = 0;
  let bottomRopeVibration = 0;
  let seenDuelRulesInSession = false;

  // Dynamic In-Ring Power-Up & Debuff Orbs (Placed cleanly along the Center Duel Line)
  let ringStatNodes = [];

  // Animated 3D Stadium Spectators with 4 Emotional States: 'SUPPORT' (Destek) | 'ANGRY' (Kızgınlık) | 'SULKING' (Küslük) | 'SAD' (Üzgünlük)
  let stadiumSpectators = [];
  let crowdCheerEnergy = 0;
  let crowdMood = 'SUPPORT';
  let playerIdleFrames = 0;
  let stadiumClock = 0;

  function initStadiumSpectators() {
    stadiumSpectators = [];
    const teamColors = ['#00E5FF', '#FF5252', '#FFD54F', '#76FF03', '#EA80FC', '#FF9100', '#FFFFFF'];
    for (let row = 0; row < 3; row++) {
      const count = 26 + row * 4;
      for (let i = 0; i < count; i++) {
        stadiumSpectators.push({
          row: row,
          x: 28 + (904 / count) * i + (row % 2) * 12,
          baseY: 74 + row * 34,
          color: teamColors[(i + row * 3) % teamColors.length],
          phase: Math.random() * Math.PI * 2,
          jumpSpeed: 0.08 + Math.random() * 0.07,
          hasBanner: (i % 7 === 0 && row === 1),
          bannerText: i % 14 === 0 ? 'ŞAMPİYON!' : (i % 21 === 0 ? 'GO MECHA!' : 'K.O.! ★'),
          flashTimer: Math.floor(Math.random() * 180)
        });
      }
    }
  }
  initStadiumSpectators();

  function spawnRingStatNodes() {
    ringStatNodes = [
      { x: 480, y: 248, radius: 15, type: 'BUFF_DMG', label: '💥 +%25 GÜÇ KÜRESİ', color: '#FF6D00', active: true, bobPhase: 0 },
      { x: 480, y: 354, radius: 15, type: 'BUFF_SPD', label: '⚡ +%25 HIZ KÜRESİ', color: '#76FF03', active: true, bobPhase: 2.1 }
    ];
  }

  let playerMarbles = [];
  let rivalMarbles = [];
  let flameTrailParticles = [];
  let explosionParticles = [];
  let bangBursts = [];
  let floatingPopups = [];

  /* ==================== DUEL RULES MODAL & STRATEGIC AIM MODE SWITCHER ==================== */
  window.openDuelRulesModal = function () {
    const modal = document.getElementById('duel-rules-overlay');
    if (modal) modal.style.display = 'flex';
  };

  window.closeDuelRulesModal = function () {
    const modal = document.getElementById('duel-rules-overlay');
    if (modal) modal.style.display = 'none';
    seenDuelRulesInSession = true;
  };

  window.setStrategicAimMode = function (aimKey) {
    const valid = ['DIRECT', 'TOP_BOUNCE', 'BOTTOM_BOUNCE'];
    if (!valid.includes(aimKey)) return;
    strategicAimMode = aimKey;
    valid.forEach((k) => {
      const btn = document.getElementById(`btn-aim-${k}`);
      if (btn) {
        if (k === aimKey) btn.classList.add('active');
        else btn.classList.remove('active');
      }
    });

    const msgMap = {
      DIRECT: '🎯 DİREKT ATIŞ (1.0x): Göbekten doğrudan rakibe nişan alındı!',
      TOP_BOUNCE: '📐 ÜST HALAT SEKMESİ (1.5x HASAR!): Bilye üst ring halatından sekerek rakibin siperini yandan delecek!',
      BOTTOM_BOUNCE: '📐 ALT HALAT SEKMESİ (1.5x HASAR!): Bilye alt ring halatından sekerek rakibin siperini yandan delecek!'
    };
    showToast(msgMap[aimKey]);
    updateArenaHudUI();
  };

  /* ==================== CAMERA SWITCHER & CROWD CHEERING WAVE ==================== */
  window.toggleCameraDockDrawer = function () {
    const dock = document.getElementById('floating-camera-dock');
    if (!dock) return;
    dock.style.display = dock.style.display === 'none' ? 'flex' : 'none';
  };

  window.setArenaCameraMode = function (modeKey) {
    const validModes = ['FIGHT_SIDE', 'BROADCAST', 'GTA_TPS', 'FPS_COCKPIT'];
    if (!validModes.includes(modeKey)) return;
    arenaCameraMode = modeKey;
    validModes.forEach((m) => {
      const btn = document.getElementById(`btn-cam-${m}`);
      if (btn) {
        if (m === modeKey) btn.classList.add('active');
        else btn.classList.remove('active');
      }
    });
    const dock = document.getElementById('floating-camera-dock');
    if (dock) dock.style.display = 'none';

    const camLabels = {
      FIGHT_SIDE: '🥊 Yan Ring Kamera Açısı Aktif! (Tüm Halatlar Görünür)',
      BROADCAST: '🏟️ FIFA / PES Stadyum TV Yayın Kamerası Aktif!',
      GTA_TPS: '🎮 3D Ring Perspektif Kamerası Aktif!',
      FPS_COCKPIT: '🥽 Kasktan İzleme (1. Şahıs Oyuncu Gözü) Kamerası Aktif!'
    };
    showToast(camLabels[modeKey]);
  };

  window.triggerCrowdCheerWave = function () {
    crowdCheerEnergy = 95;
    crowdMood = 'SUPPORT';
    playerIdleFrames = 0;
    playCartoonSfx('cheer');
    MarbleLauncherController.currentEnergy = Math.min(
      MarbleLauncherController.maxEnergySlots,
      MarbleLauncherController.currentEnergy + 1.0
    );
    spawnFloatingPopup(
      MarbleLauncherController.launcherPos.x,
      MarbleLauncherController.launcherPos.y - 115,
      '📣 SEYİRCİ DESTEĞİ! (+1⚡ MORAL)',
      '#FFD54F'
    );
    updateArenaHudUI();
  };

  /* ==================== REFEREE CENTER PAUSE / TIMEOUT ("🏁 HAKEM MOLASI") ==================== */
  window.toggleRefereePause = function () {
    if (!arenaRunning) return;
    isRefereePaused = !isRefereePaused;
    const pauseBtn = document.getElementById('btn-referee-pause');
    const pauseMenuBar = document.getElementById('referee-pause-menu-bar');

    if (isRefereePaused) {
      refereeBot.visible = true;
      refereeBot.x = 480;
      refereeBot.y = 294;
      refereeBot.pose = 'PAUSE';
      refereeBot.speechText = '🏁 HAKEM MOLASI: OYUN DURAKLATILDI! (Devam için tekrar bas)';
      crowdMood = 'SULKING';
      playCartoonSfx('whistle');
      if (pauseBtn) pauseBtn.textContent = '▶️ Devam';
      if (pauseMenuBar) pauseMenuBar.style.display = 'flex';
      showRoundSplashBanner(
        '🏁 HAKEM MOLASI (DURAKLATILDI)',
        'HAKEM ROBOTU RİNGİN ORTASINDA OYUNU DURDURDU! TARAFTARLAR BEKLİYOR...',
        1800
      );
    } else {
      refereeBot.visible = (turnPhase === 'REFEREE_CALL' || turnPhase === 'HANDSHAKE' || turnPhase === 'RETURN_CORNERS');
      refereeBot.pose = 'CALL';
      refereeBot.speechText = '🔔 HAKEM KOMUTU: DEVAM EDİN!';
      refereeBot.bellRingFlash = 24;
      crowdMood = 'SUPPORT';
      playerIdleFrames = 0;
      playCartoonSfx('bell');
      if (pauseBtn) pauseBtn.textContent = '⚖️ Mola';
      if (pauseMenuBar) pauseMenuBar.style.display = 'none';
      showToast('🔔 Hakem zili çaldı! Maç kaldığı yerden devam ediyor!');
    }
    updateArenaHudUI();
  };

  window.restartCurrentArenaRound = function () {
    if (!arenaRunning) return;
    const pauseMenuBar = document.getElementById('referee-pause-menu-bar');
    if (pauseMenuBar) pauseMenuBar.style.display = 'none';
    startNewRingRound(currentRoundNumber);
  };

  /* ==================== 4-WAY RING MOVEMENT & CLEAN TACTICAL STANCES (NO SUDDEN COVER WALLS!) ==================== */
  window.startHeroMove = function (dx, dy) {
    MarbleLauncherController.moveInput.dx = dx;
    MarbleLauncherController.moveInput.dy = dy;
  };

  window.stopHeroMove = function () {
    MarbleLauncherController.moveInput.dx = 0;
    MarbleLauncherController.moveInput.dy = 0;
  };

  window.toggleCoverHide = function () {
    window.activateTacticalStance('guard');
  };

  /* ==================== TACTICAL STANCES: KORUMA (GUARD), KAÇMA (DODGE), ZIRHLANMA (ARMOR) ==================== */
  window.activateTacticalStance = function (stanceType) {
    if (!arenaRunning) return;
    playCartoonSfx('shield');

    if (stanceType === 'guard') {
      MarbleLauncherController.activeStance = 'guard';
      MarbleLauncherController.stanceTimer = 150;
      spawnFloatingPopup(MarbleLauncherController.launcherPos.x, MarbleLauncherController.launcherPos.y - 95, '🛡️ KORUMA KALKANI AKTİF! (%80 Blok)', '#00E5FF');
    } else if (stanceType === 'dodge') {
      MarbleLauncherController.activeStance = 'dodge';
      MarbleLauncherController.stanceTimer = 95;
      MarbleLauncherController.jumpVz = 13.0 * MarbleLauncherController.speedMultiplier;
      spawnExplosionBurst(MarbleLauncherController.launcherPos.x, MarbleLauncherController.launcherPos.y + 40, '#76FF03', '#FFFFFF', 14);
      spawnFloatingPopup(MarbleLauncherController.launcherPos.x, MarbleLauncherController.launcherPos.y - 110, '💨 JET KAÇIŞI! (%100 Sıyrılma)', '#76FF03');
    } else if (stanceType === 'armor') {
      MarbleLauncherController.activeStance = 'armor';
      MarbleLauncherController.stanceTimer = 220;
      MarbleLauncherController.armorShieldHP = 35;
      MarbleLauncherController.armorEmpowerBonus = 1.25;
      MarbleLauncherController.damageMultiplier = Math.min(1.6, MarbleLauncherController.damageMultiplier + 0.15);
      spawnExplosionBurst(MarbleLauncherController.launcherPos.x, MarbleLauncherController.launcherPos.y, '#FFD54F', '#FF6D00', 16);
      spawnFloatingPopup(MarbleLauncherController.launcherPos.x, MarbleLauncherController.launcherPos.y - 95, '🦾 ZIRHLANMA! (+35 Kalkan & +%25 Göbek Gücü)', '#FFD54F');
    }

    updateArenaHudUI();
  };

  window.triggerMechaJump = function () {
    window.activateTacticalStance('dodge');
  };

  window.nudgeMechaPosition = function (dx, dy) {
    if (!arenaRunning) return;
    const spd = MarbleLauncherController.speedMultiplier || 1.0;
    // Keep Player strictly inside Left Duel Zone (x: 135..430, y: 232..362)
    MarbleLauncherController.launcherPos.x = Math.max(135, Math.min(430, MarbleLauncherController.launcherPos.x + dx * spd));
    MarbleLauncherController.launcherPos.y = Math.max(232, Math.min(362, MarbleLauncherController.launcherPos.y + dy * spd));
    checkHeroCoverProximity();
    updateArenaHudUI();
  };

  function checkHeroCoverProximity() {
    MarbleLauncherController.isBehindCover = false;
    rivalFighter.isBehindCover = false;
  }

  window.selectMarbleType = function (typeId) {
    if (!MARBLE_TYPES[typeId]) return;
    gameState.selectedMarbleType = typeId;
    ['heavy_steel', 'fast_wind', 'curve_star'].forEach((id) => {
      const btn = document.getElementById(`btn-marble-${id}`);
      if (btn) {
        if (id === typeId) btn.classList.add('selected');
        else btn.classList.remove('selected');
      }
    });
  };

  function showRoundSplashBanner(titleText, subText, durationMs) {
    const overlay = document.getElementById('round-splash-overlay');
    const titleEl = document.getElementById('round-splash-title');
    const subEl = document.getElementById('round-splash-sub');
    if (!overlay || !titleEl || !subEl) return;

    titleEl.textContent = titleText;
    subEl.textContent = subText;
    overlay.style.display = 'flex';
    clearTimeout(overlay._timer);
    overlay._timer = setTimeout(() => {
      overlay.style.display = 'none';
    }, durationMs || 1500);
  }

  function updateOnboardingBanner() {
    const banner = document.getElementById('onboarding-step-banner');
    if (!banner) return;

    if (!activeArenaChapter.is_onboarding) {
      if (turnPhase === 'PLAYER_TURN') {
        banner.textContent = `🎯 SIRA SENDE! Sağ alttan Bilye Seç (Ağır/Hızlı/Falso) veya Rakip Iron-Mecha'ya dokunarak ateş et!`;
      } else if (turnPhase === 'RIVAL_TURN') {
        banner.textContent = `⚠️ RAKİP NİŞAN ALIYOR! Hemen sol alttan 🛡️ KORUMA, 💨 KAÇMA (Zıpla) veya 🦾 ZIRHLANMA seç!`;
      }
      return;
    }

    if (onboardingStep === 1) {
      banner.textContent = 'Eğitim Adım 1 (Sıralı Saldırı): 🎯 SIRA SENDE! Sağ alttaki Hızlı veya Ağır Bilyeye basarak rakip Iron-Mecha\'yı vur!';
    } else if (onboardingStep === 2) {
      banner.textContent = 'Eğitim Adım 2 (Savunma & Kaçma): ⚠️ Rakip ateş ediyor! Sol alttan 🛡️ KORUMA veya 💨 KAÇMA butonuna basarak hasarı savuştur!';
    } else {
      banner.textContent = 'Eğitim Adım 3 (Zırhlanma & Özel Vuruş K.O.): 🦾 ZIRHLANMA aç veya alevli ÖZEL VURUŞ düğmesiyle rakibi nakavt et!';
    }
  }

  function updateEnergyMagazineUI() {
    const container = document.getElementById('energy-cells-container');
    if (!container) return;
    const filledCount = Math.floor(MarbleLauncherController.currentEnergy);
    const cells = container.querySelectorAll('.energy-cell');
    cells.forEach((cell, idx) => {
      if (idx < filledCount) cell.classList.add('filled');
      else cell.classList.remove('filled');
    });
  }

  function updateSuperShotButtonUI() {
    const btn = document.getElementById('btn-super-shot');
    const chargeTxt = document.getElementById('super-charge-text');
    const pct = Math.min(100, Math.round(MarbleLauncherController.superCharge));
    if (chargeTxt) chargeTxt.textContent = `${pct}%`;
    if (btn) {
      if (MarbleLauncherController.isSuperReady()) btn.classList.add('ready');
      else btn.classList.remove('ready');
    }
  }

  function updateArenaHudUI() {
    const roundBadge = document.getElementById('arena-round-badge');
    if (roundBadge) {
      roundBadge.textContent = `Round ${currentRoundNumber} / 3`;
    }

    const scoreEl = document.getElementById('arena-score-text');
    if (scoreEl) scoreEl.textContent = `${playerRoundsWon} - ${rivalRoundsWon}`;

    const pPips = document.getElementById('player-round-pips');
    if (pPips) {
      pPips.textContent = (playerRoundsWon >= 1 ? '🟢' : '⚪') + (playerRoundsWon >= 2 ? '🟢' : '⚪');
    }
    const rPips = document.getElementById('rival-round-pips');
    if (rPips) {
      rPips.textContent = (rivalRoundsWon >= 1 ? '🔴' : '⚪') + (rivalRoundsWon >= 2 ? '🔴' : '⚪');
    }

    const pPct = Math.max(0, Math.round((playerHP / playerMaxHP) * 100));
    const rPct = Math.max(0, Math.round((rivalHP / rivalMaxHP) * 100));

    const pBar = document.getElementById('player-balance-bar');
    if (pBar) pBar.style.width = `${pPct}%`;
    const pTxt = document.getElementById('player-castle-hp-text');
    if (pTxt) {
      const shieldTag = MarbleLauncherController.armorShieldHP > 0 ? ` (+${MarbleLauncherController.armorShieldHP}🛡️)` : '';
      pTxt.textContent = `HP ${Math.max(0, Math.round(playerHP))} / ${playerMaxHP}${shieldTag}`;
    }

    const rBar = document.getElementById('rival-balance-bar');
    if (rBar) rBar.style.width = `${rPct}%`;
    const rTxt = document.getElementById('rival-castle-hp-text');
    if (rTxt) {
      rTxt.textContent = `HP ${Math.max(0, Math.round(rivalHP))} / ${rivalMaxHP}`;
    }

    const timerEl = document.getElementById('arena-timer-text');
    if (timerEl) timerEl.textContent = String(remainingSeconds);

    const turnEl = document.getElementById('arena-turn-indicator');
    if (turnEl) {
      if (isRefereePaused) {
        turnEl.textContent = '⚖️ HAKEM MOLASI (DURAKLATILDI)';
        turnEl.style.color = '#FFD43B';
      } else if (turnPhase === 'REFEREE_CALL' || turnPhase === 'HANDSHAKE' || turnPhase === 'RETURN_CORNERS') {
        turnEl.textContent = '⚖️ HAKEM MAÇI BAŞLATIYOR';
        turnEl.style.color = '#FFD43B';
      } else if (turnPhase === 'ROUND_TRANSITION') {
        turnEl.textContent = '⚖️ HAKEM KARARI AÇIKLANIYOR';
        turnEl.style.color = '#FFD43B';
      } else if (turnPhase === 'PLAYER_TURN') {
        turnEl.textContent = '🎯 SIRA SENDE: HEDEFLE VE VUR!';
        turnEl.style.color = '#63D957';
      } else if (turnPhase === 'RIVAL_TURN') {
        turnEl.textContent = '⚠️ RAKİP ATIŞTA: SAVUN / KAÇ!';
        turnEl.style.color = '#FF573D';
      } else {
        turnEl.textContent = '⚡ BİLYE HAVADA!';
        turnEl.style.color = '#FFD43B';
      }
    }

    // Update Dynamic Live Hero & Marble Stat Pills + Crowd Emotion Status
    const dmgPct = Math.round((MarbleLauncherController.damageMultiplier || 1) * (MarbleLauncherController.armorEmpowerBonus || 1) * 100);
    const spdPct = Math.round((MarbleLauncherController.speedMultiplier || 1) * 100);
    const dmgPill = document.getElementById('stat-pill-dmg');
    if (dmgPill) {
      dmgPill.textContent = `💥 Güç: %${dmgPct}`;
      dmgPill.className = `stat-mini-pill ${dmgPct > 102 ? 'buffed' : (dmgPct < 98 ? 'debuffed' : '')}`;
    }
    const spdPill = document.getElementById('stat-pill-spd');
    if (spdPill) {
      spdPill.textContent = `⚡ Hız: %${spdPct}`;
      spdPill.className = `stat-mini-pill ${spdPct > 102 ? 'buffed' : (spdPct < 98 ? 'debuffed' : '')}`;
    }
    const covPill = document.getElementById('stat-pill-cov');
    if (covPill) {
      const moodLabels = {
        SUPPORT: '😄 Taraftar: Destek!',
        ANGRY: '😡 Taraftar: Kızgın!',
        SULKING: '😒 Taraftar: Küstü!',
        SAD: '😢 Taraftar: Üzgün!'
      };
      covPill.textContent = moodLabels[crowdMood] || '😄 Taraftar: Destek!';
      covPill.className = `stat-mini-pill ${crowdMood === 'SUPPORT' ? 'buffed' : (crowdMood === 'ANGRY' || crowdMood === 'SAD' ? 'debuffed' : '')}`;
    }

    // Update Dynamic Marble Button Damage Labels (Simple, clear direct damage!)
    const hero = HEROES_CONFIG.find((h) => h.id === gameState.selectedHeroId) || HEROES_CONFIG[0];
    const hState = gameState.heroLevels[hero.id] || { power: 7, bonusDmg: 0 };
    const totalMult = (MarbleLauncherController.damageMultiplier || 1) * (MarbleLauncherController.armorEmpowerBonus || 1);
    const hDmg = Math.round((MARBLE_TYPES.heavy_steel.damage + (hState.bonusDmg || 0) + hState.power * 2) * totalMult);
    const fDmg = Math.round((MARBLE_TYPES.fast_wind.damage + (hState.bonusDmg || 0) + hState.power * 2) * totalMult);
    const cDmg = Math.round((MARBLE_TYPES.curve_star.damage + (hState.bonusDmg || 0) + hState.power * 2) * totalMult);

    const lblH = document.getElementById('lbl-marble-heavy');
    if (lblH) lblH.textContent = `Ağır (-${hDmg}HP)`;
    const lblF = document.getElementById('lbl-marble-fast');
    if (lblF) lblF.textContent = `Hızlı (-${fDmg}HP)`;
    const lblC = document.getElementById('lbl-marble-curve');
    if (lblC) lblC.textContent = `Falso (-${cDmg}HP)`;

    // Update Rival Autobot Theme & Goal Badge
    const profile = AUTOBOT_ENEMY_PROFILES[activeArenaChapter.id] || AUTOBOT_ENEMY_PROFILES[1];
    const rPill = document.getElementById('rival-theme-pill');
    if (rPill) {
      rPill.textContent = `🤖 ${profile.role_tr} | Vuruş: -${activeArenaChapter.boss_dmg || 25}HP`;
    }

    updateEnergyMagazineUI();
  }

  function spawnExplosionBurst(x, y, coreColor, flameColor, count) {
    const total = count || 20;
    for (let i = 0; i < total; i++) {
      const angle = (Math.PI * 2 * i) / total + Math.random() * 0.25;
      const speed = 2.5 + Math.random() * 6.5;
      explosionParticles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 3.5 + Math.random() * 5,
        life: 24 + Math.floor(Math.random() * 10),
        maxLife: 34,
        color: i % 2 === 0 ? coreColor : flameColor
      });
    }
  }

  function spawnComicBangBurst(x, y, labelText) {
    bangBursts.push({
      x: x,
      y: y,
      text: labelText || 'BANG!',
      scale: 0.45,
      life: 32,
      maxLife: 32
    });
  }

  function spawnFloatingPopup(x, y, text, color) {
    floatingPopups.push({
      x: x,
      y: y,
      text: text,
      color: color || '#FFD54F',
      life: 40
    });
  }

  /* ==================== PLAYER LAUNCHES MARBLE FROM BELLY CORE (DIRECT OR ROPE-BOUNCE BANK SHOT 1.5x!) ==================== */
  // Helper: Compute Bounce Point on Top/Bottom Ring Ropes for Strategic Bank Shots
  function computeStrategicBounceTarget(startX, startY, endX, endY, aimMode) {
    const TOP_ROPE_Y = 226;
    const BOTTOM_ROPE_Y = 366;
    if (aimMode === 'TOP_BOUNCE') {
      const bounceX = (startX + endX) * 0.5;
      return { isBounce: true, bounceX: bounceX, bounceY: TOP_ROPE_Y, aimX: bounceX, aimY: TOP_ROPE_Y };
    } else if (aimMode === 'BOTTOM_BOUNCE') {
      const bounceX = (startX + endX) * 0.5;
      return { isBounce: true, bounceX: bounceX, bounceY: BOTTOM_ROPE_Y, aimX: bounceX, aimY: BOTTOM_ROPE_Y };
    }
    return { isBounce: false, bounceX: endX, bounceY: endY, aimX: endX, aimY: endY };
  }

  window.launchStarMarble = function (isSuperShot) {
    if (!arenaRunning) return false;
    if (isRefereePaused) {
      window.toggleRefereePause();
    }
    if (turnPhase === 'REFEREE_CALL' || turnPhase === 'HANDSHAKE' || turnPhase === 'RETURN_CORNERS') {
      MarbleLauncherController.launcherPos.x = MarbleLauncherController.homeCornerPos.x;
      MarbleLauncherController.launcherPos.y = MarbleLauncherController.homeCornerPos.y;
      rivalFighter.x = rivalFighter.homeX;
      rivalFighter.y = rivalFighter.homeY;
      refereeBot.visible = false;
      turnPhase = 'PLAYER_TURN';
    }

    playerIdleFrames = 0;
    if (crowdMood === 'SULKING') {
      crowdMood = 'SUPPORT';
    }

    const mType = MARBLE_TYPES[gameState.selectedMarbleType] || MARBLE_TYPES.fast_wind;
    const cost = isSuperShot ? 0 : mType.energy_cost;

    if (!isSuperShot && MarbleLauncherController.currentEnergy < cost) {
      MarbleLauncherController.currentEnergy = cost;
    }

    if (!isSuperShot) {
      MarbleLauncherController.currentEnergy = Math.max(0, MarbleLauncherController.currentEnergy - cost);
      MarbleLauncherController.superCharge = Math.min(100, MarbleLauncherController.superCharge + 35);
      MarbleLauncherController.currentHits = Math.min(3, MarbleLauncherController.currentHits + 1);
      updateEnergyMagazineUI();
      updateSuperShotButtonUI();
    }

    const hero = HEROES_CONFIG.find((h) => h.id === gameState.selectedHeroId) || HEROES_CONFIG[0];
    const hState = gameState.heroLevels[hero.id] || { speed: 8, power: 7, bonusDmg: 0 };

    const dynDamageMult = (MarbleLauncherController.damageMultiplier || 1.0) * (MarbleLauncherController.armorEmpowerBonus || 1.0);
    const dynSpeedMult = MarbleLauncherController.speedMultiplier || 1.0;
    const dynSizeMult = MarbleLauncherController.marbleSizeMultiplier || 1.0;

    const rawDamage = isSuperShot
      ? Math.round((95 + (hState.bonusDmg || 0)) * (MarbleLauncherController.damageMultiplier || 1.0))
      : Math.round((mType.damage + (hState.bonusDmg || 0) + hState.power * 2) * dynDamageMult);

    MarbleLauncherController.armorEmpowerBonus = 1.0;
    MarbleLauncherController.recoilOffset = 15;

    // LAUNCH DIRECTLY FROM ROBOT HERO'S BELLY CORE (GÖBEK ÇEKİRDEĞİ) STRAIGHT AT RIVAL!
    const bellyMuzzleX = MarbleLauncherController.launcherPos.x + 28;
    const bellyMuzzleY = MarbleLauncherController.launcherPos.y - 12 - MarbleLauncherController.jumpZ;
    const targetX = rivalFighter.x;
    const targetY = rivalFighter.y - 14 - rivalFighter.jumpZ;

    const dx = targetX - bellyMuzzleX;
    const dy = targetY - bellyMuzzleY;
    const speed = (isSuperShot ? 25 : mType.speed) * dynSpeedMult;

    const spreadOffsets = (isSuperShot || hero.id === 'hero_prisma') ? [-0.10, 0, 0.10] : [0];
    const perOrbDamage = spreadOffsets.length > 1 ? Math.round(rawDamage * 0.52) : rawDamage;

    spreadOffsets.forEach((angOff) => {
      const baseAngle = Math.atan2(dy, dx) + angOff;
      playerMarbles.push({
        x: bellyMuzzleX,
        y: bellyMuzzleY,
        vx: Math.cos(baseAngle) * speed,
        vy: Math.sin(baseAngle) * speed,
        speed: speed,
        radius: Math.round((isSuperShot ? 22 : mType.radius) * dynSizeMult),
        damage: perOrbDamage,
        baseDamageBeforeBounce: perOrbDamage,
        isBankShot: false,
        hasBouncedOffRope: false,
        bounceCount: 0,
        curveFactor: mType.curve_factor,
        coreColor: mType.coreColor,
        midColor: isSuperShot ? '#FFD54F' : mType.midColor,
        outerColor: isSuperShot ? '#FF3D00' : mType.outerColor,
        trailColor: mType.trailColor,
        isSuper: Boolean(isSuperShot)
      });
    });

    spawnExplosionBurst(bellyMuzzleX, bellyMuzzleY, '#FFFFFF', '#00E5FF', 16);
    spawnFloatingPopup(
      bellyMuzzleX,
      bellyMuzzleY - 34,
      `🔥 GÖBEK ÇEKİRDEĞİ ATIŞI! (-${rawDamage} HP)`,
      '#00E5FF'
    );
    turnPhase = 'PROJECTILE_FLIGHT';
    updateArenaHudUI();

    if (isSuperShot) {
      MarbleLauncherController.superCharge = 0;
      MarbleLauncherController.currentHits = 0;
      updateSuperShotButtonUI();
      screenShakeFrames = 14;
      crowdCheerEnergy = 90;
      playCartoonSfx('goal');
      playCartoonSfx('cheer');
    } else {
      playCartoonSfx('launch');
    }

    return true;
  };

  window.triggerSuperShot = function () {
    if (!MarbleLauncherController.isSuperReady()) {
      showToast('⚡ ÖZEL VURUŞ (%100) için 3 bilye ateşle veya 🛡️ Koruma ile enerji doldur!');
      return false;
    }
    return window.launchStarMarble(true);
  };

  /* ==================== RIVAL AUTOBOT STRATEGIC BELLY CORE ATTACK (DIRECT OR ROPE-BOUNCE!) ==================== */
  function executeRivalTurnShot() {
    if (!arenaRunning) return;
    const profile = AUTOBOT_ENEMY_PROFILES[activeArenaChapter.id] || AUTOBOT_ENEMY_PROFILES[1];
    rivalFighter.recoilOffset = 15;

    const bellyMuzzleX = rivalFighter.x - 28;
    const bellyMuzzleY = rivalFighter.y - 12 - rivalFighter.jumpZ;
    const targetX = MarbleLauncherController.launcherPos.x;
    const targetY = MarbleLauncherController.launcherPos.y - 12 - MarbleLauncherController.jumpZ;

    const route = computeStrategicBounceTarget(bellyMuzzleX, bellyMuzzleY, targetX, targetY, rivalStrategicAimMode);
    const dx = route.aimX - bellyMuzzleX;
    const dy = route.aimY - bellyMuzzleY;
    const speed = (15.8 + activeArenaChapter.boss_ai_level * 0.5) * (profile.speedMult || 1.0);

    const isRivalBank = (rivalStrategicAimMode === 'TOP_BOUNCE' || rivalStrategicAimMode === 'BOTTOM_BOUNCE');
    const shots = profile.goal === 'EMPEROR_BOSS'
      ? [-0.11, 0, 0.11]
      : (profile.goal === 'TRICKSTER_CURVE' && !isRivalBank ? [-0.08, 0.08] : [0]);

    const bankBonus = isRivalBank ? 1.35 : 1.0;
    const perShotDmg = Math.round(((activeArenaChapter.boss_dmg || 25) * bankBonus * (rivalFighter.damageMultiplier || 1.0)) / (shots.length > 1 ? 1.45 : 1));

    shots.forEach((angOff) => {
      const ang = Math.atan2(dy, dx) + angOff;
      rivalMarbles.push({
        x: bellyMuzzleX,
        y: bellyMuzzleY,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed,
        speed: speed,
        radius: profile.goal === 'HEAVY_TANK' ? 20 : 17,
        damage: perShotDmg,
        isBankShot: isRivalBank,
        hasBouncedOffRope: false,
        bounceCount: 0,
        curveFactor: profile.goal === 'TRICKSTER_CURVE' ? 10.0 : 0,
        debuffEffect: profile.debuffType || 'none',
        coreColor: '#FFF59D',
        midColor: activeArenaChapter.boss_light || '#FF6D00',
        outerColor: activeArenaChapter.boss_main || '#D50000'
      });
    });

    spawnExplosionBurst(bellyMuzzleX, bellyMuzzleY, '#FFF176', '#FF3D00', 16);
    playCartoonSfx('launch');
  }

  /* ==================== ROUND START CEREMONY: CORNERS -> REFEREE CALL -> HANDSHAKE -> BELL ("DONG!") ==================== */
  function startNewRingRound(roundNum) {
    currentRoundNumber = roundNum;
    remainingSeconds = LEVELS_CONFIG.match_rules.round_time_seconds; // 45s
    playerMarbles = [];
    rivalMarbles = [];

    const hero = HEROES_CONFIG.find((h) => h.id === gameState.selectedHeroId) || HEROES_CONFIG[0];
    const hState = gameState.heroLevels[hero.id] || { bonusHp: 0 };

    playerMaxHP = (hero.base_hp || 140) + (hState.bonusHp || 0);
    playerHP = playerMaxHP;

    const roundScale = 1 + (roundNum - 1) * 0.1;
    rivalMaxHP = Math.round((activeArenaChapter.boss_hp || 100) * roundScale);
    rivalHP = rivalMaxHP;

    // Reset On-Demand Tactical Shields & Spawn Center Stat Orbs
    ringCoverBarriers = [];
    spawnRingStatNodes();
    topRopeVibration = 0;
    bottomRopeVibration = 0;
    isRefereePaused = false;
    crowdMood = 'SUPPORT';
    playerIdleFrames = 0;
    const pauseBtn = document.getElementById('btn-referee-pause');
    if (pauseBtn) pauseBtn.textContent = '⚖️ Mola';
    const pauseMenuBar = document.getElementById('referee-pause-menu-bar');
    if (pauseMenuBar) pauseMenuBar.style.display = 'none';

    // Automatically open Clear Duel Rules & Damage Table Modal on the very first match of the session!
    if (!seenDuelRulesInSession && roundNum === 1) {
      window.openDuelRulesModal();
    }

    // Start Both Heroes at Opposite Far Ends of the Ring!
    MarbleLauncherController.homeCornerPos = { x: 185, y: 308 };
    MarbleLauncherController.launcherPos.x = 140;
    MarbleLauncherController.launcherPos.y = 308;
    MarbleLauncherController.currentEnergy = MarbleLauncherController.maxEnergySlots;
    MarbleLauncherController.activeStance = 'none';
    MarbleLauncherController.armorShieldHP = 0;
    MarbleLauncherController.jumpZ = 0;
    MarbleLauncherController.isBehindCover = false;
    MarbleLauncherController.damageMultiplier = 1.0;
    MarbleLauncherController.speedMultiplier = 1.0;
    MarbleLauncherController.marbleSizeMultiplier = 1.0;

    rivalFighter.homeX = 775;
    rivalFighter.homeY = 308;
    rivalFighter.x = 820;
    rivalFighter.y = 308;
    rivalFighter.targetX = 760;
    rivalFighter.targetY = 308;
    rivalFighter.jumpZ = 0;
    rivalFighter.isBehindCover = false;
    rivalFighter.damageMultiplier = 1.0;
    rivalFighter.speedMultiplier = 1.0;

    // 1. REFEREE STAGE 1 (ROUND START): Full-Sized 3D Referee Robot Appears in Center of Ring & Calls Both Fighters!
    turnPhase = 'REFEREE_CALL';
    ceremonyTimer = 0;
    refereeBot.visible = true;
    refereeBot.x = 480;
    refereeBot.y = 294;
    refereeBot.pose = 'CALL';
    refereeBot.speechText = `🏁 HAKEM: RAUND ${roundNum}! ROBOTLAR ORTAYA, TOKALAŞIN!`;
    refereeBot.bellRingFlash = 0;
    playCartoonSfx('whistle');
    crowdCheerEnergy = 70;

    const globalRoundIndex = (activeArenaChapter.id - 1) * 3 + roundNum;
    showRoundSplashBanner(
      `🏁 RAUND ${roundNum} / 3`,
      `HAKEM ROBOTU RİNGİN ORTASINDA! ROBOTLARI ÇAĞIRIYOR (#${globalRoundIndex}/30)`,
      1150
    );

    updateOnboardingBanner();
    updateArenaHudUI();
  }

  function handleRoundKnockout(playerWonRound) {
    if (turnPhase === 'ROUND_TRANSITION') return;
    turnPhase = 'ROUND_TRANSITION';
    isRefereePaused = false;
    playerMarbles = [];
    rivalMarbles = [];
    screenShakeFrames = 16;

    // 3. REFEREE STAGE 3 (ROUND/MATCH CONCLUSION): Referee Robot Appears in Center of Ring & Raises Winner's Side Arm!
    refereeBot.visible = true;
    refereeBot.x = 480;
    refereeBot.y = 294;
    refereeBot.bellRingFlash = 35;
    playCartoonSfx('whistle');
    playCartoonSfx('bell');

    if (playerWonRound) {
      playerRoundsWon += 1;
      crowdMood = 'SUPPORT';
      crowdCheerEnergy = 100;
      refereeBot.pose = 'WIN_PLAYER';
      refereeBot.speechText = `🏁 HAKEM KARARI: RAUND ${currentRoundNumber} KAZANANI SENİN ROBOTUN! 🏆`;
      playCartoonSfx('goal');
      playCartoonSfx('cheer');
      spawnComicBangBurst(rivalFighter.x, rivalFighter.y - 40, 'K.O.! ★');
      showRoundSplashBanner(
        `🏁 HAKEM KARARI: RAUND ${currentRoundNumber} SENİN!`,
        `HAKEM ROBOTU ELİNİ KALDIRDI! TARAFTARLAR COŞUYOR! (${playerRoundsWon} - ${rivalRoundsWon})`,
        1600
      );
    } else {
      rivalRoundsWon += 1;
      crowdMood = 'SAD';
      refereeBot.pose = 'WIN_RIVAL';
      refereeBot.speechText = `🏁 HAKEM KARARI: RAUND ${currentRoundNumber} GALİBİ OTOBOT! PES ETME!`;
      playCartoonSfx('bang');
      showRoundSplashBanner(
        `🏁 HAKEM KARARI: RAUND ${currentRoundNumber} KAYBEDİLDİ`,
        `TARAFTARLAR ÜZGÜN 😢 SONRAKİ RAUNDU AL! (${playerRoundsWon} - ${rivalRoundsWon})`,
        1600
      );
    }

    updateArenaHudUI();

    setTimeout(() => {
      if (!arenaRunning) return;
      // Best of 3 Check: First to 2 Rounds (or end of Round 3)
      if (playerRoundsWon >= 2 || (currentRoundNumber >= 3 && playerRoundsWon >= rivalRoundsWon)) {
        completeArenaVictory();
      } else if (rivalRoundsWon >= 2) {
        // Kids-friendly comeback: Give 1 extra decisive Round 3 chance, or show friendly Defeat/Rematch screen!
        if (currentRoundNumber < 3) {
          startNewRingRound(currentRoundNumber + 1);
        } else {
          showFriendlyArenaDefeat();
        }
      } else {
        startNewRingRound(currentRoundNumber + 1);
      }
    }, 1650);
  }

  /* ==================== 60 FPS RING PHYSICS, REFEREE CEREMONY & TURN EXCHANGE LOOP ==================== */
  function stepArenaPhysics() {
    const dt = 0.016;
    stadiumClock += 1;
    if (crowdCheerEnergy > 0) crowdCheerEnergy = Math.max(0, crowdCheerEnergy - 0.55);
    if (refereeBot.bellRingFlash > 0) refereeBot.bellRingFlash -= 1;

    // 2. REFEREE STAGE 2 (GAME PAUSED): Full-Sized Referee Mecha stands in center of ring halting all action!
    if (isRefereePaused) {
      refereeBot.visible = true;
      refereeBot.x = 480;
      refereeBot.y = 294;
      refereeBot.pose = 'PAUSE';
      return;
    }

    // Track Player Idling so Fans can visibly sulk ("😒 KÜSTÜK!") if player waits too long without firing
    if (turnPhase === 'PLAYER_TURN') {
      playerIdleFrames += 1;
      if (playerIdleFrames > 310 && crowdMood !== 'SULKING') {
        crowdMood = 'SULKING';
        updateArenaHudUI();
      }
    }

    // 0. Referee Round Ceremony: Opposite Corners -> Center Walk -> Glove Touch Handshake -> Step Back & DONG! Bell!
    if (turnPhase === 'REFEREE_CALL') {
      ceremonyTimer += dt;
      refereeBot.pose = 'CALL';
      refereeBot.armAngle = Math.sin(stadiumClock * 0.25) * 0.6;
      // Both heroes walk from opposite corners toward center ring (x=420 and x=540)
      MarbleLauncherController.launcherPos.x += (422 - MarbleLauncherController.launcherPos.x) * 0.12;
      rivalFighter.x += (538 - rivalFighter.x) * 0.12;
      MarbleLauncherController.runCyclePhase += 0.22;
      rivalFighter.runCyclePhase += 0.22;

      if (Math.abs(MarbleLauncherController.launcherPos.x - 422) < 6 || ceremonyTimer > 0.55) {
        turnPhase = 'HANDSHAKE';
        ceremonyTimer = 0;
        refereeBot.pose = 'HANDSHAKE';
        refereeBot.speechText = '🏁 HAKEM: TOKALAŞMA! CENTİLMENLİK KURALI!';
        spawnExplosionBurst(480, 285, '#00E5FF', '#FFD54F', 18);
        spawnComicBangBurst(480, 275, '🤝 TOKALAŞMA!');
        playCartoonSfx('shield');
        updateArenaHudUI();
      }
      return;
    } else if (turnPhase === 'HANDSHAKE') {
      ceremonyTimer += dt;
      refereeBot.pose = 'HANDSHAKE';
      refereeBot.armAngle = -0.8;
      if (ceremonyTimer > 0.45) {
        turnPhase = 'RETURN_CORNERS';
        ceremonyTimer = 0;
        refereeBot.pose = 'CALL';
        refereeBot.speechText = '🔔 DONG! DONG! HAKEM KOMUTU: BAŞLA!';
        refereeBot.bellRingFlash = 35;
        crowdCheerEnergy = 100;
        crowdMood = 'SUPPORT';
        playCartoonSfx('bell');
        playCartoonSfx('cheer');
        spawnComicBangBurst(480, 175, '🔔 DONG! BAŞLA!');
        updateArenaHudUI();
      }
      return;
    } else if (turnPhase === 'RETURN_CORNERS') {
      ceremonyTimer += dt;
      MarbleLauncherController.launcherPos.x += (MarbleLauncherController.homeCornerPos.x - MarbleLauncherController.launcherPos.x) * 0.18;
      rivalFighter.x += (rivalFighter.homeX - rivalFighter.x) * 0.18;
      if (Math.abs(MarbleLauncherController.launcherPos.x - MarbleLauncherController.homeCornerPos.x) < 8 || ceremonyTimer > 0.45) {
        MarbleLauncherController.launcherPos.x = MarbleLauncherController.homeCornerPos.x;
        rivalFighter.x = rivalFighter.homeX;
        refereeBot.visible = false;
        turnPhase = 'PLAYER_TURN';
        updateOnboardingBanner();
        updateArenaHudUI();
      }
      return;
    }

    // 1. Energy Regeneration
    if (MarbleLauncherController.currentEnergy < MarbleLauncherController.maxEnergySlots) {
      MarbleLauncherController.currentEnergy = Math.min(
        MarbleLauncherController.maxEnergySlots,
        MarbleLauncherController.currentEnergy + MarbleLauncherController.regenPerSecond * dt * (MarbleLauncherController.speedMultiplier || 1.0)
      );
      updateEnergyMagazineUI();
    }

    // 1b. Continuous 4-Way Hero Movement in Ring (Left/Right/Up/Down)
    if (MarbleLauncherController.moveInput.dx !== 0 || MarbleLauncherController.moveInput.dy !== 0) {
      const moveStep = 4.2 * (MarbleLauncherController.speedMultiplier || 1.0);
      MarbleLauncherController.launcherPos.x = Math.max(
        130,
        Math.min(410, MarbleLauncherController.launcherPos.x + MarbleLauncherController.moveInput.dx * moveStep)
      );
      MarbleLauncherController.launcherPos.y = Math.max(
        236,
        Math.min(362, MarbleLauncherController.launcherPos.y + MarbleLauncherController.moveInput.dy * moveStep)
      );
      MarbleLauncherController.runCyclePhase += 0.18;
      checkHeroCoverProximity();
      updateArenaHudUI();
    }

    // 1c. Dynamic Autobot Enemy AI Movement inside Right Duel Zone (No sudden cover walls!)
    const aiProfile = AUTOBOT_ENEMY_PROFILES[activeArenaChapter.id] || AUTOBOT_ENEMY_PROFILES[1];
    if (Math.random() < (aiProfile.moveFreq || 0.03)) {
      rivalFighter.targetX = 640 + Math.random() * 175;
      rivalFighter.targetY = 238 + Math.random() * 118;
      if ((aiProfile.goal === 'ZERO_G_JUMPER' || aiProfile.goal === 'SPEED_DODGER') && rivalFighter.jumpZ === 0 && playerMarbles.length > 0) {
        rivalFighter.jumpVz = 10.5;
      }
    }
    rivalFighter.x += (rivalFighter.targetX - rivalFighter.x) * 0.07 * (aiProfile.speedMult || 1.0);
    rivalFighter.y += (rivalFighter.targetY - rivalFighter.y) * 0.07 * (aiProfile.speedMult || 1.0);
    checkHeroCoverProximity();

    if (topRopeVibration > 0) topRopeVibration = Math.max(0, topRopeVibration - 1);
    if (bottomRopeVibration > 0) bottomRopeVibration = Math.max(0, bottomRopeVibration - 1);

    // 1d. Animate In-Ring Power-Up / Stat Buff Nodes
    ringStatNodes.forEach((node) => {
      node.bobPhase += 0.08;
    });

    // 2. Fighter Breathing, Jumping & Recoil Recovery
    MarbleLauncherController.runCyclePhase += 0.09;
    rivalFighter.runCyclePhase += 0.085;

    if (MarbleLauncherController.jumpZ > 0 || MarbleLauncherController.jumpVz !== 0) {
      MarbleLauncherController.jumpZ += MarbleLauncherController.jumpVz;
      MarbleLauncherController.jumpVz -= 0.75;
      if (MarbleLauncherController.jumpZ <= 0) {
        MarbleLauncherController.jumpZ = 0;
        MarbleLauncherController.jumpVz = 0;
      }
    }

    if (rivalFighter.jumpZ > 0 || rivalFighter.jumpVz !== 0) {
      rivalFighter.jumpZ += rivalFighter.jumpVz;
      rivalFighter.jumpVz -= 0.75;
      if (rivalFighter.jumpZ <= 0) {
        rivalFighter.jumpZ = 0;
        rivalFighter.jumpVz = 0;
      }
    }

    if (MarbleLauncherController.recoilOffset > 0) {
      MarbleLauncherController.recoilOffset = Math.max(0, MarbleLauncherController.recoilOffset - 1.4);
    }
    if (rivalFighter.recoilOffset > 0) {
      rivalFighter.recoilOffset = Math.max(0, rivalFighter.recoilOffset - 1.4);
    }
    if (MarbleLauncherController.hitFlash > 0) MarbleLauncherController.hitFlash -= 1;
    if (rivalFighter.hitFlash > 0) rivalFighter.hitFlash -= 1;
    if (screenShakeFrames > 0) screenShakeFrames -= 1;

    if (MarbleLauncherController.stanceTimer > 0) {
      MarbleLauncherController.stanceTimer -= 1;
      if (MarbleLauncherController.stanceTimer <= 0) {
        MarbleLauncherController.activeStance = 'none';
      }
    }

    // 3. Rival Turn Countdown
    if (turnPhase === 'RIVAL_TURN' && rivalMarbles.length === 0) {
      rivalTurnTimer -= dt;
      if (rivalTurnTimer <= 0) {
        executeRivalTurnShot();
      }
    }

    // 4. Update Player Marbles Flying From Belly Core Toward Rival Autobot (With Elastic Ring-Rope Bank Shot Reflection!)
    const TOP_ROPE_BOUNCE_Y = 228;
    const BOTTOM_ROPE_BOUNCE_Y = 364;

    for (let i = playerMarbles.length - 1; i >= 0; i--) {
      const m = playerMarbles[i];
      m.x += m.vx;
      m.y += m.vy;

      if (m.curveFactor && m.curveFactor > 0 && !m.isBankShot) {
        m.vy += Math.sin(m.x * 0.025) * 1.4;
      }

      // Elastic Ring Rope Bounce Physics (Top Rope Y <= 228 or Bottom Rope Y >= 364)!
      if (m.y <= TOP_ROPE_BOUNCE_Y && m.vy < 0) {
        m.y = TOP_ROPE_BOUNCE_Y + 2;
        topRopeVibration = 18;
        m.bounceCount = (m.bounceCount || 0) + 1;
        if (!m.hasBouncedOffRope) {
          m.hasBouncedOffRope = true;
          if (!m.isBankShot) {
            m.isBankShot = true;
            m.damage = Math.round(m.damage * 1.5);
          }
        }
        // Redirect bounced marble straight toward Rival Autobot's current position!
        const tDx = rivalFighter.x - m.x;
        const tDy = (rivalFighter.y - 16 - rivalFighter.jumpZ) - m.y;
        const bAng = Math.atan2(tDy, Math.max(40, tDx));
        const bSpd = (m.speed || 22) * 1.12;
        m.vx = Math.cos(bAng) * bSpd;
        m.vy = Math.sin(bAng) * bSpd;
        playCartoonSfx('shield');
        spawnExplosionBurst(m.x, m.y, '#76FF03', '#00E5FF', 16);
        spawnFloatingPopup(m.x, m.y - 18, `📐 ÜST HALAT SEKMESİ! (1.5x -> -${m.damage} HP!)`, '#76FF03');
      } else if (m.y >= BOTTOM_ROPE_BOUNCE_Y && m.vy > 0) {
        m.y = BOTTOM_ROPE_BOUNCE_Y - 2;
        bottomRopeVibration = 18;
        m.bounceCount = (m.bounceCount || 0) + 1;
        if (!m.hasBouncedOffRope) {
          m.hasBouncedOffRope = true;
          if (!m.isBankShot) {
            m.isBankShot = true;
            m.damage = Math.round(m.damage * 1.5);
          }
        }
        const tDx = rivalFighter.x - m.x;
        const tDy = (rivalFighter.y - 16 - rivalFighter.jumpZ) - m.y;
        const bAng = Math.atan2(tDy, Math.max(40, tDx));
        const bSpd = (m.speed || 22) * 1.12;
        m.vx = Math.cos(bAng) * bSpd;
        m.vy = Math.sin(bAng) * bSpd;
        playCartoonSfx('shield');
        spawnExplosionBurst(m.x, m.y, '#76FF03', '#FFD54F', 16);
        spawnFloatingPopup(m.x, m.y + 18, `📐 ALT HALAT SEKMESİ! (1.5x -> -${m.damage} HP!)`, '#76FF03');
      }

      flameTrailParticles.push({
        x: m.x,
        y: m.y,
        radius: m.radius * 0.75,
        color: m.hasBouncedOffRope ? 'rgba(118, 255, 3, 0.92)' : m.trailColor,
        life: 12,
        maxLife: 12
      });

      // Check if Player Marble Collects an In-Ring Stat Buff Orb!
      ringStatNodes.forEach((node) => {
        if (node.active && Math.hypot(m.x - node.x, m.y - node.y) < m.radius + node.radius + 12) {
          node.active = false;
          playCartoonSfx('upgrade');
          spawnExplosionBurst(node.x, node.y, '#FFFFFF', node.color, 18);
          if (node.type === 'BUFF_DMG') {
            MarbleLauncherController.damageMultiplier = Math.min(1.75, MarbleLauncherController.damageMultiplier + 0.25);
            m.damage = Math.round(m.damage * 1.25);
            spawnFloatingPopup(node.x, node.y - 20, `💥 GÜÇ KÜRESİ ALINDI! (Yeni Hasar: -${m.damage} HP)`, '#FF6D00');
          } else if (node.type === 'BUFF_SPD') {
            MarbleLauncherController.speedMultiplier = Math.min(1.65, MarbleLauncherController.speedMultiplier + 0.25);
            spawnFloatingPopup(node.x, node.y - 20, '⚡ HIZ KÜRESİ ALINDI! (+%25 HIZ)', '#76FF03');
          }
          updateArenaHudUI();
        }
      });

      // Check if Rival has an Active Front Shield (Direct Shots hit the shield; Rope-Bounced Bank Shots bypass the front shield!)
      let blockedByRivalCover = false;
      const rCov = ringCoverBarriers[1];
      if (rCov && rCov.hp > 0 && !m.isSuper && !m.hasBouncedOffRope) {
        if (Math.abs(m.x - rCov.x) < m.radius + 20 && Math.abs(m.y - rCov.y) < m.radius + 36) {
          rCov.hp = Math.max(0, rCov.hp - Math.round(m.damage * 0.65));
          const chipDmg = Math.round(m.damage * 0.35);
          rivalHP = Math.max(0, rivalHP - chipDmg);
          matchTotalDamageDealt += chipDmg;
          spawnExplosionBurst(rCov.x, rCov.y, '#FF8A65', '#FFD54F', 18);
          spawnFloatingPopup(rCov.x, rCov.y - 42, `🛡️ DİREKT ATIŞ KALKANA ÇARPTI! (-${chipDmg} HP | İpucu: Halattan Sektir!)`, '#FFD54F');
          playCartoonSfx('shield');
          playerMarbles.splice(i, 1);
          blockedByRivalCover = true;
          updateArenaHudUI();
        }
      }
      if (blockedByRivalCover) {
        if (rivalHP <= 0) {
          handleRoundKnockout(true);
          return;
        }
        if (playerMarbles.length === 0 && turnPhase !== 'ROUND_TRANSITION') {
          turnPhase = 'RIVAL_TURN';
          rivalTurnTimer = 1.25;
          rivalStrategicAimMode = Math.random() < 0.45 ? (Math.random() < 0.5 ? 'TOP_BOUNCE' : 'BOTTOM_BOUNCE') : 'DIRECT';
          updateOnboardingBanner();
          updateArenaHudUI();
        }
        continue;
      }

      // Check Direct or Bank-Shot Hit on Rival Autobot Body
      const distRival = Math.hypot(m.x - rivalFighter.x, m.y - (rivalFighter.y - 18 - rivalFighter.jumpZ));
      if (distRival < m.radius + 54 || m.x >= rivalFighter.x - 16) {
        rivalHP = Math.max(0, rivalHP - m.damage);
        matchTotalDamageDealt += m.damage;
        rivalFighter.hitFlash = 10;
        rivalFighter.recoilOffset = -14;
        screenShakeFrames = (m.isSuper || m.hasBouncedOffRope) ? 14 : 8;
        crowdCheerEnergy = Math.min(100, crowdCheerEnergy + 65);
        crowdMood = 'SUPPORT';
        playerIdleFrames = 0;

        const hitLabel = m.isSuper ? `SÜPER -${m.damage} HP!` : `-${m.damage} HP!`;
        spawnComicBangBurst(rivalFighter.x - 25, m.y, hitLabel);
        spawnExplosionBurst(rivalFighter.x - 20, m.y, '#FFF176', '#FF3D00', 26);
        spawnFloatingPopup(480, 125, '😄 TARAFTARLAR DESTEKLİYOR: "HARİKA VURUŞ! BRAVO!"', '#76FF03');
        playCartoonSfx('bang');

        playerMarbles.splice(i, 1);
        updateArenaHudUI();

        if (rivalHP <= 0) {
          handleRoundKnockout(true);
          return;
        }

        if (playerMarbles.length === 0 && turnPhase !== 'ROUND_TRANSITION') {
          turnPhase = 'RIVAL_TURN';
          rivalTurnTimer = 1.3;
          rivalStrategicAimMode = 'DIRECT';
          if (activeArenaChapter.is_onboarding && onboardingStep === 1) {
            onboardingStep = 2;
          }
          updateOnboardingBanner();
          updateArenaHudUI();
        }
        continue;
      }

      if (m.x > 940 || m.x < 40) {
        playerMarbles.splice(i, 1);
        if (playerMarbles.length === 0 && turnPhase !== 'ROUND_TRANSITION') {
          turnPhase = 'RIVAL_TURN';
          rivalTurnTimer = 1.15;
          rivalStrategicAimMode = 'DIRECT';
          updateOnboardingBanner();
          updateArenaHudUI();
        }
      }
    }

    // 5. Update Rival Marbles Flying Toward Player Hero (Also Bounces off Top/Bottom Ring Ropes!)
    for (let r = rivalMarbles.length - 1; r >= 0; r--) {
      const rm = rivalMarbles[r];
      rm.x += rm.vx;
      rm.y += rm.vy;
      if (rm.curveFactor && rm.curveFactor > 0 && !rm.isBankShot) {
        rm.vy += Math.sin(rm.x * 0.03) * 1.2;
      }

      // Rival Marble Elastic Ring Rope Bounce
      if (rm.y <= TOP_ROPE_BOUNCE_Y && rm.vy < 0) {
        rm.y = TOP_ROPE_BOUNCE_Y + 2;
        topRopeVibration = 16;
        rm.hasBouncedOffRope = true;
        const pDx = MarbleLauncherController.launcherPos.x - rm.x;
        const pDy = (MarbleLauncherController.launcherPos.y - 14) - rm.y;
        const rAng = Math.atan2(pDy, Math.min(-40, pDx));
        const rSpd = (rm.speed || 17) * 1.08;
        rm.vx = Math.cos(rAng) * rSpd;
        rm.vy = Math.sin(rAng) * rSpd;
        playCartoonSfx('shield');
        spawnExplosionBurst(rm.x, rm.y, '#FF5252', '#FFD54F', 14);
      } else if (rm.y >= BOTTOM_ROPE_BOUNCE_Y && rm.vy > 0) {
        rm.y = BOTTOM_ROPE_BOUNCE_Y - 2;
        bottomRopeVibration = 16;
        rm.hasBouncedOffRope = true;
        const pDx = MarbleLauncherController.launcherPos.x - rm.x;
        const pDy = (MarbleLauncherController.launcherPos.y - 14) - rm.y;
        const rAng = Math.atan2(pDy, Math.min(-40, pDx));
        const rSpd = (rm.speed || 17) * 1.08;
        rm.vx = Math.cos(rAng) * rSpd;
        rm.vy = Math.sin(rAng) * rSpd;
        playCartoonSfx('shield');
        spawnExplosionBurst(rm.x, rm.y, '#FF5252', '#FFD54F', 14);
      }

      flameTrailParticles.push({
        x: rm.x,
        y: rm.y,
        radius: rm.radius * 0.75,
        color: 'rgba(255, 61, 0, 0.85)',
        life: 11,
        maxLife: 11
      });

      // Check Mid-Air Marble Clash
      let clashed = false;
      for (let p = playerMarbles.length - 1; p >= 0; p--) {
        const pm = playerMarbles[p];
        if (Math.hypot(pm.x - rm.x, pm.y - rm.y) < pm.radius + rm.radius + 10) {
          const mx = (pm.x + rm.x) * 0.5;
          const my = (pm.y + rm.y) * 0.5;
          spawnComicBangBurst(mx, my, 'BANG! ÇARPIŞMA!');
          spawnExplosionBurst(mx, my, '#00E5FF', '#FFD54F', 28);
          MarbleLauncherController.registerTargetHit();
          matchSuccessfulBlocks += 1;
          crowdCheerEnergy = 85;
          playCartoonSfx('bang');
          playerMarbles.splice(p, 1);
          clashed = true;
          break;
        }
      }

      if (clashed) {
        rivalMarbles.splice(r, 1);
        turnPhase = 'PLAYER_TURN';
        updateOnboardingBanner();
        updateArenaHudUI();
        continue;
      }

      // Check if Player is Hiding Behind a 3D Ring Cover Pillar!
      let blockedByPlayerCover = false;
      for (let c = 0; c < ringCoverBarriers.length; c++) {
        const cov = ringCoverBarriers[c];
        if (cov.side === 'player' && cov.hp > 0 && MarbleLauncherController.isBehindCover) {
          if (Math.abs(rm.x - cov.x) < rm.radius + 22) {
            cov.hp = Math.max(0, cov.hp - rm.damage);
            matchSuccessfulBlocks += 1;
            MarbleLauncherController.registerTargetHit();
            spawnExplosionBurst(cov.x, cov.y, '#EA80FC', '#00E5FF', 22);
            spawnFloatingPopup(
              MarbleLauncherController.launcherPos.x,
              MarbleLauncherController.launcherPos.y - 105,
              '🧱 SİPER ARKASINDA SAKLANDIN! (0 HASAR +35%⚡)',
              '#EA80FC'
            );
            playCartoonSfx('shield');
            rivalMarbles.splice(r, 1);
            blockedByPlayerCover = true;
            break;
          }
        }
      }

      if (blockedByPlayerCover) {
        if (rivalMarbles.length === 0) {
          turnPhase = 'PLAYER_TURN';
          updateOnboardingBanner();
          updateArenaHudUI();
        }
        continue;
      }

      // Check Arrival at Player Hero X Plane
      if (rm.x <= MarbleLauncherController.launcherPos.x + 44) {
        const laneOffset = Math.abs(rm.y - (MarbleLauncherController.launcherPos.y - 14));
        // Case A: Player jumped (💨 KAÇMA) OR moved laterally out of the marble's lane with 4-way controls!
        if (MarbleLauncherController.jumpZ > 22 || MarbleLauncherController.activeStance === 'dodge' || laneOffset > 46) {
          matchSuccessfulBlocks += 1;
          MarbleLauncherController.registerTargetHit();
          crowdCheerEnergy = 85;
          crowdMood = 'SUPPORT';
          spawnFloatingPopup(MarbleLauncherController.launcherPos.x, MarbleLauncherController.launcherPos.y - 110, '💨 HAREKETLE KAÇTIN! TARAFTAR COŞTU! (0 HASAR)', '#76FF03');
          playCartoonSfx('shield');
        } else if (MarbleLauncherController.activeStance === 'guard') {
          // Case B: Energy Guard Shield (🛡️ KORUMA)
          const reducedDmg = Math.max(3, Math.round(rm.damage * 0.2));
          playerHP = Math.max(10, playerHP - reducedDmg);
          matchSuccessfulBlocks += 1;
          MarbleLauncherController.registerTargetHit();
          crowdMood = 'SUPPORT';
          spawnExplosionBurst(rm.x, rm.y, '#00E5FF', '#FFFFFF', 22);
          spawnFloatingPopup(MarbleLauncherController.launcherPos.x, MarbleLauncherController.launcherPos.y - 95, `🛡️ BLOKLANDI! (-${reducedDmg} HP | +35%⚡)`, '#00E5FF');
          playCartoonSfx('shield');
        } else if (MarbleLauncherController.armorShieldHP > 0) {
          // Case C: Titanium Armor Shield (🦾 ZIRHLANMA)
          const absorbed = Math.min(MarbleLauncherController.armorShieldHP, rm.damage);
          MarbleLauncherController.armorShieldHP -= absorbed;
          const leftover = Math.max(0, rm.damage - absorbed);
          playerHP = Math.max(10, playerHP - leftover);
          matchSuccessfulBlocks += 1;
          crowdMood = 'SUPPORT';
          spawnExplosionBurst(rm.x, rm.y, '#FFD54F', '#FF9100', 20);
          spawnFloatingPopup(MarbleLauncherController.launcherPos.x, MarbleLauncherController.launcherPos.y - 95, `🦾 ZIRH KORUDU! (-${leftover} HP)`, '#FFD54F');
          playCartoonSfx('shield');
        } else {
          // Case D: Unblocked Direct Hit -> Fans react with ANGER (😡 KIZGINLIK) or SADNESS (😢 ÜZGÜNLÜK if HP < 40%)!
          playerHP = Math.max(0, playerHP - rm.damage);
          MarbleLauncherController.hitFlash = 10;
          MarbleLauncherController.recoilOffset = 10;
          screenShakeFrames = 8;
          if ((playerHP / playerMaxHP) < 0.42) {
            crowdMood = 'SAD';
            spawnFloatingPopup(480, 125, '😢 TARAFTARLAR ÜZGÜN: "CANIN AZALDI, PES ETME!"', '#80D8FF');
          } else {
            crowdMood = 'ANGRY';
            spawnFloatingPopup(480, 125, '😡 TARAFTARLAR KIZGIN: "SAVUNMA YAP VE KARŞILIK VER!"', '#FF5252');
          }
          if (rm.debuffEffect === 'slow') {
            MarbleLauncherController.speedMultiplier = Math.max(0.75, MarbleLauncherController.speedMultiplier - 0.1);
            spawnFloatingPopup(rm.x, rm.y - 35, '❄️ HIZ AZALDI! (Buff Küresi Vur!)', '#80D8FF');
          } else if (rm.debuffEffect === 'weaken' || rm.debuffEffect === 'both') {
            MarbleLauncherController.damageMultiplier = Math.max(0.8, MarbleLauncherController.damageMultiplier - 0.1);
            spawnFloatingPopup(rm.x, rm.y - 35, '⚡ GÜÇ AZALDI! (Zırhlan veya Küre Vur!)', '#FF8A80');
          }
          spawnComicBangBurst(rm.x, rm.y, `-${rm.damage} HP`);
          spawnExplosionBurst(rm.x, rm.y, '#FF5252', '#FF9100', 22);
          playCartoonSfx('bang');
        }

        rivalMarbles.splice(r, 1);

        if (activeArenaChapter.is_onboarding && onboardingStep === 2) {
          onboardingStep = 3;
          MarbleLauncherController.superCharge = 100;
          MarbleLauncherController.currentHits = 3;
          updateSuperShotButtonUI();
        }

        if (playerHP <= 0) {
          handleRoundKnockout(false);
          return;
        }

        if (rivalMarbles.length === 0) {
          turnPhase = 'PLAYER_TURN';
          updateOnboardingBanner();
          updateArenaHudUI();
        }
      }
    }

    // 6. Update Visual Particles & Popups
    for (let i = flameTrailParticles.length - 1; i >= 0; i--) {
      flameTrailParticles[i].life -= 1;
      flameTrailParticles[i].radius *= 0.9;
      if (flameTrailParticles[i].life <= 0) flameTrailParticles.splice(i, 1);
    }

    for (let i = explosionParticles.length - 1; i >= 0; i--) {
      const ep = explosionParticles[i];
      ep.x += ep.vx;
      ep.y += ep.vy;
      ep.vx *= 0.93;
      ep.vy *= 0.93;
      ep.life -= 1;
      if (ep.life <= 0) explosionParticles.splice(i, 1);
    }

    for (let i = bangBursts.length - 1; i >= 0; i--) {
      const b = bangBursts[i];
      b.scale = Math.min(1.12, b.scale + 0.09);
      b.life -= 1;
      if (b.life <= 0) bangBursts.splice(i, 1);
    }

    for (let i = floatingPopups.length - 1; i >= 0; i--) {
      floatingPopups[i].y -= 1.0;
      floatingPopups[i].life -= 1;
      if (floatingPopups[i].life <= 0) floatingPopups.splice(i, 1);
    }
  }

  /* ==================== 10. 3D/4D PBR ROBOT ARENA, TRUE 3D HELMET FPS VISOR & GTA 3D DIAGONAL RENDERER ==================== */
  // Preload 3D Robot & Core Textures for Hybrid PBR Rendering
  const Arena3DTextures = {
    mechaBlue: null,
    mechaRed: null,
    starCore: null,
    loaded: false
  };

  function ensureArena3DTextures() {
    if (Arena3DTextures.loaded || typeof Image === 'undefined') return;
    Arena3DTextures.loaded = true;
    const mb = new Image();
    mb.src = 'assets/sprites/mecha_blue_3d.png';
    mb.onload = () => { Arena3DTextures.mechaBlue = mb; };

    const mr = new Image();
    mr.src = 'assets/sprites/iron_mecha_red.png';
    mr.onload = () => { Arena3DTextures.mechaRed = mr; };

    const sc = new Image();
    sc.src = 'assets/sprites/star_core_3d.png';
    sc.onload = () => { Arena3DTextures.starCore = sc; };
  }

  // Helper: Draw a 3D Extruded Isometric Prism Box (Top, Front, Side faces with PBR lighting)
  function draw3DPrismBlock(ctx, x, y, w, h, depthX, depthY, topColor, frontColor, sideColor, strokeColor) {
    ctx.save();
    ctx.strokeStyle = strokeColor || '#0F172A';
    ctx.lineWidth = 2;

    // Front Face
    ctx.fillStyle = frontColor;
    ctx.beginPath();
    ctx.rect(x - w / 2, y - h, w, h);
    ctx.fill();
    ctx.stroke();

    // Top Face
    ctx.fillStyle = topColor;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y - h);
    ctx.lineTo(x - w / 2 + depthX, y - h + depthY);
    ctx.lineTo(x + w / 2 + depthX, y - h + depthY);
    ctx.lineTo(x + w / 2, y - h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right/Left Extruded Side Face
    ctx.fillStyle = sideColor;
    ctx.beginPath();
    if (depthX >= 0) {
      ctx.moveTo(x + w / 2, y - h);
      ctx.lineTo(x + w / 2 + depthX, y - h + depthY);
      ctx.lineTo(x + w / 2 + depthX, y + depthY);
      ctx.lineTo(x + w / 2, y);
    } else {
      ctx.moveTo(x - w / 2, y - h);
      ctx.lineTo(x - w / 2 + depthX, y - h + depthY);
      ctx.lineTo(x - w / 2 + depthX, y + depthY);
      ctx.lineTo(x - w / 2, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Transform logical ring coordinates (x: 130..830, y: 230..365) with Stable Symmetric 3D Perspective (Ring NEVER warps or loses ropes!)
  function transformRingPointForCamera(wx, wy) {
    const ny = (wy - 298) / 72; // -1 (Back Rope) to +1 (Front Rope)

    if (arenaCameraMode === 'GTA_TPS') {
      // 3D Low-Angle Ring Perspective: Symmetric, wide foreground, deep background, all 4 ropes 100% visible!
      const perspScale = 0.94 + ny * 0.22;
      const sx = 480 + (wx - 480) * (0.93 + ny * 0.14);
      const sy = 304 + (wy - 298) * 1.12;
      return { x: sx, y: sy, scale: Math.max(0.72, perspScale) };
    } else if (arenaCameraMode === 'BROADCAST') {
      // FIFA / PES High-Angle Stadium TV Broadcast Camera
      const perspScale = 0.85 + ny * 0.14;
      const sx = 480 + (wx - 480) * (0.85 + ny * 0.10);
      const sy = 290 + (wy - 298) * 0.96;
      return { x: sx, y: sy, scale: perspScale };
    }
    // FIGHT_SIDE: Classic 3D Ring Side View
    const perspScale = 0.96 + ny * 0.14;
    const sx = 480 + (wx - 480) * (0.95 + ny * 0.08);
    const sy = 302 + (wy - 298) * 1.04;
    return { x: sx, y: sy, scale: perspScale };
  }

  function draw3DTekkenBattleRing(ctx) {
    ensureArena3DTextures();

    // 1. Deep 3D/4D Cyber-Stadium Dome Sky & Volumetric Atmosphere
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 470);
    skyGrad.addColorStop(0, '#020614');
    skyGrad.addColorStop(0.42, '#0B1739');
    skyGrad.addColorStop(0.75, '#132758');
    skyGrad.addColorStop(1, '#040814');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 960, 470);

    // 1b. Curved 3D Amphitheater Bowl & Multi-Tiered Cheering 3D Crowd
    ctx.save();
    for (let tier = 0; tier < 3; tier++) {
      const ty = 54 + tier * 34;
      const tierGrad = ctx.createLinearGradient(0, ty, 0, ty + 32);
      tierGrad.addColorStop(0, tier === 0 ? '#09132C' : (tier === 1 ? '#10214B' : '#162D63'));
      tierGrad.addColorStop(1, '#050B1A');
      ctx.fillStyle = tierGrad;

      // Curved Stadium Balcony Arch
      ctx.beginPath();
      ctx.moveTo(0, ty + 14);
      ctx.quadraticCurveTo(480, ty - 12, 960, ty + 14);
      ctx.lineTo(960, ty + 38);
      ctx.quadraticCurveTo(480, ty + 14, 0, ty + 38);
      ctx.closePath();
      ctx.fill();

      // Neon LED Balcony Fascia Strip
      ctx.strokeStyle = tier === 1 ? 'rgba(255, 213, 79, 0.45)' : 'rgba(0, 229, 255, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, ty + 14);
      ctx.quadraticCurveTo(480, ty - 12, 960, ty + 14);
      ctx.stroke();
    }

    const cheerBoost = crowdMood === 'SUPPORT' ? (crowdCheerEnergy > 5 ? 1.95 : 1.15) : (crowdMood === 'ANGRY' ? 1.45 : 0.25);
    stadiumSpectators.forEach((fan, idx) => {
      const archCurveY = Math.pow((fan.x - 480) / 480, 2) * 18;
      const waveOffset = Math.sin(stadiumClock * fan.jumpSpeed * cheerBoost + fan.phase + fan.x * 0.015);
      const jumpY = (crowdMood === 'SULKING' || crowdMood === 'SAD') ? 0 : Math.max(0, waveOffset * (6.2 * cheerBoost));
      const slumpY = crowdMood === 'SAD' ? 4 : 0;
      const fx = fan.x + (crowdMood === 'ANGRY' ? Math.sin(stadiumClock * 0.8 + idx) * 1.6 : 0);
      const fy = fan.baseY + archCurveY - jumpY + slumpY;
      const depthScale = 0.75 + fan.row * 0.16;

      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(depthScale, depthScale);

      // 3D Shaded Spectator Silhouette & Team Jersey (Changes tint with crowdMood!)
      const jerseyColor = crowdMood === 'ANGRY'
        ? '#FF1744'
        : (crowdMood === 'SAD' ? '#546E7A' : (crowdMood === 'SULKING' ? '#78909C' : fan.color));
      const bodyGrad = ctx.createLinearGradient(-8, -4, 8, 16);
      bodyGrad.addColorStop(0, jerseyColor);
      bodyGrad.addColorStop(1, '#091024');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.roundRect(-8, 0, 16, 17, 5);
      ctx.fill();

      // 3D Head with Rim Highlight & Emotional Face (Eyes, Eyebrows, Mouth, Tears)
      const headGrad = ctx.createRadialGradient(-2, -7, 1, 0, -6, 6.5);
      headGrad.addColorStop(0, crowdMood === 'ANGRY' ? '#FFCDD2' : '#FFF3E0');
      headGrad.addColorStop(1, crowdMood === 'ANGRY' ? '#E57373' : '#B0BEC5');
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.arc(0, -6, 6.2, 0, Math.PI * 2);
      ctx.fill();

      // Facial Expressions & Body Language for 4 Distinct Emotional States:
      if (crowdMood === 'SUPPORT') {
        // 😄 DESTEK: Big cheering smile + waving both arms high with neon glowsticks!
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(-3, -8, 1.8, 1.8);
        ctx.fillRect(1.5, -8, 1.8, 1.8);
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, -5, 2.8, 0, Math.PI);
        ctx.stroke();

        const armWave = Math.sin(stadiumClock * 0.2 + idx) * 7;
        ctx.strokeStyle = fan.color;
        ctx.lineWidth = 2.8;
        ctx.shadowColor = fan.color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.moveTo(-7, 3);
        ctx.lineTo(-14, -12 + armWave);
        ctx.moveTo(7, 3);
        ctx.lineTo(14, -12 - armWave);
        ctx.stroke();
        ctx.shadowBlur = 0;
      } else if (crowdMood === 'ANGRY') {
        // 😡 KIZGINLIK: Sharp V-shaped angry eyebrows, gritted teeth, and shaking fists!
        ctx.strokeStyle = '#B71C1C';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-4, -9);
        ctx.lineTo(-1, -7);
        ctx.moveTo(4, -9);
        ctx.lineTo(1, -7);
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(-2.5, -4, 5, 1.8);

        const fistShake = Math.sin(stadiumClock * 0.55 + idx) * 5;
        ctx.strokeStyle = '#FF5252';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-7, 3);
        ctx.lineTo(-13, -11 + fistShake);
        ctx.moveTo(7, 3);
        ctx.lineTo(13, -11 - fistShake);
        ctx.stroke();
      } else if (crowdMood === 'SULKING') {
        // 😒 KÜSLÜK: Head turned sideways looking away + arms crossed tightly over chest!
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(2, -7.5, 2.2, 1.5);
        ctx.fillRect(1.5, -4.5, 3, 1.2);
        // Crossed Arms on Chest
        ctx.strokeStyle = '#CFD8DC';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-7, 4);
        ctx.lineTo(6, 9);
        ctx.moveTo(7, 4);
        ctx.lineTo(-6, 9);
        ctx.stroke();
      } else if (crowdMood === 'SAD') {
        // 😢 ÜZGÜNLÜK: Sad downturned mouth, blue tear drops & hands on head!
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(-3, -7.5, 1.8, 1.8);
        ctx.fillRect(1.5, -7.5, 1.8, 1.8);
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, -2.5, 2.6, Math.PI, 0);
        ctx.stroke();
        // Blue Tear Drops
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(-3.5, -5.5, 1.6, 3.2);
        ctx.fillRect(2.2, -5.5, 1.6, 3.2);
        // Hands holding head in sadness
        ctx.strokeStyle = '#90A4AE';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-7, 4);
        ctx.lineTo(-6, -7);
        ctx.moveTo(7, 4);
        ctx.lineTo(6, -7);
        ctx.stroke();
      }

      // 3D Dynamic Emotional Fan Banners in the Grandstands!
      if (fan.hasBanner) {
        let bBg = 'rgba(118, 255, 3, 0.95)';
        let bTxt = fan.bannerText;
        let bFg = '#0F172A';
        if (crowdMood === 'SUPPORT') {
          bBg = 'rgba(255, 213, 79, 0.96)';
          bTxt = idx % 2 === 0 ? '😄 BRAVO! ★' : 'ŞAMPİYON!';
        } else if (crowdMood === 'ANGRY') {
          bBg = 'rgba(255, 23, 68, 0.96)';
          bTxt = idx % 2 === 0 ? '😡 KIZDIK! VUR!' : '😡 SAVUNMA YAP!';
          bFg = '#FFFFFF';
        } else if (crowdMood === 'SULKING') {
          bBg = 'rgba(120, 144, 156, 0.96)';
          bTxt = '😒 KÜSTÜK! OYNA!';
          bFg = '#FFFFFF';
        } else if (crowdMood === 'SAD') {
          bBg = 'rgba(2, 136, 209, 0.96)';
          bTxt = idx % 2 === 0 ? '😢 ÜZÜLDÜK!' : '😢 PES ETME!';
          bFg = '#FFFFFF';
        }

        ctx.fillStyle = bBg;
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-36, -30, 72, 15, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = bFg;
        ctx.font = '900 8.5px "Fredoka", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(bTxt, 0, -20);
      }

      // 4D Stadium Camera Strobe Flashes
      if (crowdMood === 'SUPPORT' && (stadiumClock + fan.flashTimer) % 120 < 3) {
        const flashGrad = ctx.createRadialGradient(0, -6, 1, 0, -6, 18);
        flashGrad.addColorStop(0, '#FFFFFF');
        flashGrad.addColorStop(0.4, 'rgba(0, 229, 255, 0.65)');
        flashGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = flashGrad;
        ctx.beginPath();
        ctx.arc(0, -6, 18, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
    ctx.restore();

    // 1c. 4D Volumetric Laser Beams, Overhead Jumbotron & Golden Championship Bell
    ctx.save();
    const sweepA = Math.sin(stadiumClock * 0.032) * 130;
    const sweepB = Math.cos(stadiumClock * 0.027) * 130;

    const spotL = ctx.createLinearGradient(140, 0, 360 + sweepA, 390);
    spotL.addColorStop(0, 'rgba(0, 229, 255, 0.34)');
    spotL.addColorStop(1, 'rgba(0, 229, 255, 0)');
    ctx.fillStyle = spotL;
    ctx.beginPath();
    ctx.moveTo(60, 0);
    ctx.lineTo(200, 0);
    ctx.lineTo(490 + sweepA, 410);
    ctx.lineTo(120 + sweepA, 410);
    ctx.closePath();
    ctx.fill();

    const spotR = ctx.createLinearGradient(820, 0, 600 + sweepB, 390);
    spotR.addColorStop(0, 'rgba(255, 61, 0, 0.32)');
    spotR.addColorStop(1, 'rgba(255, 61, 0, 0)');
    ctx.fillStyle = spotR;
    ctx.beginPath();
    ctx.moveTo(900, 0);
    ctx.lineTo(760, 0);
    ctx.lineTo(470 + sweepB, 410);
    ctx.lineTo(840 + sweepB, 410);
    ctx.closePath();
    ctx.fill();

    // Hanging 3D Golden Ring Bell & Soundwave Rings (Below top camera dock at Y=62)
    const bellShake = refereeBot.bellRingFlash > 0 ? (Math.random() - 0.5) * 8 : 0;
    const bellGrad = ctx.createRadialGradient(476 + bellShake, 56, 2, 480 + bellShake, 60, 18);
    bellGrad.addColorStop(0, '#FFFFFF');
    bellGrad.addColorStop(0.45, '#FFD54F');
    bellGrad.addColorStop(1, '#E65100');
    ctx.fillStyle = bellGrad;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(480 + bellShake, 62, 14, Math.PI, 0);
    ctx.lineTo(498 + bellShake, 69);
    ctx.lineTo(462 + bellShake, 69);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (refereeBot.bellRingFlash > 0) {
      for (let w = 1; w <= 2; w++) {
        ctx.strokeStyle = w === 1 ? '#FFEA00' : '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(480, 62, 18 + (35 - refereeBot.bellRingFlash) * 0.9 * w, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();

    // 2. 3D Perspective Championship Robot Ring (Adapts to GTA_TPS Diagonal, BROADCAST or FIGHT_SIDE!)
    ctx.save();
    const pTL = transformRingPointForCamera(110, 225);
    const pTR = transformRingPointForCamera(850, 225);
    const pBR = transformRingPointForCamera(890, 370);
    const pBL = transformRingPointForCamera(70, 370);

    // 3D Under-Ring Steel Substructure & Neon Underglow
    const apronDepth = 58;
    const apronGrad = ctx.createLinearGradient(0, pBL.y, 0, pBL.y + apronDepth);
    apronGrad.addColorStop(0, activeArenaChapter.ring_floor || '#1A237E');
    apronGrad.addColorStop(0.5, '#09122C');
    apronGrad.addColorStop(1, '#02050D');
    ctx.fillStyle = apronGrad;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(pBL.x, pBL.y);
    ctx.lineTo(pBR.x, pBR.y);
    ctx.lineTo(pBR.x + 12, pBR.y + apronDepth);
    ctx.lineTo(pBL.x - 12, pBL.y + apronDepth);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // If GTA_TPS diagonal camera, also draw the visible Left 3D Ring Apron Skirt!
    if (arenaCameraMode === 'GTA_TPS') {
      ctx.fillStyle = '#0B1636';
      ctx.beginPath();
      ctx.moveTo(pTL.x, pTL.y);
      ctx.lineTo(pBL.x, pBL.y);
      ctx.lineTo(pBL.x - 12, pBL.y + apronDepth);
      ctx.lineTo(pTL.x - 10, pTL.y + apronDepth * 0.7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 3D Metallic PBR Ring Floor Mat with High-Tech Hex Grid & Specular Spotlight Reflection
    const matGrad = ctx.createRadialGradient(480, 295, 25, 480, 310, 440);
    matGrad.addColorStop(0, activeArenaChapter.ring_mat || '#3949AB');
    matGrad.addColorStop(0.65, activeArenaChapter.ring_floor || '#1A237E');
    matGrad.addColorStop(1, '#081026');
    ctx.fillStyle = matGrad;
    ctx.strokeStyle = activeArenaChapter.ring_rope || '#00E5FF';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(pTL.x, pTL.y);
    ctx.lineTo(pTR.x, pTR.y);
    ctx.lineTo(pBR.x, pBR.y);
    ctx.lineTo(pBL.x, pBL.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3D Perspective Grid Lines on Ring Floor (Creates strong 3D depth illusion!)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    for (let gx = 1; gx < 8; gx++) {
      const t = gx / 8;
      const topX = pTL.x + (pTR.x - pTL.x) * t;
      const topY = pTL.y + (pTR.y - pTL.y) * t;
      const botX = pBL.x + (pBR.x - pBL.x) * t;
      const botY = pBL.y + (pBR.y - pBL.y) * t;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.lineTo(botX, botY);
      ctx.stroke();
    }
    for (let gy = 1; gy < 4; gy++) {
      const t = gy / 4;
      const leftX = pTL.x + (pBL.x - pTL.x) * t;
      const leftY = pTL.y + (pBL.y - pTL.y) * t;
      const rightX = pTR.x + (pBR.x - pTR.x) * t;
      const rightY = pTR.y + (pBR.y - pTR.y) * t;
      ctx.beginPath();
      ctx.moveTo(leftX, leftY);
      ctx.lineTo(rightX, rightY);
      ctx.stroke();
    }

    // Center 3D Glowing Hologram Ring Crest & CLEAR PLAYER vs RIVAL DUEL ZONE DIVIDER LINE!
    const centerTopPt = transformRingPointForCamera(480, 225);
    const centerBotPt = transformRingPointForCamera(480, 370);
    const centerPt = transformRingPointForCamera(480, 298);

    // Distinct Blue Zone (Left) vs Red Zone (Right) Floor Tint
    ctx.save();
    ctx.fillStyle = 'rgba(0, 229, 255, 0.11)';
    ctx.beginPath();
    ctx.moveTo(pTL.x, pTL.y);
    ctx.lineTo(centerTopPt.x, centerTopPt.y);
    ctx.lineTo(centerBotPt.x, centerBotPt.y);
    ctx.lineTo(pBL.x, pBL.y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 82, 82, 0.11)';
    ctx.beginPath();
    ctx.moveTo(centerTopPt.x, centerTopPt.y);
    ctx.lineTo(pTR.x, pTR.y);
    ctx.lineTo(pBR.x, pBR.y);
    ctx.lineTo(centerBotPt.x, centerBotPt.y);
    ctx.closePath();
    ctx.fill();

    // Glowing Center Laser Duel Line separating the two fighters' territories
    ctx.strokeStyle = '#FFD54F';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    ctx.moveTo(centerTopPt.x, centerTopPt.y);
    ctx.lineTo(centerBotPt.x, centerBotPt.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.save();
    ctx.translate(centerPt.x, centerPt.y);
    ctx.scale(1.35 * centerPt.scale, 0.45 * centerPt.scale);
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.42)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 76, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = 'rgba(128, 216, 255, 0.55)';
    ctx.font = '900 11px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('◀ SENİN BÖLGEN', centerPt.x - 155 * centerPt.scale, centerPt.y - 45 * centerPt.scale);
    ctx.fillStyle = 'rgba(255, 138, 128, 0.55)';
    ctx.fillText('OTOBOT BÖLGESİ ▶', centerPt.x + 155 * centerPt.scale, centerPt.y - 45 * centerPt.scale);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.font = '900 20px "Fredoka", sans-serif';
    ctx.fillText(`★ RAUND ${currentRoundNumber} ★`, centerPt.x, centerPt.y + 6);

    // 3. 4 Heavy 3D Cylindrical Turnbuckle Towers & ALWAYS-VISIBLE 4-SIDED LASER ENERGY ROPES!
    const cornerPosts = [
      { pt: pTL, h: 94 * pTL.scale, c: '#00E5FF' },
      { pt: pTR, h: 94 * pTR.scale, c: '#FF5252' },
      { pt: pBL, h: 108 * pBL.scale, c: '#00E5FF' },
      { pt: pBR, h: 108 * pBR.scale, c: '#FF5252' }
    ];

    const topVib = topRopeVibration > 0 ? Math.sin(stadiumClock * 1.4) * 6 : 0;
    const botVib = bottomRopeVibration > 0 ? Math.sin(stadiumClock * 1.4) * 6 : 0;

    // Glowing Laser Ropes Connecting ALL 4 Sides (Top/Back Bounce Rope, Left Rope, Right Rope, and Front Bounce Rope!)
    for (let r = 1; r <= 3; r++) {
      const frac = r * 0.27;
      const tlY = pTL.y - cornerPosts[0].h * frac;
      const trY = pTR.y - cornerPosts[1].h * frac;
      const blY = pBL.y - cornerPosts[2].h * frac;
      const brY = pBR.y - cornerPosts[3].h * frac;

      const ropeColor = activeArenaChapter.ring_rope || '#00E5FF';
      ctx.save();
      // Back (Top Bounce) & Side Ropes — High-Visibility Double-Layered Neon Laser
      ctx.strokeStyle = topRopeVibration > 0 ? '#76FF03' : ropeColor;
      ctx.lineWidth = 5.5;
      ctx.shadowColor = topRopeVibration > 0 ? '#76FF03' : ropeColor;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(pTL.x, tlY);
      ctx.quadraticCurveTo((pTL.x + pTR.x) * 0.5, (tlY + trY) * 0.5 + topVib, pTR.x, trY);
      ctx.moveTo(pTL.x, tlY);
      ctx.lineTo(pBL.x, blY);
      ctx.moveTo(pTR.x, trY);
      ctx.lineTo(pBR.x, brY);
      ctx.stroke();

      // Inner White Core of Back & Side Ropes so they NEVER disappear against any background!
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.0;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(pTL.x, tlY);
      ctx.quadraticCurveTo((pTL.x + pTR.x) * 0.5, (tlY + trY) * 0.5 + topVib, pTR.x, trY);
      ctx.moveTo(pTL.x, tlY);
      ctx.lineTo(pBL.x, blY);
      ctx.moveTo(pTR.x, trY);
      ctx.lineTo(pBR.x, brY);
      ctx.stroke();

      // Front (Bottom Bounce) Laser Ropes (Semi-transparent glowing cables connecting Bottom-Left & Bottom-Right Posts!)
      ctx.globalAlpha = bottomRopeVibration > 0 ? 0.95 : 0.58;
      ctx.strokeStyle = bottomRopeVibration > 0 ? '#76FF03' : ropeColor;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(pBL.x, blY);
      ctx.quadraticCurveTo((pBL.x + pBR.x) * 0.5, (blY + brY) * 0.5 + botVib, pBR.x, brY);
      ctx.stroke();
      ctx.restore();
    }

    // Clear Ring Rope Arena Labels on Top and Bottom Ring Ropes
    ctx.save();
    ctx.fillStyle = topRopeVibration > 0 ? '#63D957' : '#FFD43B';
    ctx.font = '900 10.5px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚡ YILDIZ BİLYELER 3D ŞAMPİYONA RİNGİ ⚡', (pTL.x + pTR.x) * 0.5, pTL.y - 78 * pTL.scale);
    ctx.restore();

    // 3D Cylindrical Metallic Corner Posts with Turnbuckle Pads
    cornerPosts.forEach((p) => {
      const px = p.pt.x;
      const py = p.pt.y;
      const pw = 22 * p.pt.scale;
      const cylGrad = ctx.createLinearGradient(px - pw / 2, py - p.h, px + pw / 2, py);
      cylGrad.addColorStop(0, '#90A4AE');
      cylGrad.addColorStop(0.4, '#ECEFF1');
      cylGrad.addColorStop(1, '#263238');
      ctx.fillStyle = cylGrad;
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(px - pw / 2, py - p.h, pw, p.h, 6);
      ctx.fill();
      ctx.stroke();

      // Glowing 3D Orb Emitter on Top of Corner Tower
      const orbGrad = ctx.createRadialGradient(px - 2, py - p.h - 2, 1, px, py - p.h, 11 * p.pt.scale);
      orbGrad.addColorStop(0, '#FFFFFF');
      orbGrad.addColorStop(0.5, p.c);
      orbGrad.addColorStop(1, '#0F172A');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(px, py - p.h, 10 * p.pt.scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    ctx.restore();
  }

  /* ==================== FULL-SIZED 3D REFEREE MECHA-ROBOT IN REFEREE COLORS (BLACK & WHITE STRIPES) ==================== */
  // Appears in the center of the ring (x=480, y=294) with the EXACT SAME 3D Mecha-Robot body architecture as the Hero Robots,
  // painted in Black-and-White Referee Stripes, Red Bowtie, Golden Whistle Belly Core, and Referee Cap Visor!
  function drawRefereeBot(ctx) {
    if (!refereeBot.visible && refereeBot.bellRingFlash <= 0) return;
    const pt = transformRingPointForCamera(refereeBot.x, refereeBot.y);
    const bob = Math.sin(stadiumClock * 0.11) * 3.2;

    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.scale(pt.scale, pt.scale);

    // 1. 3D Referee Center Ring Spotlight & Ground Shadow (Matches drawIronMechaFighter proportions!)
    const floorGlow = ctx.createRadialGradient(0, 38, 4, 0, 38, 72);
    floorGlow.addColorStop(0, 'rgba(255, 213, 79, 0.48)');
    floorGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = floorGlow;
    ctx.beginPath();
    ctx.ellipse(0, 38, 72, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(0, 0, 0, 0.62)';
    ctx.beginPath();
    ctx.ellipse(0, 38, 52, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, bob);

    // 2. 3D Hydraulic Articulated Legs, Golden Knee Pistons & Heavy Armored Sabatons in Black & White Referee Colors
    draw3DPrismBlock(ctx, -20, 22, 22, 22, -5, -4, '#FFFFFF', '#E2E8F0', '#94A3B8', '#0F172A');
    draw3DPrismBlock(ctx, 20, 22, 22, 22, 5, -4, '#FFFFFF', '#E2E8F0', '#94A3B8', '#0F172A');
    // Black Vertical Referee Stripes on Legs
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(-23, 2, 6, 18);
    ctx.fillRect(17, 2, 6, 18);

    // Golden Knee Joints
    ctx.fillStyle = '#FFD54F';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(-20, 14, 6.5, 0, Math.PI * 2);
    ctx.arc(20, 14, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Heavy 3D Referee Boots (Black & White Trim)
    draw3DPrismBlock(ctx, -22, 40, 32, 20, -5, -4, '#334155', '#0F172A', '#020617', '#FFFFFF');
    draw3DPrismBlock(ctx, 22, 40, 32, 20, 5, -4, '#334155', '#0F172A', '#020617', '#FFFFFF');

    // 3. Full-Sized 3D Spherical-Shaded Heavy Mecha Chassis Torso in Black & White Vertical Referee Stripes!
    const chassisGrad = ctx.createRadialGradient(-8, -28, 6, 0, -14, 48);
    chassisGrad.addColorStop(0, '#FFFFFF');
    chassisGrad.addColorStop(0.55, '#F1F5F9');
    chassisGrad.addColorStop(1, '#94A3B8');
    ctx.fillStyle = chassisGrad;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(-34, -44, 68, 54, 18);
    ctx.fill();

    // Clip to Torso and paint bold Black Vertical Referee Stripes!
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#0F172A';
    for (let sx = -28; sx <= 28; sx += 14) {
      ctx.fillRect(sx - 3.5, -46, 7, 58);
    }
    ctx.restore();
    ctx.stroke();

    // 4. Left & Right 3D Shoulder Pauldron Armor Domes (Referee Black & White Striped Shoulders!)
    [-34, 34].forEach((shX) => {
      const padGrad = ctx.createRadialGradient(shX - 3, -32, 2, shX, -28, 20);
      padGrad.addColorStop(0, '#FFFFFF');
      padGrad.addColorStop(0.6, '#CBD5E1');
      padGrad.addColorStop(1, '#334155');
      ctx.fillStyle = padGrad;
      ctx.beginPath();
      ctx.arc(shX, -28, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Black Stripe across Shoulder Dome
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(shX - 3.5, -44, 7, 32);
    });

    // 5. GIANT 3D SPINNING GOLDEN WHISTLE / GEAR BELLY CORE (Identical in size/location to Hero Belly Core!)
    ctx.save();
    ctx.translate(0, -14);
    ctx.save();
    ctx.rotate(stadiumClock * 0.04);
    ctx.fillStyle = '#FFD54F';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    for (let g = 0; g < 10; g++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * g) / 10);
      ctx.beginPath();
      ctx.roundRect(-3.5, -21, 7, 6, 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    const coreGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, 15);
    coreGrad.addColorStop(0, '#FFFFFF');
    coreGrad.addColorStop(0.5, '#FFD54F');
    coreGrad.addColorStop(1, '#E65100');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.font = '900 11px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🏁', 0, 4);
    ctx.restore();

    // 6. Red Referee Bowtie at Collar
    ctx.fillStyle = '#E53935';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, -46);
    ctx.lineTo(0, -40);
    ctx.lineTo(-14, -34);
    ctx.closePath();
    ctx.moveTo(14, -46);
    ctx.lineTo(0, -40);
    ctx.lineTo(14, -34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 7. Full-Sized 3D Armored Referee Helmet Dome, Striped Cap Peak & Glowing Cyber-Visor
    const helmGrad = ctx.createRadialGradient(-5, -64, 3, 0, -58, 23);
    helmGrad.addColorStop(0, '#FFFFFF');
    helmGrad.addColorStop(0.5, '#E2E8F0');
    helmGrad.addColorStop(1, '#1E293B');
    ctx.fillStyle = helmGrad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -58, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Black & White Referee Cap Stripes on Top of Helmet
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(-3.5, -80, 7, 16);
    ctx.fillRect(-13, -77, 5, 13);
    ctx.fillRect(8, -77, 5, 13);

    // Golden Referee Crest Antenna
    ctx.fillStyle = '#FFD54F';
    ctx.beginPath();
    ctx.moveTo(-6, -78);
    ctx.lineTo(0, -91);
    ctx.lineTo(6, -78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing Referee Cyber-Visor
    ctx.fillStyle = '#76FF03';
    ctx.shadowColor = '#76FF03';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.roundRect(-14, -63, 28, 8, 3);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.stroke();

    // 8. Pose-Based Articulated 3D Referee Mecha Arms (Directing Start, Pause T-Sign, or Raising Winner's Side!)
    if (refereeBot.pose === 'PAUSE') {
      // "T" Time-Out Gesture in Center of Ring
      draw3DPrismBlock(ctx, -26, -24, 26, 14, -4, -3, '#FFFFFF', '#0F172A', '#334155', '#FFD54F');
      draw3DPrismBlock(ctx, 26, -24, 26, 14, 4, -3, '#FFFFFF', '#0F172A', '#334155', '#FFD54F');
      // Big Glowing Golden "T" Time-Out Sign above hands
      ctx.fillStyle = '#FFD54F';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-18, -42, 36, 8);
      ctx.strokeRect(-18, -42, 36, 8);
      ctx.fillRect(-5, -34, 10, 20);
      ctx.strokeRect(-5, -34, 10, 20);
    } else if (refereeBot.pose === 'WIN_PLAYER') {
      // Left Arm Raised High Signaling Player Hero (Left Side) as Winner!
      draw3DPrismBlock(ctx, -50, -54, 22, 34, -5, -4, '#FFFFFF', '#0F172A', '#334155', '#76FF03');
      ctx.fillStyle = '#76FF03';
      ctx.beginPath();
      ctx.arc(-50, -76, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      draw3DPrismBlock(ctx, 44, -8, 20, 24, 5, -4, '#FFFFFF', '#0F172A', '#334155', '#0F172A');
    } else if (refereeBot.pose === 'WIN_RIVAL') {
      // Right Arm Raised High Signaling Rival Autobot (Right Side) as Winner!
      draw3DPrismBlock(ctx, -44, -8, 20, 24, -5, -4, '#FFFFFF', '#0F172A', '#334155', '#0F172A');
      draw3DPrismBlock(ctx, 50, -54, 22, 34, 5, -4, '#FFFFFF', '#0F172A', '#334155', '#FF5252');
      ctx.fillStyle = '#FF5252';
      ctx.beginPath();
      ctx.arc(50, -76, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // 'CALL' or 'HANDSHAKE': Both 3D Striped Arms Extended Wide Calling Robots Together!
      const waveY = Math.sin(refereeBot.armAngle) * 10;
      draw3DPrismBlock(ctx, -52, -20 + waveY, 28, 16, -5, -4, '#FFFFFF', '#0F172A', '#334155', '#FFD54F');
      draw3DPrismBlock(ctx, 52, -20 - waveY, 28, 16, 5, -4, '#FFFFFF', '#0F172A', '#334155', '#FFD54F');
      ctx.fillStyle = '#FFD54F';
      ctx.beginPath();
      ctx.arc(-68, -26 + waveY, 9, 0, Math.PI * 2);
      ctx.arc(68, -26 - waveY, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 9. Referee Command Speech Banner Overhead
    if (refereeBot.speechText) {
      ctx.fillStyle = 'rgba(6, 15, 34, 0.96)';
      ctx.strokeStyle = '#FFD54F';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-195, -124, 390, 28, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFF59D';
      ctx.font = '900 11.5px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(refereeBot.speechText, 0, -106);
    }

    ctx.restore();
  }

  function drawRingCoversAndStatNodes(ctx) {
    // 1. Draw True 3D Extruded Isometric Energy Cover Towers (Top, Front, Side faces + Hologram Shield!)
    ringCoverBarriers.forEach((cov) => {
      if (cov.hp <= 0) return;
      const hpRatio = cov.hp / cov.maxHp;
      const pt = transformRingPointForCamera(cov.x, cov.y);
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.scale(pt.scale, pt.scale);

      // 3D Floor Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.beginPath();
      ctx.ellipse(4, 6, 26, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // 3D Extruded Armored Cover Pillar
      const depthDir = cov.side === 'player' ? -11 : 11;
      draw3DPrismBlock(
        ctx,
        0,
        4,
        32,
        52,
        depthDir,
        -9,
        cov.side === 'player' ? '#4FC3F7' : '#FF8A65',
        '#263238',
        '#111827',
        cov.color
      );

      // Glowing 3D Energy Core Window on Cover Front Face
      const coreGrad = ctx.createLinearGradient(0, -40, 0, -4);
      coreGrad.addColorStop(0, '#FFFFFF');
      coreGrad.addColorStop(0.4, cov.color);
      coreGrad.addColorStop(1, 'rgba(0,0,0,0.2)');
      ctx.fillStyle = coreGrad;
      ctx.globalAlpha = 0.45 + hpRatio * 0.5;
      ctx.beginPath();
      ctx.roundRect(-9, -40, 18, 34, 4);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Floating 3D Cover Integrity Bar
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(-16, -64, 32, 7);
      ctx.fillStyle = cov.color;
      ctx.fillRect(-15, -63, Math.round(30 * hpRatio), 5);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 9.5px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`🧱${cov.hp}`, 0, -68);
      ctx.restore();
    });

    // 2. Draw 3D Spinning Crystal Power-Up & Stat Buff Spheres (+%25 GÜÇ, +%25 HIZ, DEV BİLYE)
    ringStatNodes.forEach((node) => {
      if (!node.active) return;
      const pt = transformRingPointForCamera(node.x, node.y);
      const by = pt.y + Math.sin(node.bobPhase) * 6;
      ctx.save();
      ctx.translate(pt.x, by);
      ctx.scale(pt.scale, pt.scale);

      // Floor Reflection Ring
      ctx.strokeStyle = node.color;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 22, 16, 6, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // 3D Orbiting Gyroscope Rings
      const nGrad = ctx.createRadialGradient(-4, -4, 2, 0, 0, node.radius * 1.5);
      nGrad.addColorStop(0, '#FFFFFF');
      nGrad.addColorStop(0.5, node.color);
      nGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = nGrad;
      ctx.beginPath();
      ctx.arc(0, 0, node.radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, node.radius * 0.95, node.radius * 0.45, stadiumClock * 0.06, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#FFF59D';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3.5;
      ctx.font = '900 10px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeText(node.label, 0, -node.radius - 6);
      ctx.fillText(node.label, 0, -node.radius - 6);
      ctx.restore();
    });
  }

  /* ==================== DRAW HIGH-DETAIL 3D PBR MECHA-ROBOT WITH SPINNING GEAR BELLY CORE ==================== */
  function drawIronMechaFighter(ctx, x, y, jumpZ, phase, recoil, hitFlash, colors, isPlayer, stance, armorShieldHP) {
    const pt = transformRingPointForCamera(x, y);
    const dir = isPlayer ? 1 : -1;
    const bob = Math.sin(phase) * 3.8;
    const stride = Math.sin(phase) * 7;
    const crouchOffset = stance === 'hide' ? 12 : 0;

    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.scale(pt.scale, pt.scale);

    // 1. 3D Dual-Layer Ground Shadow & Neon Specular Floor Reflection
    const shadowScale = Math.max(0.45, 1 - jumpZ / 130);
    const floorGlow = ctx.createRadialGradient(0, 38, 4, 0, 38, 68 * shadowScale);
    floorGlow.addColorStop(0, isPlayer ? 'rgba(0, 229, 255, 0.38)' : 'rgba(255, 82, 82, 0.38)');
    floorGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = floorGlow;
    ctx.beginPath();
    ctx.ellipse(0, 38, 68 * shadowScale, 22 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(0, 0, 0, ${0.62 * shadowScale})`;
    ctx.beginPath();
    ctx.ellipse(0, 38, 52 * shadowScale, 15 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Apply Vertical Jump, Crouch & Firing Recoil
    ctx.translate(-dir * recoil, -jumpZ + bob + crouchOffset);

    // 4D Plasma Jet Thruster Plume when Jumping (💨 KAÇMA)
    if (jumpZ > 4) {
      const jetGrad = ctx.createRadialGradient(0, 44, 2, 0, 50, 34);
      jetGrad.addColorStop(0, '#FFFFFF');
      jetGrad.addColorStop(0.45, '#76FF03');
      jetGrad.addColorStop(1, 'rgba(118, 255, 3, 0)');
      ctx.fillStyle = jetGrad;
      ctx.beginPath();
      ctx.arc(-18, 44, 26, 0, Math.PI * 2);
      ctx.arc(18, 44, 26, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.scale(dir, 1);

    const mainC = hitFlash > 0 ? '#FFFFFF' : colors.main;
    const lightC = hitFlash > 0 ? '#FFF59D' : colors.light;
    const darkC = hitFlash > 0 ? '#FFD54F' : colors.dark;

    // 2. 3D Twin Back Thruster Wings & Metallic Exhaust Pipes
    draw3DPrismBlock(ctx, -34, -22, 18, 34, -10, -8, lightC, '#607D8B', '#263238', '#0F172A');

    // 3. 3D Hydraulic Articulated Legs, Knee Pistons & Heavy Armored Sabatons (Boots)
    // Back Leg Cylinder & Boot
    draw3DPrismBlock(ctx, 16 + stride * 0.25, 22, 22, 22, -6, -4, '#90A4AE', '#455A64', '#1E293B', '#0F172A');
    draw3DPrismBlock(ctx, 20 + stride * 0.35, 40, 32, 20, 6, -4, lightC, mainC, darkC, '#0F172A');

    // Front Leg Cylinder, Golden Knee Joint & Boot
    draw3DPrismBlock(ctx, -18 - stride * 0.25, 22, 24, 24, -6, -4, '#B0BEC5', '#546E7A', '#263238', '#0F172A');
    ctx.fillStyle = '#FFD54F';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(-18 - stride * 0.25, 14, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    draw3DPrismBlock(ctx, -20 - stride * 0.35, 40, 34, 22, 6, -4, lightC, mainC, darkC, '#0F172A');

    // 4. 3D Spherical-Shaded Heavy Mecha Chassis Torso (Matches mecha_blue_3d.png!)
    const chassisGrad = ctx.createRadialGradient(-10, -28, 6, 0, -14, 48);
    chassisGrad.addColorStop(0, '#FFFFFF');
    chassisGrad.addColorStop(0.22, lightC);
    chassisGrad.addColorStop(0.65, mainC);
    chassisGrad.addColorStop(1, darkC);
    ctx.fillStyle = chassisGrad;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(-34, -44, 68, 54, 18);
    ctx.fill();
    ctx.stroke();

    // 3D Upper Shoulder Pauldron Armor Dome (Back Shoulder)
    const backPadGrad = ctx.createRadialGradient(22, -36, 2, 24, -30, 20);
    backPadGrad.addColorStop(0, lightC);
    backPadGrad.addColorStop(0.7, mainC);
    backPadGrad.addColorStop(1, darkC);
    ctx.fillStyle = backPadGrad;
    ctx.beginPath();
    ctx.arc(24, -30, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 5. GIANT 3D SPINNING GOLDEN-GEAR BELLY MARBLE CANNON CORE (Göbek Bilye Fırlatma Reaktörü!)
    ctx.save();
    ctx.translate(10, -12);

    // Outer Rotating Golden Mechanical Gear Teeth (Matches mecha_blue_3d.png golden chest gears!)
    ctx.save();
    ctx.rotate(stadiumClock * 0.045 * dir);
    ctx.fillStyle = '#FFB300';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    const gearTeeth = 10;
    for (let g = 0; g < gearTeeth; g++) {
      const ang = (Math.PI * 2 * g) / gearTeeth;
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.roundRect(-4, -23, 8, 7, 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // Armored Belly Turbine Bezel
    const bezelGrad = ctx.createLinearGradient(-18, -18, 18, 18);
    bezelGrad.addColorStop(0, '#FFE082');
    bezelGrad.addColorStop(0.5, '#FB8C00');
    bezelGrad.addColorStop(1, '#4E342E');
    ctx.fillStyle = bezelGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner 3D Glowing Plasma Marble Chamber
    const coreGlow = ctx.createRadialGradient(-3, -3, 1, 0, 0, 15);
    coreGlow.addColorStop(0, '#FFFFFF');
    coreGlow.addColorStop(0.45, colors.chestGlow || '#00E5FF');
    coreGlow.addColorStop(0.85, mainC);
    coreGlow.addColorStop(1, '#050B1A');
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.arc(0, 0, 14.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 3D Protruding Belly Cannon Muzzle Ring
    const nozzleGrad = ctx.createLinearGradient(10, -11, 28, 11);
    nozzleGrad.addColorStop(0, '#CFD8DC');
    nozzleGrad.addColorStop(0.5, '#607D8B');
    nozzleGrad.addColorStop(1, '#1E293B');
    ctx.fillStyle = nozzleGrad;
    ctx.beginPath();
    ctx.roundRect(12, -10, 16, 20, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = colors.chestGlow || '#00E5FF';
    ctx.beginPath();
    ctx.ellipse(26, 0, 4.5, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. 3D Armored Helmet Dome, Metallic Chin Guard & Glowing Slit Visor
    const helmGrad = ctx.createRadialGradient(-6, -60, 3, 0, -54, 24);
    helmGrad.addColorStop(0, '#FFFFFF');
    helmGrad.addColorStop(0.3, lightC);
    helmGrad.addColorStop(0.75, mainC);
    helmGrad.addColorStop(1, darkC);
    ctx.fillStyle = helmGrad;
    ctx.beginPath();
    ctx.arc(0, -54, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 3D Aerodynamic Crest Horn
    ctx.fillStyle = '#FFD54F';
    ctx.beginPath();
    ctx.moveTo(-8, -73);
    ctx.lineTo(6, -86);
    ctx.lineTo(12, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing Cyber-Visor with Dynamic Robot Facial Expressions (Idle, Attack, Guard, Hit, Victory!)
    ctx.fillStyle = colors.visor || '#FFD43B';
    ctx.shadowColor = colors.visor || '#FFD43B';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(-6, -58);
    ctx.lineTo(19, -56);
    ctx.lineTo(15, -47);
    ctx.lineTo(-4, -50);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.stroke();

    // Expressive LED Digital Eyes inside the Mecha Visor!
    ctx.fillStyle = '#11233D';
    if (hitFlash > 0) {
      // "><" Impact Wince Expression
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#11233D';
      ctx.beginPath();
      ctx.moveTo(1, -55); ctx.lineTo(5, -52); ctx.lineTo(1, -49);
      ctx.moveTo(14, -55); ctx.lineTo(10, -52); ctx.lineTo(14, -49);
      ctx.stroke();
    } else if (recoil > 2) {
      // Fierce Focused Attack Eyes
      ctx.fillRect(2, -54, 4, 2.5);
      ctx.fillRect(10, -54, 4, 2.5);
    } else if (stance === 'guard' || stance === 'dodge') {
      // Determined Shield/Jump Arc Eyes
      ctx.beginPath();
      ctx.arc(4, -52, 2.2, Math.PI, 0);
      ctx.arc(12, -52, 2.2, Math.PI, 0);
      ctx.fill();
    } else {
      // Friendly Hero Digital Pupils
      ctx.fillRect(3, -55, 2.8, 3.8);
      ctx.fillRect(11, -55, 2.8, 3.8);
    }

    // 7. 3D Front Shoulder Pauldron & Articulated Hydraulic Arm (Shakes hands in center during REFEREE_CALL/HANDSHAKE!)
    const isShakingHands = (turnPhase === 'HANDSHAKE' || turnPhase === 'REFEREE_CALL');
    const padGrad = ctx.createRadialGradient(-30, -28, 3, -28, -22, 22);
    padGrad.addColorStop(0, '#FFFFFF');
    padGrad.addColorStop(0.35, lightC);
    padGrad.addColorStop(0.8, mainC);
    padGrad.addColorStop(1, darkC);
    ctx.fillStyle = padGrad;
    ctx.beginPath();
    ctx.arc(-28, -22, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isShakingHands) {
      // Extended 3D Mechanical Handshake Arm Reaching to Ring Center
      draw3DPrismBlock(ctx, 38, -20, 46, 16, 5, -4, lightC, mainC, darkC, '#0F172A');
      ctx.fillStyle = '#FFD54F';
      ctx.beginPath();
      ctx.arc(64, -27, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // 3D Armored Forearm Gauntlet & Heavy Fist
      draw3DPrismBlock(ctx, -32, 14, 24, 26, 6, -4, lightC, mainC, darkC, '#0F172A');
    }

    ctx.restore();

    // 8. Draw 3D Holographic Tactical Stance Overlays (🛡️ KORUMA Hex Shield or 🦾 ZIRHLANMA Aura)
    ctx.save();
    ctx.translate(pt.x, pt.y - jumpZ * pt.scale);
    ctx.scale(pt.scale, pt.scale);
    if (stance === 'guard') {
      const shieldGrad = ctx.createRadialGradient(dir * 45, -20, 10, dir * 45, -20, 78);
      shieldGrad.addColorStop(0, 'rgba(0, 229, 255, 0.2)');
      shieldGrad.addColorStop(0.7, 'rgba(0, 229, 255, 0.65)');
      shieldGrad.addColorStop(1, 'rgba(0, 229, 255, 0)');
      ctx.fillStyle = shieldGrad;
      ctx.strokeStyle = '#00E5FF';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(dir * 32, -22, 70, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();
      ctx.fill();
    }
    if (armorShieldHP > 0) {
      ctx.strokeStyle = '#FFD54F';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 6]);
      ctx.beginPath();
      ctx.arc(0, -24, 74, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  /* ==================== TRUE 3D/4D FIRST-PERSON HELMET VISOR RENDERER (🥽 KASKTAN İZLE / OYUNCU GÖZÜ) ==================== */
  // When arenaCameraMode === 'FPS_COCKPIT', renders a genuine 3D First-Person view from INSIDE the Hero's Helmet looking down the 3D Ring at the Rival Autobot!
  function renderFirstPersonHelmet3DArena(ctx, hero) {
    // 4D Head-Bob & Helmet Tilt based on Hero Lateral/Vertical Movement & Jump
    const viewPanX = ((MarbleLauncherController.launcherPos.y - 300) / 65) * 145;
    const headBobY = Math.sin(MarbleLauncherController.runCyclePhase * 1.4) * 5 - MarbleLauncherController.jumpZ * 0.85;
    const visorTilt = ((MarbleLauncherController.launcherPos.y - 300) / 65) * 0.035;

    ctx.save();
    // Subtle 4D Helmet Roll when dodging left/right
    ctx.translate(480, 235);
    ctx.rotate(-visorTilt);
    ctx.translate(-480, -235);

    const horizonY = 182 + headBobY * 0.4;
    const vanishX = 480 - viewPanX * 0.55;

    // 1. 3D First-Person Stadium Ceiling, Spotlights & Facing Grandstand Crowd
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY + 30);
    skyGrad.addColorStop(0, '#020512');
    skyGrad.addColorStop(0.6, '#0D1B42');
    skyGrad.addColorStop(1, '#1A2E66');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 960, horizonY + 30);

    // Facing 3D Crowd Tiers behind Rival Autobot
    for (let row = 0; row < 3; row++) {
      const ry = horizonY - 68 + row * 22;
      ctx.fillStyle = row === 0 ? '#09132B' : (row === 1 ? '#12234E' : '#1B326B');
      ctx.fillRect(40, ry, 880, 20);
    }
    const cheerBoost = crowdCheerEnergy > 5 ? 1.9 : 1.0;
    stadiumSpectators.forEach((fan, idx) => {
      const fx = fan.x + (480 - fan.x) * 0.08 - viewPanX * 0.25;
      const wave = Math.max(0, Math.sin(stadiumClock * fan.jumpSpeed * cheerBoost + fan.phase) * 5 * cheerBoost);
      const fy = horizonY - 58 + fan.row * 21 - wave;
      ctx.fillStyle = fan.color;
      ctx.fillRect(fx - 5, fy, 10, 12);
      ctx.fillStyle = '#FFE0B2';
      ctx.beginPath();
      ctx.arc(fx, fy - 4, 4, 0, Math.PI * 2);
      ctx.fill();
      if ((stadiumClock + idx * 17) % 110 < 3) {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(fx, fy - 4, 11, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // 2. True 3D First-Person Perspective Ring Corridor Floor (Near = Wide at bottom, Far = Narrow at horizon!)
    const nearLeftX = -90 - viewPanX * 1.3;
    const nearRightX = 1050 - viewPanX * 1.3;
    const nearY = 465 + headBobY;
    const farLeftX = vanishX - 210;
    const farRightX = vanishX + 210;
    const farY = horizonY + 14;

    const floorGrad = ctx.createLinearGradient(0, farY, 0, nearY);
    floorGrad.addColorStop(0, activeArenaChapter.ring_floor || '#1A237E');
    floorGrad.addColorStop(0.55, activeArenaChapter.ring_mat || '#3949AB');
    floorGrad.addColorStop(1, '#081026');
    ctx.fillStyle = floorGrad;
    ctx.strokeStyle = activeArenaChapter.ring_rope || '#00E5FF';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(farLeftX, farY);
    ctx.lineTo(farRightX, farY);
    ctx.lineTo(nearRightX, nearY);
    ctx.lineTo(nearLeftX, nearY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3D Perspective Longitudinal & Depth Grid Lines on Ring Floor
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx.lineWidth = 1.8;
    for (let i = 1; i < 8; i++) {
      const t = i / 8;
      ctx.beginPath();
      ctx.moveTo(farLeftX + (farRightX - farLeftX) * t, farY);
      ctx.lineTo(nearLeftX + (nearRightX - nearLeftX) * t, nearY);
      ctx.stroke();
    }
    for (let z = 1; z <= 6; z++) {
      const depthT = Math.pow(z / 7, 1.55);
      const ly = farY + (nearY - farY) * depthT;
      const lx = farLeftX + (nearLeftX - farLeftX) * depthT;
      const rx = farRightX + (nearRightX - farRightX) * depthT;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(rx, ly);
      ctx.stroke();
    }

    // 3D Perspective Side & Far Laser Energy Ropes + Far Corner Towers
    for (let r = 1; r <= 3; r++) {
      const farRopeY = farY - r * 22;
      const nearRopeY = nearY - r * 68;
      ctx.strokeStyle = activeArenaChapter.ring_rope || '#00E5FF';
      ctx.lineWidth = 3.5;
      ctx.shadowColor = activeArenaChapter.ring_rope || '#00E5FF';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(nearLeftX + 50, nearRopeY);
      ctx.lineTo(farLeftX, farRopeY);
      ctx.lineTo(farRightX, farRopeY);
      ctx.lineTo(nearRightX - 50, nearRopeY);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;

    // Far Left & Far Right 3D Corner Pillars
    draw3DPrismBlock(ctx, farLeftX, farY, 20, 82, -6, -5, '#90A4AE', '#37474F', '#1E293B', '#00E5FF');
    draw3DPrismBlock(ctx, farRightX, farY, 20, 82, 6, -5, '#90A4AE', '#37474F', '#1E293B', '#FF5252');

    // Helper: Project any Ring World Coordinate (wx: 140..820, wy: 235..365) into 3D First-Person Depth (Z)!
    function projectWorldToFPS(wx, wy, heightOffset) {
      const zNorm = Math.max(0.06, Math.min(1.15, (wx - MarbleLauncherController.launcherPos.x) / 620));
      // Perspective foreshortening: closer objects (small zNorm) are near bottom & huge; far objects (zNorm~1) are near horizon!
      const pDepth = 1 - 1 / (1 + zNorm * 2.2); // 0 near camera, ~0.68 at rival
      const rowY = nearY - (nearY - farY) * (pDepth / 0.69);
      const scale = Math.max(0.38, 1.65 / (1 + zNorm * 1.45));
      const lateralNorm = (wy - 300) / 65; // -1 left, +1 right from player's POV
      const roadHalfWidth = (nearRightX - nearLeftX) * 0.36 * (1 - pDepth * 0.58);
      const roadCenterX = (nearLeftX + nearRightX) * 0.5 + (vanishX - (nearLeftX + nearRightX) * 0.5) * (pDepth / 0.69);
      const sx = roadCenterX + lateralNorm * roadHalfWidth;
      const sy = rowY - (heightOffset || 0) * scale;
      return { x: sx, y: sy, scale: scale, zNorm: zNorm };
    }

    // 3. Draw 3D Cover Towers & Stat Buff Nodes in 3D Depth Order (Far to Near)
    ringCoverBarriers.forEach((cov) => {
      if (cov.hp <= 0) return;
      const p = projectWorldToFPS(cov.x, cov.y, 0);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(p.scale, p.scale);
      draw3DPrismBlock(ctx, 0, 0, 42, 56, 10, -8, cov.color, '#1E293B', '#0F172A', cov.color);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 11px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`🧱${cov.hp}`, 0, -62);
      ctx.restore();
    });

    ringStatNodes.forEach((node) => {
      if (!node.active) return;
      const p = projectWorldToFPS(node.x, node.y, 18 + Math.sin(node.bobPhase) * 6);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(p.scale, p.scale);
      const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
      g.addColorStop(0, '#FFFFFF');
      g.addColorStop(0.5, node.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF59D';
      ctx.font = '900 10px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(node.label, 0, -22);
      ctx.restore();
    });

    // 4. Draw FRONT-FACING 3D RIVAL AUTOBOT BOSS in 3D Perspective Depth!
    const rivalP = projectWorldToFPS(rivalFighter.x, rivalFighter.y, rivalFighter.jumpZ);
    ctx.save();
    ctx.translate(rivalP.x, rivalP.y);
    ctx.scale(rivalP.scale * 1.35, rivalP.scale * 1.35);

    const rMain = rivalFighter.hitFlash > 0 ? '#FFFFFF' : (activeArenaChapter.boss_main || '#E53935');
    const rLight = rivalFighter.hitFlash > 0 ? '#FFF59D' : (activeArenaChapter.boss_light || '#FF8A65');
    const rDark = rivalFighter.hitFlash > 0 ? '#FFD54F' : (activeArenaChapter.boss_dark || '#8E0000');
    const rBob = Math.sin(rivalFighter.runCyclePhase) * 3.5;

    // Rival Floor Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 54, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, rBob);
    // Front-Facing 3D Rival Legs & Sabatons
    draw3DPrismBlock(ctx, -22, 10, 24, 32, -5, -4, rLight, rMain, rDark, '#0F172A');
    draw3DPrismBlock(ctx, 22, 10, 24, 32, 5, -4, rLight, rMain, rDark, '#0F172A');

    // Front-Facing 3D Rival Armored Torso
    const rTorsoGrad = ctx.createRadialGradient(0, -36, 5, 0, -32, 46);
    rTorsoGrad.addColorStop(0, rLight);
    rTorsoGrad.addColorStop(0.55, rMain);
    rTorsoGrad.addColorStop(1, rDark);
    ctx.fillStyle = rTorsoGrad;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-38, -64, 76, 52, 16);
    ctx.fill();
    ctx.stroke();

    // Rival Front-Facing Glowing Belly Core Cannon Aimed Straight at Player's Visor!
    const rCoreGrad = ctx.createRadialGradient(0, -36, 2, 0, -36, 20);
    rCoreGrad.addColorStop(0, '#FFFFFF');
    rCoreGrad.addColorStop(0.45, '#FFD54F');
    rCoreGrad.addColorStop(0.8, '#FF3D00');
    rCoreGrad.addColorStop(1, '#111827');
    ctx.fillStyle = rCoreGrad;
    ctx.beginPath();
    ctx.arc(0, -36, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rival Left & Right Shoulder Pauldrons & Arms
    ctx.fillStyle = rMain;
    ctx.beginPath();
    ctx.arc(-44, -48, 18, 0, Math.PI * 2);
    ctx.arc(44, -48, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    draw3DPrismBlock(ctx, -46, -18, 20, 26, -5, -4, rLight, rMain, rDark, '#0F172A');
    draw3DPrismBlock(ctx, 46, -18, 20, 26, 5, -4, rLight, rMain, rDark, '#0F172A');

    // Rival Front-Facing 3D Helmet & Glowing Menacing Visor Eyes
    ctx.fillStyle = rMain;
    ctx.beginPath();
    ctx.arc(0, -78, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFEA00';
    ctx.shadowColor = '#FFEA00';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.roundRect(-14, -83, 28, 8, 3);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();

    // 5. Draw Referee Bot in 3D Depth during Round Start Handshake Ceremony
    if (refereeBot.visible) {
      const refP = projectWorldToFPS(refereeBot.x, 300, 35);
      ctx.save();
      ctx.translate(refP.x, refP.y);
      ctx.scale(refP.scale, refP.scale);
      draw3DPrismBlock(ctx, 0, 0, 40, 38, 6, -5, '#FFFFFF', '#E2E8F0', '#94A3B8', '#0F172A');
      if (refereeBot.speechText) {
        ctx.fillStyle = 'rgba(6, 15, 34, 0.92)';
        ctx.strokeStyle = '#FFD54F';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-145, -62, 290, 24, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFF59D';
        ctx.font = '900 11px "Fredoka", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(refereeBot.speechText, 0, -46);
      }
      ctx.restore();
    }

    // 6. Project Active Player Marbles (Flying Away in 3D Z-Depth) & Rival Marbles (Flying TOWARD Your Helmet Visor!)
    playerMarbles.forEach((pm) => {
      const p = projectWorldToFPS(pm.x, pm.y, 18);
      draw3DGlassMarble(ctx, {
        x: p.x,
        y: p.y,
        radius: Math.max(6, pm.radius * p.scale * 1.15),
        coreColor: pm.coreColor,
        midColor: pm.midColor,
        outerColor: pm.outerColor
      });
    });

    rivalMarbles.forEach((rm) => {
      const p = projectWorldToFPS(rm.x, rm.y, 18);
      // Rival marbles grow huge as they rush toward your helmet visor!
      draw3DGlassMarble(ctx, {
        x: p.x,
        y: p.y,
        radius: Math.max(8, rm.radius * p.scale * 1.45),
        coreColor: rm.coreColor,
        midColor: rm.midColor,
        outerColor: rm.outerColor
      });
    });

    // 7. 3D Holographic Target Lock Reticle on Rival Autobot
    ctx.save();
    const lockY = rivalP.y - 42 * rivalP.scale;
    ctx.strokeStyle = turnPhase === 'RIVAL_TURN' ? '#FF1744' : '#76FF03';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(rivalP.x, lockY, 46 * rivalP.scale, 0, Math.PI * 2);
    ctx.moveTo(rivalP.x - 64 * rivalP.scale, lockY);
    ctx.lineTo(rivalP.x - 24 * rivalP.scale, lockY);
    ctx.moveTo(rivalP.x + 24 * rivalP.scale, lockY);
    ctx.lineTo(rivalP.x + 64 * rivalP.scale, lockY);
    ctx.moveTo(rivalP.x, lockY - 64 * rivalP.scale);
    ctx.lineTo(rivalP.x, lockY - 24 * rivalP.scale);
    ctx.stroke();
    ctx.restore();

    ctx.restore(); // End Helmet Roll Transform

    // 8. FOREGROUND 1ST-PERSON MECHA ARMS, 3D SPINNING BELLY CANNON TURRET & CURVED HELMET VISOR HUD
    ctx.save();
    const recoilY = MarbleLauncherController.recoilOffset * 1.8;
    const armSwayX = Math.sin(MarbleLauncherController.runCyclePhase) * 8;

    // Left & Right First-Person 3D Armored Robot Arms/Gauntlets visible from inside the helmet!
    const armGradL = ctx.createLinearGradient(60, 320, 240, 470);
    armGradL.addColorStop(0, hero.armor_light || '#64B5F6');
    armGradL.addColorStop(0.5, hero.armor_main || '#1E88E5');
    armGradL.addColorStop(1, hero.armor_dark || '#0D47A1');
    ctx.fillStyle = armGradL;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(75 + armSwayX, 345 + recoilY * 0.5, 135, 140, 26);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.roundRect(750 - armSwayX, 345 + recoilY * 0.5, 135, 140, 26);
    ctx.fill();
    ctx.stroke();

    // First-Person 3D Spinning Golden-Gear Belly Cannon Barrel at Bottom Center!
    ctx.save();
    ctx.translate(480, 448 + recoilY);
    ctx.save();
    ctx.rotate(stadiumClock * 0.05);
    ctx.fillStyle = '#FFB300';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.5;
    for (let g = 0; g < 12; g++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * g) / 12);
      ctx.beginPath();
      ctx.roundRect(-6, -74, 12, 14, 3);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    const bellyTurretGrad = ctx.createRadialGradient(0, -10, 6, 0, 0, 68);
    bellyTurretGrad.addColorStop(0, '#FFFFFF');
    bellyTurretGrad.addColorStop(0.4, hero.chest_glow || '#00E5FF');
    bellyTurretGrad.addColorStop(0.8, hero.armor_main || '#1E88E5');
    bellyTurretGrad.addColorStop(1, '#091024');
    ctx.fillStyle = bellyTurretGrad;
    ctx.strokeStyle = '#FFD54F';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 6, 62, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 3D Curved Inside-Helmet Armored Frame, HUD Telemetry & 4D Visor Glass Effect
    ctx.strokeStyle = hero.chest_glow || '#00E5FF';
    ctx.lineWidth = 3.5;
    ctx.fillStyle = 'rgba(4, 10, 24, 0.72)';

    // Top Helmet Visor Brow Frame
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(960, 0);
    ctx.lineTo(960, 56);
    ctx.quadraticCurveTo(480, 14, 0, 56);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Left & Right Curved Helmet Cheek Pillars
    ctx.beginPath();
    ctx.moveTo(0, 56);
    ctx.quadraticCurveTo(42, 235, 0, 470);
    ctx.lineTo(0, 56);
    ctx.moveTo(960, 56);
    ctx.quadraticCurveTo(918, 235, 960, 470);
    ctx.lineTo(960, 56);
    ctx.fill();
    ctx.stroke();

    // 4D Helmet Visor Telemetry Readouts (Left & Right Hologram Panels inside Helmet)
    ctx.fillStyle = 'rgba(0, 229, 255, 0.88)';
    ctx.font = '900 10.5px "Fredoka", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`🥽 KASK VİZÖRÜ: ${hero.name_tr.toUpperCase()}`, 24, 82);
    ctx.fillText(`⚡ GÖBEK REAKTÖRÜ: %${Math.round((MarbleLauncherController.damageMultiplier || 1) * 100)} GÜÇ`, 24, 98);
    ctx.fillText(`🛡️ KONUM: ${MarbleLauncherController.isBehindCover ? 'SİPER ARKASINDA SAKLI' : 'AÇIK RİNG HATTI'}`, 24, 114);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#FFD54F';
    ctx.fillText(`🎯 HEDEF: ${activeArenaChapter.boss_name_tr.toUpperCase()}`, 936, 82);
    ctx.fillText(`📏 MESAFE: ${Math.round((rivalFighter.x - MarbleLauncherController.launcherPos.x) * 0.12)}m | HP: ${rivalHP}/${rivalMaxHP}`, 936, 98);

    // 4D Damage Crack / Red Warning Flash on Helmet Glass when Hit!
    if (MarbleLauncherController.hitFlash > 0) {
      ctx.strokeStyle = 'rgba(255, 23, 68, 0.85)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(180, 110);
      ctx.lineTo(235, 165);
      ctx.lineTo(210, 220);
      ctx.moveTo(235, 165);
      ctx.lineTo(295, 150);
      ctx.stroke();
    }

    ctx.restore();
  }

  function draw3DGlassMarble(ctx, m) {
    ctx.save();
    const glowGrad = ctx.createRadialGradient(m.x, m.y, m.radius * 0.2, m.x, m.y, m.radius * 2.0);
    glowGrad.addColorStop(0, m.coreColor || '#FFFFFF');
    glowGrad.addColorStop(0.5, m.midColor || '#00E5FF');
    glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.radius * 2.0, 0, Math.PI * 2);
    ctx.fill();

    const sphereGrad = ctx.createRadialGradient(
      m.x - m.radius * 0.35,
      m.y - m.radius * 0.35,
      2,
      m.x,
      m.y,
      m.radius
    );
    sphereGrad.addColorStop(0, '#FFFFFF');
    sphereGrad.addColorStop(0.5, m.midColor || '#00E5FF');
    sphereGrad.addColorStop(1, m.outerColor || '#01579B');

    ctx.fillStyle = sphereGrad;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawFivePointStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
  }

  function drawComicBangStarburst(ctx, b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(b.scale, b.scale);

    ctx.fillStyle = '#FF6D00';
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 3;
    drawFivePointStar(ctx, 0, 0, 10, 48, 26);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFF176';
    drawFivePointStar(ctx, 0, 0, 10, 36, 19);
    ctx.fill();

    ctx.font = '900 18px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 4;
    ctx.strokeText(b.text, 0, 0);
    ctx.fillStyle = '#FFD54F';
    ctx.fillText(b.text, 0, 0);
    ctx.restore();
  }

  function renderArenaCanvas() {
    const canvas = document.getElementById('arena-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scaleX = canvas.width / 960;
    const scaleY = canvas.height / 470;
    const hero = HEROES_CONFIG.find((h) => h.id === gameState.selectedHeroId) || HEROES_CONFIG[0];

    ctx.save();
    ctx.scale(scaleX, scaleY);
    if (screenShakeFrames > 0) {
      ctx.translate((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 11);
    }

    // MODE A: TRUE 3D/4D FIRST-PERSON HELMET VISOR VIEW (🥽 KASKTAN İZLE / OYUNCU GÖZÜ)
    if (arenaCameraMode === 'FPS_COCKPIT') {
      renderFirstPersonHelmet3DArena(ctx, hero);

      // Draw Explosions, Comic "BANG!" & Floating Popups in 3D Visor Space
      explosionParticles.forEach((ep) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, ep.life / ep.maxLife);
        ctx.fillStyle = ep.color;
        ctx.beginPath();
        ctx.arc(480 + (ep.x - 480) * 0.55, 235 + (ep.y - 300) * 0.65, ep.radius * 1.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      bangBursts.forEach((b) => {
        drawComicBangStarburst(ctx, {
          x: 480 + (b.x - 480) * 0.45,
          y: 220 + (b.y - 290) * 0.55,
          text: b.text,
          scale: b.scale * 1.15
        });
      });

      floatingPopups.forEach((fp) => {
        ctx.save();
        ctx.font = '900 15px "Fredoka", sans-serif';
        ctx.fillStyle = fp.color;
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 4;
        ctx.textAlign = 'center';
        ctx.strokeText(fp.text, 480, Math.max(125, Math.min(340, fp.y)));
        ctx.fillText(fp.text, 480, Math.max(125, Math.min(340, fp.y)));
        ctx.restore();
      });

      ctx.restore();
      return;
    }

    // MODE B: 3D/4D PERSPECTIVE ARENA CAMERAS (🎮 3D GTA OMUZ, 🏟️ FIFA/PES STADYUM, 🥊 FIGHT RİNG)
    // 1. Draw 3D Championship Robot Ring, Animated Emotional Fans & 4D Volumetric Spotlights
    draw3DTekkenBattleRing(ctx);

    // 1b. Draw 3D Gyroscope Stat Buff Orbs
    drawRingCoversAndStatNodes(ctx);

    // 2. Clean Direct Target Reticle & Exact Expected HP Loss Badge over Rival Autobot (NO cluttered dashed trajectory lines!)
    const targetPt = transformRingPointForCamera(rivalFighter.x, rivalFighter.y);
    const targetX = targetPt.x;
    const targetY = targetPt.y - (18 + rivalFighter.jumpZ) * targetPt.scale;

    ctx.save();
    if (turnPhase === 'PLAYER_TURN' && !isRefereePaused) {
      const mType = MARBLE_TYPES[gameState.selectedMarbleType] || MARBLE_TYPES.fast_wind;
      const hState = gameState.heroLevels[hero.id] || { power: 7, bonusDmg: 0 };
      const mult = (MarbleLauncherController.damageMultiplier || 1) * (MarbleLauncherController.armorEmpowerBonus || 1);
      const previewDmg = Math.round((mType.damage + (hState.bonusDmg || 0) + hState.power * 2) * mult);

      ctx.strokeStyle = '#00E5FF';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(targetX, targetY, 36 * targetPt.scale, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(17, 35, 61, 0.94)';
      ctx.strokeStyle = '#FFD43B';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(targetX - 64, targetY - 104 * targetPt.scale, 128, 22, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFD43B';
      ctx.font = '900 11px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`🎯 VURUŞ: -${previewDmg} HP`, targetX, targetY - 104 * targetPt.scale + 15);
    }
    ctx.restore();

    // 3. Depth-Sorted 3D Fighter Rendering + Full-Sized 3D Referee Mecha Robot in Center of Ring!
    const drawRivalFn = () => {
      drawIronMechaFighter(
        ctx,
        rivalFighter.x,
        rivalFighter.y,
        rivalFighter.jumpZ,
        rivalFighter.runCyclePhase,
        rivalFighter.recoilOffset,
        rivalFighter.hitFlash,
        {
          main: activeArenaChapter.boss_main || '#E53935',
          light: activeArenaChapter.boss_light || '#FF8A65',
          dark: activeArenaChapter.boss_dark || '#8E0000',
          visor: '#FFEA00',
          chestGlow: '#FFD54F'
        },
        false,
        rivalFighter.activeStance,
        rivalFighter.armorShieldHP
      );
    };

    const drawPlayerFn = () => {
      const skinOverride = heroSkinColorOverrides[hero.id];
      drawIronMechaFighter(
        ctx,
        MarbleLauncherController.launcherPos.x,
        MarbleLauncherController.launcherPos.y,
        MarbleLauncherController.jumpZ,
        MarbleLauncherController.runCyclePhase,
        MarbleLauncherController.recoilOffset,
        MarbleLauncherController.hitFlash,
        {
          main: (skinOverride && skinOverride.main) || hero.armor_main,
          light: (skinOverride && skinOverride.light) || hero.armor_light,
          dark: (skinOverride && skinOverride.dark) || hero.armor_dark,
          visor: hero.visor_color,
          chestGlow: hero.chest_glow
        },
        true,
        MarbleLauncherController.activeStance,
        MarbleLauncherController.armorShieldHP
      );
    };

    if (arenaCameraMode === 'GTA_TPS' || MarbleLauncherController.launcherPos.y >= rivalFighter.y) {
      drawRivalFn();
      drawPlayerFn();
    } else {
      drawPlayerFn();
      drawRivalFn();
    }

    // Draw Full-Sized 3D Referee Mecha Robot in Center of Ring (On Start, Pause, and Match/Round Conclusion!)
    drawRefereeBot(ctx);

    // 4. Camera-Projected 3D Flame Trails & Active Belly Marbles
    flameTrailParticles.forEach((ft) => {
      const pt = transformRingPointForCamera(ft.x, ft.y);
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.fillStyle = ft.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y - 14 * pt.scale, Math.max(1, ft.radius * pt.scale), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    playerMarbles.forEach((pm) => {
      const pt = transformRingPointForCamera(pm.x, pm.y);
      draw3DGlassMarble(ctx, {
        x: pt.x,
        y: pt.y - 14 * pt.scale,
        radius: Math.max(6, pm.radius * pt.scale),
        coreColor: pm.coreColor,
        midColor: pm.midColor,
        outerColor: pm.outerColor
      });
    });

    rivalMarbles.forEach((rm) => {
      const pt = transformRingPointForCamera(rm.x, rm.y);
      draw3DGlassMarble(ctx, {
        x: pt.x,
        y: pt.y - 14 * pt.scale,
        radius: Math.max(6, rm.radius * pt.scale),
        coreColor: rm.coreColor,
        midColor: rm.midColor,
        outerColor: rm.outerColor
      });
    });

    // 5. Camera-Projected Explosions, Comic "BANG!" Starbursts & Floating Popups
    explosionParticles.forEach((ep) => {
      const pt = transformRingPointForCamera(ep.x, ep.y);
      ctx.save();
      ctx.globalAlpha = Math.max(0, ep.life / ep.maxLife);
      ctx.fillStyle = ep.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y - 12 * pt.scale, ep.radius * pt.scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    bangBursts.forEach((b) => {
      const pt = transformRingPointForCamera(b.x, b.y);
      drawComicBangStarburst(ctx, {
        x: pt.x,
        y: pt.y - 20 * pt.scale,
        text: b.text,
        scale: b.scale * pt.scale
      });
    });

    floatingPopups.forEach((fp) => {
      const pt = transformRingPointForCamera(fp.x, fp.y);
      ctx.save();
      ctx.font = '900 15px "Fredoka", sans-serif';
      ctx.fillStyle = fp.color;
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 4;
      ctx.textAlign = 'center';
      ctx.strokeText(fp.text, pt.x, Math.max(85, pt.y - 25));
      ctx.fillText(fp.text, pt.x, Math.max(85, pt.y - 25));
      ctx.restore();
    });

    ctx.restore();
  }

  function arenaLoop() {
    if (!arenaRunning) return;
    stepArenaPhysics();
    renderArenaCanvas();
    arenaAnimFrame = window.requestAnimationFrame(arenaLoop);
  }

  window.startTournamentChapter = function (chapterId) {
    const ch = LEVELS_CONFIG.chapters.find((c) => c.id === chapterId) || LEVELS_CONFIG.chapters[0];
    if (chapterId > gameState.unlockedTours) {
      showToast('Bu ringi açmak için önce aktif bölümü kazan!');
      return false;
    }

    activeArenaChapter = ch;
    playerRoundsWon = 0;
    rivalRoundsWon = 0;
    matchTotalDamageDealt = 0;
    matchSuccessfulBlocks = 0;
    onboardingStep = 1;
    MarbleLauncherController.superCharge = 0;
    MarbleLauncherController.currentHits = 0;

    const hero = HEROES_CONFIG.find((h) => h.id === gameState.selectedHeroId) || HEROES_CONFIG[0];
    const isTr = gameState.language !== 'en';

    const hNameEl = document.getElementById('arena-hero-name');
    if (hNameEl) hNameEl.textContent = isTr ? hero.name_tr : hero.name_en;

    const pFaceImg = document.getElementById('arena-player-face-img');
    if (pFaceImg) pFaceImg.src = hero.avatar_img;

    const rNameEl = document.getElementById('arena-rival-name');
    if (rNameEl) rNameEl.textContent = isTr ? ch.boss_name_tr : ch.boss_name_en;

    const arenaScreen = document.getElementById('arena-screen');
    if (arenaScreen) arenaScreen.classList.add('active');

    arenaRunning = true;
    startNewRingRound(1);
    updateSuperShotButtonUI();
    renderArenaCanvas();
    cancelAnimationFrame(arenaAnimFrame);
    arenaAnimFrame = window.requestAnimationFrame(arenaLoop);

    clearInterval(arenaTimerInterval);
    arenaTimerInterval = setInterval(() => {
      if (!arenaRunning || turnPhase === 'ROUND_TRANSITION') return;
      remainingSeconds = Math.max(0, remainingSeconds - 1);
      updateArenaHudUI();
      if (remainingSeconds <= 0) {
        handleRoundKnockout(playerHP >= rivalHP);
      }
    }, 1000);

    return true;
  };

  function completeArenaVictory() {
    arenaRunning = false;
    cancelAnimationFrame(arenaAnimFrame);
    clearInterval(arenaTimerInterval);

    lastVictoryReward = activeArenaChapter.reward_coins || 150;
    gameState.coins += lastVictoryReward;
    gameState.completedTours[activeArenaChapter.id] = { stars: 3 };

    if (activeArenaChapter.id >= gameState.unlockedTours && gameState.unlockedTours < LEVELS_CONFIG.total_chapters) {
      gameState.unlockedTours = activeArenaChapter.id + 1;
    }

    if (activeArenaChapter.id >= 5 && gameState.heroLevels.hero_prisma) {
      gameState.heroLevels.hero_prisma.unlocked = true;
    }

    saveGameState();
    updateAllHubUI();

    const summaryEl = document.getElementById('victory-summary-text');
    if (summaryEl) {
      summaryEl.textContent = `${activeArenaChapter.name_tr} Şampiyonu! 🎁 Yeni Açılan Özellik: ${activeArenaChapter.unlocks_item_tr} | +${lastVictoryReward} Altın!`;
    }

    const rWonEl = document.getElementById('stat-rounds-won');
    if (rWonEl) rWonEl.textContent = `${Math.max(2, playerRoundsWon)} - ${rivalRoundsWon} (Bölüm ${activeArenaChapter.id}/10)`;
    const dmgEl = document.getElementById('stat-damage-dealt');
    if (dmgEl) dmgEl.textContent = `${Math.max(200, matchTotalDamageDealt)} HP`;
    const blkEl = document.getElementById('stat-blocks-made');
    if (blkEl) blkEl.textContent = `${matchSuccessfulBlocks} Kez`;
    const scrEl = document.getElementById('stat-total-score');
    if (scrEl) scrEl.textContent = `${1200 + matchTotalDamageDealt * 3 + matchSuccessfulBlocks * 150} Puan`;

    const vicHeroImg = document.getElementById('victory-hero-3d-img');
    if (vicHeroImg) {
      vicHeroImg.src = gameState.selectedHeroId === 'hero_red'
        ? 'assets/sprites/mecha_red_3d.png'
        : 'assets/sprites/mecha_blue_3d.png';
    }

    const vicModal = document.getElementById('modal-victory');
    if (vicModal) vicModal.classList.add('active');
  }

  window.completeArenaVictoryForTest = completeArenaVictory;

  window.replayCurrentChapterFromVictory = function () {
    const vicModal = document.getElementById('modal-victory');
    if (vicModal) vicModal.classList.remove('active');
    window.startTournamentChapter(activeArenaChapter.id);
  };

  function showFriendlyArenaDefeat() {
    arenaRunning = false;
    cancelAnimationFrame(arenaAnimFrame);
    clearInterval(arenaTimerInterval);

    gameState.coins += 50;
    saveGameState();
    updateAllHubUI();

    const defModal = document.getElementById('modal-defeat');
    if (defModal) defModal.classList.add('active');
  }

  window.retryCurrentChapterFromDefeat = function () {
    const defModal = document.getElementById('modal-defeat');
    if (defModal) defModal.classList.remove('active');
    window.startTournamentChapter(activeArenaChapter.id);
  };

  window.closeDefeatModalToHub = function () {
    const defModal = document.getElementById('modal-defeat');
    if (defModal) defModal.classList.remove('active');
    window.exitArenaToHub();
  };

  window.claimDoubleVictoryCoins = function () {
    gameState.coins += lastVictoryReward;
    saveGameState();
    playCartoonSfx('upgrade');
    updateAllHubUI();
    showToast(`2x Ödül! +${lastVictoryReward} ekstra Altın eklendi!`);
  };

  window.advanceToNextTourFromVictory = function () {
    const vicModal = document.getElementById('modal-victory');
    if (vicModal) vicModal.classList.remove('active');
    window.exitArenaToHub();
  };

  window.exitArenaToHub = function () {
    arenaRunning = false;
    cancelAnimationFrame(arenaAnimFrame);
    clearInterval(arenaTimerInterval);
    const arenaScreen = document.getElementById('arena-screen');
    if (arenaScreen) arenaScreen.classList.remove('active');
    updateAllHubUI();
  };

  /* ==================== 11. RING CANVAS AIMING & 4-WAY KEYBOARD CONTROLS ==================== */
  function bindArenaInputEvents() {
    const canvas = document.getElementById('arena-canvas');
    if (!canvas) return;

    canvas.addEventListener('pointerup', (e) => {
      if (!arenaRunning) return;
      const rect = canvas.getBoundingClientRect();
      const clickYRatio = rect.height > 0 ? (e.clientY - rect.top) / rect.height : 0.5;
      // Clicking near top rope (upper 34% of canvas) selects TOP_BOUNCE; near bottom rope (lower 30%) selects BOTTOM_BOUNCE; center selects DIRECT!
      if (turnPhase === 'PLAYER_TURN') {
        if (clickYRatio < 0.36) {
          window.setStrategicAimMode('TOP_BOUNCE');
        } else if (clickYRatio > 0.72) {
          window.setStrategicAimMode('BOTTOM_BOUNCE');
        } else {
          window.setStrategicAimMode('DIRECT');
        }
        window.launchStarMarble(false);
      } else if (turnPhase === 'RIVAL_TURN') {
        window.activateTacticalStance('guard');
      }
    });

    window.addEventListener('keydown', (e) => {
      if (!arenaRunning) return;
      const k = e.key.toLowerCase();
      if (k === 'a' || k === 'arrowleft') {
        e.preventDefault();
        window.nudgeMechaPosition(-32, 0);
      } else if (k === 'd' || k === 'arrowright') {
        e.preventDefault();
        window.nudgeMechaPosition(32, 0);
      } else if (k === 'w' || k === 'arrowup') {
        e.preventDefault();
        window.nudgeMechaPosition(0, -26);
      } else if (k === 's' || k === 'arrowdown') {
        e.preventDefault();
        window.nudgeMechaPosition(0, 26);
      } else if (k === '1') {
        window.setStrategicAimMode('TOP_BOUNCE');
      } else if (k === '2') {
        window.setStrategicAimMode('DIRECT');
      } else if (k === '3') {
        window.setStrategicAimMode('BOTTOM_BOUNCE');
      } else if (k === ' ') {
        e.preventDefault();
        window.activateTacticalStance('dodge');
      } else if (k === 'c' || k === 'h') {
        e.preventDefault();
        window.toggleCoverHide();
      } else if (k === 'q') {
        window.activateTacticalStance('guard');
      } else if (k === 'e') {
        window.activateTacticalStance('armor');
      } else if (k === 'v') {
        const order = ['FIGHT_SIDE', 'BROADCAST', 'GTA_TPS', 'FPS_COCKPIT'];
        const nextCam = order[(order.indexOf(arenaCameraMode) + 1) % order.length];
        window.setArenaCameraMode(nextCam);
      } else if (k === 'f' || k === 'enter') {
        window.launchStarMarble(false);
      }
    });
  }

  /* ==================== 12. ANDROID / iOS LIFECYCLE, BACK BUTTON & PUBLIC EXPORTS ==================== */
  window.onMobileAppPause = function () {
    MarbleLauncherController.moveInput.dx = 0;
    MarbleLauncherController.moveInput.dy = 0;
    if (arenaRunning) {
      mobilePausedByLifecycle = true;
      arenaRunning = false;
      cancelAnimationFrame(arenaAnimFrame);
    }
    if (audioCtx && audioCtx.state === 'running') {
      try { audioCtx.suspend(); } catch (e) {}
    }
  };

  window.onMobileAppResume = function () {
    unlockMobileWebAudio();
    if (mobilePausedByLifecycle) {
      mobilePausedByLifecycle = false;
      const arenaScreen = document.getElementById('arena-screen');
      if (arenaScreen && arenaScreen.classList.contains('active')) {
        arenaRunning = true;
        cancelAnimationFrame(arenaAnimFrame);
        arenaAnimFrame = window.requestAnimationFrame(arenaLoop);
      }
    }
  };

  window.handleAndroidBackButton = function () {
    const parentalModal = document.getElementById('modal-parental-gate');
    if (parentalModal && parentalModal.classList.contains('active')) {
      window.closeParentalGate();
      return;
    }
    const comicModal = document.getElementById('modal-story-comic');
    if (comicModal && comicModal.classList.contains('active')) {
      window.closeStoryComicModal();
      return;
    }
    const arenaScreen = document.getElementById('arena-screen');
    if (arenaScreen && arenaScreen.classList.contains('active')) {
      window.exitArenaToHub();
      return;
    }
  };

  window.StarMarblesApp = {
    getGameState: () => gameState,
    getLevelsConfig: () => LEVELS_CONFIG,
    getMarbleTypes: () => MARBLE_TYPES,
    getHeroesConfig: () => HEROES_CONFIG,
    getLocalizationData: () => LOCALIZATION_DATA,
    getFamiliesAdConfig: () => FamiliesAdConfig,
    ParentalGateManager: ParentalGateManager,
    MarbleLauncherController: MarbleLauncherController
  };

  function initApp() {
    preload3DSpriteAtlas();
    updateAllHubUI();
    bindArenaInputEvents();
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      window.addEventListener('pointerdown', unlockMobileWebAudio, { passive: true });
      window.addEventListener('touchstart', unlockMobileWebAudio, { passive: true });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) window.onMobileAppPause();
        else window.onMobileAppResume();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
