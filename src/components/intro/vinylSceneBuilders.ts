import * as THREE from 'three';

const GLYPH_LIST = [
  '0', '1', '2', '3', '4', '5', '6', '7',
  '8', '9', 'A', 'B', 'C', 'D', 'E', 'F',
  'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N',
  'O', 'P', 'R', 'S', 'T', 'U', 'V', 'W',
  'Y', 'a', 'b', 'c', 'd', 'e', 'f', 'g',
  'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o',
  'p', 'r', 's', 't', 'u', 'v', 'w', 'y',
  'ن', 'م', 'د', 'ح', '♥', '♪', '♫', '✦',
];

export const GLYPH_ATLAS_GRID = 8; // 8x8 = 64 glyphs
export const GLYPH_COUNT = GLYPH_LIST.length;

/**
 * Creates a sharp 8x8 glyph sprite atlas containing numbers, Latin & Arabic
 * letters, hearts, and musical notes so every 3D particle renders as a crisp character.
 */
export function createTypographyAtlasTexture(): THREE.CanvasTexture {
  const size = 1024;
  const cell = size / GLYPH_ATLAS_GRID;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < GLYPH_COUNT; i++) {
    const col = i % GLYPH_ATLAS_GRID;
    const row = Math.floor(i / GLYPH_ATLAS_GRID);
    const cx = col * cell + cell / 2;
    const cy = row * cell + cell / 2;
    const glyph = GLYPH_LIST[i];

    // Subtle soft glow behind each white glyph (tinted in shader)
    ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#FFFFFF';

    if (glyph === '♥' || glyph === '♪' || glyph === '♫' || glyph === '✦') {
      ctx.font = `700 ${Math.round(cell * 0.68)}px "Tajawal", sans-serif`;
    } else if (/[\u0600-\u06FF]/.test(glyph)) {
      ctx.font = `700 ${Math.round(cell * 0.72)}px "Aref Ruqaa", serif`;
    } else {
      ctx.font = `700 ${Math.round(cell * 0.68)}px "Tajawal", system-ui, sans-serif`;
    }

    ctx.fillText(glyph, cx, cy + (glyph === '♥' ? 4 : 0));
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

/**
 * Generates the black vinyl record texture filled with concentric spiral rows
 * of glowing tiny letters, numbers, and romantic phrases matching the reference video.
 */
export function createVinylAlbedoTexture(
  brideName: string,
  groomName: string,
  year: string
): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#070b0d';
  ctx.fillRect(0, 0, size, size);

  // Subtle warm radial sheen wedges
  for (let i = 0; i < 2; i++) {
    const baseAngle = i * Math.PI - 0.55;
    const grad = ctx.createRadialGradient(cx, cy, size * 0.14, cx, cy, size * 0.5);
    grad.addColorStop(0, 'rgba(255, 224, 178, 0.04)');
    grad.addColorStop(0.55, 'rgba(244, 198, 128, 0.11)');
    grad.addColorStop(1, 'rgba(255, 220, 170, 0.02)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(baseAngle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, size * 0.5, -0.45, 0.45);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  }

  // Faint concentric vinyl groove lines underneath the text rings
  for (let r = 152; r < 498; r += 3.2) {
    ctx.strokeStyle = r % 6 === 0 ? 'rgba(255, 220, 160, 0.07)' : 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Spiral concentric rows of glowing tiny letters, digits & romantic words (no names in intro)
  const ringPhrases = [
    `10 01 ${year}  love  forever  stay a little longer  ♥  `,
    `0 1 2 3 4 5 6 7 8 9  amour  magic  music  heart  `,
    `love  always  ${year}  1001  forever  dream  ♥  `,
    `a b c d e f g h i j k l m n o p r s t u v w y  `,
    `01  10  2027  slowly  now  love  you  with  me  `,
    `♥  forever  together  magic  night  ${year}  10  `,
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  let ringIdx = 0;
  for (let r = 176; r < 484; r += 16.5) {
    const phrase = ringPhrases[ringIdx % ringPhrases.length];
    const chars = Array.from(phrase);
    const stepAngle = Math.max(0.022, 10.5 / r);
    const count = Math.floor((Math.PI * 2) / stepAngle);
    const fontPx = ringIdx % 2 === 0 ? 11 : 10;
    ctx.font = `700 ${fontPx}px "Tajawal", sans-serif`;

    for (let k = 0; k < count; k++) {
      const ch = chars[(k + ringIdx * 3) % chars.length];
      if (ch === ' ') continue;
      const angle = k * stepAngle + ringIdx * 0.25;
      const highlight = (k + ringIdx) % 5 === 0 || (angle > 0.3 && angle < 1.35);
      ctx.save();
      ctx.translate(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
      ctx.rotate(angle + Math.PI / 2);
      ctx.fillStyle = highlight
        ? 'rgba(248, 224, 166, 0.78)'
        : 'rgba(214, 184, 128, 0.36)';
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    }
    ringIdx++;
  }

  // Subtle gold outer hairline ring
  ctx.strokeStyle = 'rgba(232, 198, 120, 0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 495, 0, Math.PI * 2);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates a linear bump map matching the vinyl record grooves.
 */
export function createVinylBumpTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#404040';
  ctx.fillRect(0, 0, size, size);

  for (let r = 152; r < 496; r += 3) {
    const v = r % 6 === 0 ? 195 : 85;
    ctx.strokeStyle = `rgb(${v},${v},${v})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  return new THREE.CanvasTexture(canvas);
}

/**
 * Generates the crimson center record label with circular gold frame
 * and properly shaped Arabic calligraphy ("ندى ♥ محمد").
 */
export function createCenterLabelTexture(brideName: string, groomName: string): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  const grad = ctx.createRadialGradient(cx, cy - 60, 35, cx, cy, size * 0.52);
  grad.addColorStop(0, '#A81F2C');
  grad.addColorStop(0.58, '#7A121B');
  grad.addColorStop(1, '#3E080D');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Delicate outer gold ring
  ctx.strokeStyle = 'rgba(236, 204, 132, 0.85)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(cx, cy, 468, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(236, 204, 132, 0.42)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 438, 0, Math.PI * 2);
  ctx.stroke();

  // Keep Arabic words intact so calligraphy ligatures stay connected
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 10;

  // Pure romantic hearts and date emblem on center label (no names or initials in intro)
  ctx.fillStyle = '#FFF0C2';
  ctx.font = '700 104px "Tajawal", sans-serif';
  ctx.fillText('♥', cx, cy - 265);
  ctx.fillText('♥', cx, cy + 275);

  ctx.font = '700 68px "Tajawal", sans-serif';
  ctx.fillStyle = 'rgba(255, 240, 194, 0.88)';
  ctx.fillText('♥', cx - 300, cy);
  ctx.fillText('♥', cx + 300, cy);

  // Subtle numeric date whisper on inner ring
  ctx.font = '700 50px "Tajawal", sans-serif';
  ctx.fillStyle = 'rgba(247, 226, 170, 0.9)';
  ctx.fillText('10 · 01 · 2027', cx, cy - 115);

  ctx.font = '700 56px "Tajawal", sans-serif';
  ctx.fillStyle = 'rgba(247, 226, 170, 0.78)';
  ctx.fillText('∞', cx, cy + 125);

  // Spindle hole
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#180507';
  ctx.beginPath();
  ctx.arc(cx, cy, 32, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates a soft warm amber/orange radial spotlight texture for the petrol backdrop.
 */
export function createWarmSpotlightTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size * 0.22, 12, size / 2, size * 0.42, size * 0.62);
  grad.addColorStop(0, 'rgba(248, 162, 78, 0.62)');
  grad.addColorStop(0.32, 'rgba(218, 120, 48, 0.30)');
  grad.addColorStop(0.68, 'rgba(14, 58, 60, 0.14)');
  grad.addColorStop(1, 'rgba(6, 35, 38, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a soft luminous heart sprite texture for the glowing stylus contact point.
 */
export function createGlowHeartTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, 118);
  halo.addColorStop(0, 'rgba(255, 250, 224, 1)');
  halo.addColorStop(0.28, 'rgba(255, 214, 120, 0.8)');
  halo.addColorStop(0.65, 'rgba(240, 154, 62, 0.2)');
  halo.addColorStop(1, 'rgba(240, 154, 62, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  ctx.font = '700 88px "Tajawal", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = '#FFE4A0';
  ctx.shadowBlur = 18;
  ctx.fillText('♥', cx, cy + 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a small extruded 3D golden heart geometry for the vinyl frame rim.
 */
export function createHeartGeometry(scale = 0.085): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(0, -0.35 * scale);
  s.bezierCurveTo(0.05 * scale, -0.35 * scale, 0.55 * scale, 0.05 * scale, 0.55 * scale, 0.42 * scale);
  s.bezierCurveTo(0.55 * scale, 0.72 * scale, 0.18 * scale, 0.85 * scale, 0, 0.52 * scale);
  s.bezierCurveTo(-0.18 * scale, 0.85 * scale, -0.55 * scale, 0.72 * scale, -0.55 * scale, 0.42 * scale);
  s.bezierCurveTo(-0.55 * scale, 0.05 * scale, -0.05 * scale, -0.35 * scale, 0, -0.35 * scale);

  const geom = new THREE.ExtrudeGeometry(s, {
    depth: 0.03 * scale * 6,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geom.center();
  return geom;
}

export interface TypoMorphData {
  vinylPositions: Float32Array;
  couplePositions: Float32Array;
  scatterDirs: Float32Array;
  vinylColors: Float32Array;
  coupleColors: Float32Array;
  glyphIndices: Float32Array;
  randomSeeds: Float32Array;
  sizes: Float32Array;
}

/**
 * Builds matched typographic particle data for:
 * - State A: Concentric letter/number vinyl grooves + golden hearts outer rim
 * - State B: Detailed dancing groom (steel-blue suit) & bride (ivory lace gown & warm copper hair)
 * - State C: Explosive radial outward scatter directions for the zoom-burst reveal into the invitation!
 */
export function buildTypoMorphData(count: number): TypoMorphData {
  const vinylPositions = new Float32Array(count * 3);
  const couplePositions = new Float32Array(count * 3);
  const scatterDirs = new Float32Array(count * 3);
  const vinylColors = new Float32Array(count * 3);
  const coupleColors = new Float32Array(count * 3);
  const glyphIndices = new Float32Array(count);
  const randomSeeds = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  const cGoldBright = new THREE.Color('#FBE3A6');
  const cGoldWarm = new THREE.Color('#D8A64E');
  const cGoldDim = new THREE.Color('#8D6F3D');
  const cCrimson = new THREE.Color('#D83B4A');
  const cBrideWhite = new THREE.Color('#FFF8EC');
  const cBrideLace = new THREE.Color('#EBDAC0');
  const cBrideHair = new THREE.Color('#A85B3C');
  const cGroomBlue = new THREE.Color('#5A7E9E');
  const cGroomNavy = new THREE.Color('#3C5873');
  const cSkinWarm = new THREE.Color('#F1D2B6');

  const tmp = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;

    randomSeeds[i3] = Math.random();
    randomSeeds[i3 + 1] = Math.random() * Math.PI * 2;
    randomSeeds[i3 + 2] = 0.65 + Math.random() * 1.15;

    // Select a crisp glyph (letters, digits, occasional heart/note/Arabic initial)
    const rGlyph = Math.random();
    if (rGlyph > 0.94) {
      glyphIndices[i] = 60 + Math.floor(Math.random() * 4); // ♥ ♪ ♫ ✦
    } else if (rGlyph > 0.87) {
      glyphIndices[i] = 56 + Math.floor(Math.random() * 4); // ن م د ح
    } else if (rGlyph > 0.64) {
      glyphIndices[i] = Math.floor(Math.random() * 10); // digits 0-9
    } else {
      glyphIndices[i] = 10 + Math.floor(Math.random() * 46); // letters A-Y / a-y
    }

    sizes[i] = 3.2 + Math.random() * 3.6;

    // -----------------------------------------
    // STATE A: Concentric letter/number vinyl record grooves
    // -----------------------------------------
    const ringBand = Math.floor(Math.random() * 18);
    if (t < 0.78) {
      const r = 0.98 + ringBand * 0.095 + (Math.random() - 0.5) * 0.015;
      const theta = Math.random() * Math.PI * 2;
      const y = 0.048 + (Math.random() - 0.5) * 0.02;
      vinylPositions[i3] = Math.cos(theta) * r;
      vinylPositions[i3 + 1] = y;
      vinylPositions[i3 + 2] = Math.sin(theta) * r;

      const bright = ringBand % 3 === 0 || Math.random() > 0.45;
      tmp.copy(bright ? cGoldBright : cGoldDim).lerp(cGoldWarm, Math.random() * 0.45);
      vinylColors[i3] = tmp.r;
      vinylColors[i3 + 1] = tmp.g;
      vinylColors[i3 + 2] = tmp.b;
    } else if (t < 0.92) {
      // Golden hearts & letter rim ring around the outer edge
      const theta = Math.random() * Math.PI * 2;
      const r = 2.75 + (Math.random() - 0.5) * 0.08;
      vinylPositions[i3] = Math.cos(theta) * r;
      vinylPositions[i3 + 1] = 0.04 + (Math.random() - 0.5) * 0.14;
      vinylPositions[i3 + 2] = Math.sin(theta) * r;
      vinylColors[i3] = cGoldBright.r;
      vinylColors[i3 + 1] = cGoldBright.g;
      vinylColors[i3 + 2] = cGoldBright.b;
      if (Math.random() > 0.5) glyphIndices[i] = 60; // ♥ around rim
      sizes[i] = 4.0 + Math.random() * 2.8;
    } else {
      // Crimson center disc dust letters
      const theta = Math.random() * Math.PI * 2;
      const r = 0.42 + Math.random() * 0.5;
      vinylPositions[i3] = Math.cos(theta) * r;
      vinylPositions[i3 + 1] = 0.06 + Math.random() * 0.05;
      vinylPositions[i3 + 2] = Math.sin(theta) * r;
      vinylColors[i3] = cCrimson.r;
      vinylColors[i3 + 1] = cCrimson.g;
      vinylColors[i3 + 2] = cCrimson.b;
    }

    // -----------------------------------------
    // STATE B: Dancing Bride (ivory lace gown) & Groom (steel-blue suit)
    // -----------------------------------------
    let x = 0;
    let y = 0;
    let z = 0;

    if (t < 0.5) {
      // BRIDE (right side, gracefully facing groom)
      const u = Math.random();
      const bx = 0.36;
      const bz = 0.04;

      if (u < 0.62) {
        // Wide swirling ivory lace bell skirt
        const h = Math.random();
        const skirtY = 0.14 + h * 1.24;
        const flare = Math.pow(1 - h, 1.28) * 0.86 + 0.15;
        const ang = Math.random() * Math.PI * 2;
        const laceWave = 1 + Math.sin(ang * 8 + h * 3.5) * 0.07;
        const sway = (1 - h) * 0.24;
        x = bx + sway + Math.cos(ang) * flare * laceWave;
        z = bz + Math.sin(ang) * flare * 0.78 * laceWave;
        y = skirtY;
        tmp.copy(cBrideWhite).lerp(cBrideLace, Math.random() * 0.45);
      } else if (u < 0.78) {
        // Fitted bodice
        const h = Math.random();
        const ang = Math.random() * Math.PI * 2;
        const rad = 0.14 + h * 0.05;
        x = bx - h * 0.06 + Math.cos(ang) * rad;
        z = bz + Math.sin(ang) * rad * 0.72;
        y = 1.38 + h * 0.48;
        tmp.copy(cBrideWhite);
      } else if (u < 0.89) {
        // Head + warm auburn hair bun
        const isHair = Math.random() > 0.38;
        const phi = Math.acos(2 * Math.random() - 1);
        const theta = Math.random() * Math.PI * 2;
        const rad = isHair ? 0.165 : 0.135;
        x = bx - 0.05 + (isHair ? 0.06 : 0) + rad * Math.sin(phi) * Math.cos(theta);
        y = 2.08 + (isHair ? 0.06 : 0) + rad * Math.cos(phi) * 1.1;
        z = bz + (isHair ? -0.05 : 0) + rad * Math.sin(phi) * Math.sin(theta);
        tmp.copy(isHair ? cBrideHair : cSkinWarm);
      } else {
        // Graceful embracing arms reaching groom
        const s = Math.random();
        x = THREE.MathUtils.lerp(bx - 0.08, -0.28, s);
        y = THREE.MathUtils.lerp(1.78, 1.9, s) + Math.sin(s * Math.PI) * 0.08;
        z = bz + 0.16 * Math.sin(s * Math.PI);
        tmp.copy(cSkinWarm).lerp(cBrideWhite, 0.35);
      }
    } else if (t < 0.86) {
      // GROOM (left side, tailored steel-blue suit like the video!)
      const u = Math.random();
      const gx = -0.34;
      const gz = -0.02;

      if (u < 0.34) {
        // Tailored trousers in dance stance
        const leg = Math.random() > 0.5 ? 1 : -1;
        const h = Math.random();
        const spread = leg * (0.09 + (1 - h) * 0.11);
        const stepZ = leg * (1 - h) * 0.12;
        const ang = Math.random() * Math.PI * 2;
        const rad = 0.09 + h * 0.025;
        x = gx + spread + Math.cos(ang) * rad;
        y = 0.14 + h * 1.02;
        z = gz + stepZ + Math.sin(ang) * rad;
        tmp.copy(cGroomBlue).lerp(cGroomNavy, Math.random() * 0.5);
      } else if (u < 0.72) {
        // Suit jacket torso & broad shoulders
        const h = Math.random();
        const ang = Math.random() * Math.PI * 2;
        const rx = 0.18 + h * 0.12;
        const rz = 0.12 + h * 0.05;
        x = gx + h * 0.03 + Math.cos(ang) * rx;
        y = 1.14 + h * 0.82;
        z = gz + Math.sin(ang) * rz;
        const isLapel = Math.sin(ang) > 0.65 && h > 0.55;
        tmp.copy(isLapel ? cBrideWhite : cGroomBlue.clone().lerp(cGroomNavy, Math.random() * 0.35));
      } else if (u < 0.86) {
        // Head + hair
        const isHair = Math.random() > 0.45;
        const phi = Math.acos(2 * Math.random() - 1);
        const theta = Math.random() * Math.PI * 2;
        const rad = 0.155;
        x = gx + 0.03 + rad * Math.sin(phi) * Math.cos(theta);
        y = 2.18 + (isHair ? 0.05 : 0) + rad * Math.cos(phi) * 1.1;
        z = gz + rad * Math.sin(phi) * Math.sin(theta);
        tmp.copy(isHair ? cBrideHair.clone().multiplyScalar(0.85) : cSkinWarm);
      } else {
        // Arms holding bride
        const s = Math.random();
        if (Math.random() > 0.45) {
          x = THREE.MathUtils.lerp(gx + 0.16, 0.35, s);
          y = THREE.MathUtils.lerp(1.78, 1.52, s);
          z = gz + 0.22 * Math.sin(s * Math.PI);
          tmp.copy(cGroomBlue);
        } else {
          x = THREE.MathUtils.lerp(gx - 0.16, -0.58, s);
          y = THREE.MathUtils.lerp(1.82, 2.02, s);
          z = gz + 0.18 * s;
          tmp.copy(cSkinWarm);
        }
      }
    } else {
      // Orbiting warm amber musical notes, hearts, and sparkling letters around couple
      const ang = Math.random() * Math.PI * 2;
      const h = Math.random();
      const radius = 1.0 + h * 1.55 + (Math.random() - 0.5) * 0.3;
      x = Math.cos(ang) * radius;
      y = 0.35 + h * 2.5;
      z = Math.sin(ang) * radius;
      tmp.copy(Math.random() > 0.22 ? cGoldBright : new THREE.Color('#F3984B'));
      if (Math.random() > 0.45) glyphIndices[i] = Math.random() > 0.5 ? 61 : 62; // ♪ / ♫
      sizes[i] = 4.6 + Math.random() * 4.2;
    }

    couplePositions[i3] = x;
    couplePositions[i3 + 1] = y;
    couplePositions[i3 + 2] = z;

    coupleColors[i3] = tmp.r;
    coupleColors[i3 + 1] = tmp.g;
    coupleColors[i3 + 2] = tmp.b;

    // -----------------------------------------
    // STATE C: Explosive radial outward scatter ("تتنتور") past camera
    // -----------------------------------------
    const sTheta = Math.random() * Math.PI * 2;
    const sPhi = Math.acos(2 * Math.random() - 1);
    const sPower = 4.5 + Math.random() * 9.5;
    scatterDirs[i3] = Math.sin(sPhi) * Math.cos(sTheta) * sPower;
    scatterDirs[i3 + 1] = Math.abs(Math.cos(sPhi)) * sPower * 0.72 + 1.2;
    scatterDirs[i3 + 2] = Math.sin(sPhi) * Math.sin(sTheta) * sPower + 2.5;
  }

  return {
    vinylPositions,
    couplePositions,
    scatterDirs,
    vinylColors,
    coupleColors,
    glyphIndices,
    randomSeeds,
    sizes,
  };
}
