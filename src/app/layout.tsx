import type { Metadata, Viewport } from "next";
import { Geist, Philosopher } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { VideoModalProvider } from "@/components/video/VideoModalProvider";
import { siteConfig } from "@/config/site";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: "400",
});

// Kept only for the home page hero title.
const philosopher = Philosopher({
  variable: "--font-philosopher",
  subsets: ["latin"],
  weight: "700",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.shortName} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_CA",
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${philosopher.variable}`}>
      <body>
        <SmoothScrollProvider>
          <VideoModalProvider>
            <SiteHeader />
            {children}
          </VideoModalProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
