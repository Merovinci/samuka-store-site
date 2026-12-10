import Reveal from "./Reveal";
import { useState } from "react";
import { Shirt, Layers, Gem, LayoutGrid } from "lucide-react";
import { CATEGORIES, ACCESSORY_SUBCATEGORIES } from "../data/products";

const CATEGORY_ICONS = {
  todas: LayoutGrid,
  camisetas: Shirt,
  moletons: Shirt,
  calcas: Layers,
  acessorios: Gem,
};

function CategoryCircle({ category, isActive, onClick }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = CATEGORY_ICONS[category.id] || Shirt;
  const showImage = Boolean(category.image) && !imgFailed;

  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 shrink-0 w-[76px]"
    >
      <div
        className={`w-16 h-16 aspect-square shrink-0 rounded-full overflow-hidden flex items-center justify-center transition-all ${
          isActive
            ? "ring-2 ring-gold"
            : "ring-1 ring-zinc-700"
        } ${showImage ? "" : "bg-bg-soft"}`}
      >
        {showImage ? (
          <img
            src={category.image}
            alt={category.label}
            width="64"
            height="64"
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <Icon size={22} className="text-gold" strokeWidth={1.5} />
        )}
      </div>
      <span
        className={`text-xs text-center leading-tight ${
          isActive ? "text-gold font-semibold" : "text-zinc-400"
        }`}
      >
        {category.label}
      </span>
    </button>
  );
}

export default function CategoryFilter({
  activeCategory,
  onSelectCategory,
  activeSubcategory,
  onSelectSubcategory,
}) {
  return (
    <Reveal>

      <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 md:px-8 pt-2 pb-4 [&>:first-child]:ml-auto [&>:last-child]:mr-auto">
        <CategoryCircle
          category={{ id: "todas", label: "Todas" }}
          isActive={!activeCategory}
          onClick={() => {
            onSelectCategory(null);
            onSelectSubcategory(null);
          }}
        />
        {CATEGORIES.map((c) => (
          <CategoryCircle
            key={c.id}
            category={c}
            isActive={activeCategory === c.id}
            onClick={() => {
              onSelectCategory(c.id);
              onSelectSubcategory(null);
            }}
          />
        ))}
      </div>

      {activeCategory === "acessorios" && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 md:px-8 pb-4 [&>:first-child]:ml-auto [&>:last-child]:mr-auto">
          <button
            onClick={() => onSelectSubcategory(null)}
            className={`px-3 py-1 rounded-full text-[11px] shrink-0 border transition-colors ${
              !activeSubcategory
                ? "border-gold text-gold"
                : "border-zinc-800 text-zinc-500"
            }`}
          >
            Todos
          </button>
          {ACCESSORY_SUBCATEGORIES.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelectSubcategory(s.id)}
              className={`px-3 py-1 rounded-full text-[11px] shrink-0 border transition-colors ${
                activeSubcategory === s.id
                  ? "border-gold text-gold"
                  : "border-zinc-800 text-zinc-500"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </Reveal>
  );
}
