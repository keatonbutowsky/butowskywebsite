import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./holidays.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-holiday",
  display: "swap",
});

const title = "Happy Holidays from the Butowskys";
const description = "Wishing you warmth, joy, and a wonderful holiday season.";
const image = {
  url: "/holidays/butowsky-holiday-2026.jpg",
  width: 1536,
  height: 2048,
  alt: "Keaton and Megan Butowsky",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://holidays.butowsky.com"),
  title,
  description,
  robots: { index: false, follow: false },
  alternates: {
    canonical: "https://holidays.butowsky.com",
  },
  openGraph: {
    title,
    description,
    url: "https://holidays.butowsky.com",
    siteName: "The Butowskys",
    type: "website",
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image.url],
  },
};

export default function HolidaysLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className={`${cormorant.variable} holiday-root`}>{children}</div>;
}
