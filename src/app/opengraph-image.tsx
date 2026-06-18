import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Nomad Station Nepal";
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0c0a09 0%, #1c1917 50%, #292524 100%)",
          color: "#fafaf9",
        }}
      >
        <div style={{ fontSize: 28, color: "#fbbf24", letterSpacing: 8, textTransform: "uppercase" }}>
          Nomad Station Nepal
        </div>
        <div style={{ fontSize: 56, fontWeight: 700, marginTop: 24, textAlign: "center", maxWidth: 900 }}>
          Work from Nepal. Live fully on weekends.
        </div>
        <div style={{ fontSize: 24, color: "#a8a29e", marginTop: 20 }}>
          Digital nomad co-living · coworking · AI trip planning
        </div>
      </div>
    ),
    { ...size },
  );
}
