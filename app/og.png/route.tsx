import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, site } from "@/content";
import { theme } from "@/lib/theme";

// Link preview image (LinkedIn, X, Telegram, Slack), rendered once at build time to out/og.png.
// A route with a .png name instead of opengraph-image.tsx, which exports a file with no extension
// that Netlify would serve without an image content type.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };
const fontFile = (weight: number) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/poppins/files/poppins-latin-${weight}-normal.woff`));

export async function GET() {
  const [photo, regular, black] = await Promise.all([
    readFile(join(process.cwd(), "assets/portrait-480.jpg")),
    fontFile(400),
    fontFile(900),
  ]);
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
        fontFamily: "Poppins",
        color: theme.soft,
        backgroundColor: theme.ink,
        backgroundImage:
          "radial-gradient(circle at 85% 10%, rgba(128,77,238,0.32), transparent 55%), radial-gradient(circle at 5% 100%, rgba(0,206,168,0.14), transparent 50%)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 690 }}>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            alignItems: "center",
            padding: "8px 18px",
            borderRadius: 999,
            border: `1px solid ${theme.violet}66`,
            fontSize: 22,
            color: theme.muted,
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: theme.green, marginRight: 12 }} />
          {profile.location}
        </div>
        <div
          style={{ display: "flex", marginTop: 30, fontSize: 80, fontWeight: 900, color: "white", lineHeight: 1.05 }}
        >
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 10,
            fontSize: 48,
            fontWeight: 900,
            backgroundImage: `linear-gradient(90deg, ${theme.green}, ${theme.pink})`,
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {profile.role}
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 25, lineHeight: 1.5, color: theme.muted }}>
          {site.headline}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          padding: 7,
          borderRadius: 999,
          backgroundImage: `linear-gradient(135deg, ${theme.green}, ${theme.pink})`,
          boxShadow: `0 0 80px ${theme.violet}88`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only renders plain <img> */}
        <img src={photoSrc} alt="" width={290} height={290} style={{ borderRadius: 999, objectFit: "cover" }} />
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Poppins", data: regular, weight: 400, style: "normal" },
        { name: "Poppins", data: black, weight: 900, style: "normal" },
      ],
    },
  );
}
