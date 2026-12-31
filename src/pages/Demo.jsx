import { useState, useCallback, useRef } from "react";
import Layout from "../components/Layout";
import CameraView from "../components/CameraView";
import { GESTURE_LABELS, GESTURE_COLORS } from "../utils/gestureLogic";
import { Info } from "lucide-react";

const GESTURE_GUIDE = [
  {
    gesture: "lean_left",
    icon: "←",
    label: "Ձախ",
    desc: "Շարժվեք ամբողջ մարմինով ձախ",
  },
  {
    gesture: "lean_right",
    icon: "→",
    label: "Աջ",
    desc: "Շարժվեք ամբողջ մարմինով աջ",
  },
  {
    gesture: "right_hand_up",
    icon: "✋",
    label: "Աջ ձեռքը բարձր",
    desc: "Բարձրացրեք աջ ձեռքը",
  },
  {
    gesture: "left_hand_up",
    icon: "🤚",
    label: "Ձախ ձեռքը բարձր",
    desc: "Բարձրացրեք ձախ ձեռքը",
  },
  {
    gesture: "squat",
    icon: "⬇️",
    label: "Ցած",
    desc: "Թեթեւորեն ծալեք ծնկները",
  },
  {
    gesture: "both_hands_up",
    icon: "🙌",
    label: "Երկու ձեռք վեր",
    desc: "Բարձրացրեք երկու ձեռքերը վեր",
  },
];

export default function Demo() {
  const [currentGesture, setCurrentGesture] = useState("none");
  const [confidence, setConfidence] = useState(0);
  const [gestureHistory, setGestureHistory] = useState([]);

  const lastHistoryGestureRef = useRef(null);

  const handleGestureChange = useCallback((gesture, conf) => {
    setCurrentGesture(gesture);
    setConfidence(conf);
    if (gesture !== "none" && gesture !== lastHistoryGestureRef.current) {
      lastHistoryGestureRef.current = gesture;
      setGestureHistory((prev) => [
        {
          gesture,
          time: new Date().toLocaleTimeString("ru-RU", {
            hour12: false,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
        },
        ...prev.slice(0, 9),
      ]);
    }
  }, []);

  const gestureColor = GESTURE_COLORS[currentGesture] || "#6b7280";

  return (
    <Layout>
      <div style={{ padding: "40px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: "40px" }}>
          <div
            style={{
              fontSize: "0.8rem",
              color: "#6366f1",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "8px",
            }}
          >
            Ցուցադրում
          </div>
          <h1
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              fontWeight: 800,
              color: "#e2e8f0",
              marginBottom: "8px",
            }}
          >
            Մարմնի ճանաչում
          </h1>
          <p style={{ color: "#6b7280", fontSize: "1rem" }}>
            Կանգնեք 1.5–2 մետր հեռավորության վրա, որպեսզի համակարգը
            ամբողջությամբ տեսնի ձեզ
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "24px",
            alignItems: "start",
          }}
        >
          <div>
            <CameraView
              onGestureChange={handleGestureChange}
              showSkeleton
              compact={false}
            />
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <div className="glass-card" style={{ padding: "24px" }}>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: "12px",
                }}
              >
                Ընդունած ժեստը
              </div>
              <div
                style={{
                  fontSize: "3rem",
                  textAlign: "center",
                  padding: "20px",
                  background: `${gestureColor}10`,
                  borderRadius: 12,
                  border: `1px solid ${gestureColor}30`,
                  marginBottom: "12px",
                  transition: "all 0.2s",
                }}
              >
                {currentGesture === "none"
                  ? "○"
                  : GESTURE_GUIDE.find((g) => g.gesture === currentGesture)
                      ?.icon || "?"}
              </div>
              <div
                style={{
                  fontWeight: 700,
                  color: gestureColor,
                  fontSize: "1.1rem",
                  textAlign: "center",
                  marginBottom: "12px",
                  transition: "color 0.2s",
                }}
              >
                {GESTURE_LABELS[currentGesture] || "— ժեստ չկա —"}
              </div>
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "6px",
                    fontSize: "0.75rem",
                  }}
                >
                  <span style={{ color: "#6b7280" }}>Уверенность</span>
                  <span style={{ color: gestureColor, fontWeight: 600 }}>
                    {confidence}%
                  </span>
                </div>
                <div
                  style={{
                    height: 6,
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${confidence}%`,
                      background: `linear-gradient(90deg, ${gestureColor}, ${gestureColor}88)`,
                      borderRadius: 3,
                      transition: "width 0.15s",
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: "20px" }}>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: "12px",
                }}
              >
                Ժեստերի պատմություն
              </div>
              {gestureHistory.length === 0 ? (
                <div
                  style={{
                    color: "#374151",
                    fontSize: "0.875rem",
                    textAlign: "center",
                    padding: "16px",
                  }}
                >
                  Կատարեք ժեստը տեսախցիկի առաջ
                </div>
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  {gestureHistory.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "6px 10px",
                        borderRadius: 8,
                        background:
                          i === 0
                            ? `${GESTURE_COLORS[item.gesture]}15`
                            : "rgba(255,255,255,0.02)",
                        border: `1px solid ${i === 0 ? GESTURE_COLORS[item.gesture] + "30" : "transparent"}`,
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.8rem",
                          color:
                            i === 0 ? GESTURE_COLORS[item.gesture] : "#6b7280",
                        }}
                      >
                        {GESTURE_LABELS[item.gesture]}
                      </span>
                      <span style={{ fontSize: "0.7rem", color: "#374151" }}>
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="glass-card" style={{ padding: "20px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "14px",
                }}
              >
                <Info size={14} color="#6366f1" />
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "#6b7280",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  Աջակցվող ժեստեր
                </span>
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {GESTURE_GUIDE.map(({ gesture, icon, label, desc }) => (
                  <div
                    key={gesture}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "8px 10px",
                      borderRadius: 8,
                      background:
                        currentGesture === gesture
                          ? `${GESTURE_COLORS[gesture]}15`
                          : "transparent",
                      border: `1px solid ${currentGesture === gesture ? GESTURE_COLORS[gesture] + "40" : "transparent"}`,
                      transition: "all 0.2s",
                    }}
                  >
                    <span style={{ fontSize: "1.2rem", flexShrink: 0 }}>
                      {icon}
                    </span>
                    <div>
                      <div
                        style={{
                          fontSize: "0.8rem",
                          fontWeight: 600,
                          color:
                            currentGesture === gesture
                              ? GESTURE_COLORS[gesture]
                              : "#e2e8f0",
                        }}
                      >
                        {label}
                      </div>
                      <div style={{ fontSize: "0.72rem", color: "#6b7280" }}>
                        {desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
