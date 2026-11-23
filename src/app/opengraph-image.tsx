import { ImageResponse } from "next/og";

export const alt = "Kōdo Coffee Roasters — Coffee with a pulse.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#22130B",
          color: "#F4EBDC",
          padding: 72,
          position: "relative",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#BFA88F" }}>KŌDO COFFEE ROASTERS</div>
        <svg width="1200" height="160" viewBox="0 0 1440 160" style={{ position: "absolute", left: 0, top: 300 }}>
          <path
            d="M0 80 H880 l14 -6 l10 6 h18 l10 -58 l14 116 l12 -78 l8 18 h40 l14 -6 l10 6 h18 l10 -58 l14 116 l12 -78 l8 18 H1440"
            fill="none"
            stroke="#FF5B1A"
            strokeWidth="4"
          />
        </svg>
        <div style={{ display: "flex", fontSize: 120, fontWeight: 800, lineHeight: 0.9, letterSpacing: -4 }}>
          Coffee with a pulse<span style={{ color: "#FF5B1A" }}>.</span>
        </div>
      </div>
    ),
    size,
  );
}
