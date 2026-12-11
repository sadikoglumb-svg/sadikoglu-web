import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const TITLE = "Sadıkoğlu İnşaat | 1965'ten bu yana Kadıköy'de konut";
const DESCRIPTION =
  "1965'ten bu yana Kadıköy'de kat karşılığı ve kentsel dönüşüm. Fenerbahçe, Feneryolu, Göztepe, Suadiye ve Bostancı'da 90+ bina teslim ettik.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    "sadıkoğlu inşaat, kadıköy müteahhit, kat karşılığı inşaat, kentsel dönüşüm kadıköy, fenerbahçe müteahhit, göztepe müteahhit, bostancı konut projesi",
  metadataBase: new URL("https://www.sadikoglu.com.tr"),
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/",
    siteName: "Sadıkoğlu İnşaat",
    locale: "tr_TR",
    images: [{ url: "/images/projeler/fenerbahce-apt-marti/foto-1.webp", alt: "Martı Konakları, Fenerbahçe" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
