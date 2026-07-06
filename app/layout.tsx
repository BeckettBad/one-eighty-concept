import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "180 the Store | A rotating gallery of clothing, objects, and craft",
  description:
    "Retail and event space in a restored 1860 dairy warehouse in Tribeca. Designers in residence, beautifully made objects, everything for sale. Tribeca + Amagansett.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Inter:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
