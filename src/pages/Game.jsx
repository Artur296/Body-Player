import { useState, useRef, useCallback, useEffect } from "react";
import Layout from "../components/Layout";
import GameCanvas from "../components/GameCanvas";
import CameraView from "../components/CameraView";
import { useGameStats } from "../hooks/useGameStats";
import { GESTURE_LABELS, GESTURE_COLORS } from "../utils/gestureLogic";
import { DIFFICULTY } from "../utils/gameLogic";
import { Settings, Info } from "lucide-react";

const DIFFICULTY_COLORS = {
  easy: "#22c55e",
  normal: "#6366f1",
  hard: "#ef4444",
};

export default function Game() {
  const [difficulty, setDifficulty] = useState("normal");
  const [useCamera, setUseCamera] = useState(true);
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [phase, setPhase] = useState("setup");
  const [currentGesture, setCurrentGesture] = useState("none");
  const [gestureConfidence, setGestureConfidence] = useState(0);

  const { saveResult } = useGameStats();

  const handleGestureChange = useCallback((gesture, confidence) => {
    setCurrentGesture(gesture);
    setGestureConfidence(confidence);
  }, []);

  const handleGameOver = useCallback(
    (finalState) => {
      saveResult({
        score: finalState.score,
        duration: Math.floor(finalState.elapsed),
        gestureCounts: finalState.gestureCounts,
        difficulty: finalState.difficulty,
      });
    },
    [saveResult],
  );

  const gestureColor = GESTURE_COLORS[currentGesture] || "#6b7280";

  if (phase === "setup") {
    return (
      <Layout>
        <div style={{ padding: "60px 24px", maxWidth: 1000, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 340px",
              gap: "32px",
              alignItems: "start",
            }}
          >
            <div>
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
                  Կոնֆիգուրացիա
                </div>
                <h1
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 800,
                    color: "#e2e8f0",
                    marginBottom: "8px",
                  }}
                >
                  Խաղի պարամետրեր
                </h1>
                <p style={{ color: "#6b7280" }}>Ստուգեք նախքան սկսելը</p>
              </div>

              <div
                className="glass-card"
                style={{ padding: "24px", marginBottom: "24px" }}
              >
                <h2
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    color: "#e2e8f0",
                    marginBottom: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <Settings size={16} color="#6366f1" /> Դժվարություն
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "10px",
                  }}
                >
                  {Object.entries(DIFFICULTY).map(([key, cfg]) => (
                    <button
                      key={key}
                      onClick={() => setDifficulty(key)}
                      style={{
                        padding: "14px 10px",
                        borderRadius: 10,
                        border: `2px solid ${difficulty === key ? DIFFICULTY_COLORS[key] : "rgba(255,255,255,0.05)"}`,
                        background:
                          difficulty === key
                            ? `${DIFFICULTY_COLORS[key]}10`
                            : "rgba(255,255,255,0.02)",
                        color:
                          difficulty === key
                            ? DIFFICULTY_COLORS[key]
                            : "#6b7280",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      <div
                        style={{
                          fontWeight: 700,
                          fontSize: "0.9rem",
                          marginBottom: "2px",
                        }}
                      >
                        {cfg.label}
                      </div>
                      <div style={{ fontSize: "0.65rem", opacity: 0.6 }}>
                        Կյանքեր. {cfg.lives}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="glass-card"
                style={{ padding: "24px", marginBottom: "24px" }}
              >
                <h2
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    color: "#e2e8f0",
                    marginBottom: "16px",
                  }}
                >
                  Տեսախցիկի պարամետրեր
                </h2>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  {[
                    {
                      label: "Օգտագործել վեբ-տեսախցիկը",
                      value: useCamera,
                      set: setUseCamera,
                    },
                    {
                      label: "Ցույց տալ կմախքը",
                      value: showSkeleton,
                      set: setShowSkeleton,
                    },
                  ].map(({ label, value, set }) => (
                    <div
                      key={label}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span style={{ color: "#94a3b8", fontSize: "0.85rem" }}>
                        {label}
                      </span>
                      <button
                        onClick={() => set((v) => !v)}
                        style={{
                          width: 40,
                          height: 22,
                          borderRadius: 11,
                          background: value ? "#6366f1" : "#374151",
                          border: "none",
                          cursor: "pointer",
                          position: "relative",
                        }}
                      >
                        <span
                          style={{
                            position: "absolute",
                            top: 2,
                            left: value ? 20 : 2,
                            width: 18,
                            height: 18,
                            borderRadius: "50%",
                            background: "#fff",
                            transition: "left 0.2s",
                          }}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="btn-primary"
                onClick={() => setPhase("playing")}
                style={{
                  width: "100%",
                  padding: "16px",
                  fontSize: "1.1rem",
                  fontWeight: 800,
                }}
              >
                🎮 Սկսել
              </button>
            </div>

            <div style={{ position: "sticky", top: 24 }}>
              <div style={{ marginBottom: "16px" }}>
                <CameraView
                  onGestureChange={handleGestureChange}
                  showSkeleton={showSkeleton}
                  compact
                />
              </div>

              <div
                className="glass-card"
                style={{ padding: "20px", textAlign: "center" }}
              >
                <div
                  style={{
                    fontSize: "0.7rem",
                    color: "#6b7280",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: "8px",
                  }}
                >
                  Ժեստերի ստուգում
                </div>
                <div style={{ fontSize: "1.8rem", marginBottom: "4px" }}>
                  {currentGesture !== "none"
                    ? GESTURE_LABELS[currentGesture]?.split(" ")[0] || "●"
                    : "○"}
                </div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: gestureColor,
                    fontWeight: 700,
                    marginBottom: "12px",
                  }}
                >
                  {GESTURE_LABELS[currentGesture] || "— սպասում —"}
                </div>

                <div
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: 8,
                    padding: "12px",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    textAlign: "left",
                  }}
                >
                  <Info size={14} color="#6366f1" style={{ flexShrink: 0 }} />
                  <p
                    style={{
                      fontSize: "0.7rem",
                      color: "#6b7280",
                      margin: 0,
                      lineHeight: 1.4,
                    }}
                  >
                    Համոզվեք, որ տեսախցիկը տեսնում է ձեր ամբողջ մարմինը։ Մոդելը
                    պետք է բեռնված լինի խաղի մեկնարկից առաջ։
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div style={{ padding: "24px", maxWidth: 1400, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            gap: "24px",
            alignItems: "flex-start",
            flexWrap: "wrap",
          }}
        >
          {useCamera && (
            <div style={{ width: 280, flexShrink: 0 }}>
              <CameraView
                onGestureChange={handleGestureChange}
                showSkeleton={showSkeleton}
                compact
              />

              <div
                style={{
                  marginTop: "12px",
                  padding: "16px",
                  borderRadius: 12,
                  background: `${gestureColor}10`,
                  border: `1px solid ${gestureColor}25`,
                  textAlign: "center",
                  transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: "1.8rem", marginBottom: "4px" }}>
                  {currentGesture !== "none"
                    ? GESTURE_LABELS[currentGesture]?.split(" ")[0] || "●"
                    : "○"}
                </div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: gestureColor,
                    fontWeight: 700,
                  }}
                >
                  {GESTURE_LABELS[currentGesture] || "— սպասում —"}
                </div>
              </div>

              <button
                onClick={() => setPhase("setup")}
                className="btn-secondary"
                style={{
                  width: "100%",
                  marginTop: "12px",
                  fontSize: "0.75rem",
                  padding: "10px",
                  justifyContent: "center",
                }}
              >
                ← Կարգավորումներ
              </button>
            </div>
          )}

          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "16px",
              }}
            >
              <h1
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 800,
                  color: "#e2e8f0",
                  margin: 0,
                }}
              >
                BodyPlay Vision
              </h1>
              <span
                style={{
                  padding: "3px 10px",
                  borderRadius: 20,
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  background: `${DIFFICULTY_COLORS[difficulty]}20`,
                  border: `1px solid ${DIFFICULTY_COLORS[difficulty]}40`,
                  color: DIFFICULTY_COLORS[difficulty],
                }}
              >
                {DIFFICULTY[difficulty].label}
              </span>
            </div>

            <GameCanvas
              gesture={currentGesture}
              difficulty={difficulty}
              onGameOver={handleGameOver}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
