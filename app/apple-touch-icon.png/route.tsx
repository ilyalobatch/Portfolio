import { ImageResponse } from "next/og";

// Home-screen icon for iOS, written to out/apple-touch-icon.png. Matches the "IL" badge in the nav.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#1e1e34",
        color: "#b9b0ff",
        fontSize: 84,
        fontWeight: 700,
        letterSpacing: -2,
      }}
    >
      IL
    </div>,
    { width: 180, height: 180 },
  );
}
