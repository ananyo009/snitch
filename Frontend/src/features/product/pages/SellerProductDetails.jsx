import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useProduct from "../hook/useProduct";
import useTheme from "../../../hooks/useTheme";

/* ─── High-Fashion Editorial Icons ─── */
const ArrowLeftIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const PlusIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const TrashIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const UploadIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const SunIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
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
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const CheckCircleIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const TuneIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="1" y1="14" x2="7" y2="14" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="17" y1="16" x2="23" y2="16" />
  </svg>
);

const CloseIcon = ({ className = "w-3 h-3" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ChevronLeftIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRightIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

/* ─── Miniature Slider for Variant Swatches ─── */
const VariantMiniSlider = ({ images, fallbackImage }) => {
  const [current, setCurrent] = useState(0);

  if (!images || images.length === 0) {
    if (fallbackImage) {
      return (
        <img
          src={fallbackImage}
          alt="Product default"
          className="w-full h-full object-cover opacity-75"
        />
      );
    }
    return (
      <div className="w-full h-full flex items-center justify-center text-[9px] uppercase tracking-wider text-[#71717a]">
        N/A
      </div>
    );
  }

  if (images.length === 1) {
    return (
      <img
        src={images[0].url}
        alt="Variant swatch"
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden group/mini select-none">
      <div
        className="flex h-full w-full transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, i) => (
          <img
            key={i}
            src={img.url}
            alt={`Variant ${i + 1}`}
            className="w-full h-full object-cover shrink-0"
          />
        ))}
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
        }}
        className="absolute left-0.5 top-1/2 -translate-y-1/2 z-10 w-4 h-4 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center opacity-0 group-hover/mini:opacity-100 transition-opacity cursor-pointer"
        title="Previous swatch"
      >
        <ChevronLeftIcon className="w-2.5 h-2.5" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));
        }}
        className="absolute right-0.5 top-1/2 -translate-y-1/2 z-10 w-4 h-4 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center opacity-0 group-hover/mini:opacity-100 transition-opacity cursor-pointer"
        title="Next swatch"
      >
        <ChevronRightIcon className="w-2.5 h-2.5" />
      </button>
    </div>
  );
};

const CURRENCY_SYMBOLS = { INR: "₹", USD: "$", EUR: "€", GBP: "£" };

