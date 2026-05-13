export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  color = "#6366f1",
  large = false,
}) {
  return (
    <div
      className="glass-card-hover"
      style={{ padding: large ? "28px" : "20px" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: "0.78rem",
              color: "#6b7280",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "8px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: large ? "2.5rem" : "1.8rem",
              fontWeight: 800,
              color,
              lineHeight: 1,
              fontVariantNumeric: "tabular-nums",
              textShadow: `0 0 20px ${color}40`,
            }}
          >
            {value}
          </div>
          {subtitle && (
            <div
              style={{
                fontSize: "0.78rem",
                color: "#6b7280",
                marginTop: "6px",
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
        {icon && (
          <div
            style={{
              width: 44,
              height: 44,
              background: `${color}18`,
              border: `1px solid ${color}30`,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.3rem",
              flexShrink: 0,
            }}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
