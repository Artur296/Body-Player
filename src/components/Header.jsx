import { Link, useLocation } from "react-router-dom";
import { Activity, Gamepad2, BarChart2, Info, Camera } from "lucide-react";

const NAV_LINKS = [
  { to: "/", label: "Գլխավոր", Icon: Activity },
  { to: "/demo", label: "Դեմո", Icon: Camera },
  { to: "/game", label: "Խաղ", Icon: Gamepad2 },
  { to: "/statistics", label: "Պրոգրես", Icon: BarChart2 },
];

export default function Header() {
  const location = useLocation();

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "rgba(10, 10, 15, 0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(99, 102, 241, 0.15)",
        padding: "0 24px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Link
        to="/"
        style={{
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span
          style={{
            fontWeight: 800,
            fontSize: "1.1rem",
            letterSpacing: "-0.02em",
            background: "linear-gradient(135deg, #6366f1, #a78bfa)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          BodyPlay Vision
        </span>
      </Link>

      <nav style={{ display: "flex", gap: "4px" }}>
        {NAV_LINKS.map(({ to, label, Icon }) => {
          const active = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 14px",
                borderRadius: 10,
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: active ? 600 : 400,
                color: active ? "#a78bfa" : "#94a3b8",
                background: active ? "rgba(99,102,241,0.12)" : "transparent",
                border: active
                  ? "1px solid rgba(99,102,241,0.25)"
                  : "1px solid transparent",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.color = "#e2e8f0";
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.color = "#94a3b8";
                  e.currentTarget.style.background = "transparent";
                }
              }}
            >
              <Icon size={15} />
              <span className="nav-label">{label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
