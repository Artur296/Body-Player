import { useState } from "react";
import Layout from "../components/Layout";
import StatsCard from "../components/StatsCard";
import { useGameStats } from "../hooks/useGameStats";
import { GESTURE_LABELS, GESTURE_COLORS } from "../utils/gestureLogic";
import { Trash2, RefreshCw } from "lucide-react";

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}ր ${s}վրկ` : `${s}վրկ`;
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString("hy-AM", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

const DIFF_LABELS = { easy: "Հեշտ", normal: "Նորմալ", hard: "Դժվար" };
const DIFF_COLORS = { easy: "#22c55e", normal: "#6366f1", hard: "#ef4444" };

export default function Statistics() {
  const { stats, reset, refresh } = useGameStats();
  const [confirmReset, setConfirmReset] = useState(false);

  const totalGestures = Object.values(stats.gestureCounts).reduce(
    (a, b) => a + b,
    0,
  );
  const topGesture = Object.entries(stats.gestureCounts).sort(
    (a, b) => b[1] - a[1],
  )[0];

  const handleReset = () => {
    if (confirmReset) {
      reset();
      setConfirmReset(false);
    } else setConfirmReset(true);
  };

  return (
    <Layout>
      <div style={{ padding: "40px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "40px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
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
              Վիճակագրություն
            </div>
            <h1
              style={{
                fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                fontWeight: 800,
                color: "#e2e8f0",
                marginBottom: "6px",
              }}
            >
              Ձեր արդյունքները
            </h1>
            <p style={{ color: "#6b7280" }}>
              Տվյալները ավտոմատ պահվում են բրաուզերում
            </p>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              className="btn-secondary"
              onClick={refresh}
              style={{ padding: "10px 18px", fontSize: "0.85rem" }}
            >
              <RefreshCw size={15} /> Թարմացնել
            </button>
            <button
              onClick={handleReset}
              style={{
                padding: "10px 18px",
                fontSize: "0.85rem",
                borderRadius: 10,
                border: `1px solid ${confirmReset ? "#ef4444" : "rgba(239,68,68,0.3)"}`,
                background: confirmReset ? "#ef444420" : "transparent",
                color: "#ef4444",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "all 0.2s",
              }}
            >
              <Trash2 size={15} />
              {confirmReset ? "Հաստատել վերականգնումը" : "Վերականգնել"}
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <StatsCard
            title="Լավագույն արդյունքը"
            value={stats.bestScore}
            icon="🏆"
            color="#eab308"
            large
          />
          <StatsCard
            title="Վերջին արդյունքը"
            value={stats.lastScore}
            icon="🎮"
            color="#6366f1"
          />
          <StatsCard
            title="Խաղեր խաղացել"
            value={stats.gamesPlayed}
            icon="📊"
            color="#22c55e"
          />
          <StatsCard
            title="Ընդամենը ժեստեր"
            value={totalGestures}
            icon="🤸"
            color="#a78bfa"
          />
          <StatsCard
            title="Ընտրյալ ժեստ"
            value={
              topGesture
                ? topGesture[1] > 0
                  ? GESTURE_LABELS[topGesture[0]]?.split(" ").slice(-1)[0] ||
                    "—"
                  : "—"
                : "—"
            }
            subtitle={
              topGesture && topGesture[1] > 0
                ? `${topGesture[1]} անգամ`
                : "없는 տվյալներ"
            }
            icon="⭐"
            color="#f97316"
          />
          <StatsCard
            title="Ընդամենը ժամանակ"
            value={formatTime(stats.totalPlayTime)}
            icon="⏱️"
            color="#38bdf8"
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            marginBottom: "32px",
          }}
        >
          <div className="glass-card" style={{ padding: "24px" }}>
            <h2
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: "#e2e8f0",
                marginBottom: "20px",
              }}
            >
              Ժեստերի օգտագործում
            </h2>
            {totalGestures === 0 ? (
              <div
                style={{
                  color: "#4b5563",
                  textAlign: "center",
                  padding: "24px",
                  fontSize: "0.875rem",
                }}
              >
                Խաղացեք առնվազն մեկ խաղ՝ ժեստերի վիճակագրությունը տեսնելու համար
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {Object.entries(stats.gestureCounts)
                  .sort(([, a], [, b]) => b - a)
                  .map(([gesture, count]) => {
                    const pct =
                      totalGestures > 0
                        ? Math.round((count / totalGestures) * 100)
                        : 0;
                    const color = GESTURE_COLORS[gesture] || "#6b7280";
                    return (
                      <div key={gesture}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: "4px",
                            fontSize: "0.8rem",
                          }}
                        >
                          <span style={{ color: "#94a3b8" }}>
                            {GESTURE_LABELS[gesture]}
                          </span>
                          <span style={{ color, fontWeight: 600 }}>
                            {count}{" "}
                            <span style={{ color: "#6b7280", fontWeight: 400 }}>
                              ({pct}%)
                            </span>
                          </span>
                        </div>
                        <div
                          style={{
                            height: 6,
                            background: "rgba(255,255,255,0.05)",
                            borderRadius: 3,
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              height: "100%",
                              width: `${pct}%`,
                              background: color,
                              borderRadius: 3,
                              transition: "width 0.4s",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>

          <div className="glass-card" style={{ padding: "24px" }}>
            <h2
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: "#e2e8f0",
                marginBottom: "20px",
              }}
            >
              Վերջին խաղեր
            </h2>
            {stats.sessions.length === 0 ? (
              <div
                style={{
                  color: "#4b5563",
                  textAlign: "center",
                  padding: "24px",
                  fontSize: "0.875rem",
                }}
              >
                Պատմությունը դատարկ է՝ սկսեք առաջին խաղը!
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  maxHeight: 320,
                  overflowY: "auto",
                }}
              >
                {stats.sessions.map((session, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 12px",
                      borderRadius: 8,
                      background:
                        i === 0
                          ? "rgba(99,102,241,0.1)"
                          : "rgba(255,255,255,0.02)",
                      border: `1px solid ${i === 0 ? "rgba(99,102,241,0.25)" : "transparent"}`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.7rem",
                          color: "#6b7280",
                          minWidth: 20,
                          textAlign: "right",
                        }}
                      >
                        #{i + 1}
                      </span>
                      <div>
                        <div
                          style={{
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            color: "#e2e8f0",
                          }}
                        >
                          {session.score} միավոր
                        </div>
                        <div style={{ fontSize: "0.72rem", color: "#6b7280" }}>
                          {formatDate(session.date)}
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div
                        style={{
                          fontSize: "0.75rem",
                          color: DIFF_COLORS[session.difficulty] || "#6b7280",
                        }}
                      >
                        {DIFF_LABELS[session.difficulty] || session.difficulty}
                      </div>
                      <div style={{ fontSize: "0.72rem", color: "#6b7280" }}>
                        {formatTime(session.duration || 0)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
