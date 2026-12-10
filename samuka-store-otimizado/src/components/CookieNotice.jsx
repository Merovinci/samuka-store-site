import { useState } from "react";

const KEY = "samuka_cookie_notice";

const alreadySeen = () => {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return true;
  }
};

export default function CookieNotice({ onLearnMore }) {
  const [open, setOpen] = useState(() => !alreadySeen());
  if (!open) return null;

  const accept = () => {
    try {
      window.localStorage.setItem(KEY, "1");
    } catch {
      /* sem armazenamento disponível */
    }
    setOpen(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="glass-bar fixed bottom-4 left-3 right-20 sm:right-auto sm:left-5 sm:max-w-md z-40 rounded-2xl p-4"
    >
      <p className="text-xs sm:text-sm text-zinc-100 leading-relaxed">
        Não usamos cookies de publicidade nem de rastreamento. Guardamos no seu navegador apenas o que o site precisa para funcionar, como seus favoritos.
      </p>
      <div className="flex items-center gap-4 mt-3">
        <button onClick={accept} className="btn-glass text-xs px-5 py-2 rounded-full">
          Entendi
        </button>
        <button onClick={onLearnMore} className="text-xs text-zinc-200 underline underline-offset-2 hover:text-gold">
          Saiba mais
        </button>
      </div>
    </div>
  );
}
