import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import SiteLayout from "@/components/layout/SiteLayout";
import { site } from "@/lib/site";
import "@/styles/globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fabricadoadesivocwb.com.br"),
  title: {
    default: `${site.name} | Comunicação Visual em Curitiba`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "comunicação visual Curitiba",
    "adesivos Curitiba",
    "fachadas comerciais",
    "adesivação de vitrines",
    "envelopamento",
    "Fábrica do Adesivo CWB",
  ],
  openGraph: {
    title: `${site.name} | Comunicação Visual`,
    description: site.description,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/hero/fachada.jpg",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/images/hero/fachada.jpg"],
  },
  icons: {
    icon: [
      { url: "/images/logo/logo.jpg", type: "image/jpeg" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/images/logo/logo.jpg" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${outfit.variable} ${syne.variable}`}>
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
