import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same mark as app/icon.svg (teal OT bar + "M"), at home-screen size.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff", gap: 18 }}>
        <div style={{ width: 18, height: 112, background: "#0e6e63" }} />
        <div style={{ display: "flex", fontSize: 120, fontWeight: 700, color: "#16191d", lineHeight: 1 }}>M</div>
      </div>
    ),
    size,
  );
}
