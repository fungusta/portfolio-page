import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { Nunito_Sans, Source_Serif_4 } from 'next/font/google'
import { UMAMI_DOMAINS, UMAMI_SCRIPT_SRC, UMAMI_WEBSITE_ID } from "@/constants/analytics";

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-nunito-sans', // This creates the CSS variable
})

// Reading text (headings and paragraphs); Nunito Sans stays for small UI text such as the nav and dates
const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  display: 'swap',
  axes: ['opsz'],
  variable: '--font-source-serif',
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.peterjosephfung.com"),
  title: "Peter Fung | Software Engineer",
  description: "Software engineer who loves to build fun and interesting apps, from AI-powered tools to mobile apps.",
  openGraph: {
    title: "Peter Fung | Software Engineer",
    description: "Software engineer who loves to build fun and interesting apps, from AI-powered tools to mobile apps.",
    url: "https://www.peterjosephfung.com",
    siteName: "Peter Fung",
    images: [
      {
        url: "/images/link-preview.png",
        width: 1200,
        height: 630,
        alt: "Peter Fung portfolio preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peter Fung | Software Engineer",
    description: "Software engineer who loves to build fun and interesting apps, from AI-powered tools to mobile apps.",
    images: ["/images/link-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunitoSans.variable} ${sourceSerif.variable}`}>
      <body className="font-serif">
        {children}
        <Script
          src={UMAMI_SCRIPT_SRC}
          data-website-id={UMAMI_WEBSITE_ID}
          data-domains={UMAMI_DOMAINS}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
