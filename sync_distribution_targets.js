/**
 * ============================================================================
 * YILDIZ BİLYELER: BÜYÜK TURNUVA — DISTRIBUTION TARGET SYNCHRONIZER (WEB -> MOBILE)
 * Synchronizes www/ files (index.html, css/style.css, js/app.js, data/*.json)
 * to Android (android/app/src/main/assets/public/) and iOS (ios/App/App/public/)
 * with SHA-256 bit-perfect verification.
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FILES_TO_SYNC = [
  'index.html',
  'css/style.css',
  'js/app.js',
  'data/levels_config.json',
  'data/game_config_3d.json',
  'data/localization.json',
  'data/theme_tokens.json',
  'assets/sprites/mecha_blue_3d.png',
  'assets/sprites/mecha_red_3d.png',
  'assets/sprites/star_core_3d.png',
  'assets/sprites/hero_card_blue.png',
  'assets/sprites/hero_card_red.png',
  'assets/sprites/hero_card_prisma.png',
  'assets/sprites/pilot_blue_avatar.png',
  'assets/sprites/pilot_red_avatar.png',
  'assets/sprites/shop_flame_nozzle.png',
  'assets/sprites/shop_armored_boot.png',
  'assets/sprites/shop_marble_pouch1.png',
  'assets/sprites/shop_marble_pouch2.png',
  'assets/sprites/shop_gold_chest.png',
  'assets/sprites/btn_heavy_3d.png',
  'assets/sprites/btn_fast_3d.png',
  'assets/sprites/btn_curve_3d.png',
  'assets/sprites/btn_super_3d.png',
  'assets/sprites/tournament_map_bg.png'
];

const TARGET_ROOTS = [
  'android/app/src/main/assets/public',
  'ios/App/App/public'
];

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

console.log('=== SYNCHRONIZING WEB (www/) -> ANDROID & iOS PUBLIC TARGETS ===');

let allSynced = true;

FILES_TO_SYNC.forEach((relPath) => {
  const srcFile = path.join(__dirname, 'www', relPath);
  if (!fs.existsSync(srcFile)) {
    console.error(`[ERROR] Missing source file: ${srcFile}`);
    allSynced = false;
    return;
  }

  const srcBuf = fs.readFileSync(srcFile);
  const srcHash = sha256(srcBuf);

  TARGET_ROOTS.forEach((targetRoot) => {
    const destFile = path.join(__dirname, targetRoot, relPath);
    const destDir = path.dirname(destFile);
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }
    fs.writeFileSync(destFile, srcBuf);
    const destHash = sha256(fs.readFileSync(destFile));
    const matched = srcHash === destHash;
    if (!matched) allSynced = false;
    console.log(`[${matched ? 'SYNCED' : 'MISMATCH'}] ${targetRoot}/${relPath} (${srcHash.slice(0, 12)})`);
  });
});

if (!allSynced) {
  console.error('>>> TARGET SYNCHRONIZATION FAILED! <<<');
  process.exit(1);
}

console.log('>>> ALL WEB, ANDROID & iOS TARGETS ARE 100% BIT-PERFECT SYNCHRONIZED! <<<');
