import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ilya-lobach.netlify.app"),
  title: "Illia Lobach — Full-Stack Engineer",
  description:
    "Full-stack engineer: React, Next.js and TypeScript, .NET and Node.js, AI agents, MCP and integrations, e-commerce.",
  openGraph: {
    title: "Illia Lobach — Full-Stack Engineer",
    description: "React, Next.js & TypeScript · .NET & Node.js · AI agents, MCP & integrations · E-commerce",
    images: ["/my-photo.png"],
    type: "website",
  },
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
