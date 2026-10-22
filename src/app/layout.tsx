import type { Metadata, Viewport } from "next";
import { Amiri, Fraunces, Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { siteConfig } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DARS School & Madrasah — One institution, two paths of learning",
    template: "%s | DARS School & Madrasah",
  },
  description: siteConfig.description,
  applicationName: siteConfig.fullName,
  keywords: [
    "morning school",
    "evening madrasah",
    "Islamic education",
    "Qur'an studies",
    "Hifz",
    "Tajweed",
    "Arabic",
    "school admissions",
    "madrasah admissions",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: siteConfig.fullName,
    title: "DARS School & Madrasah — One institution, two paths of learning",
    description: siteConfig.description,
    images: [
      {
        url: "/images/school-hero.webp",
        width: 1800,
        height: 1200,
        alt: "A calm classroom in the morning school.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DARS School & Madrasah",
    description: siteConfig.description,
    images: ["/images/school-hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#123A2C",
  colorScheme: "light",
};

const organisationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: siteConfig.fullName,
  alternateName: siteConfig.name,
  description: siteConfig.description,
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  department: [
    {
      "@type": "EducationalOrganization",
      name: `${siteConfig.name} Morning School`,
      description: siteConfig.divisions.school.summary,
    },
    {
      "@type": "EducationalOrganization",
      name: `${siteConfig.name} Evening Madrasah`,
      description: siteConfig.divisions.madrasah.summary,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${amiri.variable}`}
    >
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema) }}
        />
      </body>
    </html>
  );
}
