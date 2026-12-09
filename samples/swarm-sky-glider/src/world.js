import {
  LANDING_PAD,
  WORLD_CONFIG,
  getNextSkyThemeIndex,
  getSkyTheme,
  getTerrainHeight,
} from './terrain_math.js';

/**
 * Creates the initial world state including deterministic clouds and sky theme index.
 */
export function createWorldState(initialThemeIndex = 0) {
  const clouds = [];
  for (let i = 0; i < 16; i += 1) {
    clouds.push({
      x: (i * 290 + (i % 3) * 75) % (WORLD_CONFIG.worldWidth + 240),
      y: 52 + ((i * 53) % 190),
      scale: 0.72 + (i % 4) * 0.22,
      speed: 10 + (i % 5) * 4,
      parallax: 0.32 + (i % 3) * 0.14,
    });
  }

  return {
    themeIndex: initialThemeIndex,
    clouds,
  };
}

/**
 * Cycles the active sky theme (`晨曦` -> `正午` -> `黃昏` -> `晨曦`).
 */
export function cycleSkyTheme(worldState) {
  worldState.themeIndex = getNextSkyThemeIndex(worldState.themeIndex);
  return getSkyTheme(worldState.themeIndex);
}

/**
 * Advances ambient cloud drift.
 */
export function updateWorld(worldState, dt) {
  const wrapWidth = WORLD_CONFIG.worldWidth + 320;
  for (const cloud of worldState.clouds) {
    cloud.x += cloud.speed * dt;
    if (cloud.x > wrapWidth) {
      cloud.x = -180;
    }
  }
}

function drawMountainLayer(ctx, cameraX, viewport, color, amplitude, frequency, baseY, parallax, phase) {
  ctx.beginPath();
  ctx.moveTo(0, viewport.height);
  const step = 28;
  for (let sx = 0; sx <= viewport.width + step; sx += step) {
    const wx = sx + cameraX * parallax;
    const h =
      baseY +
      Math.sin(wx * frequency + phase) * amplitude +
      Math.cos(wx * frequency * 1.9 + phase * 0.7) * (amplitude * 0.45);
    ctx.lineTo(sx, h);
  }
  ctx.lineTo(viewport.width, viewport.height);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawCloud(ctx, screenX, screenY, scale, color) {
  ctx.save();
  ctx.translate(screenX, screenY);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.arc(28, -8, 32, 0, Math.PI * 2);
  ctx.arc(62, -2, 24, 0, Math.PI * 2);
  ctx.arc(84, 8, 18, 0, Math.PI * 2);
  ctx.arc(-24, 8, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Renders the sky gradient, sun, parallax mountains, clouds, terrain, and landing pad.
 */
export function renderWorld(ctx, worldState, camera, viewport, timeSec) {
  const theme = getSkyTheme(worldState.themeIndex);

  // Sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, viewport.height);
  skyGrad.addColorStop(0, theme.skyTop);
  skyGrad.addColorStop(0.55, theme.skyMid);
  skyGrad.addColorStop(1, theme.skyBottom);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewport.width, viewport.height);

  // Sun and glow
  const sunX = viewport.width * 0.76 - camera.x * 0.03;
  const sunY = viewport.height * theme.sunYRatio;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 130);
  sunGlow.addColorStop(0, theme.sunGlow);
  sunGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 130, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = theme.sunColor;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
  ctx.fill();

  // Parallax distant mountains
  drawMountainLayer(ctx, camera.x, viewport, theme.mountainFar, 46, 0.0032, viewport.height * 0.62, 0.16, 0.4);
  drawMountainLayer(ctx, camera.x, viewport, theme.mountainNear, 38, 0.0046, viewport.height * 0.72, 0.3, 1.8);

  // Drifting clouds
  for (const cloud of worldState.clouds) {
    const sx = cloud.x - camera.x * cloud.parallax;
    const sy = cloud.y - camera.y * 0.25;
    if (sx < -160 || sx > viewport.width + 160) continue;
    drawCloud(ctx, sx, sy, cloud.scale, theme.cloudColor);
  }

  // Main terrain mesh
  const startWorldX = Math.max(0, Math.floor(camera.x) - 16);
  const endWorldX = Math.min(WORLD_CONFIG.worldWidth, Math.ceil(camera.x + viewport.width) + 16);
  const step = 10;

  ctx.beginPath();
  ctx.moveTo(startWorldX - camera.x, viewport.height + 40);
  for (let wx = startWorldX; wx <= endWorldX; wx += step) {
    const sy = getTerrainHeight(wx) - camera.y;
    ctx.lineTo(wx - camera.x, sy);
  }
  const lastY = getTerrainHeight(endWorldX) - camera.y;
  ctx.lineTo(endWorldX - camera.x, lastY);
  ctx.lineTo(endWorldX - camera.x, viewport.height + 40);
  ctx.closePath();

  const terrainGrad = ctx.createLinearGradient(0, viewport.height * 0.45, 0, viewport.height);
  terrainGrad.addColorStop(0, theme.terrainTop);
  terrainGrad.addColorStop(1, theme.terrainBottom);
  ctx.fillStyle = terrainGrad;
  ctx.fill();

  // Terrain ridge outline
  ctx.beginPath();
  for (let wx = startWorldX; wx <= endWorldX; wx += step) {
    const sx = wx - camera.x;
    const sy = getTerrainHeight(wx) - camera.y;
    if (wx === startWorldX) {
      ctx.moveTo(sx, sy);
    } else {
      ctx.lineTo(sx, sy);
    }
  }
  ctx.strokeStyle = theme.terrainLine;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Landing pad
  const padLeft = LANDING_PAD.startX - camera.x;
  const padRight = LANDING_PAD.endX - camera.x;
  const padY = LANDING_PAD.y - camera.y;

  if (padRight >= -40 && padLeft <= viewport.width + 40) {
    const padW = padRight - padLeft;
    ctx.fillStyle = theme.padColor;
    ctx.fillRect(padLeft, padY - 6, padW, 14);

    // Runway stripes
    ctx.fillStyle = theme.padStripe;
    for (let x = padLeft + 18; x < padRight - 28; x += 36) {
      ctx.fillRect(x, padY - 2, 18, 4);
    }

    // Pulsing guide beacons on both ends of the landing pad
    const pulse = 0.55 + 0.45 * Math.sin(timeSec * 4.5);
    for (const bx of [padLeft + 6, padRight - 6]) {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(bx - 2, padY - 28, 4, 24);

      ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(bx, padY - 30, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = theme.textAccent;
    ctx.font = '600 13px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('安全降落跑道 LANDING PAD', (padLeft + padRight) / 2, padY - 18);
  }
}
