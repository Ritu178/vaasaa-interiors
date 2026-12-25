import { ImageResponse } from "next/og";
import { center } from "./content";

// The picture people see when your website link is shared (WhatsApp, Facebook and so on).
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${center.name}: ${center.slogan}`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#1d3a34", padding: 40 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", background: "#fdfdf8", color: "#14213d", padding: "0 80px", borderLeft: "10px solid #c8231c" }}>
          <svg width="150" height="150" viewBox="0 0 64 64">
            <rect width="64" height="64" fill="#ffe45c" />
            <path d="M10 36V12l17 24V12M37 12v24M54 12 38 26m6-5 11 15" fill="none" stroke="#14213d" strokeWidth="5" />
            <path d="m12 48 10 9 31-13m-10-2 10 2-4 9" fill="none" stroke="#c8231c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ fontSize: 92, marginTop: 36 }}>{center.name}</div>
          <div style={{ fontSize: 44, color: "#c8231c", marginTop: 12 }}>{center.slogan}</div>
          <div style={{ fontSize: 34, marginTop: 28 }}>{center.tagline}</div>
        </div>
      </div>
    ),
    size
  );
}
