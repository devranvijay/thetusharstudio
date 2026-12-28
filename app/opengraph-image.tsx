import { ImageResponse } from "next/og";

export const alt = "The Tushar Studio, photo studio in Ghatkopar, Mumbai, since 1984";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social-share card made from text only, so no client photographs are involved.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#f5f5f7",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 44, color: "#d4a94f", fontWeight: 700 }}>The Tushar Studio</div>
        <div style={{ display: "flex", fontSize: 128, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02 }}>
          Visual stories since 1984.
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#a1a1a6" }}>
          Photo studio in Ghatkopar, Mumbai · Weddings · Portraits · Brands
        </div>
      </div>
    ),
    size,
  );
}
