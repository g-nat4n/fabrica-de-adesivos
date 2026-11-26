import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Sticker from "@/components/ui/Sticker";
import { navLinks, services, site } from "@/lib/site";
import {
  WHATSAPP_ORCAMENTO_URL,
  getInstagramUrl,
  hasAddress,
  hasInstagram,
  hasWhatsApp,
} from "@/lib/links";

export default function Footer() {
  const instagram = getInstagramUrl();

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute right-3 top-8 rotate-6 opacity-90 sm:right-6">
        <Sticker color="vinyl" rotate={6}>
          Feito para colar
        </Sticker>
      </div>

      <div className="container-main grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
            {site.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {hasInstagram ? (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Fábrica do Adesivo CWB"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border-2 border-white/15 bg-white/5 text-white transition hover:border-magenta hover:bg-magenta"
              >
                <Instagram className="h-5 w-5" />
              </a>
            ) : null}
            {hasWhatsApp ? (
              <a
                href={WHATSAPP_ORCAMENTO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Fábrica do Adesivo CWB"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border-2 border-white/15 bg-white/5 text-white transition hover:border-[#25d366] hover:bg-[#25d366]"
              >
                <MessageCircle className="h-5 w-5" fill="currentColor" />
              </a>
            ) : null}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-vinyl">Navegação</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-vinyl">Serviços</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            {services.slice(0, 5).map((service) => (
              <li key={service.id}>
                <a href="#servicos" className="transition hover:text-white">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-main flex flex-col gap-4 py-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {hasAddress ? <span>{site.address}</span> : <span>{site.city}</span>}
            <Link href="#contato" className="hover:text-white">
              Contato
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
