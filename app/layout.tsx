import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/nav/Nav";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SkipLink } from "@/components/layout/SkipLink";
import { MotionObserver } from "@/components/motion/MotionObserver";
import { IconSprite } from "@/components/ui/icon/Icon";
import { Toaster } from "@/components/ui/toast/Toaster";
import { profile, site } from "@/content";
import { poppins } from "@/lib/fonts";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/motion.css";

// Built by app/og.png/route.tsx. Favicons come from app/icon.svg, app/icon.png and app/apple-icon.png.
const shareImage = { url: "/og.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: `${site.url}/` }],
  creator: profile.name,
  keywords: site.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    locale: "en_US",
    title: site.title,
    description: site.headline,
    firstName: profile.firstName,
    lastName: profile.lastName,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.headline,
    images: [shareImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <IconSprite />
        <SkipLink />
        <ScrollProgress />
        <Nav />
        {children}
        <Footer />
        <Toaster />
        <MotionObserver />
      </body>
    </html>
  );
}
