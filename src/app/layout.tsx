import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102a20",
};

export const metadata: Metadata = {
  title: "Ernest Ma | Software Engineer",
  description:
    "Explore Ernest Ma’s software engineering projects, experience, and technical skills.",
  keywords: [
    "Ernest Ma",
    "portfolio",
    "software engineer",
    "mahjong",
    "SJSU",
    "computer engineering",
  ],
  authors: [{ name: "Ernest Ma" }],
  creator: "Ernest Ma",
  openGraph: {
    title: "Ernest Ma | Software Engineer",
    description:
      "Explore Ernest Ma’s software engineering projects, experience, and technical skills.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ernest Ma | Software Engineer",
    description:
      "Explore Ernest Ma’s software engineering projects, experience, and technical skills.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
