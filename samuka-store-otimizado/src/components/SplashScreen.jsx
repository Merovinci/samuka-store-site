import { useEffect, useState } from "react";

const AUTO_EXIT_MS = 3000;
const AUTO_FINISH_MS = 3500;

export default function SplashScreen({ onFinish }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), AUTO_EXIT_MS);
    const finishTimer = setTimeout(onFinish, AUTO_FINISH_MS);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  const skip = () => {
    setExiting(true);
    setTimeout(onFinish, 400);
  };

  return (
    <div
      onClick={skip}
      className={`fixed inset-0 z-50 bg-black flex flex-col items-center justify-center px-8 cursor-pointer transition-opacity duration-500 ease-out ${
        exiting ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/25 via-black to-black" />

      <img
        src="/images/brand/samuka-store-logo.avif"
        alt="Samuka Store"
        width="512"
        height="702"
        fetchpriority="high"
        decoding="sync"
        className="relative w-44 sm:w-56 md:w-64 rounded-2xl opacity-0 animate-[logoIntro_1.1s_ease-out_forwards]"
      />

      <p className="relative mt-7 text-[11px] sm:text-xs tracking-[0.3em] text-zinc-100 text-center px-4 py-2 rounded-full bg-black/55 [text-shadow:0_2px_10px_rgba(0,0,0,0.95)] opacity-0 animate-[taglineIntro_0.9s_ease-out_1s_forwards]">
        ESTILO QUE IMPÕE. QUALIDADE QUE FICA.
      </p>

      <p className="relative mt-12 text-[10px] text-zinc-400 [text-shadow:0_1px_6px_rgba(0,0,0,0.9)] opacity-0 animate-[taglineIntro_0.9s_ease-out_1.8s_forwards]">
        toque para continuar
      </p>
    </div>
  );
}
