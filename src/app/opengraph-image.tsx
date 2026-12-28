import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";
import { brand } from "@/lib/site";

export const runtime = "nodejs";
export const alt = "OZZO: the AI SFA that fills itself";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Embed the neon wordmark as a data URI — the OG card renders on a dark
// gradient, so the dark-background variant fits.
const logoSrc = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public/brand/logo-dark.png"),
).toString("base64")}`;

// The glowing orb from the opening of the home film.
const orbSrc = `data:image/jpeg;base64,${readFileSync(
  join(process.cwd(), "public/brand/og-ai.jpg"),
).toString("base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundImage: `url(${orbSrc})`,
          backgroundSize: "1200px 630px",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} height={72} alt={brand.name} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              color: "white",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.1,
              maxWidth: 530,
            }}
          >
            The AI SFA that fills itself
          </div>
          <div style={{ color: "#a0a0b0", fontSize: 28, maxWidth: 560 }}>
            Speak it or snap it. OZZO fills the form.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {["AI", "SFA", "CRM", "DMS"].map((t) => (
            <div
              key={t}
              style={{
                border: "1px solid #3a3a45",
                color: "#d0d0da",
                fontSize: 26,
                padding: "10px 22px",
                borderRadius: 999,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
