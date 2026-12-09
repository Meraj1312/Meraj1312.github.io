import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { protocolsLine } from "@/lib/skills";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Built once at build time. Uses next/og's bundled font, so no network fetch.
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
          background: "#191b1e",
          color: "#d9d8d3",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, color: "#a6a59f", letterSpacing: 4 }}>OPERATOR NOTE</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: 38, color: "#dfa54f" }}>{profile.title}</div>
          <div style={{ display: "flex", fontSize: 28, color: "#a6a59f" }}>{protocolsLine()}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a6a59f", borderTop: "2px solid #363a40", paddingTop: 24 }}>
          {profile.credentials.join("  ·  ")}
        </div>
      </div>
    ),
    size,
  );
}
