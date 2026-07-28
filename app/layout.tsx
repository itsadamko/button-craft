import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "$99 vs $10,000 — Button Craft",
  description: "A side-by-side study in interaction craft.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
