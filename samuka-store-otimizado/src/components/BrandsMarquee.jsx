import Reveal from "./Reveal";
import { brands } from "../data/brands";

const track = [...brands, ...brands];

export default function BrandsMarquee() {
  return (
    <Reveal className="border-t border-zinc-800 py-8">
      <p className="text-center text-[11px] tracking-[0.3em] text-zinc-500 mb-6">
        NOSSAS MARCAS
      </p>
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex items-center gap-14 w-max animate-[marquee_22s_linear_infinite] hover:[animation-play-state:paused]">
          {track.map((brand, i) => (
            <img
              key={`${brand.slug}-${i}`}
              src={`/images/brands/${brand.slug}.avif`}
              alt={i < brands.length ? brand.name : ""}
              aria-hidden={i < brands.length ? undefined : true}
              width={brand.w}
              height="80"
              loading="lazy"
              decoding="async"
              className="logo-fade h-20 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}
