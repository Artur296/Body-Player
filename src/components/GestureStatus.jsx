import {
  GESTURE_LABELS,
  GESTURE_COLORS,
  GESTURE_ICONS,
} from "../utils/gestureLogic";
import { STATUS_LABELS, POSE_STATUS } from "../hooks/usePoseDetection";

const STATUS_COLORS = {
  [POSE_STATUS.IDLE]: "#6b7280",
  [POSE_STATUS.LOADING]: "#eab308",
  [POSE_STATUS.READY]: "#22c55e",
  [POSE_STATUS.ACTIVE]: "#6366f1",
  [POSE_STATUS.NO_PERSON]: "#f97316",
  [POSE_STATUS.ERROR]: "#ef4444",
  [POSE_STATUS.UNSUPPORTED]: "#ef4444",
};

export default function GestureStatus({
  status,
  gesture,
  confidence,
  fps,
  compact = false,
}) {
  const color = STATUS_COLORS[status] || "#6b7280";
  const gestureColor = GESTURE_COLORS[gesture] || "#6b7280";

  if (compact) {
    return (
      <div
        style={{
          display: "flex",
          gap: "8px",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: "rgba(0,0,0,0.5)",
            padding: "4px 10px",
            borderRadius: 20,
            border: `1px solid ${color}40`,
            fontSize: "0.75rem",
            color,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: color,
              boxShadow: `0 0 6px ${color}`,
              animation:
                status === POSE_STATUS.ACTIVE || status === POSE_STATUS.READY
                  ? "pulse-dot 2s infinite"
                  : "none",
            }}
          />
          {STATUS_LABELS[status]}
        </div>

        {gesture && gesture !== "none" && (
          <div
            style={{
              background: `${gestureColor}20`,
              padding: "4px 10px",
              borderRadius: 20,
              border: `1px solid ${gestureColor}50`,
              fontSize: "0.75rem",
              color: gestureColor,
              fontWeight: 600,
            }}
          >
            {GESTURE_ICONS[gesture]} {GESTURE_LABELS[gesture]}
          </div>
        )}

        {fps > 0 && (
          <div
            style={{
              background: "rgba(0,0,0,0.5)",
              padding: "4px 10px",
              borderRadius: 20,
              fontSize: "0.7rem",
              color: "#6b7280",
            }}
          >
            {fps} FPS
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      style={{
        background: "rgba(10,10,15,0.9)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 16,
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <h3
        style={{
          fontSize: "0.8rem",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: "#6b7280",
          margin: 0,
        }}
      >
        Սկանավորման համակարգ
      </h3>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 8px ${color}`,
            flexShrink: 0,
          }}
        />
        <span style={{ color: "#e2e8f0", fontSize: "0.9rem" }}>
          {STATUS_LABELS[status]}
        </span>
      </div>

      <div>
        <div
          style={{ fontSize: "0.75rem", color: "#6b7280", marginBottom: "6px" }}
        >
          Ջեստ:
        </div>
        <div
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            color: gestureColor,
            minHeight: "1.5em",
            textShadow:
              gesture !== "none" ? `0 0 12px ${gestureColor}60` : "none",
            transition: "color 0.2s",
          }}
        >
          {gesture && gesture !== "none"
            ? GESTURE_LABELS[gesture]
            : "— ժեստ չկա —"}
        </div>
      </div>

      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "6px",
          }}
        >
          <span style={{ fontSize: "0.75rem", color: "#6b7280" }}>
            Վստահություն
          </span>
          <span
            style={{
              fontSize: "0.75rem",
              color: gestureColor,
              fontWeight: 600,
            }}
          >
            {confidence}%
          </span>
        </div>
        <div
          style={{
            height: 4,
            background: "rgba(255,255,255,0.08)",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${confidence}%`,
              background: `linear-gradient(90deg, ${gestureColor}, ${gestureColor}aa)`,
              borderRadius: 2,
              transition: "width 0.2s",
            }}
          />
        </div>
      </div>

      {fps > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "0.75rem", color: "#6b7280" }}>FPS</span>
          <span
            style={{
              fontSize: "0.8rem",
              fontWeight: 700,
              color: fps >= 25 ? "#22c55e" : fps >= 15 ? "#eab308" : "#ef4444",
            }}
          >
            {fps}
          </span>
        </div>
      )}
    </div>
  );
}
