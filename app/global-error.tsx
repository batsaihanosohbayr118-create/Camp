"use client";

import { useEffect } from "react";

// Replaces the root layout when it fails, so global styles and translations
// are not available here.
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="mn">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          padding: 24,
          textAlign: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#fff",
          color: "#111",
        }}
      >
        <title>Алдаа гарлаа | Vayora</title>
        <h1 style={{ margin: 0, fontSize: 24 }}>Алдаа гарлаа</h1>
        <p style={{ margin: 0 }}>Түр хүлээгээд дахин оролдоно уу.</p>
        <p lang="en" style={{ margin: 0, color: "#555" }}>
          Something went wrong. Please try again.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          style={{
            marginTop: 8,
            padding: "10px 20px",
            border: 0,
            borderRadius: 8,
            background: "#007145",
            color: "#fff",
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Дахин оролдох / Try again
        </button>
      </body>
    </html>
  );
}
