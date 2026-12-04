import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import RevealObserver from "@/components/reveal-observer";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "AL Emran — Software Engineer & Automation Tools Developer",
    template: "%s | AL Emran",
  },
  description:
    "Portfolio of AL Emran, a software developer focused on automation tools, application development, APIs, and practical digital solutions.",
  applicationName: "AL Emran Portfolio",
  openGraph: {
    type: "website",
    title: "AL Emran — Software Engineer & Automation Tools Developer",
    description:
      "Explore selected software projects, technical skills, and professional interests.",
    siteName: "AL Emran",
  },
  twitter: {
    card: "summary_large_image",
    title: "AL Emran — Software Engineer & Automation Tools Developer",
    description:
      "Software development, automation engineering, and practical digital solutions.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090d",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <RevealObserver />
      </body>
    </html>
  );
}
