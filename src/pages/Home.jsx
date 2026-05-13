import { Link } from "react-router-dom";
import { Camera, Gamepad2, Zap } from "lucide-react";
import Layout from "../components/Layout";

const FEATURES = [
  {
    icon: "🤖",
    title: "Կոմպյուտերային տեսողություն",
    desc: "MediaPipe Pose-ը իրական ժամանակում ճանաչում է մարմնի 33 հիմնական կետը սովորական վեբ-խցիկի միջոցով",
  },
  {
    icon: "🕹️",
    title: "Անփոփոխ կառավարում",
    desc: "Տեքմքը, ցատկը, կրկնականությունը և ձեռքերի ժեստերը անմիջապես վերածվում են խաղային հրամանների",
  },
  {
    icon: "📊",
    title: "Շարժման վերլուծություն",
    desc: "Համակարգը գրանցում է ճանաչման ճշտությունը և ժեստերի վիճակագրությունը",
  },
  {
    icon: "🎮",
    title: "Խաղային մոդուլ",
    desc: "Ներառված 2D խաղը արգելքներով ցուցադրում է համակարգի հնարավորությունները",
  },
  {
    icon: "⚡",
    title: "30 FPS զննարկիչում",
    desc: "Անվտանգ pipeline- ը աշխատում է անմիջապես զննարկչում՝ առանց սերվերի",
  },
  {
    icon: "🔒",
    title: "Գաղտնիություն",
    desc: "Տեսանյութը չի լքում սարքը — ամեն բան հաշվարկվում է տեղողականորեն, առանց ամպի",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Խցիկը վերցնում է վիդեո",
    desc: "Զննարկիչը խնդրում է մուտք դեպի վեբ-խցիկը և ստանում է իրական ժամանակի վիդեո հոսք",
  },
  {
    step: "02",
    title: "AI գտնում է մարմինը",
    desc: "MediaPipe Pose նյարդային ցանցը որոշում է 33 հիմնական կետ՝ ուսեր, ծնկներ, կարոտներ, գլուխ",
  },
  {
    step: "03",
    title: "Ժեստերի վերլուծություն",
    desc: "Ալգորիթմը համեմատում է կետերի դիրքը շեմ արժեքների հետ և դասակարգում ժեստը",
  },
  {
    step: "04",
    title: "Կառավարում ինտերֆեյսը",
    desc: "Պատճենված ժեստը վերածվում է խաղային գործողության՝ շարժում, ցատկ կամ պաշտպանություն",
  },
];

const APPLICATIONS = [
  {
    icon: "🏥",
    title: "Վերականգնում",
    desc: "Ֆիզիկական ակտիվության խաղայնացման միջոցով մարզվելու մոտիվացիա",
  },
  {
    icon: "🎓",
    title: "Արտագրային ուսուցում",
    desc: "Մասնակցեցնող կրթական միջերեսներ առանց մուտքային սարքերի օգտագործման",
  },
  {
    icon: "💪",
    title: "Ֆիթնես",
    desc: "Մարզական ծրագրեր, որոնք հետևում են շարժումներին և տրամադրում են հետադարձ կապ",
  },
  {
    icon: "♿",
    title: "Հասանելիություն",
    desc: "Ձեռքի ժեստերով համակարգի կառավարում ֆիզիկական սահմանափակումներ ունեցող մարդկանց համար",
  },
  {
    icon: "📺",
    title: "Ինտերակտիվ ցուցադրություններ",
    desc: "Թանգարաններ և ցուցահանդեսներ, որտեղ այցելուները կարող են փոխազդել ցուցանմուշների հետ մարմնի շարժումներով",
  },
  {
    icon: "🏪",
    title: "Կիոսքեր և ինստալյացիաներ",
    desc: "Թվային կիոսքեր, որոնք կառավարվում են ժեստերով՝ հիգիենայի և հարմարության համար",
  },
];

