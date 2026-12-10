import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

// Link preview image (LinkedIn, X, Telegram, Slack), rendered once at build time to out/og.png.
// A route with a .png name instead of opengraph-image.tsx, which exports a file with no extension
// that Netlify would serve without an image content type.
export const dynamic = "force-static";
export const ogImage = { width: 1200, height: 630 };

const ink = "#0b0d12";
const line = "#222734";
const muted = "#8b93a7";
const soft = "#c7ccd8";
const accentSoft = "#b9b0ff";

export async function GET() {
  const photo = await readFile(join(process.cwd(), "assets/portrait-480.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 88px",
        backgroundColor: ink,
        backgroundImage:
          "radial-gradient(circle at 12% 0%, rgba(139,124,246,0.28), transparent 55%), radial-gradient(circle at 92% 100%, rgba(56,189,248,0.14), transparent 50%)",
        color: soft,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            alignItems: "center",
            border: `1px solid ${line}`,
            borderRadius: 999,
            padding: "8px 18px",
            fontSize: 22,
            color: muted,
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#34d399", marginRight: 12 }} />
          {profile.location}
        </div>
        <div style={{ marginTop: 32, fontSize: 76, fontWeight: 700, color: "white", letterSpacing: -2 }}>
          {profile.name}
        </div>
        <div style={{ marginTop: 4, fontSize: 52, fontWeight: 600, color: accentSoft, letterSpacing: -1 }}>
          {profile.role}
        </div>
        <div style={{ marginTop: 28, fontSize: 26, lineHeight: 1.45, color: muted }}>{profile.techLine}</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only renders plain <img> */}
      <img
        src={photoSrc}
        alt=""
        width={300}
        height={300}
        style={{ borderRadius: 999, border: `6px solid ${line}`, objectFit: "cover" }}
      />
    </div>,
    ogImage,
  );
}
