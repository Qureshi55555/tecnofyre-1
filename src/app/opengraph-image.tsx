import { ImageResponse } from "next/og";

export const alt = "Tecnofyre: ideas on fyre, growth on autopilot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, color: "white", background: "radial-gradient(70% 90% at 100% 100%, #c0457a 0%, rgba(192,69,122,0) 60%), radial-gradient(50% 60% at 0% 0%, #ff8a3d55 0%, rgba(255,138,61,0) 70%), #0d090b" }}>
        <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>Tecnofyre</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.02, fontWeight: 300 }}>Ideas on fyre,</div>
          <div style={{ fontSize: 84, lineHeight: 1.02, fontWeight: 700 }}>growth on autopilot.</div>
        </div>
        <div style={{ fontSize: 30, color: "rgba(255,255,255,.7)" }}>Websites · Mobile apps · SEO · AI automation</div>
      </div>
    ),
    size,
  );
}
