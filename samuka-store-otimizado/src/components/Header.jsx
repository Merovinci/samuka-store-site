import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Search, Heart, ShoppingBag, X } from "lucide-react";
import { formatBRL, normalizeCatalogSearch } from "../data/products";

const NAV_LINKS = [
  { key: "home", label: "Início" },
  { key: "products", label: "Produtos" },
  { key: "about", label: "Sobre" },
  { key: "contact", label: "Contato" },
];

export default function Header({
  onLogoClick,
  onCartClick,
  onFavoritesClick,
  onNavigate,
  cartCount,
  favoritesCount,
  searchQuery,
  onSearchChange,
  products = [],
  onSelectSuggestion,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hover, setHover] = useState(null);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  const navRef = useRef(null);
  const target = hover || active;

  useLayoutEffect(() => {
    const el = navRef.current?.querySelector(`[data-k="${target}"]`);
    if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
  }, [target, searchOpen]);

  const go = (key) => {
    setActive(key);
    onNavigate(key);
  };

  const suggestions = useMemo(() => {
    const query = normalizeCatalogSearch(searchQuery);
    if (!query) return [];
    return products.filter((p) =>
      normalizeCatalogSearch(p.name).includes(query)
    );
  }, [searchQuery, products]);

  const closeSearch = () => {
    setSearchOpen(false);
    onSearchChange("");
  };

  const handleSelectSuggestion = (product) => {
    onSelectSuggestion(product);
    closeSearch();
  };

  return (
    <header className="sticky top-0 z-20 px-3 md:px-6 pt-3">
      <div className="glass-bar max-w-7xl mx-auto flex items-center justify-between gap-3 rounded-full pl-3 pr-2 md:pl-5 md:pr-3 py-2">
        {searchOpen ? (
          <div className="flex-1 relative">
            <div className="flex items-center gap-2">
              <Search size={16} className="text-zinc-500 shrink-0" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar produtos..."
                aria-label="Buscar produtos"
                className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
              />
              <button onClick={closeSearch} aria-label="Fechar busca">
                <X size={18} className="text-zinc-500" />
              </button>
            </div>

            {searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-bg-soft border border-zinc-800 rounded-xl overflow-hidden shadow-lg shadow-black/50 max-h-80 overflow-y-auto">
                {suggestions.length === 0 ? (
                  <p className="text-xs text-zinc-500 px-4 py-3">
                    Nenhum produto encontrado.
                  </p>
                ) : (
                  suggestions.map((product) => (
                    <button
                      key={product.id}
                      onMouseDown={() => handleSelectSuggestion(product)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-black/40 transition-colors border-b border-zinc-800 last:border-b-0"
                    >
                      <span className="text-sm text-white truncate">
                        {product.name}
                      </span>
                      {product.category !== "tenis" && (
                        <span className="text-xs text-gold shrink-0">
                          {formatBRL(product.price)}
                        </span>
                      )}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        ) : (
          <>

            <button
              onClick={() => {
                setActive("home");
                onLogoClick();
              }}
              className="flex items-center gap-2 shrink-0"
            >
              <img
                src="/images/brand/samuka-store-logo-sm.avif"
                alt=""
                width="36"
                height="36"
                decoding="async"
                className="w-9 h-9 rounded-lg object-cover bg-black ring-1 ring-white/20"
              />
              <span className="flex items-baseline gap-1">
                <span className="font-serif text-lg tracking-wide text-white">
                  SAMUKA
                </span>
                <span className="text-[10px] tracking-[0.2em] text-gold">
                  STORE
                </span>
              </span>
            </button>

            {onNavigate && (
              <nav
                ref={navRef}
                onMouseLeave={() => setHover(null)}
                className="hidden md:flex relative items-center mx-auto rounded-full p-1"
              >
                <span
                  aria-hidden="true"
                  className="glass-pill"
                  style={{ transform: `translateX(${pill.x}px)`, width: pill.w }}
                />
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.key}
                    data-k={link.key}
                    onClick={() => go(link.key)}
                    onMouseEnter={() => setHover(link.key)}
                    onFocus={() => setHover(link.key)}
                    onBlur={() => setHover(null)}
                    className={`relative z-10 px-4 py-2 text-sm rounded-full transition-colors ${
                      active === link.key ? "text-gold-light" : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            )}

            <div className="flex items-center gap-1 sm:gap-2 md:ml-0 ml-auto">
              <button className="glass-hit" onClick={() => setSearchOpen(true)} aria-label="Buscar produtos">
                <Search size={20} className="text-white" />
              </button>

              <button onClick={onFavoritesClick} className="glass-hit relative" aria-label="Favoritos">
                <Heart size={20} className="text-white" />
                {favoritesCount > 0 && (
                  <span className="absolute top-0 right-0 bg-gold text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {favoritesCount}
                  </span>
                )}
              </button>

              <button onClick={onCartClick} className="glass-hit relative" aria-label="Carrinho">
                <ShoppingBag size={20} className="text-white" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-gold text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={onCartClick}
                className="btn-glass-light hidden sm:flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full relative"
              >
                Comprar Agora
                {cartCount > 0 && (
                  <span className="bg-gold text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
