import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import FloatingWhatsApp from "./FloatingWhatsApp";
import IntroSplash from "./IntroSplash";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <IntroSplash />
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
