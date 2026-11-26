import { Clock3, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { site } from "@/lib/site";
import {
  WHATSAPP_ORCAMENTO_URL,
  getInstagramUrl,
  hasAddress,
  hasHours,
  hasInstagram,
  hasMapsEmbed,
  hasWhatsApp,
} from "@/lib/links";

export default function Contato() {
  const instagram = getInstagramUrl();

  return (
    <section id="contato" className="section-pad bg-paper">
      <div className="container-main grid gap-10 lg:grid-cols-2">
        <div>
          <SectionTitle
            eyebrow="Contato"
            title="Vamos conversar sobre o seu próximo projeto."
            description="Use os canais oficiais da empresa para solicitar orçamento e tirar dúvidas."
          />

          <div className="space-y-4">
            {hasAddress ? (
              <div className="sticker sticker-peel flex gap-4 bg-white p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-magenta" />
                <div>
                  <p className="font-bold text-ink">Endereço</p>
                  <p className="mt-1 text-sm text-muted">
                    {site.address}
                    {site.addressComplement ? ` · ${site.addressComplement}` : ""}
                    {site.cep ? ` · CEP ${site.cep}` : ""}
                  </p>
                </div>
              </div>
            ) : (
              <div className="sticker sticker-peel flex gap-4 bg-white p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-magenta" />
                <div>
                  <p className="font-bold text-ink">Localização</p>
                  <p className="mt-1 text-sm text-muted">{site.city}</p>
                </div>
              </div>
            )}

            {hasWhatsApp ? (
              <a
                href={WHATSAPP_ORCAMENTO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker sticker-peel flex gap-4 bg-white p-5 transition hover:-translate-y-0.5"
              >
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#25d366]" />
                <div>
                  <p className="font-bold text-ink">WhatsApp</p>
                  <p className="mt-1 text-sm text-muted">
                    {site.whatsapp || site.phone || "Solicitar orçamento pelo WhatsApp oficial"}
                  </p>
                </div>
              </a>
            ) : (
              <div className="sticker sticker-peel flex gap-4 bg-white p-5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                <div>
                  <p className="font-bold text-ink">Telefone e WhatsApp</p>
                  <p className="mt-1 text-sm text-muted">
                    Informe o número oficial em <code className="text-ink">src/lib/site.ts</code> para ativar os CTAs.
                  </p>
                </div>
              </div>
            )}

            {hasInstagram ? (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker sticker-peel flex gap-4 bg-white p-5 transition hover:-translate-y-0.5"
              >
                <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-magenta" />
                <div>
                  <p className="font-bold text-ink">Instagram</p>
                  <p className="mt-1 text-sm text-muted">@{site.instagramHandle.replace(/^@/, "")}</p>
                </div>
              </a>
            ) : null}

            {hasHours ? (
              <div className="sticker sticker-peel flex gap-4 bg-white p-5">
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                <div>
                  <p className="font-bold text-ink">Horário</p>
                  <p className="mt-1 text-sm text-muted">{site.hours}</p>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="sticker min-h-[360px] overflow-hidden bg-paper-deep">
          {hasMapsEmbed ? (
            <iframe
              title={`Mapa — ${site.name}`}
              src={site.mapsEmbedUrl}
              className="h-full min-h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-4 p-8 text-center">
              <MapPin className="h-10 w-10 text-magenta" />
              <div>
                <p className="display text-2xl text-ink">{site.city}</p>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  O mapa interativo será exibido assim que o endereço oficial for adicionado em{" "}
                  <code className="text-ink">src/lib/site.ts</code>.
                </p>
              </div>
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Abrir Curitiba no Maps
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
