import { useEffect, useState } from "react";
import WhatsAppIcon from "./WhatsAppIcon";
import { buildWhatsAppLink, ATTENDANT_MESSAGE } from "../config/whatsapp";

export default function WhatsAppButton() {
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const on = (e) => setTyping(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
    const off = () => setTyping(false);
    window.addEventListener("focusin", on);
    window.addEventListener("focusout", off);
    return () => {
      window.removeEventListener("focusin", on);
      window.removeEventListener("focusout", off);
    };
  }, []);

  if (typing) return null;

  return (
    <a
      href={buildWhatsAppLink(ATTENDANT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-pulse fixed bottom-5 right-5 z-30 flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white shadow-lg shadow-black/50 rounded-full p-3.5 sm:px-5 transition-transform hover:scale-105"
      aria-label="Falar com um atendente pelo WhatsApp"
    >
      <WhatsAppIcon size={28} />
      <span className="hidden sm:inline text-sm font-semibold">
        Precisa de ajuda?
      </span>
    </a>
  );
}
