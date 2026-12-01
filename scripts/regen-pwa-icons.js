#!/usr/bin/env node
/**
 * Régénère les icônes PWA client ET pro à partir des sources logo-mark.
 *
 * Problème que ça adresse : avec les icônes historiques, le "T" Trimya
 * apparaît trop petit sur l'écran d'accueil iOS/Android — beaucoup de
 * padding transparent autour. Ce script trim l'alpha des sources puis
 * composite le T sur un carré sombre à 85 % du canvas (60 % pour la
 * version maskable qui a une safe-zone de 80 %).
 *
 * Sortie :
 *   public/icons/icon-192.png              (client, 85 %)
 *   public/icons/icon-512.png              (client, 85 %)
 *   public/icons/icon-maskable.png         (client, 60 %, safe-zone)
 *   public/icons-pro/icon-192.png          (pro,    85 %)
 *   public/icons-pro/icon-512.png          (pro,    85 %)
 *   public/icons-pro/icon-maskable.png     (pro,    60 %, safe-zone)
 *
 * Usage :
 *   node scripts/regen-pwa-icons.js
 */

const path = require('path');
const fs = require('fs');

// Sharp vit dans admin/node_modules (pas réinstallé côté app). On le
// require par son chemin absolu.
const sharp = require(
  path.join(__dirname, '..', 'admin', 'node_modules', 'sharp'),
);

const BG = { r: 10, g: 10, b: 13, alpha: 1 }; // #0A0A0D (bg app)
const SIZES = [192, 512];
const MASKABLE_SIZE = 512;

// Ratios indépendants par cible (plus grande dimension du motif / canvas).
// Les versions maskable restent dans la safe-zone (cercle de 80 %).
const CLIENT_T_RATIO = 0.92;
const CLIENT_MASKABLE_T_RATIO = 0.66;
const PRO_T_RATIO = 0.82;
const PRO_MASKABLE_T_RATIO = 0.57;

// Espace entre le T et le badge PRO, en proportion de la hauteur du T.
const PRO_BADGE_GAP = 0.15;

/**
 * La source Pro laisse un grand vide entre le T et le badge PRO. On découpe
 * les deux éléments (bandes de lignes non transparentes) et on les rapproche.
 */
async function buildProMark(sourcePath) {
  const { data, info } = await sharp(sourcePath)
    .ensureAlpha()
    .extractChannel('alpha')
    .raw()
    .toBuffer({ resolveWithObject: true });
  const bands = [];
  let start = null;
  for (let y = 0; y <= info.height; y++) {
    const filled =
      y < info.height &&
      data.subarray(y * info.width, (y + 1) * info.width).some((a) => a > 10);
    if (filled && start === null) start = y;
    if (!filled && start !== null) {
      bands.push({ top: start, height: y - start });
      start = null;
    }
  }
  if (bands.length !== 2) {
    throw new Error(`Pro source: 2 éléments attendus, ${bands.length} trouvés`);
  }

  const [t, badge] = await Promise.all(
    bands.map(async ({ top, height }) => {
      const band = await sharp(sourcePath)
        .extract({ left: 0, top, width: info.width, height })
        .png()
        .toBuffer();
      return sharp(band)
        .trim({ threshold: 10 })
        .png()
        .toBuffer({ resolveWithObject: true });
    }),
  );
  const gap = Math.round(t.info.height * PRO_BADGE_GAP);
  const width = Math.max(t.info.width, badge.info.width);
  return sharp({
    create: {
      width,
      height: t.info.height + gap + badge.info.height,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      { input: t.data, left: Math.round((width - t.info.width) / 2), top: 0 },
      {
        input: badge.data,
        left: Math.round((width - badge.info.width) / 2),
        top: t.info.height + gap,
      },
    ])
    .png()
    .toBuffer();
}

/**
 * Génère une icône carrée : trim l'alpha du source, scale le T à `tRatio`
 * du canvas, centré sur un bg sombre.
 */
async function buildIcon(sourcePath, outPath, size, tRatio) {
  const trimmed = await sharp(sourcePath)
    .trim({ threshold: 10 }) // retire le padding transparent
    .toBuffer();
  const targetT = Math.round(size * tRatio);
  const scaledT = await sharp(trimmed)
    .resize({
      width: targetT,
      height: targetT,
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 4, background: BG },
  })
    .composite([{ input: scaledT, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(outPath);
  const stat = fs.statSync(outPath);
  console.log(
    `  wrote ${path.relative(path.join(__dirname, '..'), outPath)}  (${size}x${size}, ${Math.round(stat.size / 1024)} KB)`,
  );
}

(async () => {
  const root = path.join(__dirname, '..');
  const clientSource = path.join(root, 'assets', 'logo-mark.png');
  const proSource = path.join(root, 'assets', 'logo-mark-pro.png');

  if (!fs.existsSync(clientSource))
    throw new Error(`Source missing: ${clientSource}`);
  if (!fs.existsSync(proSource))
    throw new Error(`Source missing: ${proSource}`);

  console.log('Regenerating CLIENT icons from assets/logo-mark.png …');
  const clientOut = path.join(root, 'public', 'icons');
  fs.mkdirSync(clientOut, { recursive: true });
  for (const size of SIZES) {
    await buildIcon(
      clientSource,
      path.join(clientOut, `icon-${size}.png`),
      size,
      CLIENT_T_RATIO,
    );
  }
  await buildIcon(
    clientSource,
    path.join(clientOut, 'icon-maskable.png'),
    MASKABLE_SIZE,
    CLIENT_MASKABLE_T_RATIO,
  );

  console.log('\nRegenerating PRO icons from assets/logo-mark-pro.png …');
  const proOut = path.join(root, 'public', 'icons-pro');
  fs.mkdirSync(proOut, { recursive: true });
  const proMark = await buildProMark(proSource);
  for (const size of SIZES) {
    await buildIcon(
      proMark,
      path.join(proOut, `icon-${size}.png`),
      size,
      PRO_T_RATIO,
    );
  }
  await buildIcon(
    proMark,
    path.join(proOut, 'icon-maskable.png'),
    MASKABLE_SIZE,
    PRO_MASKABLE_T_RATIO,
  );

  console.log('\n✓ Done. Run `npm run deploy:client && npm run deploy:pro` to ship.');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
