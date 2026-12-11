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
  const [useFullSize, setUseFullSize] = useState(false);
  const [failed, setFailed] = useState(false);
  const thumbnail = full && !large ? full.replace(/\.avif$/, "-sm.avif") : full;
  const src = useFullSize ? full : thumbnail;

  useEffect(() => {
    setFailed(false);
    setUseFullSize(false);
  }, [full, large]);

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
          onError={() => {
            if (src !== full) setUseFullSize(true);
            else setFailed(true);
          }}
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
