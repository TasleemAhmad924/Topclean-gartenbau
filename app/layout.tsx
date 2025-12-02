import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import CookieNotice from "@/app/components/CookieNotice";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  title:
    "Topclean Garten- & Landschaftsbau Lübeck | Gartenpflege, Neubau & Bepflanzung",
  description:
    "Topclean Garten- & Landschaftsbau in Lübeck: Neubau, Gartenpflege, Bepflanzung, Rollrasen und Abo-Systeme für Privat- & Gewerbekunden – zuverlässig, regional und transparent.",
  metadataBase: new URL("https://topclean-gartenbau.de"),
  openGraph: {
    title: "Topclean Garten- & Landschaftsbau Lübeck",
    description:
      "Ihr Partner für hochwertige Außenanlagen in Lübeck: Gartenbau, Pflege, Bepflanzung, Pflasterarbeiten und Rollrasen – transparent, pünktlich, professionell.",
    url: "https://topclean-gartenbau.de/",
    siteName: "Topclean Garten- & Landschaftsbau",
    images: [
      {
        url: "/og-image.jpg", // make sure /public/og-image.jpg exists
        width: 1200,
        height: 630
      }
    ],
    locale: "de_DE",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-[#D4E87C] selection:text-[#1A2E22]`}
      >
        <Navigation />
        {children}
        <Footer />
        <CookieNotice />
        <FloatingWhatsAppButton />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-SMDP69VX1V"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-SMDP69VX1V');
          `}
        </Script>
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Topclean Garten- & Landschaftsbau",
              url: "https://topclean-gartenbau.de/",
              image: "https://topclean-gartenbau.de/og-image.jpg",
              telephone: "+49 15560 657183",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Schwartauer Allee 99",
                postalCode: "23554",
                addressLocality: "Lübeck",
                addressCountry: "DE"
              },
              areaServed: "Lübeck und 100 km Umkreis",
              openingHours: "Mo-Sa 07:00-17:00",
              sameAs: [
                "https://www.instagram.com/garten_landschaftsbau.topclean/"
              ],
              description:
                "Gartenbau, Gartenpflege, Bepflanzung, Rollrasen und Pflege-Abos in Lübeck und Umgebung – transparent, pünktlich und professionell."
            })
          }}
        />
      </body>
    </html>
  );
}
