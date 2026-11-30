import { ImageResponse } from "next/og";

// Browser-tab icon, generated at build time from the brand tokens so there is
// no binary asset to keep in sync. Mirrors the "HK" mark used by the Preloader,
// the Navbar, and the Open Graph image.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // Warm amber gradient (globals.css .text-gradient-warm) with navy
          // lettering — the same pairing as the primary button and the
          // UKDIGIHUB brand square. Reads clearly on light and dark tab bars.
          background: "linear-gradient(135deg, #FFB84D 0%, #F5A623 100%)",
          color: "#0A0E1A",
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "-0.05em",
          borderRadius: 7,
        }}
      >
        HK
      </div>
    ),
    { ...size },
  );
}
