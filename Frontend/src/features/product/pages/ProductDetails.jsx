import React, { useEffect, useState } from "react";
import useProduct from "../hook/useProduct";
import { useParams, useNavigate, Link } from "react-router-dom";
import useTheme from "../../../hooks/useTheme.js";
import useCart from "../../cart/hook/useCart.js"

/* ─── Currency symbol map ─── */
const CURRENCY_SYMBOL = { INR: "₹", USD: "$", EUR: "€", GBP: "£" };

/* ─── SVG Icons ─── */
const ChevronLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
  </svg>
);
const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);
const BoltIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const HeartIcon = ({ filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const ShareIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);
const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const TruckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);
const RotateCcwIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 .49-4.95" />
  </svg>
);
const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);
const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);
const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
const LayersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

/* ─── Color Helper for Variant Attributes ─── */
const COLOR_HEX_MAP = {
  red: "#ef4444",
  crimson: "#dc2626",
  blue: "#3b82f6",
  navy: "#1e3a8a",
  green: "#10b981",
  emerald: "#059669",
  black: "#18181b",
  white: "#ffffff",
  grey: "#6b7280",
  gray: "#6b7280",
  yellow: "#eab308",
  amber: "#f59e0b",
  orange: "#f97316",
  purple: "#a855f7",
  pink: "#ec4899",
  rose: "#f43f5e",
  brown: "#78350f",
  beige: "#f5f5dc",
  gold: "#d97706",
  silver: "#94a3b8",
  maroon: "#800000",
  olive: "#808000",
  teal: "#14b8a6",
  cyan: "#06b6d4",
};

const getAttributeColor = (val) => {
  if (!val || typeof val !== "string") return null;
  const lower = val.toLowerCase().trim();
  return COLOR_HEX_MAP[lower] || null;
};

/* ─── Full-page Image Slider ─── */
const ImageSlider = ({ images, title }) => {
  const [current, setCurrent] = useState(0);

  const prev = (e) => {
    e.stopPropagation();
    if (!images || images.length === 0) return;
    setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  };

  const next = (e) => {
    e.stopPropagation();
    if (!images || images.length === 0) return;
    setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));
  };

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-[4/5] bg-[var(--input-bg)] rounded-2xl flex items-center justify-center">
        <span className="text-xs text-[var(--text-muted)] tracking-widest uppercase">No image</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl group bg-[var(--input-bg)] select-none">
        {images.map((img, idx) => (
          <img
            key={img._id || img.url || idx}
            src={img.url}
            alt={img.alt || title || `Image ${idx + 1}`}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            style={{ opacity: idx === current ? 1 : 0, zIndex: idx === current ? 1 : 0 }}
            draggable={false}
          />
        ))}

        {/* Gradient bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent z-[2] pointer-events-none" />

        {/* Prev / Next arrows */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 border-none cursor-pointer flex items-center justify-center text-zinc-900 shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100 hover:bg-white hover:scale-105"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 border-none cursor-pointer flex items-center justify-center text-zinc-900 shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100 hover:bg-white hover:scale-105"
            >
              <ChevronRightIcon />
            </button>
          </>
        )}

        {/* Counter badge */}
        {images.length > 1 && (
          <span className="absolute bottom-3 right-3 z-10 text-[9px] font-bold tracking-widest uppercase text-white bg-black/60 px-2.5 py-1 rounded-full">
            {current + 1} / {images.length}
          </span>
        )}
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {images.map((img, idx) => (
            <button
              key={img._id || img.url || idx}
              type="button"
              aria-label={`View image ${idx + 1}`}
              onClick={() => setCurrent(idx)}
              className={`shrink-0 w-16 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                idx === current
                  ? "border-[var(--text-main)] opacity-100 scale-[1.03]"
                  : "border-[var(--card-border)] opacity-50 hover:opacity-80"
              }`}
            >
              <img src={img.url} alt={img.alt || `Thumbnail ${idx + 1}`} className="w-full h-full object-cover" draggable={false} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/* ─── Skeleton Loader ─── */
const SkeletonDetail = () => (
  <div className="animate-pulse">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
      {/* Image skeleton */}
      <div>
        <div className="w-full aspect-[4/5] bg-[var(--input-bg)] rounded-2xl" />
        <div className="flex gap-2 mt-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-16 h-20 bg-[var(--input-bg)] rounded-xl shrink-0" />
          ))}
        </div>
      </div>
      {/* Info skeleton */}
      <div className="flex flex-col gap-6 pt-2">
        <div className="h-3 bg-[var(--input-bg)] rounded w-1/4" />
        <div className="h-9 bg-[var(--input-bg)] rounded w-4/5" />
        <div className="h-9 bg-[var(--input-bg)] rounded w-2/5" />
        <div className="h-px bg-[var(--input-bg)]" />
        <div className="space-y-2">
          <div className="h-3 bg-[var(--input-bg)] rounded w-1/5" />
          <div className="h-4 bg-[var(--input-bg)] rounded w-full" />
          <div className="h-4 bg-[var(--input-bg)] rounded w-5/6" />
        </div>
        <div className="h-12 bg-[var(--input-bg)] rounded-xl" />
        <div className="h-12 bg-[var(--input-bg)] rounded-xl" />
      </div>
    </div>
  </div>
);

