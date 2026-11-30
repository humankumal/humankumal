import { ImageResponse } from "next/og";

// iOS home-screen icon. Full-bleed on purpose: iOS applies its own rounded
// mask, so adding a radius here would show as a dark border inside it.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #FFB84D 0%, #F5A623 100%)",
          color: "#0A0E1A",
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: "-0.05em",
        }}
      >
        HK
      </div>
    ),
    { ...size },
  );
}
