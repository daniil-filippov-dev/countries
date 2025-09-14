import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interactive Country Explorer",
  description:
    "Explore countries around the world with an interactive 3D globe built with React, Next.js, and Three.js",
  keywords: [
    "countries",
    "3D",
    "globe",
    "interactive",
    "explorer",
    "React",
    "Next.js",
    "Three.js",
  ],
  authors: [{ name: "Daniil Filippov" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased overflow-hidden">{children}</body>
    </html>
  );
}
