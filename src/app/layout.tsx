import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://joshual.tech"),
  title: "Adalberto León | Full Stack Developer & Automation",
  description: "Portafolio profesional de Adalberto León (JoshuaDev). Diseño y desarrollo de aplicaciones web a medida, APIs y automatización de procesos.",
  keywords: [
    "Adalberto Leon",
    "Adalberto Leon Barranquilla",
    "JoshuaDev",
    "Full Stack Developer",
    "Desarrollador Laravel",
    "Desarrollador Next.js",
    "Web Scraping Puppeteer",
    "Automatizacion de procesos",
    "Barranquilla Colombia"
  ],
  authors: [{ name: "Adalberto León (Joshua)" }],
  creator: "Adalberto León",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Adalberto León | Full Stack Developer",
    description: "Desarrollo de software a medida, APIs de alto rendimiento y automatizaciones operacionales.",
    url: "https://joshual.tech",
    siteName: "JoshuaDev Portfolio",
    locale: "es_CO",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${outfit.variable} ${jakarta.variable}`}>
        {/* Security protection script using Next.js Script optimizer */}
        <Script id="security-block" strategy="afterInteractive">
          {`
            document.addEventListener('contextmenu', e => e.preventDefault());
            document.addEventListener('keydown', e => {
              if (
                e.key === 'F12' ||
                (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) ||
                (e.ctrlKey && (e.key === 'U' || e.key === 'u'))
              ) {
                e.preventDefault();
              }
            });
          `}
        </Script>
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
