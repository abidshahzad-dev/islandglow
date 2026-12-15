import { ImageResponse } from "next/og";
import { img } from "@/lib/content";

// Browser-tab favicon: the full Island Glow logo on its black ground.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// The source logo is 1200×327 with black margins around the artwork (which
// spans about x 79–1123). Scale it so the artwork itself fills ~60px and let
// the margins spill off the edges of the square.
const SCALE = 60 / 1044;
const LOGO_W = Math.round(1200 * SCALE);
const LOGO_H = Math.round(327 * SCALE);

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
          overflow: "hidden",
          background: "#030505",
          borderRadius: 12,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
        <img src={`${img.logo}/:/rs=w:400,cg:true`} width={LOGO_W} height={LOGO_H} alt="" style={{ flexShrink: 0 }} />
      </div>
    ),
    size,
  );
}
