import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import FloatingWhatsApp from "./FloatingWhatsApp";
import IntroSplash from "./IntroSplash";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full max-w-full overflow-x-clip">
      <IntroSplash />
      <Header />
      <main className="relative w-full overflow-x-hidden">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
