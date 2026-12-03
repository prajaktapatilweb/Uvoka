import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

const logoDataUri = `data:image/png;base64,${readFileSync(
  path.join(process.cwd(), "public/images/uvokalogo1.png")
).toString("base64")}`;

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
          background: "#000000",
          borderRadius: "14px",
          padding: "10px",
        }}
      >
        <img
          src={logoDataUri}
          alt="UVOKA"
          width={44}
          height={44}
          style={{ objectFit: "contain" }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
