import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";

// Mulish (a free look-alike of Avenir Next) is the one typeface for the whole site.
// It's a variable font, so every weight is available. The older font variables
// (--font-montserrat etc.) are pointed at it in globals.css.
const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Berg Hansen - Executive Search - Professional Recruitment",
  description:
    "We are an Executive Search and Professional Recruitment firm serving European clients with an established footprint in North America as well as those looking to enter these markets.",
  icons: {
    icon: [
      { url: "/seo/favicon-32.png", sizes: "32x32" },
      { url: "/seo/favicon-192.png", sizes: "192x192" },
    ],
    apple: "/seo/apple-touch-icon.png",
  },
  openGraph: {
    title: "Berg Hansen - Executive Search - Professional Recruitment",
    description:
      "We are an Executive Search and Professional Recruitment firm serving European clients with an established footprint in North America as well as those looking to enter these markets.",
    siteName: "Berg Hansen",
    locale: "en_US",
    type: "website",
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
      className={`${mulish.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
