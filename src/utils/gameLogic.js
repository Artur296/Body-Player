export const DIFFICULTY = {
  easy: { speed: 3, spawnRate: 1800, lives: 5, label: "Հեշտ" },
  normal: { speed: 5, spawnRate: 1200, lives: 3, label: "Սովորական" },
  hard: { speed: 8, spawnRate: 700, lives: 2, label: "Դժվար" },
};

export const GAME_STATES = {
  IDLE: "idle",
  CALIBRATE: "calibrate",
  PLAYING: "playing",
  PAUSED: "paused",
  GAMEOVER: "gameover",
};

export const WORLD = { W: 600, H: 400 };

export const PLAYER = {
  W: 36,
  H: 52,
  GROUND_Y: WORLD.H - 80,
  SPEED: 7,
  JUMP_VY: -16,
  GRAVITY: 0.7,
};

export function createGameState(difficulty = "normal") {
  return {
    status: GAME_STATES.IDLE,
    difficulty,
    score: 0,
    lives: DIFFICULTY[difficulty].lives,
    elapsed: 0,
    gestureCounts: {
      lean_left: 0,
      lean_right: 0,
      right_hand_up: 0,
      left_hand_up: 0,
      both_hands_up: 0,
      squat: 0,
    },
    player: {
      x: WORLD.W / 2 - PLAYER.W / 2,
      y: PLAYER.GROUND_Y,
      vy: 0,
      isJumping: false,
      isShielded: false,
      isDucking: false,
      invincible: 0,
    },
    obstacles: [],
    particles: [],
    lastSpawnTime: 0,
    spawnInterval: DIFFICULTY[difficulty].spawnRate,
    obstacleSpeed: DIFFICULTY[difficulty].speed,
  };
}

function createObstacle(speed) {
  const types = ["low", "high", "wide"];
  const type = types[Math.floor(Math.random() * types.length)];

  const configs = {
    low: { w: 28, h: 42, y: PLAYER.GROUND_Y + PLAYER.H - 42, color: "#ef4444" },
    high: {
      w: 24,
      h: 60,
      y: PLAYER.GROUND_Y + PLAYER.H - 60,
      color: "#f97316",
    },
    wide: {
      w: 60,
      h: 28,
      y: PLAYER.GROUND_Y + PLAYER.H - 28,
      color: "#a855f7",
    },
  };

  const cfg = configs[type];
  return {
    id: Math.random(),
    x: WORLD.W + 20,
    y: cfg.y,
    w: cfg.w,
    h: cfg.h,
    color: cfg.color,
    type,
    speed,
  };
}

function createParticle(x, y, color) {
  return {
    id: Math.random(),
    x,
    y,
    vx: (Math.random() - 0.5) * 6,
    vy: (Math.random() - 2) * 4,
    life: 1,
    color,
    size: 4 + Math.random() * 4,
  };
}

function rectCollide(a, b) {
  return (
    a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
  );
}

export function tickGame(state, input, dt) {
  if (state.status !== GAME_STATES.PLAYING) return state;

  const next = deepClone(state);
  const p = next.player;
  const dtSec = dt / 1000;

  next.elapsed += dtSec;
  next.score = Math.floor(next.elapsed * 10);

  next.obstacleSpeed =
    DIFFICULTY[state.difficulty].speed + Math.floor(next.elapsed / 15) * 0.5;

  if (input.left) p.x -= PLAYER.SPEED;
  if (input.right) p.x += PLAYER.SPEED;
  p.x = Math.max(0, Math.min(WORLD.W - PLAYER.W, p.x));

  if (input.jump && !p.isJumping) {
    p.vy = PLAYER.JUMP_VY;
    p.isJumping = true;
  }

  p.vy += PLAYER.GRAVITY;
  p.y += p.vy;
  if (p.y >= PLAYER.GROUND_Y) {
    p.y = PLAYER.GROUND_Y;
    p.vy = 0;
    p.isJumping = false;
  }

  p.isDucking = input.duck && !p.isJumping;
  p.isShielded = input.shield;

  if (p.invincible > 0) p.invincible--;

  const now = Date.now();
  if (now - next.lastSpawnTime > next.spawnInterval) {
    next.obstacles.push(createObstacle(next.obstacleSpeed));
    next.lastSpawnTime = now;

    next.spawnInterval =
      DIFFICULTY[state.difficulty].spawnRate * (0.8 + Math.random() * 0.4);
  }

  next.obstacles = next.obstacles
    .map((obs) => ({ ...obs, x: obs.x - obs.speed }))
    .filter((obs) => obs.x + obs.w > -10);

  const playerRect = {
    x: p.x + 4,
    y: p.y + (p.isDucking ? PLAYER.H / 2 : 0),
    w: PLAYER.W - 8,
    h: p.isDucking ? PLAYER.H / 2 : PLAYER.H,
  };

  for (const obs of next.obstacles) {
    if (p.invincible > 0) break;
    if (rectCollide(playerRect, obs)) {
      if (p.isShielded) {
        p.invincible = 90;

        for (let i = 0; i < 8; i++) {
          next.particles.push(
            createParticle(obs.x + obs.w / 2, obs.y, "#6366f1"),
          );
        }
        next.obstacles = next.obstacles.filter((o) => o.id !== obs.id);
      } else {
        next.lives -= 1;
        p.invincible = 120;
        for (let i = 0; i < 12; i++) {
          next.particles.push(
            createParticle(p.x + PLAYER.W / 2, p.y, "#ef4444"),
          );
        }
        if (next.lives <= 0) {
          next.status = GAME_STATES.GAMEOVER;
        }
      }
    }
  }

  next.particles = next.particles
    .map((pt) => ({
      ...pt,
      x: pt.x + pt.vx,
      y: pt.y + pt.vy,
      vy: pt.vy + 0.2,
      life: pt.life - 0.04,
    }))
    .filter((pt) => pt.life > 0);

  if (input.rawGesture && input.rawGesture !== "none") {
    if (next.gestureCounts[input.rawGesture] !== undefined) {
      next.gestureCounts[input.rawGesture] += 1;
    }
  }

  return next;
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}
