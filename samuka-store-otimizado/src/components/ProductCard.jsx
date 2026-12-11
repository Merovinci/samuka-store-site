import Reveal from "./Reveal";
import { useState } from "react";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { COLOR_PALETTE, formatBRL } from "../data/products";
import ProductImage from "./ProductImage";

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onOpenDetail,
}) {
  const isConsultationOnly = product.category === "tenis";
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart({
      ...product,
      color: selectedColor,
      size: product.sizes[0],
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <Reveal
      onClick={() => onOpenDetail(product)}
      className="bg-transparent border border-white/10 rounded-2xl overflow-hidden cursor-pointer lift flex flex-col"
    >

      <div className="relative">
        <ProductImage
          product={product}
          selectedColor={selectedColor}
          className="aspect-square"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          aria-label={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 backdrop-blur flex items-center justify-center"
        >
          <Heart
            size={16}
            className={isFavorite ? "text-gold" : "text-white"}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="card-info flex-1 p-3 flex flex-col gap-2">
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wide truncate">
            {product.name}
          </p>
          {!isConsultationOnly && (
            <p className="text-gold font-semibold text-sm mt-0.5">
              {formatBRL(product.price)}
            </p>
          )}
        </div>

        {product.colors.length > 1 && (
          <div className="flex gap-1.5" onClick={(e) => e.stopPropagation()}>
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedColor(c)}
                style={{ background: COLOR_PALETTE[c] }}
                title={c}
                aria-label={`Cor ${c}`}
                className={`w-4 h-4 rounded-full border ${
                  selectedColor === c ? "border-gold" : "border-zinc-700"
                }`}
              />
            ))}
          </div>
        )}

        {isConsultationOnly ? (
          <button
            onClick={(event) => {
              event.stopPropagation();
              onOpenDetail({ ...product, initialColor: selectedColor });
            }}
            className="w-full flex items-center justify-center gap-1.5 btn-glass text-xs font-semibold py-2 rounded-full"
          >
            Preço sob consulta
          </button>
        ) : (
          <button
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-1.5 btn-glass text-xs font-semibold py-2 rounded-full"
          >
            {justAdded ? (
              <>
                <Check size={14} /> Adicionado
              </>
            ) : (
              <>
                <ShoppingBag size={14} /> Adicionar
              </>
            )}
          </button>
        )}
      </div>
    </Reveal>
  );
}
