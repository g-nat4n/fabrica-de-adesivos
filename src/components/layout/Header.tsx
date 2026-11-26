"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "@/components/ui/Logo";
import { navLinks } from "@/lib/site";
import { WHATSAPP_ORCAMENTO_URL, hasWhatsApp } from "@/lib/links";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const startCollage = () => setStuck(true);
    const onIntroDone = () => startCollage();

    window.addEventListener("site-intro-done", onIntroDone);
    const fallback = window.setTimeout(startCollage, 3200);

    return () => {
      window.removeEventListener("site-intro-done", onIntroDone);
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full max-w-full overflow-x-clip">
      <div
        className={`header-collage w-full transition duration-500 ${
          stuck ? "header-collage-stuck" : ""
        } ${
          solid
            ? "border-b border-ink/10 bg-paper/95 shadow-[0_12px_30px_rgba(14,14,14,0.08)] backdrop-blur-md"
            : "bg-ink/25 backdrop-blur-[2px]"
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-x-6 top-0 h-2 origin-left rounded-b-sm transition duration-700 md:inset-x-10 ${
            stuck ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          } ${solid ? "bg-vinyl/80" : "bg-vinyl"}`}
        />

        <div className="container-main relative flex h-[76px] items-center justify-between md:h-[84px]">
          <Link
            href="#inicio"
            className={`relative z-10 transition duration-700 ${
              stuck ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-6 -rotate-6 opacity-0"
            }`}
            onClick={() => setOpen(false)}
          >
            <Logo tone={solid ? "dark" : "light"} />
            <span
              className={`pointer-events-none absolute -right-3 -top-2 h-5 w-10 rotate-12 tape transition duration-700 ${
                stuck ? "opacity-100" : "opacity-0"
              }`}
            />
          </Link>

          <div
            className={`pointer-events-none absolute left-1/2 top-3 hidden -translate-x-1/2 xl:block ${
              stuck ? "anim-sticker-drop" : "opacity-0"
            }`}
          >
            <span className="sticker sticker-peel inline-flex bg-magenta px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
              Cola e destaca
            </span>
          </div>

          <nav
            className={`hidden items-center gap-6 transition duration-700 lg:flex ${
              stuck ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: stuck ? "180ms" : "0ms" }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link group relative px-1 py-2 text-sm font-bold transition ${
                  solid ? "text-ink/70 hover:text-ink" : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[3px] origin-left scale-x-0 transition duration-300 group-hover:scale-x-100 ${
                    solid ? "bg-ink" : "bg-vinyl"
                  }`}
                />
                <span className="pointer-events-none absolute -left-1 -top-1 h-2 w-2 scale-0 rounded-[1px] bg-magenta transition duration-300 group-hover:scale-100" />
              </a>
            ))}
            <a
              href={hasWhatsApp ? WHATSAPP_ORCAMENTO_URL : "#contato"}
              target={hasWhatsApp ? "_blank" : undefined}
              rel={hasWhatsApp ? "noopener noreferrer" : undefined}
              className={`btn btn-vinyl transition duration-300 hover:-translate-y-0.5 ${
                stuck ? "translate-y-0 rotate-0 opacity-100" : "translate-y-5 rotate-3 opacity-0"
              }`}
              style={{ transitionDelay: stuck ? "280ms" : "0ms" }}
            >
              Solicitar orçamento
            </a>
          </nav>

          <button
            type="button"
            className={`relative z-10 rounded-[3px] border-2 p-2 transition duration-700 lg:hidden ${
              solid ? "border-ink/15 bg-white text-ink" : "border-white/30 bg-white/10 text-white"
            } ${stuck ? "opacity-100" : "opacity-0"}`}
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-paper lg:hidden">
          <nav className="container-main flex flex-col gap-2 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-[3px] px-3 py-3 text-base font-bold transition hover:bg-vinyl"
              >
                {link.label}
              </a>
            ))}
            <a
              href={hasWhatsApp ? WHATSAPP_ORCAMENTO_URL : "#contato"}
              target={hasWhatsApp ? "_blank" : undefined}
              rel={hasWhatsApp ? "noopener noreferrer" : undefined}
              onClick={() => setOpen(false)}
              className="btn btn-vinyl mt-2"
            >
              Solicitar orçamento
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
