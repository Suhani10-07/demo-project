import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Our Story",
  description: "A private cinematic story made with love.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