export default function Home() {
  return (
    <Layout>
      <section
        className="hero-bg grid-bg"
        style={{
          padding: "100px 24px 80px",
          textAlign: "center",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div className="fade-in" style={{ maxWidth: 800, margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(99,102,241,0.12)",
              border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: 100,
              padding: "6px 16px",
              marginBottom: "32px",
              fontSize: "0.8rem",
              color: "#a78bfa",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#6366f1",
                animation: "pulse-dot 2s infinite",
                display: "inline-block",
              }}
            />
            Դիպլոմային աշխատանք · Համակարգչային տեսողություն · 2024
          </div>

          <h1
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              marginBottom: "24px",
            }}
          >
            <span className="gradient-text">BodyPlay</span>{" "}
            <span style={{ color: "#e2e8f0" }}>Vision</span>
          </h1>

          <p
            style={{
              fontSize: "clamp(1rem, 2vw, 1.3rem)",
              color: "#94a3b8",
              maxWidth: 600,
              margin: "0 auto 16px",
              lineHeight: 1.6,
            }}
          >
            Անկապ կառավարման համակարգ՝ մարմնի շարժումների միջոցով թվային
            ինտերֆեյսը կառավարելու համար
          </p>
          <p
            style={{
              fontSize: "1rem",
              color: "#6b7280",
              maxWidth: 520,
              margin: "0 auto 48px",
              lineHeight: 1.7,
            }}
          >
            Մնացել կանգնած տեսախցիկի առաջ — Ձեր մարմինը կդառնա ղեկավարը։ Ոչ
            մկնիկ, ոչ ստեղնաշար։
          </p>

          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/game"
              className="btn-primary"
              style={{ fontSize: "1rem", padding: "14px 36px" }}
            >
              <Zap size={18} /> Սկսել ցուցադրում
            </Link>
            <Link
              to="/demo"
              className="btn-secondary"
              style={{ fontSize: "1rem", padding: "14px 36px" }}
            >
              <Camera size={18} /> Տեսախցիկի թեստ
            </Link>
          </div>
        </div>

        <div
          className="fade-in fade-in-delay-3"
          style={{
            display: "flex",
            gap: "40px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginTop: "80px",
            padding: "24px 40px",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 20,
            backdropFilter: "blur(8px)",
          }}
        >
          {[
            { val: "33", label: "սկելետի կետեր" },
            { val: "30", label: "FPS հայտնաբերում" },
            { val: "6", label: "ժեստեր" },
            { val: "100%", label: "բրաուզերում" },
          ].map(({ val, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div
                style={{ fontSize: "2rem", fontWeight: 800, color: "#6366f1" }}
              >
                {val}
              </div>
              <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      <section
        style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 800,
              color: "#e2e8f0",
              marginBottom: "12px",
            }}
          >
            Ինչպես է աշխատում
          </h2>
          <p
            style={{
              color: "#6b7280",
              fontSize: "1rem",
              maxWidth: 500,
              margin: "0 auto",
            }}
          >
            Չորս քայլ՝ մարմնի շարժումից մինչև խաղային հրամանը
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
          }}
        >
          {HOW_IT_WORKS.map(({ step, title, desc }) => (
            <div
              key={step}
              className="glass-card fade-in"
              style={{
                padding: "28px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -10,
                  right: -10,
                  fontSize: "5rem",
                  fontWeight: 900,
                  color: "rgba(99,102,241,0.06)",
                  lineHeight: 1,
                  userSelect: "none",
                }}
              >
                {step}
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#6366f1",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "12px",
                }}
              >
                Քայլ {step}
              </div>
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#e2e8f0",
                  marginBottom: "8px",
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "#94a3b8",
                  lineHeight: 1.6,
                }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      <section
        style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 800,
              color: "#e2e8f0",
              marginBottom: "12px",
            }}
          >
            Համակարգի հնարավորությունները
          </h2>
          <p style={{ color: "#6b7280" }}>
            Տեխնոլոգիական աշխատավիճակ և հիմնական ֆունկցիաներ
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {FEATURES.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="glass-card-hover"
              style={{ padding: "24px" }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "14px" }}>
                {icon}
              </div>
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#e2e8f0",
                  marginBottom: "8px",
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "#6b7280",
                  lineHeight: 1.6,
                }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      <section
        style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 800,
              color: "#e2e8f0",
              marginBottom: "12px",
            }}
          >
            Որտեղ կարող եք կիրառել
          </h2>
          <p style={{ color: "#6b7280" }}>
            Տեխնոլոգիայի գործածման իրական ոլորտներ
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
          }}
        >
          {APPLICATIONS.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="glass-card-hover"
              style={{ padding: "20px" }}
            >
              <div style={{ fontSize: "1.8rem", marginBottom: "10px" }}>
                {icon}
              </div>
              <h3
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: "#e2e8f0",
                  marginBottom: "6px",
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "#6b7280",
                  lineHeight: 1.6,
                }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <div
          style={{
            maxWidth: 600,
            margin: "0 auto",
            background:
              "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08))",
            border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: 24,
            padding: "60px 40px",
          }}
        >
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 800,
              color: "#e2e8f0",
              marginBottom: "16px",
            }}
          >
            Պատրաստ եք?
          </h2>
          <p
            style={{ color: "#6b7280", marginBottom: "32px", lineHeight: 1.6 }}
          >
            Թույլատրեք մուտք դեպի խցիկ և կանգնեք 1-2 մետր հեռավորության վրա
          </p>
          <Link
            to="/game"
            className="btn-primary"
            style={{ fontSize: "1.1rem", padding: "16px 48px" }}
          >
            <Gamepad2 size={20} /> Սկսել ցուցադրությունը
          </Link>
        </div>
      </section>
    </Layout>
  );
}
