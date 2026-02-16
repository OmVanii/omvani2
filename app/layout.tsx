import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OmVani - Your AI Spiritual Companion | Sanatan Dharma Guidance",
  description: "Experience divine wisdom through AI-powered spiritual guidance rooted in authentic Vedic scriptures. Chat with your personal AI guru, explore bhajans, discover temples, and deepen your spiritual journey.",
  keywords: "Sanatan Dharma, Hindu spirituality, AI guru, Bhagavad Gita, Vedas, bhajans, mantras, temple locator, spiritual guidance",
  authors: [{ name: "OmVani Team" }],
  openGraph: {
    title: "OmVani - AI Spiritual Companion for Sanatan Dharma",
    description: "Your personal AI guru for authentic Vedic wisdom and spiritual growth",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to Google Fonts for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Favicon - replace with actual Om symbol icon */}
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
