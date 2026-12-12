import "./globals.css";
import { Marcellus, Hind_Siliguri } from "next/font/google";
import { SHOP_NAME, PUBLIC_URL, EMAIL, PHONE } from "@/lib/config";

const head = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-head" });
const body = Hind_Siliguri({ weight: ["400", "500", "600"], subsets: ["latin", "bengali"], variable: "--font-body" });

const SITE_TITLE = `${SHOP_NAME} | Pet Accessories, Home Decor & Electrical Gadgets`;
const SITE_DESC = "Shop pet accessories, home decor, electrical gadgets, wearables, gaming and everyday accessories from Nova Mart LLC. Quality products, fair prices, delivery across the USA.";

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#7B5A4A" };

export const metadata = {
  metadataBase: new URL(PUBLIC_URL),
  title: { default: SITE_TITLE, template: `%s | ${SHOP_NAME}` },
  description: SITE_DESC,
  applicationName: SHOP_NAME,
  keywords: ["Nova Mart LLC", "online shop USA", "pet accessories", "home decor", "electrical gadgets", "wearables", "gaming accessories", "buy online"],
  authors: [{ name: SHOP_NAME }],
  creator: SHOP_NAME,
  publisher: SHOP_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", siteName: SHOP_NAME, locale: "en_US", url: PUBLIC_URL,
    title: SITE_TITLE, description: SITE_DESC,
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESC },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  // Google search e ei icon (favicon) dekhay. Square PNG, 48px er beshi.
  icons: { icon: "/brand/favicon.png", shortcut: "/brand/favicon.png", apple: "/brand/favicon.png" },
};

// Google er jonno business info (Organization). Ekhane bodle dile site e sob page e update hobe.
const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SHOP_NAME,
  legalName: "Nova Mart LLC",
  url: PUBLIC_URL,
  // Google search e logo dekhate ei property lage
  logo: `${PUBLIC_URL}/brand/favicon.png`,
  image: `${PUBLIC_URL}/brand/favicon.png`,
  email: EMAIL,
  telephone: "+1-505-575-0608",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1209 Mountain Road PL NE, STE R",
    addressLocality: "Albuquerque",
    addressRegion: "NM",
    postalCode: "87110",
    addressCountry: "US",
  },
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: EMAIL, telephone: "+1-505-575-0608", availableLanguage: "English" },
};
const siteLd = { "@context": "https://schema.org", "@type": "WebSite", name: SHOP_NAME, url: PUBLIC_URL };
const safeJson = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${head.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(orgLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(siteLd) }} />
        {children}
      </body>
    </html>
  );
}
