/**
 * Pure terrain mathematics, crystal spawn placement, and sky theme definitions.
 * Zero DOM dependencies so Node's built-in test runner can import this directly.
 */

export const WORLD_CONFIG = Object.freeze({
  worldWidth: 4200,
  worldHeight: 620,
  launchX: 150,
  launchClearance: 120,
  crystalCount: 8,
  minCrystalClearance: 55,
});

export const LANDING_PAD = Object.freeze({
  startX: 3560,
  endX: 3920,
  y: 492,
});

export const SKY_THEMES = Object.freeze([
  Object.freeze({
    id: 'dawn',
    name: '晨曦',
    skyTop: '#1e2952',
    skyMid: '#c46c7d',
    skyBottom: '#f7b277',
    sunColor: '#ffe3a3',
    sunGlow: 'rgba(255, 198, 122, 0.36)',
    sunYRatio: 0.42,
    cloudColor: 'rgba(255, 232, 214, 0.72)',
    mountainFar: '#534c78',
    mountainNear: '#3b375e',
    terrainTop: '#4c7a67',
    terrainBottom: '#233b38',
    terrainLine: '#84c9a4',
    padColor: '#334155',
    padStripe: '#fbbf24',
    crystalColor: '#7dd3fc',
    crystalGlow: 'rgba(125, 211, 252, 0.45)',
    textAccent: '#fde68a',
  }),
  Object.freeze({
    id: 'noon',
    name: '正午',
    skyTop: '#1d6fa5',
    skyMid: '#56a8dc',
    skyBottom: '#bfe6ff',
    sunColor: '#fffbeb',
    sunGlow: 'rgba(254, 240, 138, 0.38)',
    sunYRatio: 0.22,
    cloudColor: 'rgba(255, 255, 255, 0.86)',
    mountainFar: '#6b94b8',
    mountainNear: '#476f94',
    terrainTop: '#4d9b6a',
    terrainBottom: '#1f4d3a',
    terrainLine: '#9be7b3',
    padColor: '#374151',
    padStripe: '#facc15',
    crystalColor: '#38bdf8',
    crystalGlow: 'rgba(56, 189, 248, 0.45)',
    textAccent: '#e0f2fe',
  }),
  Object.freeze({
    id: 'dusk',
    name: '黃昏',
    skyTop: '#181436',
    skyMid: '#7c2d64',
    skyBottom: '#ea6c4d',
    sunColor: '#ff9e64',
    sunGlow: 'rgba(251, 146, 60, 0.42)',
    sunYRatio: 0.56,
    cloudColor: 'rgba(254, 205, 211, 0.58)',
    mountainFar: '#4c2653',
    mountainNear: '#31193b',
    terrainTop: '#4c5e69',
    terrainBottom: '#1d2633',
    terrainLine: '#f59e0b',
    padColor: '#1e293b',
    padStripe: '#fb923c',
    crystalColor: '#67e8f9',
    crystalGlow: 'rgba(103, 232, 249, 0.48)',
    textAccent: '#fed7aa',
  }),
]);

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Returns the deterministic terrain ground Y coordinate (smaller Y = higher altitude)
 * at horizontal world coordinate `x`.
 */
export function getTerrainHeight(x) {
  const clampedX = clamp(x, 0, WORLD_CONFIG.worldWidth);

  // Rolling ridge profile across the flight path.
  const baseValley =
    438 +
    Math.sin(clampedX * 0.0029) * 58 +
    Math.cos(clampedX * 0.0067 + 0.6) * 28 +
    Math.sin(clampedX * 0.0135) * 10;

  // High launch ridge on the far left so the glider starts with natural glide potential.
  const launchCliffWeight = 1 - smoothstep(180, 520, clampedX);
  const withLaunchCliff = baseValley * (1 - launchCliffWeight) + 295 * launchCliffWeight;

  // Smoothly blend into the flat landing pad plateau on the right.
  const padBlendIn = smoothstep(LANDING_PAD.startX - 180, LANDING_PAD.startX, clampedX);
  const padBlendOut = 1 - smoothstep(LANDING_PAD.endX, LANDING_PAD.endX + 180, clampedX);
  const padWeight = padBlendIn * padBlendOut;

  return withLaunchCliff * (1 - padWeight) + LANDING_PAD.y * padWeight;
}

/**
 * Numerical slope dy/dx of the terrain at world coordinate `x`.
 */
export function getTerrainSlope(x, dx = 2) {
  const h1 = getTerrainHeight(x - dx);
  const h2 = getTerrainHeight(x + dx);
  return (h2 - h1) / (2 * dx);
}

/**
 * Checks whether horizontal position `x` lies inside the safe landing pad zone.
 */
export function isOnLandingPad(x) {
  return x >= LANDING_PAD.startX && x <= LANDING_PAD.endX;
}

/**
 * Cycles to the next sky theme index (0 -> 1 -> 2 -> 0).
 */
export function getNextSkyThemeIndex(currentIndex) {
  const len = SKY_THEMES.length;
  const safeIndex = Number.isFinite(currentIndex) ? Math.trunc(currentIndex) : 0;
  return ((safeIndex % len) + len + 1) % len;
}

/**
 * Returns the sky theme object for an index or theme id.
 */
export function getSkyTheme(indexOrId = 0) {
  if (typeof indexOrId === 'string') {
    return SKY_THEMES.find((theme) => theme.id === indexOrId) ?? SKY_THEMES[0];
  }
  const len = SKY_THEMES.length;
  const safeIndex = Number.isFinite(indexOrId) ? Math.trunc(indexOrId) : 0;
  return SKY_THEMES[((safeIndex % len) + len) % len];
}

/**
 * Computes positive altitude above the local ground level.
 */
export function getAltitude(y, groundY) {
  return Math.max(0, Math.round(groundY - y));
}

/**
 * Generates deterministic collectible crystal placements strictly above terrain.
 */
export function createCrystalSpawns(count = WORLD_CONFIG.crystalCount) {
  const specs = [
    { x: 560, clearance: 135 },
    { x: 960, clearance: 95 },
    { x: 1360, clearance: 165 },
    { x: 1780, clearance: 88 },
    { x: 2180, clearance: 150 },
    { x: 2580, clearance: 105 },
    { x: 2980, clearance: 155 },
    { x: 3340, clearance: 96 },
  ];

  const items = [];
  for (let i = 0; i < count; i += 1) {
    const template = specs[i % specs.length];
    const x =
      i < specs.length
        ? template.x
        : Math.round(480 + ((i + 0.5) / count) * (LANDING_PAD.startX - 620));
    const groundY = getTerrainHeight(x);
    const clearance = Math.max(
      WORLD_CONFIG.minCrystalClearance,
      i < specs.length ? template.clearance : 90 + (i % 3) * 35
    );
    const y = Math.max(48, Math.round(groundY - clearance));

    items.push({
      id: i + 1,
      x,
      y,
      clearance: Math.round(groundY - y),
      radius: 16,
      collected: false,
    });
  }

  return items;
}
