import { useEffect, useState } from "react";
import { Shirt } from "lucide-react";

export default function ProductImage({
  product,
  selectedColor,
  className = "",
  iconSize = 38,
  large = false,
  priority = false,
}) {
  const color = selectedColor || product.colors?.[0];
  const full = product.images?.[color];
  const src = full && !large ? full.replace(/\.avif$/, "-sm.avif") : full;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    const side = large ? 800 : 384;
    return (
      <div className={`overflow-hidden ${className}`}>
        <img
          src={src}
          alt={`${product.name} - ${color}`}
          width={side}
          height={side}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchpriority={priority ? "high" : undefined}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`bg-gradient-to-br ${
        product.fallbackGradient || "from-zinc-800 to-zinc-950"
      } flex items-center justify-center ${className}`}
    >
      <Shirt className="text-gold/70" size={iconSize} strokeWidth={1.25} />
    </div>
  );
}