const SellerProductDetails = () => {
  const [product, setProduct] = useState(null);
  const [localVariants, setLocalVariants] = useState([]);
  const [isAddingVariant, setIsAddingVariant] = useState(false);
  const [isSavingVariant, setIsSavingVariant] = useState(false);
  const [variantSaveError, setVariantSaveError] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Touch swipe support for main sliding image
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // UI state for inputs to maintain focus
  const [attributeInputs, setAttributeInputs] = useState([
    { key: "", value: "" },
  ]);

  // New variant state
  const [newVariant, setNewVariant] = useState({
    images: [],
    stock: 0,
    attributes: {},
    price: { amount: "", currency: "INR" },
  });

  const { id } = useParams();
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();
  const { handleGetProductDetails, handleCreateProductVariants } = useProduct();

  async function fetchProductDetails() {
    setLoading(true);
    try {
      const data = await handleGetProductDetails(id);
      const prod = data?.product || data;
      setProduct(prod);
      if (prod?.variants) {
        setLocalVariants(prod.variants);
      }
    } catch (error) {
      console.error("Failed to fetch product details", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  // Handlers for modifying existing variant stock natively
  const handleStockChange = (index, newStock) => {
    const val = Math.max(0, parseInt(newStock, 10) || 0);
    const updatedVariants = [...localVariants];
    updatedVariants[index] = {
      ...updatedVariants[index],
      stock: val,
    };
    setLocalVariants(updatedVariants);
  };

  const handleStockIncrement = (index, delta) => {
    const updatedVariants = [...localVariants];
    const current = Number(updatedVariants[index]?.stock || 0);
    updatedVariants[index] = {
      ...updatedVariants[index],
      stock: Math.max(0, current + delta),
    };
    setLocalVariants(updatedVariants);
  };

  // Handlers for New Variant Form
  const handleAddNewVariant = async () => {
    if (isSavingVariant) return;

    // Validate required at least one attribute to be filled
    const hasValidAttribute = attributeInputs.some(
      (attr) => attr.key.trim() && attr.value.trim(),
    );
    if (!hasValidAttribute) {
      alert("At least one valid attribute (Key and Value) is required.");
      return;
    }

    const payload = new FormData();
    newVariant.images.forEach(({ file }) => payload.append("images", file));
    payload.append("stock", String(Number(newVariant.stock) || 0));
    payload.append("attributes", JSON.stringify(newVariant.attributes));
    if (newVariant.price.amount !== "") {
      payload.append("priceAmount", newVariant.price.amount);
    }

    setIsSavingVariant(true);
    setVariantSaveError("");
    try {
      const response = await handleCreateProductVariants(id, payload);
      setLocalVariants(response.product.variants);
      setIsAddingVariant(false);
      setAttributeInputs([{ key: "", value: "" }]);
      setNewVariant({
        images: [],
        stock: 0,
        attributes: {},
        price: { amount: "", currency: product?.price?.currency || "INR" },
      });
    } catch (error) {
      setVariantSaveError(
        error.response?.data?.message || "Failed to save variant. Please try again.",
      );
    } finally {
      setIsSavingVariant(false);
    }
  };

  const handleAddAttribute = () => {
    setAttributeInputs((prev) => [...prev, { key: "", value: "" }]);
  };

  const handleAttributeChange = (index, field, value) => {
    const updatedInputs = [...attributeInputs];
    updatedInputs[index][field] = value;
    setAttributeInputs(updatedInputs);

    const newAttrsObj = {};
    updatedInputs.forEach((attr) => {
      if (attr.key.trim() !== "") {
        newAttrsObj[attr.key.trim()] = attr.value;
      }
    });
    setNewVariant((prev) => ({ ...prev, attributes: newAttrsObj }));
  };

  const handleRemoveAttribute = (index) => {
    const updatedInputs = attributeInputs.filter((_, i) => i !== index);
    setAttributeInputs(updatedInputs.length ? updatedInputs : [{ key: "", value: "" }]);

    const newAttrsObj = {};
    updatedInputs.forEach((attr) => {
      if (attr.key.trim() !== "") {
        newAttrsObj[attr.key.trim()] = attr.value;
      }
    });
    setNewVariant((prev) => ({ ...prev, attributes: newAttrsObj }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const availableSlots = 7 - newVariant.images.length;
    const filesToAdd = files.slice(0, availableSlots);

    if (files.length > availableSlots) {
      alert(`You can only upload up to 7 images. ${filesToAdd.length} added.`);
    }

    const newImageObjects = filesToAdd.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setNewVariant((prev) => ({
      ...prev,
      images: [...prev.images, ...newImageObjects],
    }));

    e.target.value = "";
  };

  const handleRemoveImage = (index) => {
    const imageToRemove = newVariant.images[index];
    if (imageToRemove?.previewUrl) {
      URL.revokeObjectURL(imageToRemove.previewUrl);
    }
    const updatedImages = newVariant.images.filter((_, i) => i !== index);
    setNewVariant((prev) => ({ ...prev, images: updatedImages }));
  };

  const totalStock = localVariants.reduce(
    (sum, v) => sum + (Number(v.stock) || 0),
    0,
  );
  const currencySymbol =
    CURRENCY_SYMBOLS[product?.price?.currency] ||
    product?.price?.currency ||
    "₹";

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f9f9fa] dark:bg-[#09090b] text-[#1a1c1d] dark:text-[#f4f4f5] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-2 border-[#18181b] dark:border-white border-t-transparent rounded-full animate-spin" />
        <span className="font-serif-editorial text-lg tracking-wide uppercase">
          Loading Atelier Gallery...
        </span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f9f9fa] dark:bg-[#09090b] text-[#1a1c1d] dark:text-[#f4f4f5] flex flex-col items-center justify-center gap-4">
        <h2 className="font-serif-editorial text-2xl tracking-wide uppercase">
          Product Not Found
        </h2>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 border border-[#e4e4e7] dark:border-[#27272a] rounded-lg text-sm uppercase tracking-wider hover:bg-[#f4f4f5] dark:hover:bg-[#18181b] transition-colors"
        >
          <ArrowLeftIcon /> Back to Products
        </button>
      </div>
    );
  }

  const allImages = product.images && product.images.length > 0 ? product.images : [];
  const currentHeroImage = allImages[selectedImageIndex]?.url || allImages[0]?.url;

  const handlePrevImage = () => {
    if (!allImages.length) return;
    setSelectedImageIndex((prev) =>
      prev === 0 ? allImages.length - 1 : prev - 1,
    );
  };

  const handleNextImage = () => {
    if (!allImages.length) return;
    setSelectedImageIndex((prev) =>
      prev === allImages.length - 1 ? 0 : prev + 1,
    );
  };

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 40;
    if (distance > minSwipeDistance) {
      handleNextImage();
    } else if (distance < -minSwipeDistance) {
      handlePrevImage();
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f9fa] dark:bg-[#09090b] text-[#1a1c1d] dark:text-[#f4f4f5] font-sans antialiased transition-colors duration-200">
      {/* ─── Top Sticky Bar with Prominent Back Button at Top Left Corner ─── */}
      <header className="sticky top-0 z-30 w-full h-16 bg-[#ffffff]/90 dark:bg-[#09090b]/90 backdrop-blur-md border-b border-[#e4e4e7] dark:border-[#27272a] px-4 md:px-8 flex items-center justify-between transition-colors">
        {/* Left: Back Button & Breadcrumbs */}
        <div className="flex items-center gap-3 md:gap-4 min-w-0">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back to products"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#e4e4e7] dark:border-[#27272a] bg-white dark:bg-[#18181b] text-sm font-medium text-[#18181b] dark:text-[#f4f4f5] hover:bg-[#f4f4f5] dark:hover:bg-[#27272a] hover:border-[#09090b] dark:hover:border-white transition-all cursor-pointer shadow-xs group shrink-0"
          >
            <ArrowLeftIcon className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span className="font-medium text-xs tracking-wider uppercase">Back</span>
          </button>

          <span className="text-[#c8c5ca] dark:text-[#47464a] hidden sm:inline">/</span>

          {/* Breadcrumb text */}
          <div className="hidden sm:flex items-center gap-2 text-xs truncate">
            <span className="tracking-[0.14em] uppercase text-[#71717a] dark:text-[#a1a1aa] font-semibold">
              Catalog
            </span>
            <span className="text-[#c8c5ca] dark:text-[#47464a]">/</span>
            <span className="font-semibold text-[#09090b] dark:text-[#f4f4f5] truncate max-w-xs md:max-w-md">
              {product.title}
            </span>
          </div>

          {/* Status Badge */}
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f4f4f5] dark:bg-[#18181b] border border-[#e4e4e7] dark:border-[#27272a] text-[10px] font-bold tracking-widest uppercase text-[#18181b] dark:text-[#f4f4f5] shrink-0">
            <span
              className={`w-1.5 h-1.5 rounded-full inline-block ${
                totalStock > 0 ? "bg-emerald-500" : "bg-rose-500"
              }`}
            />
            {totalStock > 0 ? "PUBLISHED • IN STOCK" : "OUT OF STOCK"}
          </span>
        </div>

        {/* Right: Quick Controls & Theme Toggle */}
        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-lg border border-[#e4e4e7] dark:border-[#27272a] bg-white dark:bg-[#18181b] text-[#71717a] dark:text-[#a1a1aa] hover:text-[#09090b] dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {darkMode ? <SunIcon /> : <MoonIcon />}
          </button>

          <div className="h-5 w-px bg-[#e4e4e7] dark:bg-[#27272a] hidden sm:block" />

          {/* Studio Brand Monogram */}
          <div className="flex items-center gap-2 pl-1">
            <div className="w-8 h-8 rounded-lg bg-[#09090b] dark:bg-[#f4f4f5] text-white dark:text-[#09090b] flex items-center justify-center font-serif-editorial text-sm font-semibold tracking-wider">
              S
            </div>
            <div className="hidden lg:block text-left leading-tight">
              <span className="text-xs font-semibold tracking-tight text-[#09090b] dark:text-[#f4f4f5] block">
                SNITCH
              </span>
              <span className="text-[10px] tracking-widest uppercase text-[#71717a] dark:text-[#a1a1aa] block font-mono">
                Édition Back-Office
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Main Content Canvas ─── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 space-y-10">
        {/* ─── SECTION 1: Product Overview & Editorial Gallery ─── */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Imagery Gallery (5 Columns) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Main Hero Lookbook Display with Sliding Image */}
            <div className="border border-[#e4e4e7] dark:border-[#27272a] bg-[#ffffff] dark:bg-[#121214] p-3 rounded-xl relative group shadow-xs">
              <div
                className="relative aspect-[3/4] w-full bg-[#f8f8f8] dark:bg-[#18181b] overflow-hidden rounded-lg select-none group/slider"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                {allImages.length > 0 ? (
                  /* Sliding Carousel Track */
                  <div
                    className="flex h-full w-full transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${selectedImageIndex * 100}%)` }}
                  >
                    {allImages.map((img, i) => (
                      <div key={i} className="min-w-full h-full relative shrink-0">
                        <img
                          src={img.url}
                          alt={`${product.title} - ${i + 1}`}
                          className="w-full h-full object-cover object-center pointer-events-none"
                          draggable={false}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#71717a] gap-2">
                    <UploadIcon className="w-8 h-8 text-[#a1a1aa]" />
                    <span className="text-xs uppercase tracking-widest">
                      No Editorial Image
                    </span>
                  </div>
                )}

                {/* Status Badges Overlay */}
                <div className="absolute top-3 left-3 flex gap-2 z-20 pointer-events-none">
                  <span className="bg-white/90 dark:bg-black/80 backdrop-blur-sm border border-[#e4e4e7] dark:border-[#27272a] px-2.5 py-1 rounded text-[#09090b] dark:text-white text-[10px] font-bold tracking-widest uppercase shadow-xs">
                    Cover Image
                  </span>
                  <span className="bg-white/90 dark:bg-black/80 backdrop-blur-sm border border-[#e4e4e7] dark:border-[#27272a] px-2.5 py-1 rounded text-[#71717a] dark:text-[#a1a1aa] text-[10px] font-bold tracking-widest uppercase shadow-xs">
                    High Res
                  </span>
                </div>

                {/* Image Counter Badge */}
                {allImages.length > 1 && (
                  <div className="absolute top-3 right-3 z-20 bg-black/70 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest font-mono">
                    {selectedImageIndex + 1} / {allImages.length}
                  </div>
                )}

                {/* Slider Previous & Next Arrow Buttons */}
                {allImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrevImage();
                      }}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 dark:bg-black/80 hover:bg-white dark:hover:bg-black text-[#09090b] dark:text-white border border-[#e4e4e7] dark:border-[#27272a] flex items-center justify-center shadow-md transition-all opacity-0 group-hover/slider:opacity-100 cursor-pointer hover:scale-105 active:scale-95"
                    >
                      <ChevronLeftIcon className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNextImage();
                      }}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 dark:bg-black/80 hover:bg-white dark:hover:bg-black text-[#09090b] dark:text-white border border-[#e4e4e7] dark:border-[#27272a] flex items-center justify-center shadow-md transition-all opacity-0 group-hover/slider:opacity-100 cursor-pointer hover:scale-105 active:scale-95"
                    >
                      <ChevronRightIcon className="w-4 h-4" />
                    </button>

                    {/* Indicator Dots Bar */}
                    <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center items-center gap-1.5 pointer-events-auto">
                      {allImages.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedImageIndex(i);
                          }}
                          aria-label={`Go to slide ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            selectedImageIndex === i
                              ? "w-6 bg-white shadow-sm"
                              : "w-1.5 bg-white/50 hover:bg-white/80"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Lookbook info row with navigation hint */}
              <div className="mt-3 flex items-center justify-between px-1 text-xs">
                <span className="tracking-[0.14em] uppercase text-[#71717a] dark:text-[#a1a1aa] font-semibold">
                  Slide #{String(selectedImageIndex + 1).padStart(2, "0")} / Lookbook Preview
                </span>
                <span className="text-[11px] text-[#71717a] dark:text-[#a1a1aa]">
                  {allImages.length} asset{allImages.length === 1 ? "" : "s"} total
                </span>
              </div>
            </div>

            {/* Thumbnails Row */}
            {allImages.length > 0 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImageIndex(i)}
                    className={`aspect-square rounded-lg border-2 p-0.5 overflow-hidden transition-all cursor-pointer ${
                      selectedImageIndex === i
                        ? "border-[#09090b] dark:border-white shadow-xs scale-102"
                        : "border-[#e4e4e7] dark:border-[#27272a] hover:border-[#a1a1aa] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={`Thumbnail ${i + 1}`}
                      className="w-full h-full object-cover rounded"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Metadata & Editorial Specs Card (7 Columns) */}
          <div className="lg:col-span-7 border border-[#e4e4e7] dark:border-[#27272a] bg-[#ffffff] dark:bg-[#121214] rounded-xl p-6 md:p-8 space-y-6 shadow-xs">
            {/* Top Tags & Taxonomy */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e7] dark:border-[#27272a] pb-5">
              <div>
                <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#71717a] dark:text-[#a1a1aa] block">
                  SKU: {product._id ? `SNT-${product._id.slice(-8).toUpperCase()}` : "SNT-PROD-2025"}
                </span>
                <span className="text-xs text-[#52525b] dark:text-[#a1a1aa] block mt-0.5">
                  Luxury Haute Collection • Spring / Summer Atelier
                </span>
              </div>
              <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 bg-[#f4f4f5] dark:bg-[#18181b] text-[#18181b] dark:text-[#f4f4f5] rounded border border-[#e4e4e7] dark:border-[#27272a]">
                Taxonomy: {product.category || "Designer Outerwear"}
              </span>
            </div>

            {/* Product Title & Editorial Price */}
            <div>
              <h1 className="font-serif-editorial text-3xl sm:text-4xl text-[#09090b] dark:text-white tracking-tight leading-tight">
                {product.title}
              </h1>
              <div className="mt-3 flex items-baseline gap-3 flex-wrap">
                <span className="font-serif-editorial text-2xl sm:text-3xl text-[#09090b] dark:text-white font-medium">
                  {currencySymbol}
                  {product.price?.amount || "0"} {product.price?.currency || "INR"}
                </span>
                <span className="text-xs uppercase tracking-wider text-[#71717a] dark:text-[#a1a1aa]">
                  (Tax included • VAT applicable)
                </span>
              </div>
            </div>

            {/* Editorial Description */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#71717a] dark:text-[#a1a1aa] block">
                Editorial Description
              </label>
              <p className="text-base text-[#1a1c1d] dark:text-[#d4d4d8] leading-relaxed">
                {product.description ||
                  "Tailored with architectural precision and high-contrast minimalism. Conceived for fluid layering with tactile texture and timeless silhouette."}
              </p>
            </div>

            {/* Quick Specs Grid Bento */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-[#e4e4e7] dark:border-[#27272a]">
              <div className="p-4 bg-[#f9f9fa] dark:bg-[#18181b] rounded-lg border border-[#e4e4e7] dark:border-[#27272a]">
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#71717a] dark:text-[#a1a1aa] block">
                  Total Inventory
                </span>
                <span className="font-serif-editorial text-2xl text-[#09090b] dark:text-white block mt-1 font-medium">
                  {totalStock} Units
                </span>
                <span className="text-xs text-[#71717a] dark:text-[#a1a1aa] block mt-0.5">
                  Across all active variants
                </span>
              </div>

              <div className="p-4 bg-[#f9f9fa] dark:bg-[#18181b] rounded-lg border border-[#e4e4e7] dark:border-[#27272a]">
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#71717a] dark:text-[#a1a1aa] block">
                  Active Variants
                </span>
                <span className="font-serif-editorial text-2xl text-[#09090b] dark:text-white block mt-1 font-medium">
                  {localVariants.length} SKUs
                </span>
                <span className="text-xs text-[#71717a] dark:text-[#a1a1aa] block mt-0.5">
                  Multi-attribute matrix
                </span>
              </div>

              <div className="p-4 bg-[#f9f9fa] dark:bg-[#18181b] rounded-lg border border-[#e4e4e7] dark:border-[#27272a]">
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#71717a] dark:text-[#a1a1aa] block">
                  Store Status
                </span>
                <span className="font-serif-editorial text-2xl text-[#09090b] dark:text-white block mt-1 font-medium">
                  {totalStock > 0 ? "Active" : "Depleted"}
                </span>
                <span className="text-xs text-[#71717a] dark:text-[#a1a1aa] block mt-0.5">
                  Real-time synchronization
                </span>
              </div>
            </div>

            {/* Quick Meta Attributes Bar */}
            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1 rounded bg-[#f4f4f5] dark:bg-[#18181b] text-[#18181b] dark:text-[#f4f4f5] text-[10px] font-bold tracking-widest uppercase border border-[#e4e4e7] dark:border-[#27272a]">
                Composition: Artisanal Weave
              </span>
              <span className="px-3 py-1 rounded bg-[#f4f4f5] dark:bg-[#18181b] text-[#18181b] dark:text-[#f4f4f5] text-[10px] font-bold tracking-widest uppercase border border-[#e4e4e7] dark:border-[#27272a]">
                100% Quality Inspected
              </span>
              <span className="px-3 py-1 rounded bg-[#f4f4f5] dark:bg-[#18181b] text-[#18181b] dark:text-[#f4f4f5] text-[10px] font-bold tracking-widest uppercase border border-[#e4e4e7] dark:border-[#27272a]">
                Dry Clean Only
              </span>
            </div>
          </div>
        </section>

        {/* ─── SECTION 2: Variants Manager & Configuration Card ─── */}
        <section className="border border-[#e4e4e7] dark:border-[#27272a] bg-[#ffffff] dark:bg-[#121214] rounded-xl p-6 md:p-8 space-y-6 shadow-xs">
          {/* Header & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#e4e4e7] dark:border-[#27272a] gap-4">
            <div>
              <div className="flex items-center gap-2">
                <TuneIcon className="w-5 h-5 text-[#09090b] dark:text-white" />
                <h2 className="font-serif-editorial text-2xl md:text-3xl text-[#09090b] dark:text-white font-normal">
                  Product Variants & Matrix
                </h2>
              </div>
              <p className="text-sm text-[#71717a] dark:text-[#a1a1aa] mt-1">
                Manage individual SKUs, sizing, colorways, inventory stock levels, and independent pricing structures.
              </p>
            </div>

            {!isAddingVariant && (
              <button
                type="button"
                onClick={() => setIsAddingVariant(true)}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#09090b] dark:bg-[#f4f4f5] text-white dark:text-[#09090b] rounded-lg text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors cursor-pointer shadow-xs shrink-0"
              >
                <PlusIcon className="w-4 h-4" />
                <span>Add New Variant</span>
              </button>
            )}
          </div>

          {/* ─── Add New Variant Form (Inline Modular Panel) ─── */}
          {isAddingVariant && (
            <div className="p-6 bg-[#f9f9fa] dark:bg-[#18181b] rounded-xl border border-[#e4e4e7] dark:border-[#27272a] space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-[#e4e4e7] dark:border-[#27272a]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#09090b] dark:bg-white" />
                  <span className="font-semibold text-sm text-[#09090b] dark:text-white uppercase tracking-wider">
                    Configure New Variant SKU
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingVariant(false);
                    setVariantSaveError("");
                  }}
                  className="text-xs uppercase tracking-wider text-[#71717a] hover:text-[#09090b] dark:hover:text-white cursor-pointer transition-colors"
                >
                  Cancel
                </button>
              </div>

              {variantSaveError && (
                <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-lg text-rose-700 dark:text-rose-400 text-xs font-medium">
                  {variantSaveError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Form Left: Attributes, Stock, Price */}
                <div className="space-y-6">
                  {/* Dynamic Attributes */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#71717a] dark:text-[#a1a1aa]">
                        Variant Attributes (e.g. Size, Color) *
                      </label>
                      <button
                        type="button"
                        onClick={handleAddAttribute}
                        className="text-[11px] font-bold uppercase tracking-wider text-[#09090b] dark:text-white hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <PlusIcon className="w-3 h-3" /> Add Attribute
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {attributeInputs.map((attr, index) => (
                        <div key={index} className="flex gap-2 items-center">
                          <input
                            type="text"
                            placeholder="Attribute (e.g. Size)"
                            value={attr.key}
                            onChange={(e) =>
                              handleAttributeChange(index, "key", e.target.value)
                            }
                            className="w-1/2 h-10 px-3 bg-white dark:bg-[#121214] border border-[#e4e4e7] dark:border-[#27272a] rounded-lg text-sm text-[#09090b] dark:text-white placeholder:text-[#a1a1aa] focus:outline-none focus:border-[#09090b] dark:focus:border-white transition-colors"
                          />
                          <input
                            type="text"
                            placeholder="Value (e.g. XL or Charcoal)"
                            value={attr.value}
                            onChange={(e) =>
                              handleAttributeChange(index, "value", e.target.value)
                            }
                            className="w-1/2 h-10 px-3 bg-white dark:bg-[#121214] border border-[#e4e4e7] dark:border-[#27272a] rounded-lg text-sm text-[#09090b] dark:text-white placeholder:text-[#a1a1aa] focus:outline-none focus:border-[#09090b] dark:focus:border-white transition-colors"
                          />
                          {attributeInputs.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveAttribute(index)}
                              className="w-9 h-9 rounded-lg border border-[#e4e4e7] dark:border-[#27272a] hover:bg-rose-50 dark:hover:bg-rose-950/40 text-[#71717a] hover:text-rose-600 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                              title="Remove attribute"
                            >
                              <CloseIcon />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stock & Optional Variant Price */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#71717a] dark:text-[#a1a1aa] block mb-2">
                        Initial Stock
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={newVariant.stock}
                        onChange={(e) =>
                          setNewVariant({
                            ...newVariant,
                            stock: e.target.value,
                          })
                        }
                        className="w-full h-10 px-3 bg-white dark:bg-[#121214] border border-[#e4e4e7] dark:border-[#27272a] rounded-lg text-sm text-[#09090b] dark:text-white focus:outline-none focus:border-[#09090b] dark:focus:border-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#71717a] dark:text-[#a1a1aa] block mb-2">
                        Unit Price (Optional)
                      </label>
                      <div className="relative flex">
                        <span className="inline-flex items-center px-3 border border-r-0 border-[#e4e4e7] dark:border-[#27272a] bg-[#f4f4f5] dark:bg-[#27272a] text-[#71717a] dark:text-[#a1a1aa] text-xs font-semibold rounded-l-lg">
                          {currencySymbol}
                        </span>
                        <input
                          type="number"
                          placeholder={product.price?.amount || "Base price"}
                          value={newVariant.price.amount}
                          onChange={(e) =>
                            setNewVariant({
                              ...newVariant,
                              price: {
                                ...newVariant.price,
                                amount: e.target.value,
                              },
                            })
                          }
                          className="w-full h-10 px-3 bg-white dark:bg-[#121214] border border-[#e4e4e7] dark:border-[#27272a] rounded-r-lg text-sm text-[#09090b] dark:text-white placeholder:text-[#a1a1aa] focus:outline-none focus:border-[#09090b] dark:focus:border-white transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Right: Variant Media Uploads */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#71717a] dark:text-[#a1a1aa]">
                      Variant Swatches / Assets (Max 7)
                    </label>
                    <span className="text-xs text-[#71717a] dark:text-[#a1a1aa] font-mono">
                      {newVariant.images.length}/7 uploaded
                    </span>
                  </div>

                  {newVariant.images.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                      {newVariant.images.map((img, index) => (
                        <div
                          key={index}
                          className="relative aspect-square rounded-lg border border-[#e4e4e7] dark:border-[#27272a] overflow-hidden bg-[#f4f4f5] dark:bg-[#121214] group"
                        >
                          <img
                            src={img.previewUrl}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(index)}
                            className="absolute top-1 right-1 p-1 bg-black/70 hover:bg-black text-white rounded transition-colors cursor-pointer"
                            title="Remove image"
                          >
                            <TrashIcon className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {newVariant.images.length < 7 && (
                    <label className="border border-dashed border-[#c8c5ca] dark:border-[#47464a] hover:border-[#09090b] dark:hover:border-white bg-white dark:bg-[#121214] rounded-lg p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group">
                      <UploadIcon className="w-6 h-6 text-[#71717a] group-hover:text-[#09090b] dark:group-hover:text-white mb-2 transition-colors" />
                      <span className="text-xs font-semibold text-[#09090b] dark:text-white uppercase tracking-wider">
                        Upload Variant Photos
                      </span>
                      <span className="text-[11px] text-[#71717a] dark:text-[#a1a1aa] mt-0.5">
                        JPEG, PNG, WEBP up to 7 assets
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Form Actions Footer */}
              <div className="pt-4 border-t border-[#e4e4e7] dark:border-[#27272a] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddingVariant(false)}
                  className="px-5 py-2.5 rounded-lg border border-[#e4e4e7] dark:border-[#27272a] text-xs font-bold uppercase tracking-wider text-[#71717a] hover:text-[#09090b] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddNewVariant}
                  disabled={isSavingVariant}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#09090b] dark:bg-[#f4f4f5] text-white dark:text-[#09090b] rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-xs"
                >
                  {isSavingVariant ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Saving Variant...</span>
                    </>
                  ) : (
                    <>
                      <PlusIcon className="w-4 h-4" />
                      <span>Save Variant SKU</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ─── SECTION 3: Polished Variants Data Table ─── */}
          {localVariants.length === 0 ? (
            <div className="py-16 text-center border border-dashed border-[#e4e4e7] dark:border-[#27272a] rounded-xl bg-[#f9f9fa] dark:bg-[#121214]">
              <p className="font-serif-editorial text-xl text-[#09090b] dark:text-[#f4f4f5]">
                No Variants Created Yet
              </p>
              <p className="text-xs uppercase tracking-widest text-[#71717a] dark:text-[#a1a1aa] mt-1.5">
                Add sizes, colorways, and individual stock quantities above.
              </p>
              {!isAddingVariant && (
                <button
                  type="button"
                  onClick={() => setIsAddingVariant(true)}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[#09090b] dark:bg-[#f4f4f5] text-white dark:text-[#09090b] rounded-lg text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                  <span>Create First Variant</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {/* Desktop Table View (Stitch Matrix style) */}
              <div className="overflow-x-auto rounded-lg border border-[#e4e4e7] dark:border-[#27272a]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#e4e4e7] dark:border-[#27272a] bg-[#f9f9fa] dark:bg-[#18181b] text-[10px] font-bold tracking-[0.14em] uppercase text-[#71717a] dark:text-[#a1a1aa]">
                      <th className="py-3.5 px-4 font-bold">Variant / SKU</th>
                      <th className="py-3.5 px-4 font-bold">Attributes</th>
                      <th className="py-3.5 px-4 font-bold">Unit Price</th>
                      <th className="py-3.5 px-4 font-bold">Stock Control</th>
                      <th className="py-3.5 px-4 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e4e4e7] dark:divide-[#27272a] text-sm">
                    {localVariants.map((variant, idx) => {
                      const vStock = Number(variant.stock || 0);
                      const attrEntries = Object.entries(variant.attributes || {});
                      const variantTitle = attrEntries.length
                        ? attrEntries.map(([k, v]) => `${k}: ${v}`).join(" • ")
                        : `Variant SKU #${idx + 1}`;
                      const vPrice = variant.price?.amount
                        ? `${currencySymbol}${variant.price.amount} ${variant.price?.currency || product.price?.currency || "INR"}`
                        : `${currencySymbol}${product.price?.amount || 0} (Base)`;

                      return (
                        <tr
                          key={idx}
                          className="hover:bg-[#f9f9fa] dark:hover:bg-[#18181b]/60 transition-colors"
                        >
                          {/* Variant / SKU */}
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-14 rounded border border-[#e4e4e7] dark:border-[#27272a] bg-[#f4f4f5] dark:bg-[#18181b] overflow-hidden shrink-0">
                                <VariantMiniSlider
                                  images={variant.images}
                                  fallbackImage={currentHeroImage}
                                />
                              </div>
                              <div>
                                <span className="font-semibold text-sm text-[#09090b] dark:text-white block leading-snug">
                                  {variantTitle}
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-widest text-[#71717a] dark:text-[#a1a1aa] block mt-0.5">
                                  SKU: SNT-VAR-{String(idx + 1).padStart(3, "0")}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Attributes Badges */}
                          <td className="py-3.5 px-4">
                            <div className="flex flex-wrap gap-1.5">
                              {attrEntries.map(([key, val]) => (
                                <span
                                  key={key}
                                  className="px-2.5 py-0.5 rounded bg-[#f4f4f5] dark:bg-[#18181b] text-[10px] font-bold tracking-wider uppercase text-[#18181b] dark:text-[#f4f4f5] border border-[#e4e4e7] dark:border-[#27272a]"
                                >
                                  <span className="text-[#71717a] dark:text-[#a1a1aa] font-normal">
                                    {key}:
                                  </span>{" "}
                                  {val}
                                </span>
                              ))}
                            </div>
                          </td>

                          {/* Unit Price */}
                          <td className="py-3.5 px-4 font-medium text-[#09090b] dark:text-white">
                            {vPrice}
                          </td>

                          {/* Interactive Stock Control */}
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleStockIncrement(idx, -1)}
                                className="w-8 h-8 rounded border border-[#e4e4e7] dark:border-[#27272a] bg-white dark:bg-[#121214] text-[#09090b] dark:text-white hover:bg-[#f4f4f5] dark:hover:bg-[#27272a] flex items-center justify-center text-sm font-semibold transition-colors cursor-pointer select-none"
                                title="Decrease stock"
                              >
                                −
                              </button>
                              <input
                                type="number"
                                min="0"
                                value={vStock}
                                onChange={(e) => handleStockChange(idx, e.target.value)}
                                className="w-16 h-8 text-center bg-white dark:bg-[#121214] border border-[#e4e4e7] dark:border-[#27272a] rounded text-sm font-semibold text-[#09090b] dark:text-white focus:outline-none focus:border-[#09090b] dark:focus:border-white transition-colors"
                              />
                              <button
                                type="button"
                                onClick={() => handleStockIncrement(idx, 1)}
                                className="w-8 h-8 rounded border border-[#e4e4e7] dark:border-[#27272a] bg-white dark:bg-[#121214] text-[#09090b] dark:text-white hover:bg-[#f4f4f5] dark:hover:bg-[#27272a] flex items-center justify-center text-sm font-semibold transition-colors cursor-pointer select-none"
                                title="Increase stock"
                              >
                                +
                              </button>
                            </div>
                          </td>

                          {/* Stock Status Badge */}
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
                                vStock > 5
                                  ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800"
                                  : vStock > 0
                                  ? "bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800"
                                  : "bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800"
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full inline-block ${
                                  vStock > 5
                                    ? "bg-emerald-500"
                                    : vStock > 0
                                    ? "bg-amber-500"
                                    : "bg-rose-500"
                                }`}
                              />
                              {vStock > 5
                                ? `In Stock • ${vStock} left`
                                : vStock > 0
                                ? `Low Stock • ${vStock} left`
                                : "Out of Stock"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Table Footer Summary */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-[#e4e4e7] dark:border-[#27272a] text-xs text-[#71717a] dark:text-[#a1a1aa] gap-2">
                <span>
                  Showing {localVariants.length} SKU {localVariants.length === 1 ? "entry" : "entries"} • Total Inventory:{" "}
                  <strong className="text-[#09090b] dark:text-white font-semibold">
                    {totalStock} units
                  </strong>
                </span>
                <span className="tracking-wider uppercase text-[10px]">
                  Real-time inventory cache active
                </span>
              </div>
            </div>
          )}
        </section>

        {/* ─── Bottom Contextual Notice Banner ─── */}
        <div className="p-4 bg-[#f9f9fa] dark:bg-[#121214] border border-[#e4e4e7] dark:border-[#27272a] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-xs">
          <div className="flex items-center gap-2.5">
            <CheckCircleIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <p className="text-[#1a1c1d] dark:text-[#d4d4d8]">
              All variant modifications immediately synchronize across all SNITCH digital storefronts and seller hubs.
            </p>
          </div>
          <span className="text-[10px] font-bold tracking-widest uppercase text-[#71717a] dark:text-[#a1a1aa] shrink-0 font-mono">
            Atelier Engine v2.5
          </span>
        </div>
      </main>
    </div>
  );
};

export default SellerProductDetails;
