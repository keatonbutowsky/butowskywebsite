import type { Metadata } from "next";
import { Inter, Overpass, Overpass_Mono } from "next/font/google";
import personSchema from "@/lib/person-schema.json";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const overpass = Overpass({
  subsets: ["latin"],
  variable: "--font-overpass",
});

const overpassMono = Overpass_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
});

const siteTitle = "Keaton Butowsky";
const siteDescription =
  "Investments. Real estate. Artificial intelligence. The personal site of Keaton Butowsky.";

export const metadata: Metadata = {
  metadataBase: new URL("https://butowsky.com"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: "Investments. Real estate. Artificial intelligence.",
    url: "https://butowsky.com",
    siteName: siteTitle,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: "Investments. Real estate. Artificial intelligence.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${overpass.variable} ${overpassMono.variable}`}
    >
      <head>
        <link rel="canonical" href="https://butowsky.com/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
