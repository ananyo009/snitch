import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import useCart from "../hook/useCart.js";
import useTheme from "../../../hooks/useTheme.js";

/* ─── Currency Symbol Map ─── */
const CURRENCY_SYMBOLS = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
};

/* ─── SVG Icons ─── */
const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const MinusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const BagEmptyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

/* ─── Cart Page ─── */
const Cart = () => {
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();
  const { handleGetCartItems,handleUpdateQuantity, handleDecrementQuantity, handleRemoveCartItem } = useCart();
  const cart = useSelector((state) => state.cart || { items: [] });
  const cartItems = Array.isArray(cart.items) ? cart.items : [];
  const itemCount = cartItems.reduce(
    (count, item) => count + (Number(item.quantity) || 0),
    0
  );
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        await handleGetCartItems();
      } catch (err) {
        console.error("Cart retrieval error", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      {/* ─── Top Editorial Marquee Header ─── */}
      <div className="border-b border-zinc-200/70 dark:border-zinc-800/70 bg-zinc-50 dark:bg-[#121214] py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 flex items-center justify-between text-[10px] tracking-[0.24em] font-semibold uppercase text-zinc-500 dark:text-zinc-400">
          <span>SNITCH ATELIER • BAG ARCHIVE</span>
          <span className="hidden sm:inline">AUTHENTIC ARTISANAL CRAFTSMANSHIP</span>
          <span>COMPLIMENTARY DISPATCH</span>
        </div>
      </div>

      {/* ─── Top Sticky Bar ─── */}
      <header className="sticky top-0 z-30 w-full h-16 bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors">
        {/* Contained with generous left & right blank space */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 h-full flex items-center justify-between gap-4">
          
          {/* Left: Back Link & Monogram */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Back to shopping"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-semibold tracking-wider uppercase text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 transition-all cursor-pointer shadow-xs group"
            >
              <ArrowLeftIcon />
              <span className="hidden sm:inline">Back</span>
            </button>

            <Link to="/" className="flex items-center gap-2.5 no-underline group">
              <span className="w-8 h-8 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 flex items-center justify-center text-xs font-bold">
                S
              </span>
              <span className="font-serif-title text-base sm:text-lg font-normal tracking-[0.22em] uppercase text-zinc-950 dark:text-white">
                SNITCH
              </span>
            </Link>
          </div>

          {/* Breadcrumb Eyebrow */}
          <div className="hidden md:flex items-center gap-2 text-xs">
            <span className="text-[10px] tracking-[0.25em] font-semibold uppercase text-zinc-400 dark:text-zinc-500">
              COLLECTION
            </span>
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <span className="text-[10px] tracking-[0.25em] font-semibold uppercase text-zinc-900 dark:text-zinc-100">
              EDITORIAL BAG
            </span>
          </div>

          {/* Right: Theme Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 bg-transparent flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 transition-all cursor-pointer"
            >
              {darkMode ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* ─── Main Cart Canvas (Generous Left & Right Blank Space) ─── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-12 sm:py-16">
        
        {/* Page Title & Status */}
        <div className="mb-10 pb-6 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-800 dark:bg-rose-400" />
              <span className="text-[10px] tracking-[0.28em] font-semibold uppercase text-zinc-400 dark:text-zinc-500">
                HAUTE NOIR ACQUISITIONS
              </span>
            </div>
            <h1 className="font-serif-title text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-zinc-950 dark:text-white leading-[1.08] m-0">
              Editorial Bag
            </h1>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-zinc-400 dark:text-zinc-500 block">
              {itemCount} {itemCount === 1 ? "ARTICLE" : "ARTICLES"} IN BAG
            </span>
            <span className="text-[10px] tracking-widest text-zinc-400 dark:text-zinc-600 block mt-0.5">
              RESERVED FOR SECURE DISPATCH
            </span>
          </div>
        </div>

        {/* ─── Empty Cart State ─── */}
        {!loading && cartItems.length === 0 && (
          <div className="border border-dashed border-zinc-200 dark:border-zinc-800 py-24 sm:py-32 text-center my-8">
            <div className="max-w-md mx-auto px-6 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-400 dark:text-zinc-500 mb-6">
                <BagEmptyIcon />
              </div>
              <h2 className="font-serif-title text-2xl sm:text-3xl text-zinc-950 dark:text-white font-normal mb-3">
                Your Bag is Empty
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-light mb-8 max-w-sm">
                No articles have been reserved in your current session. Explore our high-fashion drops to populate your personal wardrobe archive.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 no-underline shadow-sm"
              >
                <span>Explore Current Collection</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        )}

        {/* ─── Populated Cart Layout (2-Column Grid) ─── */}
        {cartItems.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* ── LEFT COLUMN (7/8 cols): Cart Items List ── */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800 text-[10px] tracking-[0.2em] font-semibold uppercase text-zinc-400 dark:text-zinc-500">
                <span>RESERVED PIECE</span>
                <span>QUANTITY & SUBTOTAL</span>
              </div>

              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-b border-zinc-200 dark:border-zinc-800">
                {cartItems.map((item, idx) => {
                  const product = item.product && typeof item.product === "object"
                    ? item.product
                    : null;
                  const variantId = item.variant?._id || item.variant;
                  const productVariants = Array.isArray(product?.variants)
                    ? product.variants
                    : product?.variants
                      ? [product.variants]
                      : [];
                  const variant = productVariants.find(
                    (productVariant) => productVariant?._id === variantId
                  ) || productVariants[0];
                  const attributes = Object.entries(
                    variant?.attributes || item.attributes || {}
                  );
                  const unitPrice = Number(
                    variant?.price?.amount ??
                    item?.price?.amount ??
                    product?.price?.amount ??
                    0
                  );
                  const currency =
                    variant?.price?.currency ??
                    item?.price?.currency ??
                    product?.price?.currency ??
                    cart.currency ??
                    "INR";
                  const currencySymbol = CURRENCY_SYMBOLS[currency] || currency;
                  const quantity = Number(item?.quantity) || 1;
                  const lineTotal = unitPrice * quantity;
                  const imageSrc =
                    variant?.images?.[0]?.url ||
                    item.displayImage ||
                    product?.images?.[0]?.url;

                  return (
                    <div
                      key={item._id || item.itemId || idx}
                      className="py-6 sm:py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 group"
                    >
                      {/* Left: Thumbnail & Details */}
                      <div className="flex items-start gap-4 sm:gap-6 flex-1 min-w-0">
                        {/* 3:4 Aspect Image Frame */}
                        <div
                          onClick={() => product?._id && navigate(`/details/${product._id}`)}
                          className="w-20 sm:w-24 md:w-28 aspect-[3/4] rounded-none border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shrink-0 overflow-hidden cursor-pointer relative"
                        >
                          {imageSrc ? (
                            <img
                              src={imageSrc}
                              alt={product?.title || "Article Image"}
                              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[10px] text-zinc-400 uppercase tracking-widest text-center p-1">
                              Editorial Asset
                            </div>
                          )}
                        </div>

                        {/* Article Info */}
                        <div className="space-y-2 min-w-0 flex-1">
                          <div className="text-[10px] tracking-[0.22em] uppercase font-semibold text-zinc-400 dark:text-zinc-500">
                            EDITION 2026 • ARTICLE #{idx + 1}
                          </div>

                          <h3
                            onClick={() => product?._id && navigate(`/details/${product._id}`)}
                            className="font-serif-title text-base sm:text-lg font-normal text-zinc-950 dark:text-white capitalize cursor-pointer hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors tracking-tight line-clamp-1 m-0"
                          >
                            {product?.title || "Design Article"}
                          </h3>

                          {/* Description Excerpt */}
                          {product?.description && (
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-light line-clamp-1 m-0">
                              {product.description}
                            </p>
                          )}

                          {/* Variant Attributes (e.g. Color, Size, Custom tags) */}
                          {attributes.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {attributes.map(([key, val]) => (
                                <span
                                  key={key}
                                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-[10px] font-medium tracking-wider uppercase text-zinc-600 dark:text-zinc-300"
                                >
                                  <span className="text-zinc-400 dark:text-zinc-500">{key}:</span>
                                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">{String(val)}</span>
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Unit Price Display */}
                          <div className="text-xs text-zinc-500 dark:text-zinc-400 pt-1">
                            Unit Price:{" "}
                            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                              {currencySymbol}{unitPrice.toLocaleString("en-IN")} {currency}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Quantity Stepper & Line Subtotal */}
                      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 shrink-0 pt-2 sm:pt-0">
                        {/* Stepper Pill */}
                        <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-full overflow-hidden bg-white dark:bg-zinc-900 shadow-2xs">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            disabled={item.quantity <= 1}
                            onClick={() => {
                              handleDecrementQuantity(
                                item.product?._id || item.product,
                                item.variant?._id || item.variant
                              );
                            }}
                            className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <MinusIcon />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold text-zinc-900 dark:text-white select-none">
                            {item.quantity || 1}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              handleUpdateQuantity(
                                item.product?._id || item.product,
                                item.variant?._id || item.variant
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                          >
                            <PlusIcon />
                          </button>
                        </div>

                        {/* Line Subtotal */}
                        <div className="text-right">
                          <div className="text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
                            {currencySymbol}{lineTotal.toLocaleString("en-IN")}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              handleRemoveCartItem(
                                item.product?._id || item.product,
                                item.variant?._id || item.variant,
                              );
                            }}
                            className="inline-flex items-center gap-1 text-[10px] tracking-[0.16em] uppercase font-semibold text-zinc-400 hover:text-rose-600 transition-colors cursor-pointer mt-1"
                          >
                            <TrashIcon />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Continue Shopping Link */}
              <div className="pt-2">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors no-underline group"
                >
                  <ArrowLeftIcon />
                  <span className="group-hover:translate-x-1 transition-transform">
                    Continue Exploring Collection
                  </span>
                </Link>
              </div>
            </div>

            {/* ── RIGHT COLUMN (5/4 cols): Sticky Order Summary & Grand Total ── */}
            <div className="lg:col-span-5 xl:col-span-4 sticky top-24 space-y-6">
              <div className="border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/60 backdrop-blur-md p-6 sm:p-8 space-y-6">
                
                {/* Header */}
                <div className="border-b border-zinc-200 dark:border-zinc-800 pb-4">
                  <span className="text-[10px] tracking-[0.25em] font-semibold uppercase text-zinc-400 dark:text-zinc-500 block mb-1">
                    ORDER FINANCIALS
                  </span>
                  <h2 className="font-serif-title text-xl sm:text-2xl font-normal text-zinc-950 dark:text-white tracking-tight m-0">
                    Acquisition Summary
                  </h2>
                </div>

                {/* Subtotal Item Count */}
                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400">
                    <span>Total Reserved Pieces</span>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100 font-mono">
                      {itemCount} Units
                    </span>
                  </div>


                      <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-300">
                        <span>Subtotal ({cart.currency || "INR"})</span>
                        <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                          {CURRENCY_SYMBOLS[cart.currency] || cart.currency || "₹"}
                          {Number(cart.total ?? cart.totalPrice ?? 0).toLocaleString("en-IN")}
                        </span>
                      </div>

                  <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400">
                    <span>Atelier Domestic Dispatch</span>
                    <span className="text-[10px] tracking-wider uppercase font-semibold text-emerald-600 dark:text-emerald-400">
                      Complimentary
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400">
                    <span>Estimated VAT & Duties</span>
                    <span className="text-[10px] tracking-wider uppercase font-semibold text-zinc-400 dark:text-zinc-500">
                      Included
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-zinc-200 dark:border-zinc-800 pt-5 space-y-2">
                  <span className="text-[10px] tracking-[0.25em] font-semibold uppercase text-zinc-400 dark:text-zinc-500 block">
                    TOTAL SUM DUE
                  </span>

                  {/* Total Sum Display */}
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between">
                      <span className="font-serif-title text-2xl sm:text-3xl font-medium tracking-tight text-zinc-950 dark:text-white">
                        {CURRENCY_SYMBOLS[cart.currency] || cart.currency || "₹"}
                        {Number(cart.total ?? cart.totalPrice ?? 0).toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs font-semibold tracking-widest uppercase text-zinc-400">
                        {cart.currency || "INR"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary Pill Checkout CTA */}
                <div className="pt-2 space-y-3">
                  <button
                    type="button"
                    id="cart-checkout-btn"
                    onClick={() => alert("Proceeding to secure checkout gateway.")}
                    className="w-full rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 py-4 px-8 text-xs font-semibold tracking-[0.22em] uppercase transition-all duration-300 shadow-sm flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <span>Proceed to Checkout</span>
                    <span className="group-hover:translate-x-1 transition-transform">
                      <ArrowRightIcon />
                    </span>
                  </button>

                  <Link
                    to="/"
                    className="w-full block rounded-full border border-zinc-300 dark:border-zinc-700 hover:border-zinc-950 dark:hover:border-white text-zinc-900 dark:text-zinc-100 py-3.5 px-6 text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 text-center no-underline"
                  >
                    Continue Browsing
                  </Link>
                </div>

                {/* Security & Atelier Guarantees */}
                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center gap-2 text-[10px] tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
                    <ShieldCheckIcon />
                    <span>256-Bit Encrypted Atelier Transaction</span>
                  </div>
                  <div className="text-[10px] text-zinc-400 dark:text-zinc-600 tracking-wider">
                    Complimentary carbon-neutral express courier. 14-day archival return privileges apply.
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </main>

      {/* ─── Footer ─── */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0c0c0e] py-12 text-zinc-500 dark:text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.2em] uppercase font-medium">
          <span>© 2026 SNITCH ATELIER • ALL RIGHTS RESERVED</span>
          <span>HAUTE NOIR DISPATCH PROTOCOL</span>
        </div>
      </footer>

    </div>
  );
};

export default Cart;
