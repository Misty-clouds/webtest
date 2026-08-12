export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <main style={{ padding: 32, textAlign: "center", maxWidth: 640 }}>
      <p
        style={{
          margin: 0,
          fontSize: 12,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#8a8a94",
        }}
      >
        Cloudstech · CHQ
      </p>
      <h1 style={{ margin: "12px 0 0", fontSize: 44, lineHeight: 1.1 }}>
        web-test is live
      </h1>
      <p style={{ margin: "16px 0 0", fontSize: 16, color: "#a8a8b2" }}>
        Served from a container the CHQ agent deployed, routed through Caddy.
      </p>
      <dl
        style={{
          margin: "32px auto 0",
          display: "grid",
          gridTemplateColumns: "auto auto",
          gap: "8px 24px",
          justifyContent: "center",
          fontSize: 14,
        }}
      >
        <dt style={{ color: "#8a8a94" }}>commit</dt>
        <dd style={{ margin: 0, fontFamily: "ui-monospace, monospace" }}>
          {process.env.GIT_COMMIT ?? "unknown"}
        </dd>
        <dt style={{ color: "#8a8a94" }}>rendered</dt>
        <dd style={{ margin: 0, fontFamily: "ui-monospace, monospace" }}>
          {new Date().toISOString()}
        </dd>
      </dl>
      <p style={{ margin: "32px 0 0", fontSize: 13, color: "#6f6f78" }}>
        Health endpoint: <code>/api/health</code>
      </p>
    </main>
  );
}
