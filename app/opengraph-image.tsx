import { ImageResponse } from "next/og";

// `force-static` is required for the GH_PAGES export build to collect this route
// (see next.config.ts / ADR 0169).
export const dynamic = "force-static";

export const alt = "Bar Moshe, for PulsarERP";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Pulsar's warm ivory, near-black ink and coral. Satori renders Latin only, so
// the card stays in English; the Hebrew title lives in the page metadata.
export default function OpengraphImage() {
  const ridges = Array.from({ length: 9 }, (_, i) => i);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f7f4ec",
          color: "#1b1b18",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 6,
            color: "#c8401a",
          }}
        >
          AI · FULL-STACK · FOR PULSAR ERP
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 400, color: "#4a4a44" }}>
            Bar Moshe,
          </div>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>
            <span>for&nbsp;</span>
            <span style={{ color: "#c8401a", fontStyle: "italic" }}>Pulsar</span>
            <span style={{ color: "#c8401a" }}>.</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {ridges.map((i) => (
            <div
              key={i}
              style={{
                display: "flex",
                height: 2,
                width: `${1040 - i * 60}px`,
                background: i % 3 === 0 ? "#c8401a" : "#cfc9b8",
                opacity: 0.35 + i * 0.07,
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
