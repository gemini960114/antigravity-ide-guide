import {
  createCrystalSpawns,
  getAltitude,
  getTerrainHeight,
} from './terrain_math.js';

/**
 * Optional Web Audio API sound effects.
 * Gracefully degrades to no-op whenever audio is unavailable or blocked.
 */
export function createAudioSynth() {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      if (!ctx) {
        ctx = new AudioCtor();
      }
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    } catch {
      return null;
    }
  }

  function playTone(freq, durationSec, type = 'sine', volume = 0.08, delaySec = 0) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    try {
      const start = audioCtx.currentTime + delaySec;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(volume, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + durationSec);
    } catch {
      // Safe no-op
    }
  }

  return {
    unlock() {
      ensureContext();
    },
    isMuted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    playCrystal(count) {
      const base = 523.25 + (count % 8) * 52;
      playTone(base, 0.16, 'triangle', 0.08, 0);
      playTone(base * 1.5, 0.22, 'sine', 0.06, 0.05);
    },
    playLand() {
      playTone(523.25, 0.18, 'triangle', 0.08, 0);
      playTone(659.25, 0.18, 'triangle', 0.08, 0.09);
      playTone(783.99, 0.32, 'sine', 0.09, 0.18);
    },
    playCrash() {
      playTone(190, 0.26, 'sawtooth', 0.06, 0);
      playTone(130, 0.3, 'triangle', 0.05, 0.08);
    },
    playThemeSwitch() {
      playTone(440, 0.12, 'sine', 0.05, 0);
    },
  };
}

/**
 * Creates gameplay state: 8 crystals, timer, and floating popups.
 */
export function createGameplayState() {
  const crystals = createCrystalSpawns();
  return {
    crystals,
    collectedCount: 0,
    totalCrystals: crystals.length,
    elapsedSec: 0,
    popups: [],
    outcomeNotified: false,
  };
}

/**
 * Updates crystal pickup checks, flight timer, and popup animations.
 */
export function updateGameplay(gameplay, player, dt, audio) {
  if (player.status === 'flying') {
    gameplay.elapsedSec += dt;
  } else if (!gameplay.outcomeNotified) {
    gameplay.outcomeNotified = true;
    if (player.status === 'landed') {
      audio?.playLand();
    } else if (player.status === 'crashed') {
      audio?.playCrash();
    }
  }

  for (const crystal of gameplay.crystals) {
    if (crystal.collected) continue;
    const dx = player.x - crystal.x;
    const dy = player.y - crystal.y;
    const hitRadius = crystal.radius + 22;
    if (dx * dx + dy * dy <= hitRadius * hitRadius) {
      crystal.collected = true;
      gameplay.collectedCount += 1;
      gameplay.popups.push({
        x: crystal.x,
        y: crystal.y - 16,
        text: `${gameplay.collectedCount}/${gameplay.totalCrystals}`,
        life: 1.0,
      });
      audio?.playCrystal(gameplay.collectedCount);
    }
  }

  for (let i = gameplay.popups.length - 1; i >= 0; i -= 1) {
    const p = gameplay.popups[i];
    p.y -= 28 * dt;
    p.life -= dt * 1.15;
    if (p.life <= 0) {
      gameplay.popups.splice(i, 1);
    }
  }
}

/**
 * Renders the remaining glowing sky crystals and collection popups.
 */
export function renderCrystals(ctx, gameplay, camera, theme, timeSec) {
  for (const crystal of gameplay.crystals) {
    if (crystal.collected) continue;

    const bob = Math.sin(timeSec * 3.1 + crystal.id * 0.8) * 6;
    const sx = crystal.x - camera.x;
    const sy = crystal.y + bob - camera.y;

    // Halo
    const glow = ctx.createRadialGradient(sx, sy, 2, sx, sy, 24);
    glow.addColorStop(0, theme.crystalGlow);
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, sy, 24, 0, Math.PI * 2);
    ctx.fill();

    // Diamond shape
    ctx.save();
    ctx.translate(sx, sy);
    ctx.fillStyle = theme.crystalColor;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.lineTo(10, 0);
    ctx.lineTo(0, 13);
    ctx.lineTo(-10, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner facet
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(5, 0);
    ctx.lineTo(0, 4);
    ctx.lineTo(-4, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Popups
  for (const p of gameplay.popups) {
    ctx.save();
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, p.life).toFixed(2)})`;
    ctx.font = '700 14px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.text, p.x - camera.x, p.y - camera.y);
    ctx.restore();
  }
}

/**
 * Produces a clean HUD snapshot from current gameplay, player, and sky theme states.
 */
export function buildHudSnapshot(gameplay, player, theme) {
  const groundY = getTerrainHeight(player.x);
  const altitude = getAltitude(player.y, groundY);
  const speed = Math.round(player.speed);
  const allCollected = gameplay.collectedCount >= gameplay.totalCrystals;

  let statusLabel = '飛行中';
  if (player.status === 'landed') {
    statusLabel = allCollected ? '完美降落' : '安全降落';
  } else if (player.status === 'crashed') {
    statusLabel = '觸地迫降';
  }

  return {
    altitude,
    speed,
    collectedCount: gameplay.collectedCount,
    totalCrystals: gameplay.totalCrystals,
    crystalsText: `${gameplay.collectedCount}/${gameplay.totalCrystals}`,
    themeName: theme.name,
    elapsedText: `${gameplay.elapsedSec.toFixed(1)}s`,
    status: player.status,
    statusLabel,
    crashReason: player.crashReason,
    allCollected,
  };
}
