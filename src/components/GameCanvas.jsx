import { useEffect, useRef, useCallback, useState } from "react";
import {
  createGameState,
  tickGame,
  GAME_STATES,
  WORLD,
  PLAYER,
  DIFFICULTY,
} from "../utils/gameLogic";
import { GESTURES } from "../utils/gestureLogic";

const COLORS = {
  bg: "#0d0d1a",
  ground: "#1e1e3f",
  player: "#6366f1",
  playerShield: "#22c55e",
  playerDuck: "#8b5cf6",
  playerHurt: "#ef4444",
  scoreText: "#e2e8f0",
};

const SCALE = 1.5;
const CW = WORLD.W * SCALE;
const CH = WORLD.H * SCALE;

function drawGame(ctx, state) {
  const s = SCALE;
  ctx.clearRect(0, 0, CW, CH);

  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, CW, CH);

  ctx.strokeStyle = "rgba(99,102,241,0.04)";
  ctx.lineWidth = 1;
  for (let x = 0; x < CW; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CH);
    ctx.stroke();
  }
  for (let y = 0; y < CH; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CW, y);
    ctx.stroke();
  }

  const groundY = (PLAYER.GROUND_Y + PLAYER.H) * s;
  ctx.fillStyle = COLORS.ground;
  ctx.fillRect(0, groundY, CW, CH - groundY);

  const gradient = ctx.createLinearGradient(0, groundY, CW, groundY);
  gradient.addColorStop(0, "transparent");
  gradient.addColorStop(0.3, "#6366f1");
  gradient.addColorStop(0.7, "#8b5cf6");
  gradient.addColorStop(1, "transparent");
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.lineTo(CW, groundY);
  ctx.stroke();

  for (const obs of state.obstacles) {
    const px = obs.x * s,
      py = obs.y * s,
      pw = obs.w * s,
      ph = obs.h * s;
    ctx.shadowColor = obs.color;
    ctx.shadowBlur = 12;
    ctx.fillStyle = obs.color;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 4);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    ctx.fillRect(px + 2, py + 2, pw - 4, 4);
  }
  ctx.shadowBlur = 0;

  for (const pt of state.particles) {
    ctx.globalAlpha = pt.life;
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x * s, pt.y * s, pt.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const p = state.player;
  const px = p.x * s;
  const isDucking = p.isDucking;
  const pw = PLAYER.W * s;
  const ph = (isDucking ? PLAYER.H / 2 : PLAYER.H) * s;
  const drawY = isDucking ? (p.y + PLAYER.H / 2) * s : p.y * s;

  const blinkVisible = !(
    p.invincible > 0 && Math.floor(p.invincible / 6) % 2 === 0
  );

  if (blinkVisible) {
    let playerColor = COLORS.player;
    if (p.isShielded) playerColor = COLORS.playerShield;
    if (isDucking) playerColor = COLORS.playerDuck;
    if (p.invincible > 0) playerColor = COLORS.playerHurt;

    ctx.shadowColor = playerColor;
    ctx.shadowBlur = 16;
    ctx.fillStyle = playerColor;
    ctx.beginPath();
    ctx.roundRect(px, drawY, pw, ph, 8);
    ctx.fill();
    ctx.shadowBlur = 0;

    const eyeY = drawY + ph * 0.25;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(px + pw * 0.3, eyeY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px + pw * 0.7, eyeY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0a0a0f";
    ctx.beginPath();
    ctx.arc(px + pw * 0.3 + 1, eyeY, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px + pw * 0.7 + 1, eyeY, 2, 0, Math.PI * 2);
    ctx.fill();

    if (p.isShielded) {
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 3;
      ctx.shadowColor = "#22c55e";
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.ellipse(
        px + pw / 2,
        drawY + ph / 2,
        pw / 2 + 10,
        ph / 2 + 10,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }
}

function drawHUD(ctx, state) {
  const s = SCALE;
  ctx.font = `bold ${18 * s}px Inter, sans-serif`;
  ctx.fillStyle = COLORS.scoreText;
  ctx.textAlign = "left";
  ctx.fillText(`Միավորներ: ${state.score}`, 16 * s, 32 * s);

  const maxLives = DIFFICULTY[state.difficulty]?.lives || 3;
  let heartsStr = "";
  for (let i = 0; i < maxLives; i++) {
    heartsStr += i < state.lives ? "❤️" : "🖤";
  }
  ctx.fillText(heartsStr, (WORLD.W - 16) * s, 32 * s);

  ctx.textAlign = "center";
  ctx.font = `${13 * s}px Inter, sans-serif`;
  ctx.fillStyle = "#6b7280";
  ctx.fillText(`${Math.floor(state.elapsed)}վրկ`, (WORLD.W / 2) * s, 28 * s);
}

function drawScreen(ctx, title, subtitle, btnText, color = "#6366f1") {
  const s = SCALE;
  ctx.fillStyle = "rgba(10,10,15,0.85)";
  ctx.fillRect(0, 0, CW, CH);

  ctx.textAlign = "center";
  ctx.font = `bold ${28 * s}px Inter, sans-serif`;
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 24;
  ctx.fillText(title, CW / 2, CH / 2 - 48 * s);
  ctx.shadowBlur = 0;

  if (subtitle) {
    ctx.font = `${14 * s}px Inter, sans-serif`;
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(subtitle, CW / 2, CH / 2 - 16 * s);
  }

  const bw = 180 * s,
    bh = 44 * s;
  const bx = CW / 2 - bw / 2,
    by = CH / 2 + 20 * s;
  const grad = ctx.createLinearGradient(bx, by, bx + bw, by);
  grad.addColorStop(0, "#6366f1");
  grad.addColorStop(1, "#8b5cf6");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 10 * s);
  ctx.fill();
  ctx.font = `bold ${14 * s}px Inter, sans-serif`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(btnText, CW / 2, by + bh / 2 + 5 * s);
}

export default function GameCanvas({
  gesture = GESTURES.NONE,
  difficulty = "normal",
  onGameOver,
}) {
  const canvasRef = useRef(null);
  const stateRef = useRef(createGameState(difficulty));
  const lastTickRef = useRef(null);
  const rafRef = useRef(null);
  const keysRef = useRef({
    left: false,
    right: false,
    jump: false,
    shield: false,
    duck: false,
  });
  const prevGestureRef = useRef(GESTURES.NONE);
  const onGameOverRef = useRef(onGameOver);

  const gestureRef = useRef(gesture);

  gestureRef.current = gesture;
  onGameOverRef.current = onGameOver;

  const [uiState, setUiState] = useState(GAME_STATES.IDLE);

  useEffect(() => {
    const onDown = (e) => {
      if (e.key === "ArrowLeft") {
        keysRef.current.left = true;
        e.preventDefault();
      }
      if (e.key === "ArrowRight") {
        keysRef.current.right = true;
        e.preventDefault();
      }
      if (e.key === " ") {
        keysRef.current.jump = true;
        e.preventDefault();
      }
      if (e.key === "Shift") {
        keysRef.current.shield = true;
      }
      if (e.key === "ArrowDown") {
        keysRef.current.duck = true;
        e.preventDefault();
      }
      if (e.key === "Escape") {
        const st = stateRef.current;
        if (st.status === GAME_STATES.PLAYING) {
          stateRef.current = { ...st, status: GAME_STATES.PAUSED };
          setUiState(GAME_STATES.PAUSED);
        } else if (st.status === GAME_STATES.PAUSED) {
          stateRef.current = { ...st, status: GAME_STATES.PLAYING };
          setUiState(GAME_STATES.PLAYING);
        }
      }
    };
    const onUp = (e) => {
      if (e.key === "ArrowLeft") keysRef.current.left = false;
      if (e.key === "ArrowRight") keysRef.current.right = false;
      if (e.key === " ") keysRef.current.jump = false;
      if (e.key === "Shift") keysRef.current.shield = false;
      if (e.key === "ArrowDown") keysRef.current.duck = false;
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const getInput = () => {
      const g = gestureRef.current;
      const gk = keysRef.current;
      return {
        left: g === GESTURES.LEFT || gk.left,
        right: g === GESTURES.RIGHT || gk.right,
        jump: g === GESTURES.RIGHT_HAND_UP || gk.jump,
        shield: g === GESTURES.LEFT_HAND_UP || gk.shield,
        duck: g === GESTURES.SQUAT || gk.duck,
        pause: g === GESTURES.BOTH_HANDS_UP,
        rawGesture: g,
      };
    };

    const loop = (timestamp) => {
      const st = stateRef.current;
      const dt = lastTickRef.current
        ? Math.min(timestamp - lastTickRef.current, 50)
        : 16;
      lastTickRef.current = timestamp;

      if (st.status === GAME_STATES.PLAYING) {
        const input = getInput();
        const g = gestureRef.current;

        if (input.pause && prevGestureRef.current !== GESTURES.BOTH_HANDS_UP) {
          stateRef.current = { ...st, status: GAME_STATES.PAUSED };
          setUiState(GAME_STATES.PAUSED);
        } else {
          const next = tickGame(st, input, dt);
          stateRef.current = next;
          if (next.status === GAME_STATES.GAMEOVER) {
            setUiState(GAME_STATES.GAMEOVER);
            if (onGameOverRef.current) onGameOverRef.current(next);
          }
        }
        prevGestureRef.current = g;
      }

      const cur = stateRef.current;
      drawGame(ctx, cur);

      if (
        cur.status === GAME_STATES.PLAYING ||
        cur.status === GAME_STATES.PAUSED
      ) {
        drawHUD(ctx, cur);
      }
      if (cur.status === GAME_STATES.PAUSED) {
        drawScreen(
          ctx,
          "⏸ ՊԱՈՒԶԱ",
          "Բարձրացրեք երկու ձեռքերը շարունակելու համար",
          "Շարունակել",
          "#eab308",
        );
      }
      if (cur.status === GAME_STATES.IDLE) {
        const diff = stateRef.current.difficulty;
        drawScreen(
          ctx,
          "BodyPlay Vision",
          `Դժվարություն: ${DIFFICULTY[diff]?.label}  |  Սեղմեք սկսելու համար`,
          "Սկսել խաղը",
        );
      }
      if (cur.status === GAME_STATES.GAMEOVER) {
        drawScreen(
          ctx,
          "ՊԱՐՏՈՒԹՅՈՒՆ",
          `Միավորներ: ${cur.score}  |  Ժամանակ: ${Math.floor(cur.elapsed)}վ`,
          "Փորձել կրկին",
          "#ef4444",
        );
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (stateRef.current.status === GAME_STATES.IDLE) {
      stateRef.current = createGameState(difficulty);
    }
  }, [difficulty]);

  const handleClick = useCallback(() => {
    const st = stateRef.current;
    if (st.status === GAME_STATES.IDLE || st.status === GAME_STATES.GAMEOVER) {
      stateRef.current = createGameState(difficulty);
      stateRef.current.status = GAME_STATES.PLAYING;
      lastTickRef.current = null;
      setUiState(GAME_STATES.PLAYING);
    } else if (st.status === GAME_STATES.PAUSED) {
      stateRef.current = { ...st, status: GAME_STATES.PLAYING };
      setUiState(GAME_STATES.PLAYING);
    }
  }, [difficulty]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <canvas
        ref={canvasRef}
        width={CW}
        height={CH}
        onClick={handleClick}
        style={{
          borderRadius: 16,
          border: "1px solid rgba(99,102,241,0.2)",
          cursor: "pointer",
          maxWidth: "100%",
          display: "block",
          boxShadow: "0 0 40px rgba(99,102,241,0.1)",
        }}
      />
      <div
        style={{ fontSize: "0.75rem", color: "#4b5563", textAlign: "center" }}
      >
        ⌨️ ← → — շարժում &nbsp;|&nbsp; Space — ցատկ &nbsp;|&nbsp; Shift — վահան
        &nbsp;|&nbsp; ↓ — խուսափում &nbsp;|&nbsp; Esc — դադարեցնել
      </div>
    </div>
  );
}
