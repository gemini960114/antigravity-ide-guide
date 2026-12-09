import {
  LANDING_PAD,
  WORLD_CONFIG,
  getTerrainHeight,
  isOnLandingPad,
} from './terrain_math.js';

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Creates the initial glider player state above the launch cliff.
 */
export function createPlayerState() {
  const startX = WORLD_CONFIG.launchX;
  const startY = getTerrainHeight(startX) - WORLD_CONFIG.launchClearance;

  return {
    x: startX,
    y: startY,
    vx: 215,
    vy: 6,
    speed: 215,
    angle: 0.03,
    minSpeed: 120,
    maxSpeed: 420,
    boosting: false,
    braking: false,
    status: 'flying', // 'flying' | 'landed' | 'crashed'
    crashReason: '',
    camera: { x: 0, y: 0 },
    trail: [],
  };
}

/**
 * Updates glider aerodynamics, terrain collision/landing detection, and smooth camera tracking.
 */
export function updatePlayer(player, input, dt, viewport) {
  if (player.status !== 'flying') {
    // Still settle camera smoothly when landed/crashed
    updateCamera(player, dt, viewport);
    return;
  }

  const pitchInput = (input.pitchDown ? 1 : 0) - (input.pitchUp ? 1 : 0);
  const targetPitchRate = pitchInput * 1.45;
  player.angle = clamp(player.angle + targetPitchRate * dt, -0.68, 0.72);

  // Subtle self-stabilizing level tendency when no vertical input is pressed
  if (pitchInput === 0) {
    player.angle *= Math.exp(-0.55 * dt);
  }

  player.boosting = Boolean(input.boost);
  player.braking = Boolean(input.brake);

  // Dive exchanges altitude for airspeed; climb trades airspeed for altitude
  const gravityAccel = Math.sin(player.angle) * 165;
  const thrustAccel = player.boosting ? 150 : 0;
  const brakeDecel = player.braking ? -175 : 0;
  const airDrag = -0.14 * (player.speed - 205);

  player.speed = clamp(
    player.speed + (gravityAccel + thrustAccel + brakeDecel + airDrag) * dt,
    player.minSpeed,
    player.maxSpeed
  );

  // Lift keeps gliding graceful; gentle sink pulls downward when slow
  const liftFactor = clamp(player.speed / 220, 0.45, 1.35);
  const sinkRate = 34 - liftFactor * 16;

  player.vx = Math.cos(player.angle) * player.speed;
  player.vy = Math.sin(player.angle) * player.speed + sinkRate;

  player.x = clamp(player.x + player.vx * dt, 40, WORLD_CONFIG.worldWidth - 40);
  player.y += player.vy * dt;

  // Soft upper sky boundary
  if (player.y < 32) {
    player.y = 32;
    if (player.vy < 0) player.vy = 0;
    if (player.angle < 0) player.angle *= 0.7;
  }

  // Record contrail points
  player.trail.push({ x: player.x - Math.cos(player.angle) * 18, y: player.y - Math.sin(player.angle) * 18, alpha: 0.75 });
  if (player.trail.length > 36) {
    player.trail.shift();
  }
  for (const pt of player.trail) {
    pt.alpha = Math.max(0, pt.alpha - dt * 1.1);
  }

  // Check terrain / landing pad contact
  const groundY = getTerrainHeight(player.x);
  const hullOffset = 12;
  if (player.y + hullOffset >= groundY) {
    player.y = groundY - hullOffset;
    const onPad = isOnLandingPad(player.x);
    const gentleVertical = player.vy <= 145;
    const levelPitch = Math.abs(player.angle) <= 0.44;
    const safeSpeed = player.speed <= 325;

    if (onPad && gentleVertical && levelPitch && safeSpeed) {
      player.status = 'landed';
      player.vx = 0;
      player.vy = 0;
      player.speed = 0;
      player.angle = 0;
      player.crashReason = '';
    } else {
      player.status = 'crashed';
      player.vx = 0;
      player.vy = 0;
      player.speed = 0;
      if (!onPad) {
        player.crashReason = '偏離安全降落跑道';
      } else if (!gentleVertical) {
        player.crashReason = '垂直下降速度過快';
      } else if (!safeSpeed) {
        player.crashReason = '降落空速過快（建議按 A / ← 減速）';
      } else {
        player.crashReason = '機身仰俯角過大';
      }
    }
  } else if (player.x >= LANDING_PAD.endX + 160 && player.status === 'flying') {
    // Passed beyond the end of the runway without landing
    player.x = clamp(player.x, 40, WORLD_CONFIG.worldWidth - 40);
  }

  updateCamera(player, dt, viewport);
}

function updateCamera(player, dt, viewport) {
  const maxCamX = Math.max(0, WORLD_CONFIG.worldWidth - viewport.width);
  const maxCamY = Math.max(0, WORLD_CONFIG.worldHeight - viewport.height);

  const targetX = clamp(player.x - viewport.width * 0.28, 0, maxCamX);
  const targetY = clamp(player.y - viewport.height * 0.44, 0, maxCamY);

  const follow = 1 - Math.exp(-6.5 * dt);
  player.camera.x += (targetX - player.camera.x) * follow;
  player.camera.y += (targetY - player.camera.y) * follow;
}

/**
 * Renders the glider contrail and stylized aircraft silhouette.
 */
export function renderPlayer(ctx, player, camera, theme) {
  // Contrail
  if (player.trail.length > 1) {
    ctx.save();
    for (let i = 1; i < player.trail.length; i += 1) {
      const prev = player.trail[i - 1];
      const curr = player.trail[i];
      ctx.strokeStyle = `rgba(255, 255, 255, ${(curr.alpha * 0.48).toFixed(2)})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(prev.x - camera.x, prev.y - camera.y);
      ctx.lineTo(curr.x - camera.x, curr.y - camera.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  const sx = player.x - camera.x;
  const sy = player.y - camera.y;

  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(player.angle);

  // Boost wind streak
  if (player.boosting && player.status === 'flying') {
    ctx.fillStyle = 'rgba(251, 191, 36, 0.85)';
    ctx.beginPath();
    ctx.moveTo(-20, -2);
    ctx.lineTo(-42, 0);
    ctx.lineTo(-20, 4);
    ctx.closePath();
    ctx.fill();
  }

  // Airbrake indicator flap
  if (player.braking && player.status === 'flying') {
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-12, -5);
    ctx.lineTo(-19, -13);
    ctx.stroke();
  }

  // Upper swept wing
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(24, 1);
  ctx.lineTo(-14, -10);
  ctx.lineTo(-20, -3);
  ctx.lineTo(8, 3);
  ctx.closePath();
  ctx.fill();

  // Lower fuselage
  ctx.fillStyle = player.status === 'crashed' ? '#fca5a5' : theme.textAccent;
  ctx.beginPath();
  ctx.moveTo(26, 2);
  ctx.lineTo(-18, 6);
  ctx.lineTo(-22, 1);
  ctx.lineTo(6, -1);
  ctx.closePath();
  ctx.fill();

  // Tail fin
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.moveTo(-15, 1);
  ctx.lineTo(-23, -9);
  ctx.lineTo(-22, 2);
  ctx.closePath();
  ctx.fill();

  // Canopy accent
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.ellipse(9, -1, 6, 2.6, 0.12, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
