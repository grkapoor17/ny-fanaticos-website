import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl = "https://www.nyfanaticos.com";
const title = "NY Fanaticos | Football in New York City";
const description =
  "NY Fanaticos is an amateur football club in New York City. Fixtures, results, the squad and how to join.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | NY Fanaticos" },
  description,
  openGraph: { title, description, url: siteUrl, siteName: "NY Fanaticos", locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Font variables go on <html> so the theme's --font-* tokens (defined on :root) can resolve them.
    <html lang="en" className={`${bebas.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
