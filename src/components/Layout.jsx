import Header from "./Header";

export default function Layout({ children }) {
  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f" }}>
      <Header />
      <main style={{ paddingTop: "64px" }}>{children}</main>
    </div>
  );
}
