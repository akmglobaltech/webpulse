import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WEBPULSE — Website Intelligence",
  description: "Understand, improve, and monitor your website with WEBPULSE."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
