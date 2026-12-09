import test from 'node:test';
import assert from 'node:assert/strict';

import {
  LANDING_PAD,
  SKY_THEMES,
  WORLD_CONFIG,
  createCrystalSpawns,
  getAltitude,
  getNextSkyThemeIndex,
  getSkyTheme,
  getTerrainHeight,
  getTerrainSlope,
  isOnLandingPad,
} from '../src/terrain_math.js';

test('getTerrainHeight is deterministic and produces a flat landing pad plateau', () => {
  const sampleXs = [0, 150, 560, 1200, 2100, 3000, LANDING_PAD.startX + 40, LANDING_PAD.endX - 40];
  for (const x of sampleXs) {
    const first = getTerrainHeight(x);
    const second = getTerrainHeight(x);
    assert.equal(Number.isFinite(first), true, `height at x=${x} must be finite`);
    assert.equal(first, second, `height at x=${x} must be deterministic`);
  }

  // Inside the landing pad, height equals LANDING_PAD.y and slope is 0
  for (let x = LANDING_PAD.startX + 10; x <= LANDING_PAD.endX - 10; x += 30) {
    assert.equal(getTerrainHeight(x), LANDING_PAD.y);
    assert.equal(Math.abs(getTerrainSlope(x)) < 1e-9, true);
    assert.equal(isOnLandingPad(x), true);
  }

  assert.equal(isOnLandingPad(LANDING_PAD.startX - 1), false);
  assert.equal(isOnLandingPad(LANDING_PAD.endX + 1), false);
});

test('SKY_THEMES defines 3 themes (晨曦, 正午, 黃昏) and cycles cleanly', () => {
  assert.equal(SKY_THEMES.length, 3);
  assert.deepEqual(
    SKY_THEMES.map((theme) => theme.name),
    ['晨曦', '正午', '黃昏']
  );

  for (const theme of SKY_THEMES) {
    assert.ok(theme.skyTop && theme.skyMid && theme.skyBottom);
    assert.ok(theme.terrainTop && theme.terrainBottom && theme.crystalColor);
  }

  assert.equal(getNextSkyThemeIndex(0), 1);
  assert.equal(getNextSkyThemeIndex(1), 2);
  assert.equal(getNextSkyThemeIndex(2), 0);
  assert.equal(getSkyTheme(getNextSkyThemeIndex(2)).name, '晨曦');
  assert.equal(getSkyTheme('noon').name, '正午');
});

test('createCrystalSpawns returns 8 deterministic crystals strictly above terrain', () => {
  const runA = createCrystalSpawns();
  const runB = createCrystalSpawns();

  assert.equal(runA.length, 8);
  assert.deepEqual(runA, runB);

  let prevX = -Infinity;
  for (const crystal of runA) {
    assert.equal(crystal.collected, false);
    assert.ok(crystal.x > prevX, 'crystals should be ordered left to right');
    assert.ok(crystal.x > 0 && crystal.x < LANDING_PAD.startX, 'crystal must sit before landing pad');
    prevX = crystal.x;

    const groundY = getTerrainHeight(crystal.x);
    assert.ok(
      crystal.y < groundY,
      `crystal ${crystal.id} (y=${crystal.y}) must be strictly above terrain (groundY=${groundY})`
    );
    assert.ok(
      groundY - crystal.y >= WORLD_CONFIG.minCrystalClearance,
      `crystal ${crystal.id} clearance must be >= ${WORLD_CONFIG.minCrystalClearance}`
    );
  }
});

test('getAltitude returns non-negative altitude above ground', () => {
  assert.equal(getAltitude(200, 350), 150);
  assert.equal(getAltitude(400, 350), 0);
});
