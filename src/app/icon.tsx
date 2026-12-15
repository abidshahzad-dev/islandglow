import { ImageResponse } from "next/og";

// Browser-tab favicon: the full "IslandGLOW" wordmark is too wide to read at
// 16–32px, so this is an "IG" monogram in the logo's colours on its black ground.
export const size = { width: 64, height: 64 };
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
          background: "#030505",
          borderRadius: 12,
          fontSize: 44,
          lineHeight: 1,
          letterSpacing: -2,
        }}
      >
        {/* The built-in font has one weight, so slant and weight are drawn by hand to match the logo. */}
        <span style={{ color: "#2c9c97", transform: "skewX(-8deg)", marginRight: 3 }}>I</span>
        <span style={{ color: "#cdbcc4", WebkitTextStroke: "2.5px #cdbcc4" }}>
          G
        </span>
      </div>
    ),
    size,
  );
}
