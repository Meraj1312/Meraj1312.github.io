import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { protocolsLine } from "@/lib/skills";
import { SITE_URL } from "@/lib/site";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Light palette, matching app/globals.css (images can't read CSS variables).
const C = { page: "#eef0f2", panel: "#ffffff", border: "#c9ced4", text: "#16191d", muted: "#4a525b", ot: "#0e6e63" };

// Built once at build time. Uses next/og's bundled font, so no network fetch.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.page, padding: 48 }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: C.panel,
            border: `2px solid ${C.border}`,
            borderLeft: `10px solid ${C.ot}`,
            padding: "56px 64px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", fontSize: 72, fontWeight: 700, color: C.text }}>{profile.name}</div>
            <div style={{ display: "flex", fontSize: 36, color: C.text }}>{profile.title}</div>
            <div style={{ display: "flex", fontSize: 28, color: C.ot }}>{protocolsLine()}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: C.muted }}>
            <span>{profile.credentials.join("  ·  ")}</span>
            <span>{SITE_URL.replace("https://", "")}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
