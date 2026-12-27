import { ImageResponse } from "next/og";

export const socialCardSize = { width: 1200, height: 630 };

export function guideSocialCard(title: string, subtitle: string, accent: string) {
  return new ImageResponse(
    <div style={{
      display: "flex",
      width: "100%",
      height: "100%",
      background: "#EDE4DA",
      color: "#1A1A1A",
      padding: 48,
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        padding: "46px 56px",
        background: "#F5EFE7",
        borderRadius: 28,
        borderLeft: `16px solid ${accent}`,
      }}>
        <span style={{ fontSize: 32, fontWeight: 700 }}>Charcoal Labs</span>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.07, maxWidth: 940 }}>
            {title}
          </span>
          <span style={{ fontSize: 36, color: "#4A4A4A", marginTop: 24 }}>{subtitle}</span>
        </div>
        <span style={{ fontSize: 26, color: "#4A4A4A" }}>charcoallabs.com</span>
      </div>
    </div>,
    socialCardSize,
  );
}
