import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { cleanName, loadFavorites } from "./lib/security";
import { ShoppingBag, Heart, X, Minus, Plus } from "lucide-react";
import { normalizeCatalogSearch, products } from "./data/products";
import { buildWhatsAppLink, buildCartMessage } from "./config/whatsapp";

import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import HighlightSection from "./components/HighlightSection";
import CategoryFilter from "./components/CategoryFilter";
import ProductCard from "./components/ProductCard";
import ProductDetail from "./components/ProductDetail";
import ProductImage from "./components/ProductImage";
import FooterBenefits from "./components/FooterBenefits";
import BrandsMarquee from "./components/BrandsMarquee";
import SiteFooter from "./components/SiteFooter";
import SplashScreen from "./components/SplashScreen";
import WhatsAppButton from "./components/WhatsAppButton";
import WhatsAppIcon from "./components/WhatsAppIcon";
import DeliveryForm from "./components/DeliveryForm";
import CookieNotice from "./components/CookieNotice";

const LegalPage = lazy(() => import("./components/LegalPage"));
const LEGAL_IDS = ["privacidade", "termos", "cookies"];
const hashDoc = () => (LEGAL_IDS.includes(window.location.hash.slice(1)) ? window.location.hash.slice(1) : null);

const PRODUCTS_PER_PAGE = 12;
const FAVORITES_STORAGE_KEY = "samuka_favorites";

