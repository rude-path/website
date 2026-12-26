import { ImageResponse } from "next/og";

export const alt = "rude — Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#090b10", color: "#eef1f6" }}>
        <div style={{ display: "flex", fontSize: 260, letterSpacing: -14, lineHeight: 1 }}>
          rude<span style={{ color: "#c4f264" }}>.</span>
        </div>
        <div style={{ fontSize: 52, color: "#a3adbe", marginTop: 30 }}>Web Developer</div>
      </div>
    ),
    size,
  );
}
