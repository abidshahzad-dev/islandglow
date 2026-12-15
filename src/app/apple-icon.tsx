import { ImageResponse } from "next/og";
import { img } from "@/lib/content";

// Home-screen icon for iPhone/iPad: the full Island Glow logo on its black ground.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// The source logo is 1200×327; the artwork sits inside it with black margins.
const LOGO_W = 164;
const LOGO_H = Math.round((LOGO_W * 327) / 1200);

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
          background: "#030505",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
        <img src={`${img.logo}/:/rs=w:600,cg:true`} width={LOGO_W} height={LOGO_H} alt="" />
      </div>
    ),
    size,
  );
}
