import { useState } from "react";
import { ChevronLeft, Share2, Heart, Star, Check, Link2 } from "lucide-react";
import { COLOR_PALETTE, formatBRL } from "../data/products";
import {
  buildShoeConsultationMessage,
  buildWhatsAppLink,
} from "../config/whatsapp";
import ProductImage from "./ProductImage";

export default function ProductDetail({
  product,
  isFavorite,
  onToggleFavorite,
  onBack,
  onAddToCart,
}) {
  const isConsultationOnly = product.category === "tenis";
  const initialColor = product.colors.includes(product.initialColor)
    ? product.initialColor
    : product.colors[0];
  const [color, setColor] = useState(initialColor);
  const [size, setSize] = useState(
    product.sizes[Math.floor(product.sizes.length / 2)]
  );
  const [added, setAdded] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleAdd = () => {
    onAddToCart({ ...product, color, size });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleShare = async () => {
    const shareData = {
      title: product.name,
      text: isConsultationOnly
        ? `${product.name} — Preço sob consulta na Samuka Store`
        : `${product.name} — ${formatBRL(product.price)} na Samuka Store`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
    }
  };

  return (
    <div className="max-w-6xl mx-auto md:pt-6">
      <div className="flex items-center justify-between px-4 md:px-8 py-3">
        <button
          onClick={onBack}
          aria-label="Voltar"
          className="w-8 h-8 flex items-center justify-center"
        >
          <ChevronLeft size={22} className="text-white" />
        </button>
        <div className="flex items-center gap-3 relative">
          <button
            onClick={handleShare}
            aria-label="Compartilhar produto"
            className="text-white"
          >
            {linkCopied ? (
              <Link2 size={18} className="text-gold" />
            ) : (
              <Share2 size={18} />
            )}
          </button>
          {linkCopied && (
            <span className="absolute top-6 right-6 text-[10px] text-gold bg-black border border-gold/40 rounded-full px-2 py-0.5 whitespace-nowrap">
              Link copiado!
            </span>
          )}
          <button
            onClick={() => onToggleFavorite(product.id)}
            aria-label={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          >
            <Heart
              size={18}
              className={isFavorite ? "text-gold" : "text-white"}
              fill={isFavorite ? "currentColor" : "none"}
            />
          </button>
        </div>
      </div>

      <div className="md:flex md:gap-10 md:items-start md:px-8">

        <ProductImage
          product={product}
          selectedColor={color}
          className="w-full aspect-square mx-auto md:w-[45%] md:rounded-2xl md:sticky md:top-24"
          iconSize={64}
          large
          priority
        />

        <div className="px-4 md:px-0 py-5 md:py-2 md:flex-1 md:max-w-lg">
          <h2 className="text-lg md:text-2xl font-semibold text-white">
            {product.name}
          </h2>

          <div className="flex items-center justify-between mt-1 mb-3">
            {!isConsultationOnly && (
              <p className="text-gold text-xl md:text-2xl font-bold">
                {formatBRL(product.price)}
              </p>
            )}
            <div className={`flex items-center gap-1 ${isConsultationOnly ? "ml-auto" : ""}`}>
              <div className="flex text-gold">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={
                      i <= Math.round(product.rating) ? "currentColor" : "none"
                    }
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span className="text-xs text-zinc-500">
                ({product.reviews})
              </span>
            </div>
          </div>

          <p className="text-sm text-zinc-400 leading-relaxed mb-5">
            {product.description}
          </p>

          <p className="text-xs text-zinc-500 mb-2 tracking-wide">
            COR: <span className="text-white">{color}</span>
          </p>
          <div className="flex gap-2 mb-5">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                style={{ background: COLOR_PALETTE[c] }}
                className={`w-8 h-8 rounded-full border-2 ${
                  color === c ? "border-gold" : "border-zinc-700"
                }`}
                title={c}
                aria-label={`Cor ${c}`}
              />
            ))}
          </div>

          <p className="text-xs text-zinc-500 mb-2 tracking-wide">TAMANHO</p>
          <div className="flex gap-2 mb-8 flex-wrap">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`px-3 py-1.5 rounded-lg text-xs border ${
                  size === s
                    ? "bg-gold text-black border-gold font-semibold"
                    : "border-zinc-700 text-zinc-300"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {isConsultationOnly ? (
            <a
              href={buildWhatsAppLink(
                buildShoeConsultationMessage(product.name, size, color)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-glass font-semibold py-3 rounded-full flex items-center justify-center gap-2"
            >
              Preço sob consulta
            </a>
          ) : (
            <button
              onClick={handleAdd}
              className="w-full btn-glass font-semibold py-3 rounded-full flex items-center justify-center gap-2"
            >
              {added ? (
                <>
                  <Check size={18} /> Adicionado!
                </>
              ) : (
                "Adicionar ao Carrinho"
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
