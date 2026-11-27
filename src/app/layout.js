import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Providers from "@/components/layout/Providers";
import { siteData } from "@/data/siteData";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const title = `${siteData.studioName} | Boutique Fitness & Wellness Studio`;

export const metadata = {
  metadataBase: new URL(siteData.url),
  title,
  description: siteData.description,
  openGraph: {
    title,
    description: siteData.description,
    url: "/",
    siteName: siteData.studioName,
    type: "website",
    locale: "en",
    images: [
      {
        url: "/images/hero/hero.jpg",
        width: 2200,
        height: 1467,
        alt: "A woman stretching in a bright, sunlit boutique fitness studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteData.description,
    images: ["/images/hero/hero.jpg"],
  },
};

export const viewport = {
  themeColor: "#F5F1E9",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-svh antialiased">
        <Providers>
          <a
            href="#main"
            className="fixed left-4 top-4 z-[100] -translate-y-20 bg-forest px-4 py-3 text-ivory transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
