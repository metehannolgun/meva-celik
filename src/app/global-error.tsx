"use client";

// Replaces the root layout when it crashes, so it brings its own document and plain inline styles.
export default function GlobalError({ retry }: { error: Error; retry: () => void }) {
  return (
    <html lang="tr">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", color: "#1b1f23", display: "grid", minHeight: "100vh", placeItems: "center", padding: 24 }}>
        <main style={{ maxWidth: 480 }}>
          <h1 style={{ fontSize: 32, margin: 0 }}>Bir şeyler ters gitti</h1>
          <p style={{ color: "#555", lineHeight: 1.5 }}>
            Beklenmedik bir hata oluştu. Tekrar deneyebilir ya da bizi arayabilirsiniz: 0 532 608 26 95
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{ background: "#b23a22", color: "#fff", border: 0, borderRadius: 999, padding: "14px 32px", fontWeight: 600, fontSize: 16, cursor: "pointer" }}
          >
            Tekrar dene
          </button>
        </main>
      </body>
    </html>
  );
}
