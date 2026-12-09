import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { shop } from "./shop";

const serif = Playfair_Display({
  variable: "--font-serif-display",
  subsets: ["latin"],
});

const sans = Inter({
  variable: "--font-sans-body",
  subsets: ["latin"],
});

const title = `Tailor in ${shop.area}, ${shop.city} | Clothes Alteration – ${shop.name}`;
const description = `${shop.name} – tailor & alteration shop in ${shop.area}, ${shop.city} (${shop.cityAlt}), Outer Ring Road. Alteration of new & old clothes: shirt size alteration, blouse fitting, pant hemming, skirt, saree fall-pico, kurti & dress. Call ${shop.phone}.`;

export const metadata: Metadata = {
  metadataBase: new URL(shop.siteUrl),
  title: {
    default: title,
    template: `%s | ${shop.name}`,
  },
  description,
  applicationName: shop.name,
  authors: [{ name: shop.owner }],
  keywords: [
    `tailor in ${shop.city}`,
    `tailor in ${shop.cityAlt}`,
    `tailor in ${shop.area}`,
    `alteration tailor ${shop.area} ${shop.cityAlt}`,
    `tailor near Outer Ring Road ${shop.cityAlt}`,
    shop.nameLocal,
    `City Fashion Tailors`,
    `tailor near me`,
    `tailor shop ${shop.area}`,
    `clothes alteration ${shop.city}`,
    `clothes alteration ${shop.cityAlt}`,
    `alteration shop near me`,
    `new shirt alteration`,
    `shirt size alteration`,
    `reduce shirt size`,
    `shirt too big alteration`,
    `shirt too tight alteration`,
    `blouse alteration`,
    `blouse stitching`,
    `blouse fitting`,
    `pant alteration`,
    `jeans hemming`,
    `pant length shortening`,
    `skirt alteration`,
    `saree fall pico`,
    `saree blouse stitching`,
    `kurti alteration`,
    `dress alteration`,
    `lehenga alteration`,
    `old clothes alteration`,
    `clothes repair`,
    `zip repair`,
    `ladies tailor`,
    `gents tailor`,
    `stitching shop`,
    `custom tailoring`,
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: shop.name,
    title,
    description,
    images: [{ url: shop.photo, alt: shop.photoAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shop.photo],
  },
  // After adding the site to Google Search Console, paste the code here:
  // verification: { google: "YOUR_CODE" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8b3a3a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