const VALID_IDS = new Set(products.map((p) => p.id));
const loadStoredFavorites = () => loadFavorites(FAVORITES_STORAGE_KEY, VALID_IDS);

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  const [legalDoc, setLegalDoc] = useState(hashDoc);
  const [currentScreen, setCurrentScreen] = useState(() => (hashDoc() ? "legal" : "home"));
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState(loadStoredFavorites);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [customerName, setCustomerName] = useState("");
  const [deliveryError, setDeliveryError] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify([...favorites])
      );
    } catch {
    }
  }, [favorites]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const filteredProducts = useMemo(() => {
    const query = normalizeCatalogSearch(searchQuery);
    return products.filter((p) => {
      if (!query && selectedCategory && p.category !== selectedCategory)
        return false;
      if (!query && selectedSubcategory && p.subcategory !== selectedSubcategory)
        return false;
      if (query && !normalizeCatalogSearch(p.name).includes(query))
        return false;
      return true;
    });
  }, [selectedCategory, selectedSubcategory, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedSubcategory, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  );
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const goToPage = (page) => {
    const clamped = Math.min(Math.max(page, 1), totalPages);
    setCurrentPage(clamped);
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const featuredProductsList = useMemo(() => {
    const categoryLimits = {
      camisetas: 1,
      tenis: 2,
      Conjuntos: 1,
      moletons: 1,
      acessorios: 1,
    };

    const categoryCounts = {};

    return products.filter((product) => {
      if (!product.featured) return false;

      const cat = product.category;
      const maxAllowed = categoryLimits[cat] ?? 1;

      categoryCounts[cat] = categoryCounts[cat] || 0;

      if (categoryCounts[cat] < maxAllowed) {
        categoryCounts[cat] += 1;
        return true;
      }

      return false;
    });
  }, []);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const addToCart = (item) => {
    const key = `${item.id}-${item.color}-${item.size}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, key, qty: 1 }];
    });
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, qty: Math.max(1, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (key) =>
    setCart((prev) => prev.filter((item) => item.key !== key));

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setCurrentScreen("product");
  };

  const handleBannerCta = (categoryId) => {
    setCurrentScreen("home");
    setSelectedCategory(categoryId);
    setSelectedSubcategory(null);

    setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const catalogRef = useRef(null);
  const scrollToCatalog = () =>
    setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  const footerAboutRef = useRef(null);
  const footerContactRef = useRef(null);

  const handleNavigate = (target) => {
    setCurrentScreen("home");

    if (target === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const refByTarget = {
      products: catalogRef,
      about: footerAboutRef,
      contact: footerContactRef,
    };
    const ref = refByTarget[target];
    setTimeout(() => {
      ref?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const confirmOrderSent = () => {
    setCart([]);
    setCurrentScreen("home");
    setCustomerName("");
  };

  const openLegal = (id) => {
    setLegalDoc(id);
    setCurrentScreen("legal");
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo(0, 0);
  };

  const closeLegal = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setCurrentScreen("home");
  };

  const handleCheckout = () => {
    const safeName = cleanName(customerName);
    if (!safeName) {
      setDeliveryError("Informe seu nome antes de continuar.");
      return;
    }
    setDeliveryError(null);

    const link = buildWhatsAppLink(
      buildCartMessage(cart, { name: safeName })
    );
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const favoriteProducts = products.filter((p) => favorites.has(p.id));
  const bestSellerProducts = products.filter((p) => p.badge === "bestseller");
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="min-h-screen bg-black flex flex-col font-sans relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-gold focus:text-black focus:px-4 focus:py-2 focus:rounded-full"
      >
        Ir para o conteúdo
      </a>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      <Header
        onLogoClick={() => setCurrentScreen("home")}
        onCartClick={() => setCurrentScreen("cart")}
        onFavoritesClick={() => setCurrentScreen("favorites")}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        favoritesCount={favorites.size}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentScreen("home");
        }}
        products={products}
        onSelectSuggestion={openProductDetail}
      />

      <main id="main-content" className="flex-1 pb-20">
        <h1 className="sr-only">Samuka Store: roupas, tênis e acessórios</h1>

        {currentScreen === "home" && (
          <div className="max-w-7xl mx-auto">
            <HeroBanner onSelectCategory={handleBannerCta} />

            <div className="pt-4">
              <CategoryFilter
                activeCategory={selectedCategory}
                onSelectCategory={(c) => {
                  setSelectedCategory(c);
                  scrollToCatalog();
                }}
                activeSubcategory={selectedSubcategory}
                onSelectSubcategory={(c) => {
                  setSelectedSubcategory(c);
                  scrollToCatalog();
                }}
              />
            </div>

            <div className="ambient-zone">
            <div className="ambient" aria-hidden="true" />
            <HighlightSection
              kicker="🔥 EM ALTA"
              title="Destaques da Semana"
              products={featuredProductsList}
              onOpenDetail={openProductDetail}
            />

            <HighlightSection
              kicker="DESTAQUES"
              title="Mais Vendidos"
              products={bestSellerProducts}
              onOpenDetail={openProductDetail}
            />

            <div ref={catalogRef} className="scroll-mt-24" />

            {filteredProducts.length === 0 ? (
              <p className="text-center text-zinc-500 text-sm py-16">
                Nenhum produto encontrado.
              </p>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-5 px-4 md:px-8">
                  {paginatedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isFavorite={favorites.has(product.id)}
                      onToggleFavorite={toggleFavorite}
                      onAddToCart={addToCart}
                      onOpenDetail={openProductDetail}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 sm:gap-3 px-4 py-10">
                    <button
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="glass-chip px-5 h-11 rounded-full text-sm disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      Anterior
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <button
                          key={page}
                          onClick={() => goToPage(page)}
                          className={`w-11 h-11 rounded-full text-sm ${
                            page === currentPage ? "btn-glass" : "glass-chip"
                          }`}
                        >
                          {page}
                        </button>
                      )
                    )}

                    <button
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="glass-chip px-5 h-11 rounded-full text-sm disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      Próxima
                    </button>
                  </div>
                )}
              </>
            )}

            <FooterBenefits />
            </div>
            <BrandsMarquee />
            <SiteFooter
              onNavigate={handleNavigate}
              onOpenLegal={openLegal}
              aboutRef={footerAboutRef}
              contactRef={footerContactRef}
            />
          </div>
        )}

        {currentScreen === "legal" && legalDoc && (
          <Suspense fallback={null}>
            <LegalPage docId={legalDoc} onSelect={openLegal} onBack={closeLegal} />
          </Suspense>
        )}

        {currentScreen === "product" && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            isFavorite={favorites.has(selectedProduct.id)}
            onToggleFavorite={toggleFavorite}
            onBack={() => setCurrentScreen("home")}
            onAddToCart={addToCart}
          />
        )}

        {currentScreen === "cart" && (
          <div className="max-w-2xl mx-auto px-4 md:px-8 py-4">
            <h2 className="text-lg font-semibold text-white mb-4">
              Meu Carrinho
            </h2>
            {cart.length === 0 ? (
              <div className="text-center py-20">
                <ShoppingBag size={36} className="text-zinc-700 mx-auto mb-3" />
                <p className="text-zinc-500 text-sm">
                  Seu carrinho está vazio.
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-3 mb-6">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-3 bg-bg-soft border border-zinc-800 rounded-2xl p-3"
                    >
                      <ProductImage
                        product={item}
                        selectedColor={item.color}
                        className="w-16 h-16 rounded-xl shrink-0"
                        iconSize={20}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <p className="text-sm text-white truncate">
                            {item.name}
                          </p>
                          <button
                            onClick={() => removeFromCart(item.key)}
                            aria-label="Remover item"
                          >
                            <X size={16} className="text-zinc-500" />
                          </button>
                        </div>
                        <p className="text-[11px] text-zinc-500 mb-2">
                          {item.color} · {item.size}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-black rounded-full px-2 py-1">
                            <button
                              onClick={() => updateCartQty(item.key, -1)}
                              aria-label="Diminuir quantidade"
                            >
                              <Minus size={12} className="text-zinc-400" />
                            </button>
                            <span className="text-xs text-white w-4 text-center">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateCartQty(item.key, 1)}
                              aria-label="Aumentar quantidade"
                            >
                              <Plus size={12} className="text-zinc-400" />
                            </button>
                          </div>
                          <p className="text-gold text-sm font-semibold">
                            {(item.price * item.qty).toLocaleString("pt-BR", {
                              style: "currency",
                              currency: "BRL",
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <DeliveryForm
                  name={customerName}
                  onNameChange={setCustomerName}
                  error={deliveryError}
                />

                <div className="flex justify-between text-base font-semibold text-white mb-5">
                  <span>Total</span>
                  <span className="text-gold">
                    {cartTotal.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#25D366] hover:bg-[#1ebe5b] transition-colors text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon size={18} /> Finalizar pedido pelo WhatsApp
                </button>

                <button
                  onClick={confirmOrderSent}
                  className="w-full mt-3 text-xs text-zinc-500 underline underline-offset-4"
                >
                  Já enviei meu pedido? Esvaziar carrinho
                </button>
              </>
            )}
          </div>
        )}

        {currentScreen === "favorites" && (
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
            <h2 className="text-lg font-semibold text-white mb-4">
              Favoritos
            </h2>
            {favoriteProducts.length === 0 ? (
              <div className="text-center py-20">
                <Heart size={36} className="text-zinc-700 mx-auto mb-3" />
                <p className="text-zinc-500 text-sm">
                  Você ainda não favoritou nenhum produto.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-5">
                {favoriteProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite
                    onToggleFavorite={toggleFavorite}
                    onAddToCart={addToCart}
                    onOpenDetail={openProductDetail}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {currentScreen !== "cart" && <WhatsAppButton />}
      {!showSplash && (currentScreen === "home" || currentScreen === "legal") && (
        <CookieNotice onLearnMore={() => openLegal("cookies")} />
      )}
    </div>
  );
}
