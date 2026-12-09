import { getSkyTheme } from './terrain_math.js';
import {
  createWorldState,
  cycleSkyTheme,
  renderWorld,
  updateWorld,
} from './world.js';
import {
  createPlayerState,
  renderPlayer,
  updatePlayer,
} from './player.js';
import {
  buildHudSnapshot,
  createAudioSynth,
  createGameplayState,
  renderCrystals,
  updateGameplay,
} from './gameplay.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const hudEls = {
  altitude: document.getElementById('hud-altitude'),
  speed: document.getElementById('hud-speed'),
  crystals: document.getElementById('hud-crystals'),
  theme: document.getElementById('hud-theme'),
  status: document.getElementById('hud-status'),
  time: document.getElementById('hud-time'),
  themeBtn: document.getElementById('btn-theme'),
  muteBtn: document.getElementById('btn-mute'),
  restartBtn: document.getElementById('btn-restart'),
  overlay: document.getElementById('result-overlay'),
  overlayTitle: document.getElementById('result-title'),
  overlayDesc: document.getElementById('result-desc'),
  overlayRestartBtn: document.getElementById('btn-overlay-restart'),
};

const audio = createAudioSynth();
const worldState = createWorldState(0);
let playerState = createPlayerState();
let gameplayState = createGameplayState();

const inputState = {
  pitchUp: false,
  pitchDown: false,
  boost: false,
  brake: false,
};

const viewport = {
  width: 1200,
  height: 620,
};

function syncCanvasSize() {
  const rect = canvas.getBoundingClientRect();
  const cssWidth = Math.max(320, Math.round(rect.width || 1200));
  const cssHeight = Math.max(300, Math.round(rect.height || 620));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  if (canvas.width !== Math.round(cssWidth * dpr) || canvas.height !== Math.round(cssHeight * dpr)) {
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  viewport.width = cssWidth;
  viewport.height = cssHeight;
}

function updateHud() {
  const theme = getSkyTheme(worldState.themeIndex);
  const snap = buildHudSnapshot(gameplayState, playerState, theme);

  hudEls.altitude.textContent = `${snap.altitude} m`;
  hudEls.speed.textContent = `${snap.speed} kt`;
  hudEls.crystals.textContent = snap.crystalsText;
  hudEls.theme.textContent = snap.themeName;
  hudEls.status.textContent = snap.statusLabel;
  hudEls.time.textContent = snap.elapsedText;

  hudEls.status.dataset.state = snap.status;

  if (snap.status === 'landed' || snap.status === 'crashed') {
    hudEls.overlay.hidden = false;
    if (snap.status === 'landed') {
      hudEls.overlayTitle.textContent = snap.allCollected
        ? '完美降落！全水晶收集達成'
        : '安全降落完成！';
      hudEls.overlayDesc.textContent = `收集水晶 ${snap.crystalsText}・耗時 ${snap.elapsedText}・天色「${snap.themeName}」`;
    } else {
      hudEls.overlayTitle.textContent = '觸地迫降';
      hudEls.overlayDesc.textContent = `${snap.crashReason || '請調整進場角度與空速'}（收集 ${snap.crystalsText}）`;
    }
  } else {
    hudEls.overlay.hidden = true;
  }
}

function restartGame() {
  playerState = createPlayerState();
  gameplayState = createGameplayState();
  updateHud();
}

function handleCycleTheme() {
  cycleSkyTheme(worldState);
  audio.playThemeSwitch();
  updateHud();
}

function handleToggleMute() {
  const muted = audio.toggleMute();
  hudEls.muteBtn.textContent = muted ? 'M 靜音中' : 'M 音效開';
  hudEls.muteBtn.setAttribute('aria-pressed', String(muted));
}

function mapKeyToInput(key, pressed) {
  const lower = key.toLowerCase();
  if (lower === 'w' || key === 'ArrowUp') {
    inputState.pitchUp = pressed;
    return true;
  }
  if (lower === 's' || key === 'ArrowDown') {
    inputState.pitchDown = pressed;
    return true;
  }
  if (lower === 'd' || key === 'ArrowRight' || key === 'Shift') {
    inputState.boost = pressed;
    return true;
  }
  if (lower === 'a' || key === 'ArrowLeft') {
    inputState.brake = pressed;
    return true;
  }
  return false;
}

window.addEventListener('keydown', (e) => {
  audio.unlock();
  if (mapKeyToInput(e.key, true)) {
    if (e.key.startsWith('Arrow')) {
      e.preventDefault();
    }
    return;
  }
  if (e.repeat) return;

  const lower = e.key.toLowerCase();
  if (lower === 't') {
    handleCycleTheme();
  } else if (lower === 'r') {
    restartGame();
  } else if (lower === 'm') {
    handleToggleMute();
  }
});

window.addEventListener('keyup', (e) => {
  mapKeyToInput(e.key, false);
});

window.addEventListener('blur', () => {
  inputState.pitchUp = false;
  inputState.pitchDown = false;
  inputState.boost = false;
  inputState.brake = false;
});

hudEls.themeBtn.addEventListener('click', () => {
  audio.unlock();
  handleCycleTheme();
});

hudEls.muteBtn.addEventListener('click', () => {
  handleToggleMute();
});

hudEls.restartBtn.addEventListener('click', () => {
  audio.unlock();
  restartGame();
});

hudEls.overlayRestartBtn.addEventListener('click', () => {
  audio.unlock();
  restartGame();
});

// Touch / pointer control buttons
for (const btn of document.querySelectorAll('[data-control]')) {
  const action = btn.getAttribute('data-control');
  const setFlag = (active) => {
    if (action && action in inputState) {
      inputState[action] = active;
      btn.classList.toggle('is-active', active);
    }
  };
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    audio.unlock();
    setFlag(true);
  });
  btn.addEventListener('pointerup', () => setFlag(false));
  btn.addEventListener('pointercancel', () => setFlag(false));
  btn.addEventListener('pointerleave', () => setFlag(false));
}

window.addEventListener('resize', syncCanvasSize);
syncCanvasSize();
updateHud();

let lastTimeMs = performance.now();

function frame(nowMs) {
  const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastTimeMs) / 1000));
  lastTimeMs = nowMs;
  const timeSec = nowMs / 1000;

  syncCanvasSize();
  updateWorld(worldState, dt);
  updatePlayer(playerState, inputState, dt, viewport);
  updateGameplay(gameplayState, playerState, dt, audio);

  const theme = getSkyTheme(worldState.themeIndex);
  renderWorld(ctx, worldState, playerState.camera, viewport, timeSec);
  renderCrystals(ctx, gameplayState, playerState.camera, theme, timeSec);
  renderPlayer(ctx, playerState, playerState.camera, theme);
  updateHud();

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