/* ══════════════════════ PRODUCT DETAILS ══════════════════════ */
const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();
  const { handleGetProductDetails } = useProduct();

  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);
  const [liked, setLiked] = useState(false);
  const [qty, setQty] = useState(1);
  const [openPanel, setOpenPanel] = useState(null);

  const { handleAddToCartItem } = useCart();

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const data = await handleGetProductDetails(id);
        const prod = data?.productDetails || data?.product || data;
        setProduct(prod);
        // Auto-select first variant if variants exist
        if (prod?.variants && prod.variants.length > 0) {
          setSelectedVariant(prod.variants[0]);
        } else {
          setSelectedVariant(null);
        }
      } catch (err) {
        setError(err?.response?.data?.message || err.message || "Failed to load product.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Derived effective price and currency
  const displayPrice =
    selectedVariant?.price?.amount !== undefined && selectedVariant?.price?.amount !== null
      ? selectedVariant.price
      : product?.price;

  const symbol =
    CURRENCY_SYMBOL[displayPrice?.currency] ??
    displayPrice?.currency ??
    CURRENCY_SYMBOL[product?.price?.currency] ??
    "₹";

  // Derived effective images: variant images if present, otherwise base product images
  const displayImages =
    selectedVariant?.images && selectedVariant.images.length > 0
      ? selectedVariant.images
      : product?.images || [];

  // Variant inventory & stock calculations
  const hasVariants = Boolean(product?.variants && product.variants.length > 0);
  const currentStock = selectedVariant ? Number(selectedVariant.stock ?? 0) : null;
  const isOutOfStock = selectedVariant ? currentStock <= 0 : false;

  // Derive effective clamped quantity without synchronous effect setState
  const effectiveQty = isOutOfStock
    ? 0
    : currentStock !== null && currentStock > 0
    ? Math.min(qty, currentStock)
    : qty;

  // Extract all attribute keys present across variants (e.g. ['color', 'size'])
  const attributeKeys = React.useMemo(() => {
    if (!product?.variants || !Array.isArray(product.variants)) return [];
    const keys = new Set();
    product.variants.forEach((v) => {
      if (v?.attributes && typeof v.attributes === "object") {
        Object.keys(v.attributes).forEach((k) => keys.add(k));
      }
    });
    return Array.from(keys);
  }, [product]);

  // Handler for selecting an attribute value
  const handleSelectAttribute = (attrKey, value) => {
    if (!product?.variants) return;
    const currentAttrs = selectedVariant?.attributes || {};
    // Prioritize variant matching this attribute + as many existing attributes as possible
    const exactMatch = product.variants.find((v) => {
      if (v?.attributes?.[attrKey] !== value) return false;
      return Object.entries(currentAttrs).every(([k, curVal]) => {
        if (k === attrKey) return true;
        return v.attributes?.[k] === curVal;
      });
    });

    if (exactMatch) {
      setSelectedVariant(exactMatch);
      return;
    }

    // Fallback: first variant matching this attribute
    const firstMatch = product.variants.find((v) => v?.attributes?.[attrKey] === value);
    if (firstMatch) {
      setSelectedVariant(firstMatch);
    }
  };

  const handleAddToCart = async ({ productId, variantId }) => {
    if (isOutOfStock) return;
    try {
      await handleAddToCartItem({ productId, variantId, quantity: effectiveQty });
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2500);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to add item to cart.");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-300">

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 h-16 flex items-center justify-between gap-4">
          {/* Back + Logo */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-800 bg-transparent cursor-pointer flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200"
            >
              <ArrowLeftIcon />
            </button>
            <Link to="/" className="no-underline flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 flex items-center justify-center text-xs font-bold">
                S
              </span>
              <span className="font-serif-title text-base font-normal tracking-[0.22em] uppercase text-zinc-950 dark:text-white hidden sm:block">
                SNITCH
              </span>
            </Link>
          </div>

          {/* Breadcrumb */}
          <p className="hidden md:block text-[11px] text-zinc-400 dark:text-zinc-500 font-semibold tracking-[0.2em] uppercase truncate max-w-xs m-0">
            {product ? product.title : "Product Archive"}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-800 bg-transparent cursor-pointer flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200"
            >
              {darkMode ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              type="button"
              onClick={() => setLiked((l) => !l)}
              aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
              className={`w-9 h-9 rounded-full border cursor-pointer flex items-center justify-center transition-all duration-200 ${
                liked
                  ? "border-rose-400 text-rose-500 bg-rose-50 dark:bg-rose-950/30 scale-105"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 bg-transparent hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-white"
              }`}
            >
              <HeartIcon filled={liked} />
            </button>
            <Link
              to="/cart"
              id="product-details-cart-btn"
              className="w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-800 bg-transparent flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200 no-underline"
              aria-label="View bag"
            >
              <CartIcon />
            </Link>
          </div>
        </div>
      </header>

      {/* ── Main content (Generous left & right blank space) ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-12 lg:py-16 pb-24">

        {/* Error state */}
        {error && (
          <div className="mb-8 px-4 py-3.5 rounded-xl bg-red-500/6 border border-red-500/20 text-red-500 text-sm">
            ⚠️ {error}
          </div>
        )}

        {/* Skeleton */}
        {loading && <SkeletonDetail />}

        {/* Product layout */}
        {!loading && product && (
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 animate-[fadeSlideUp_0.5s_ease_both]"
          >
            {/* ── LEFT: Image Slider ── */}
            <div className="sticky top-24 self-start">
              {/* Variant photo tag / reset option */}
              {selectedVariant && selectedVariant.images?.length > 0 && (
                <div className="mb-3 flex items-center justify-between text-xs text-[var(--text-muted)] px-1">
                  <span className="flex items-center gap-2 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>
                      Variant photos: <strong className="text-[var(--text-main)] capitalize">{Object.values(selectedVariant.attributes || {}).join(", ") || "Selected"}</strong>
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedVariant(null)}
                    className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)] hover:text-[var(--text-main)] underline cursor-pointer bg-transparent border-none p-0"
                  >
                    View default photos
                  </button>
                </div>
              )}
              <ImageSlider key={selectedVariant?._id || "base-product"} images={displayImages} title={product.title} />
            </div>

            {/* ── RIGHT: Product Info ── */}
            <div className="flex flex-col gap-6">

              {/* Label + share */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[var(--text-muted)]">
                  SNITCH Original
                </span>
                <button
                  type="button"
                  aria-label="Share product"
                  className="w-8 h-8 rounded-full border border-[var(--input-border)] bg-transparent cursor-pointer flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--text-main)] transition-all duration-200"
                >
                  <ShareIcon />
                </button>
              </div>

              {/* Title */}
              <h1 className="font-serif-title text-[clamp(1.8rem,5vw,3rem)] font-normal leading-[1.1] text-[var(--text-main)] m-0 capitalize">
                {product.title}
              </h1>

              {/* Price & Stock status */}
              <div className="space-y-2">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-[clamp(1.6rem,4vw,2.2rem)] font-bold text-[var(--text-main)] tracking-tight">
                    {symbol}{Number(displayPrice?.amount || 0).toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--text-muted)] border border-[var(--input-border)] rounded-full px-2.5 py-1">
                    {displayPrice?.currency || "INR"}
                  </span>
                  {selectedVariant && selectedVariant.price?.amount && product.price?.amount && Number(selectedVariant.price.amount) !== Number(product.price.amount) && (
                    <span className="text-xs font-semibold text-[var(--text-muted)] line-through">
                      {CURRENCY_SYMBOL[product.price?.currency] || "₹"}{Number(product.price.amount).toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                {/* Stock Indicator */}
                {selectedVariant && (
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isOutOfStock
                          ? "bg-red-500"
                          : currentStock <= 5
                          ? "bg-amber-500 animate-pulse"
                          : "bg-emerald-500"
                      }`}
                    />
                    <span
                      className={`text-xs font-semibold ${
                        isOutOfStock
                          ? "text-red-500"
                          : currentStock <= 5
                          ? "text-amber-500"
                          : "text-emerald-500"
                      }`}
                    >
                      {isOutOfStock
                        ? "Currently Out of Stock for this variant"
                        : currentStock <= 5
                        ? `Only ${currentStock} unit${currentStock !== 1 ? "s" : ""} left in stock - order soon`
                        : `In Stock (${currentStock} units available)`}
                    </span>
                  </div>
                )}
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-2">
                {["Free Returns", "Secure Payment", "Original Quality"].map((badge) => (
                  <span key={badge} className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.1em] uppercase text-[var(--text-muted)] bg-[var(--input-bg)] border border-[var(--card-border)] rounded-full px-3 py-1">
                    <CheckIcon /> {badge}
                  </span>
                ))}
              </div>

              {/* ── VARIANTS SECTION ── */}
              {hasVariants && (
                <>
                  <div className="h-px bg-[var(--card-border)]" />

                  <div className="flex flex-col gap-5 p-5 rounded-2xl bg-[var(--input-bg)] border border-[var(--card-border)]">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[var(--text-muted)]"><LayersIcon /></span>
                        <span className="text-xs font-extrabold tracking-[0.16em] uppercase text-[var(--text-main)]">
                          Select Variant
                        </span>
                      </div>
                      <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-[var(--text-muted)] bg-[var(--bg-main)] px-2.5 py-1 rounded-full border border-[var(--card-border)]">
                        {product.variants.length} Variant{product.variants.length !== 1 ? "s" : ""} Available
                      </span>
                    </div>

                    {/* Attribute Selectors (e.g. Color, Size) */}
                    {attributeKeys.map((attrKey) => {
                      const isColor = attrKey.toLowerCase().includes("color");
                      const values = Array.from(
                        new Set(
                          product.variants
                            .map((v) => v?.attributes?.[attrKey])
                            .filter(Boolean)
                        )
                      );
                      const activeValue = selectedVariant?.attributes?.[attrKey];

                      return (
                        <div key={attrKey} className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[10px] font-extrabold tracking-[0.18em] uppercase text-[var(--text-muted)]">
                              {attrKey}:{" "}
                              <strong className="text-[var(--text-main)] capitalize font-bold">
                                {activeValue || "None selected"}
                              </strong>
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {values.map((val) => {
                              const isSelected = activeValue === val;
                              const colorHex = isColor ? getAttributeColor(val) : null;

                              return (
                                <button
                                  key={val}
                                  type="button"
                                  onClick={() => handleSelectAttribute(attrKey, val)}
                                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-200 border ${
                                    isSelected
                                      ? "bg-[var(--text-main)] text-[var(--bg-main)] border-[var(--text-main)] shadow-sm scale-[1.02]"
                                      : "bg-[var(--bg-main)] text-[var(--text-main)] border-[var(--card-border)] hover:border-[var(--text-main)]/60"
                                  }`}
                                >
                                  {isColor && (
                                    <span
                                      className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0 shadow-inner"
                                      style={{ backgroundColor: colorHex || val }}
                                    />
                                  )}
                                  <span className="capitalize">{val}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}

                    {/* Visual Variant Cards Strip */}
                    <div className="space-y-2 pt-1 border-t border-[var(--card-border)]">
                      <span className="text-[10px] font-extrabold tracking-[0.15em] uppercase text-[var(--text-muted)] block">
                        Variant Swatches
                      </span>
                      <div className="flex gap-3 overflow-x-auto pb-2 pt-1 scrollbar-hide">
                        {/* Default / Base product option */}
                        <button
                          type="button"
                          onClick={() => setSelectedVariant(null)}
                          className={`shrink-0 flex items-center gap-2.5 p-2 pr-3.5 rounded-xl border text-left cursor-pointer transition-all duration-200 ${
                            selectedVariant === null
                              ? "bg-[var(--bg-main)] border-[var(--text-main)] shadow-md ring-2 ring-[var(--text-main)]/20"
                              : "bg-[var(--bg-main)]/60 border-[var(--card-border)] opacity-75 hover:opacity-100 hover:border-[var(--text-main)]/50"
                          }`}
                        >
                          <div className="w-12 h-14 rounded-lg bg-[var(--input-bg)] overflow-hidden shrink-0 border border-[var(--card-border)] flex items-center justify-center">
                            {product.images?.[0]?.url ? (
                              <img src={product.images[0].url} alt="Default" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-[9px] text-[var(--text-muted)] uppercase">Base</span>
                            )}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-[var(--text-main)]">Default</span>
                            <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                              {CURRENCY_SYMBOL[product.price?.currency] || "₹"}{Number(product.price?.amount || 0).toLocaleString("en-IN")}
                            </span>
                            <span className="text-[9px] text-[var(--text-muted)] tracking-wider uppercase mt-0.5">Base item</span>
                          </div>
                        </button>

                        {/* Variants list */}
                        {product.variants.map((v, idx) => {
                          const isSelected = selectedVariant?._id === v._id;
                          const varPrice = v.price?.amount !== undefined ? v.price.amount : product.price?.amount;
                          const varCurrency = v.price?.currency || product.price?.currency || "INR";
                          const varSymbol = CURRENCY_SYMBOL[varCurrency] || "₹";
                          const varThumb = v.images?.[0]?.url || product.images?.[0]?.url;
                          const attrSummary = Object.values(v.attributes || {}).join(" / ") || `Variant ${idx + 1}`;
                          const isVarOutOfStock = Number(v.stock ?? 0) <= 0;

                          return (
                            <button
                              key={v._id || idx}
                              type="button"
                              onClick={() => setSelectedVariant(v)}
                              className={`shrink-0 flex items-center gap-2.5 p-2 pr-3.5 rounded-xl border text-left cursor-pointer transition-all duration-200 relative ${
                                isSelected
                                  ? "bg-[var(--bg-main)] border-[var(--text-main)] shadow-md ring-2 ring-[var(--text-main)]/20 scale-[1.02]"
                                  : "bg-[var(--bg-main)]/60 border-[var(--card-border)] opacity-85 hover:opacity-100 hover:border-[var(--text-main)]/50"
                              }`}
                            >
                              <div className="w-12 h-14 rounded-lg bg-[var(--input-bg)] overflow-hidden shrink-0 border border-[var(--card-border)] relative flex items-center justify-center">
                                {varThumb ? (
                                  <img src={varThumb} alt={attrSummary} className="w-full h-full object-cover" />
                                ) : (
                                  <span className="text-[9px] text-[var(--text-muted)] uppercase">No img</span>
                                )}
                                {isSelected && (
                                  <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[var(--text-main)] text-[var(--bg-main)] flex items-center justify-center text-[9px] font-bold">
                                    ✓
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-col">
                                <span className="text-xs font-bold text-[var(--text-main)] capitalize truncate max-w-[120px]">
                                  {attrSummary}
                                </span>
                                <span className="text-[11px] font-bold text-[var(--text-main)]">
                                  {varSymbol}{Number(varPrice || 0).toLocaleString("en-IN")}
                                </span>
                                <span
                                  className={`text-[9px] font-bold tracking-wider uppercase mt-0.5 ${
                                    isVarOutOfStock ? "text-red-500" : Number(v.stock) <= 5 ? "text-amber-500" : "text-emerald-500"
                                  }`}
                                >
                                  {isVarOutOfStock ? "Out of Stock" : `${v.stock} in stock`}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Divider */}
              <div className="h-px bg-[var(--card-border)]" />

              {/* Description */}
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[var(--text-muted)] mb-3">
                  About this product
                </p>
                <p className="text-sm text-[var(--text-main)] leading-relaxed">
                  {product.description || "No description available."}
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-[var(--card-border)]" />

              {/* Quantity picker */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[var(--text-muted)] m-0">
                    Quantity
                  </p>
                  {selectedVariant && currentStock !== null && !isOutOfStock && (
                    <span className="text-[10px] text-[var(--text-muted)] font-medium">
                      Max {currentStock} allowed
                    </span>
                  )}
                </div>
                <div className="inline-flex items-center border border-[var(--input-border)] rounded-xl overflow-hidden">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={isOutOfStock || qty <= 1}
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--input-bg)] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed border-none bg-transparent transition-colors text-lg font-light"
                  >
                    −
                  </button>
                  <span className="w-12 h-10 flex items-center justify-center text-sm font-bold text-[var(--text-main)] border-x border-[var(--input-border)]">
                    {effectiveQty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={isOutOfStock || (currentStock !== null && effectiveQty >= currentStock)}
                    onClick={() => setQty((q) => (currentStock !== null ? Math.min(currentStock, q + 1) : q + 1))}
                    className="w-10 h-10 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--input-bg)] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed border-none bg-transparent transition-colors text-lg font-light"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {/* Buy Now */}
                <button
                  type="button"
                  id="buy-now-btn"
                  disabled={isOutOfStock}
                  className={`flex-1 py-4 px-6 rounded-xl border-none text-sm font-bold tracking-[0.1em] uppercase flex items-center justify-center gap-2 transition-all duration-200 ${
                    isOutOfStock
                      ? "bg-zinc-300 dark:bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60"
                      : "cursor-pointer bg-[var(--btn-bg)] text-[var(--btn-text)] hover:bg-[var(--btn-hover)] active:scale-[0.98]"
                  }`}
                >
                  <BoltIcon /> {isOutOfStock ? "Out of Stock" : "Buy Now"}
                </button>

                {/* Add to Cart */}
                <button
                  type="button"
                  id="add-to-cart-detail-btn"
                  disabled={isOutOfStock}
                  onClick={() => { handleAddToCart({ productId: product._id, variantId: selectedVariant?._id }) }}
                  className={`flex-1 py-4 px-6 rounded-xl text-sm font-bold tracking-[0.1em] uppercase flex items-center justify-center gap-2 transition-all duration-200 ${
                    isOutOfStock
                      ? "bg-zinc-300/40 dark:bg-zinc-800/40 border border-transparent text-zinc-500 cursor-not-allowed opacity-60"
                      : addedToCart
                      ? "bg-green-500 text-white border-transparent cursor-pointer active:scale-[0.98]"
                      : "bg-transparent border border-[var(--input-border)] text-[var(--text-main)] hover:border-[var(--text-main)] cursor-pointer active:scale-[0.98]"
                  }`}
                >
                  {isOutOfStock ? (
                    "Unavailable"
                  ) : addedToCart ? (
                    <><CheckIcon /> Added {selectedVariant ? `(${Object.values(selectedVariant.attributes || {}).join(", ") || "Variant"})` : ""} to Cart!</>
                  ) : (
                    <><CartIcon /> Add to Cart</>
                  )}
                </button>
              </div>

              {/* Divider */}
              <div className="h-px bg-[var(--card-border)]" />

              {/* Meta info */}
              <div className={`grid gap-4 ${selectedVariant ? "grid-cols-3" : "grid-cols-2"}`}>
                <div className="bg-[var(--input-bg)] rounded-xl p-4">
                  <p className="text-[9px] font-extrabold tracking-[0.2em] uppercase text-[var(--text-muted)] mb-1.5">
                    Product ID
                  </p>
                  <p className="text-xs font-mono text-[var(--text-main)] truncate" title={product._id}>
                    {product._id}
                  </p>
                </div>
                {selectedVariant && (
                  <div className="bg-[var(--input-bg)] rounded-xl p-4">
                    <p className="text-[9px] font-extrabold tracking-[0.2em] uppercase text-[var(--text-muted)] mb-1.5">
                      Variant SKU
                    </p>
                    <p className="text-xs font-mono text-[var(--text-main)] truncate" title={selectedVariant._id}>
                      {selectedVariant._id}
                    </p>
                  </div>
                )}
                <div className="bg-[var(--input-bg)] rounded-xl p-4">
                  <p className="text-[9px] font-extrabold tracking-[0.2em] uppercase text-[var(--text-muted)] mb-1.5">
                    {selectedVariant ? "Variant Stock" : "Photos"}
                  </p>
                  <p className="text-xs font-semibold text-[var(--text-main)]">
                    {selectedVariant
                      ? `${currentStock} units`
                      : `${product.images?.length || 0} image${product.images?.length !== 1 ? "s" : ""}`}
                  </p>
                </div>
              </div>

              {/* Total price preview */}
              {effectiveQty > 1 && (
                <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--input-bg)] border border-[var(--card-border)]">
                  <div className="flex flex-col">
                    <span className="text-xs text-[var(--text-muted)] font-semibold">
                      Total ({effectiveQty} items)
                    </span>
                    {selectedVariant && (
                      <span className="text-[10px] text-[var(--text-muted)]">
                        Variant: {Object.entries(selectedVariant.attributes || {}).map(([key, val]) => `${key}: ${val}`).join(", ") || "Selected"}
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-bold text-[var(--text-main)]">
                    {symbol}{(Number(displayPrice?.amount || 0) * effectiveQty).toLocaleString("en-IN")}
                  </span>
                </div>
              )}

              {/* Divider */}
              <div className="h-px bg-[var(--card-border)]" />

              {/* ── Accordion: Shipping / Returns / Authenticity ── */}
              {[
                {
                  id: "shipping",
                  icon: <TruckIcon />,
                  label: "Shipping & Delivery",
                  content: (
                    <ul className="space-y-2.5 text-sm text-[var(--text-main)] leading-relaxed">
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span><strong>Standard Delivery</strong> — 5–7 business days. Free on orders above ₹999.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span><strong>Express Delivery</strong> — 1–3 business days at a flat ₹99 fee.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span>Orders are dispatched within <strong>24 hours</strong> on business days.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span>Tracking link sent via SMS & email once shipped.</span>
                      </li>
                    </ul>
                  ),
                },
                {
                  id: "returns",
                  icon: <RotateCcwIcon />,
                  label: "Return Policy",
                  content: (
                    <ul className="space-y-2.5 text-sm text-[var(--text-main)] leading-relaxed">
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span><strong>7-day hassle-free returns</strong> from the date of delivery.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span>Items must be unworn, unwashed, with tags intact and original packaging.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span>Refund processed within <strong>3–5 business days</strong> after item inspection.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span>Exchange available for size or color (subject to stock availability).</span>
                      </li>
                    </ul>
                  ),
                },
                {
                  id: "authenticity",
                  icon: <ShieldCheckIcon />,
                  label: "Authenticity Guarantee",
                  content: (
                    <ul className="space-y-2.5 text-sm text-[var(--text-main)] leading-relaxed">
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span>Every product is sourced directly from <strong>verified SNITCH sellers</strong>.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span>All listings go through a <strong>quality inspection</strong> before going live.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span>Each order ships with a <strong>SNITCH authenticity tag</strong> — your proof of originality.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-[var(--text-muted)]"><CheckIcon /></span>
                        <span>If you receive a counterfeit, we offer a <strong>full refund + ₹500 coupon</strong>.</span>
                      </li>
                    </ul>
                  ),
                },
              ].map(({ id, icon, label, content }) => (
                <div key={id} className="border border-[var(--card-border)] rounded-xl overflow-hidden">
                  <button
                    type="button"
                    id={`accordion-${id}`}
                    aria-expanded={openPanel === id}
                    onClick={() => setOpenPanel((prev) => (prev === id ? null : id))}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3.5 bg-transparent border-none cursor-pointer text-left transition-colors hover:bg-[var(--input-bg)] group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors">{icon}</span>
                      <span className="text-xs font-bold tracking-[0.1em] uppercase text-[var(--text-main)]">{label}</span>
                    </div>
                    <span
                      className="text-[var(--text-muted)] transition-transform duration-300 shrink-0"
                      style={{ transform: openPanel === id ? "rotate(180deg)" : "rotate(0deg)" }}
                    >
                      <ChevronDownIcon />
                    </span>
                  </button>
                  {/* Panel body */}
                  <div
                    className="overflow-hidden transition-all duration-300 ease-in-out"
                    style={{ maxHeight: openPanel === id ? "400px" : "0px" }}
                  >
                    <div className="px-4 pb-4 pt-1 border-t border-[var(--card-border)]">
                      {content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty / not found state */}
        {!loading && !product && !error && (
          <div className="flex flex-col items-center justify-center py-32 gap-5 text-center">
            <div className="text-5xl">🔍</div>
            <p className="text-base font-semibold text-[var(--text-main)]">Product not found</p>
            <p className="text-sm text-[var(--text-muted)]">The product you're looking for doesn't exist.</p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--btn-bg)] text-[var(--btn-text)] text-xs font-bold tracking-[0.1em] uppercase no-underline hover:bg-[var(--btn-hover)] transition-colors"
            >
              <ArrowLeftIcon /> Back to Shop
            </Link>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[var(--card-border)] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[var(--btn-bg)] text-[var(--btn-text)] flex items-center justify-center text-[10px] font-black">S</div>
            <span className="font-serif-title text-xs font-bold tracking-[0.18em] uppercase text-[var(--text-main)]">SNITCH</span>
          </div>
          <p className="text-[10px] text-[var(--text-muted)] font-semibold tracking-[0.1em] uppercase m-0">
            © 2026 SNITCH. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ProductDetails;
