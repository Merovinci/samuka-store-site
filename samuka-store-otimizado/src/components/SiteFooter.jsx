import { Instagram, Mail, MapPin } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import {
  STORE_EMAIL,
  STORE_ADDRESS,
  STORE_TAGLINE,
  INSTAGRAM_URL,
} from "../config/store";
import { buildWhatsAppLink, ATTENDANT_MESSAGE } from "../config/whatsapp";

const NAV_LINKS = [
  { key: "home", label: "Início" },
  { key: "products", label: "Produtos" },
  { key: "about", label: "Sobre nós" },
  { key: "contact", label: "Contato" },
];

export default function SiteFooter({ onNavigate, onOpenLegal, aboutRef, contactRef }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800 mt-4">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        <div ref={aboutRef}>
          <div className="flex items-center gap-2 mb-3">
            <img
              src="/images/brand/samuka-store-logo-sm.avif"
              alt=""
              width="36"
              height="36"
              loading="lazy"
              decoding="async"
              className="w-9 h-9 rounded-lg object-cover shrink-0 bg-black ring-1 ring-white/20"
            />
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-base text-white">SAMUKA</span>
              <span className="text-[9px] tracking-[0.2em] text-gold">
                STORE
              </span>
            </div>
          </div>
          <p className="text-sm text-zinc-200 leading-relaxed max-w-xs mb-4">
            {STORE_TAGLINE}
          </p>
          <div className="flex gap-6">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 text-zinc-200 hover:text-gold transition-colors"
            >
              <span className="w-9 h-9 rounded-full border border-zinc-700 flex items-center justify-center">
                <Instagram size={16} />
              </span>
              <span className="text-xs">Instagram</span>
            </a>
            <a
              href={buildWhatsAppLink(ATTENDANT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 text-zinc-200 hover:text-gold transition-colors"
            >
              <span className="w-9 h-9 rounded-full border border-zinc-700 flex items-center justify-center">
                <WhatsAppIcon size={16} />
              </span>
              <span className="text-xs">WhatsApp</span>
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest text-white mb-4">
            NAVEGAÇÃO
          </p>
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link.key}
                onClick={() => onNavigate(link.key)}
                className="text-left text-[15px] text-zinc-200 hover:text-gold transition-colors w-fit"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div ref={contactRef}>
          <p className="text-xs font-semibold tracking-widest text-white mb-4">
            CONTATO
          </p>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-[15px] text-zinc-200">
              <Mail size={14} className="text-gold shrink-0" />
              {STORE_EMAIL}
            </div>
            <div className="flex items-center gap-2 text-[15px] text-zinc-200">
              <MapPin size={14} className="text-gold shrink-0" />
              {STORE_ADDRESS}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800 py-5">
        <nav aria-label="Documentos legais" className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-4 text-sm text-zinc-200">

          {[["privacidade", "Política de Privacidade"], ["termos", "Termos e Condições"], ["cookies", "Política de Cookies"]].map(([id, label]) => (

            <button key={id} onClick={() => onOpenLegal(id)} className="hover:text-gold transition-colors">

              {label}

            </button>

          ))}

        </nav>
        <p className="text-center text-sm text-zinc-300">
          © {year} Samuka Store — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
