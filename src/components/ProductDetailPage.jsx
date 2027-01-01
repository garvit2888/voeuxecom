import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { PcbQualitySection } from './PcbQualitySection';
import { ProductImageGallery } from './ProductImageGallery';
import { CAR_MODELS } from '../data/products';
import { ProductCard } from './ProductCard';
import { DiwaliPriceDisplay } from './DiwaliPriceDisplay';
import { isProductOutOfStock, isProductLowStockUrgent, getEffectiveUnitPrice } from '../utils/eoySale';
import { VIRTUAL_FIT_SUPPORTED_IDS } from './VirtualFitPage';
import {
  ShieldCheck,
  RotateCw,
  Truck,
  RefreshCw,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ArrowLeft,
  MessageSquare,
  ZoomIn,
  X,
  HelpCircle,
  Zap,
  ShoppingCart,
  Monitor,
  Volume2,
  VolumeX
} from 'lucide-react';

const UnboxingVideoShowcase = ({ src, productName }) => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = true;
    setIsMuted(true);
    const attemptPlay = () => {
      el.play().catch(() => {});
    };
    attemptPlay();
    document.addEventListener('visibilitychange', attemptPlay);
    return () => document.removeEventListener('visibilitychange', attemptPlay);
  }, [src]);

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
    if (el.paused) {
      el.play().catch(() => {});
    }
  };

  return (
    <div className="w-full flex flex-col items-center text-center">
      <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#3B429F]">
        OFFICIAL VOEUX® UNBOXING
      </span>
      <h3 className="text-base sm:text-lg font-extrabold text-gray-900 mt-1 mb-4">
        Inside the Box — Unboxing Preview
      </h3>

      <div className="relative w-full max-w-[320px] sm:max-w-[360px] xl:max-w-[380px] aspect-[9/16] rounded-2xl overflow-hidden bg-black shadow-lg border border-gray-200/80">
        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          aria-label={`${productName} Unboxing Video`}
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            e.currentTarget.play().catch(() => {});
          }}
          className="w-full h-full object-cover block"
        />
        <button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? 'Unmute unboxing video' : 'Mute unboxing video'}
          className="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 backdrop-blur-xs flex items-center justify-center transition cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

export const ProductDetailPage = () => {
  const {
    selectedProductModal,
    setActivePage,
    recentlyViewed,
    productsList,
    addToCart,
    setIsCartOpen,
    user,
    setIsAuthModalOpen,
    buyNowCheckout,
    openVirtualFit
  } = useShop();

  const product = selectedProductModal;

  const [selectedImg, setSelectedImg] = useState(product?.image || '');
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomImage, setZoomImage] = useState('');
  const [is360Mode, setIs360Mode] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const zoomSwipeStartX = useRef(null);

  const galleryImages = useMemo(() => {
    if (Array.isArray(product?.gallery) && product.gallery.length > 0) {
      return product.gallery;
    }
    return product?.image ? [product.image] : [];
  }, [product]);

  // Explicitly check if the product is a soundbar to ensure no subwoofer image is displayed
  const isSoundbar = product?.id?.includes('soundbar') || product?.name?.toLowerCase().includes('soundbar') || product?.category === 'speakers-soundbars';
  const isDualKnobPiano = product?.id === 'voeux-hyperdrive-lite-9' || (product?.name?.toLowerCase().includes('dual knob') && product?.name?.toLowerCase().includes('piano'));
  const is65InchSpeaker = product?.id === 'voeux-svx005-6-5inch-speakers' || product?.name?.toLowerCase().includes('6.5') || product?.name?.toLowerCase().includes('cs606');
  const is6InchSpeaker = product?.id === 'voeux-svx001-6inch-speakers' || (product?.name?.toLowerCase().includes('6-inch') && !product?.name?.toLowerCase().includes('6.5'));
  const isUnderseatSubwoofer = (product?.id === 'voeux-svx-und001-underseat-subwoofer' || product?.id?.includes('und001') || product?.category === 'subwoofers') && !isSoundbar;
  const isTS7 = product?.id?.includes('ts7') || product?.name?.toLowerCase().includes('ts7') || product?.name?.toLowerCase().includes('carbon black');
  const isX80 = product?.id?.includes('x80') || product?.name?.toLowerCase().includes('x80');
  const isSingleKnobPiano = product?.id === 'voeux-single-knob-piano-4-64' || product?.id?.startsWith('voeux-single-knob-piano');
  const unboxingVideoSrc =
    product?.unboxingVideo ||
    (isSingleKnobPiano
      ? '/videos/voeux_single_knob_piano_unboxing.mp4'
      : isTS7
      ? '/videos/voeux_ts7_9inch_unboxing.mp4'
      : isX80
      ? '/videos/voeux_x80_dual_knob_unboxing.mp4'
      : null);

  const [isDesktopViewport, setIsDesktopViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktopViewport(e.matches);
    setIsDesktopViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  
  const featuresImage = isSoundbar ? null : (product?.featuresBannerImage || 
    (isDualKnobPiano ? '/images/dual_knob_piano_features.jpg' :
    (is65InchSpeaker ? '/images/speaker_6_5inch_features.jpg' :
    (is6InchSpeaker ? '/images/speaker_6inch_features.jpg' :
    (isUnderseatSubwoofer ? '/images/subwoofer_und001_features.jpg' :
    (isTS7 ? '/images/ts7_product_features.jpg' :
    (isX80 ? '/images/x80_product_features.jpg' : null)))))));

  const [includeFrame, setIncludeFrame] = useState(false);
  const [includeCamera, setIncludeCamera] = useState(false);
  const [carMake, setCarMake] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('2024');

  // Accordion state for Description, Key Features & Specifications
  const [openAccordions, setOpenAccordions] = useState({
    description: true,
    features: true,
    specs: false
  });

  // Accordion state for FAQs
  const [openFaqs, setOpenFaqs] = useState({});

  const toggleAccordion = (key) => {
    setOpenAccordions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleFaq = (idx) => {
    setOpenFaqs(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedImg(product?.image || '');
    setActiveImgIdx(0);
    setZoomImage('');
    setIncludeFrame(false);
    setIncludeCamera(false);
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'Escape' && isZoomOpen) {
        setIsZoomOpen(false);
        return;
      }
      if (galleryImages.length <= 1) return;
      if (isZoomOpen && zoomImage) return;
      if (e.key === 'ArrowLeft') {
        setActiveImgIdx((prev) => {
          const next = (prev - 1 + galleryImages.length) % galleryImages.length;
          setSelectedImg(galleryImages[next]);
          return next;
        });
      } else if (e.key === 'ArrowRight') {
        setActiveImgIdx((prev) => {
          const next = (prev + 1) % galleryImages.length;
          setSelectedImg(galleryImages[next]);
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [galleryImages, isZoomOpen, zoomImage]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-gray-800">No product selected</h2>
        <button onClick={() => setActivePage('home')} className="btn-primary text-xs py-2.5 px-6">
          Return to Home
        </button>
      </div>
    );
  }

  const handleDrag360 = (e) => {
    if (!is360Mode) return;
    setRotationAngle(prev => (prev + e.movementX * 2) % 360);
  };

  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const extraPrice = (includeFrame ? 1000 : 0) + (includeCamera ? 449 : 0);

  let idSuffix = '';
  if (includeFrame) idSuffix += '-frame';
  if (includeCamera) idSuffix += '-camera';

  let nameExtra = '';
  if (includeFrame && includeCamera) {
    nameExtra = ` + Frame (${carMake ? `${carMake} ${carModel} ${carYear}`.trim() : 'Custom Fit'}) + Camera`;
  } else if (includeFrame) {
    nameExtra = ` + Frame (${carMake ? `${carMake} ${carModel} ${carYear}`.trim() : 'Custom Fit'})`;
  } else if (includeCamera) {
    nameExtra = ` + Camera`;
  }

  const outOfStock = isProductOutOfStock(product);
  const lowStockUrgent = isProductLowStockUrgent(product);

  const finalProduct = {
    ...product,
    id: idSuffix ? `${product.id}${idSuffix}` : product.id,
    name: `${product.name}${nameExtra}`,
    price: Math.max(0, product.price + extraPrice),
    originalPrice: product.originalPrice + extraPrice,
  };

  return (
    <div className="bg-white min-h-screen">
      
      {/* Clean Top Breadcrumbs Bar */}
      <div className="border-b border-gray-200 py-3.5 px-4 sm:px-8 bg-gray-50 text-xs">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-500 font-medium">
            <button onClick={() => setActivePage('home')} className="hover:text-[#3B429F] transition">Home</button>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <button onClick={() => setActivePage(product.category)} className="hover:text-[#3B429F] capitalize transition">
              {product.category.replace('-', ' ')}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-900 font-bold truncate max-w-[200px] sm:max-w-xs">{product.name}</span>
          </div>

          <button
            onClick={() => setActivePage(product.category || 'home')}
            className="flex items-center gap-1.5 text-[#3B429F] hover:underline font-bold text-xs"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Store
          </button>
        </div>
      </div>

      {/* Top Product Section: Left Image Flush from Screen Left Edge till Product Details */}
      <div className="w-full pb-10 border-b border-gray-100">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-start">
          
          {/* Left Column: Image Showcase (Constant-Height Swipeable Gallery — Zero Vertical Page Shift) */}
          <div className="lg:col-span-7 xl:col-span-7 2xl:col-span-7 w-full flex flex-col justify-start pl-0 pr-0">
            <ProductImageGallery
              images={galleryImages}
              alt={product.name}
              outOfStock={outOfStock}
              activeIndex={activeImgIdx}
              onIndexChange={(idx, img) => {
                setActiveImgIdx(idx);
                setSelectedImg(img || '');
              }}
              onImageClick={() => {
                setZoomImage('');
                setIsZoomOpen(true);
              }}
            />

            {/* Desktop Unboxing Video — Fills the space below Product Images on the left of Product Details & Specifications, above PCB section */}
            {unboxingVideoSrc && isDesktopViewport && (
              <div className="hidden lg:flex w-full mt-8 pt-8 border-t border-gray-100 px-6 lg:px-8 justify-center">
                <UnboxingVideoShowcase src={unboxingVideoSrc} productName={product.name} />
              </div>
            )}
          </div>

          {/* Right Column: Clean Product Info & Pricing */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 w-full px-4 sm:px-6 lg:px-8 xl:pr-14 2xl:pr-20 space-y-6 text-left pt-2 lg:pt-4">
            
            {/* Title & Short Specs */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-bold text-gray-500 tracking-wider uppercase">OFFICIAL VOEUX® STORE</span>
                {outOfStock && (
                  <span className="bg-black text-white text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-0.5">
                    OUT OF STOCK
                  </span>
                )}
              </div>
              <h1 className={`text-2xl sm:text-3xl font-extrabold leading-tight ${outOfStock ? 'text-gray-500' : 'text-gray-900'}`}>
                {product.name}
              </h1>
              <p className="text-xs text-gray-600 font-medium leading-relaxed">
                {product.shortSpecs.join(' • ')}
              </p>
            </div>

            {/* Pricing & Offer Row with End of Year 10% OFF Cut Price Display */}
            <div className="space-y-1.5 py-4 border-y border-gray-200">
              <DiwaliPriceDisplay
                product={product}
                overridePrice={product.price + extraPrice}
                overrideMrp={product.originalPrice + extraPrice}
                size="lg"
                showBadge={!outOfStock}
              />
              <p className="text-[11px] text-gray-500 font-medium">(MRP Inclusive of all taxes)</p>
              {lowStockUrgent && !outOfStock && (
                <p className="text-xs text-red-700/90 font-normal tracking-wide pt-1">
                  Only a few pieces left — hurry up.
                </p>
              )}
            </div>

            {/* Frame Checkbox & Car Details (Only for Android Players) */}
            {product.category === 'android-players' && (
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeFrame}
                    onChange={(e) => setIncludeFrame(e.target.checked)}
                    className="w-5 h-5 rounded border-gray-300 text-[#3B429F] focus:ring-[#3B429F]"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">Include Custom Fitting Frame</p>
                    <p className="text-xs text-gray-500 font-medium">+ ₹1,000 to total price</p>
                  </div>
                </label>

                {includeFrame && (
                  <div className="pt-3 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Make / Brand</label>
                      <input type="text" value={carMake} onChange={(e) => setCarMake(e.target.value)} placeholder="e.g. Hyundai" className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Model</label>
                      <input type="text" value={carModel} onChange={(e) => setCarModel(e.target.value)} placeholder="e.g. Creta" className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Year</label>
                      <select value={carYear} onChange={(e) => setCarYear(e.target.value)} className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white">
                        {Array.from({length: 27}, (_, i) => 2026 - i).map(y => <option key={y} value={y}>{y}</option>)}
                      </select>
                    </div>
                  </div>
                )}

                {/* Camera Checkbox */}
                <div className="pt-3 border-t border-gray-200">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCamera}
                      onChange={(e) => setIncludeCamera(e.target.checked)}
                      className="w-5 h-5 rounded border-gray-300 text-[#3B429F] focus:ring-[#3B429F]"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-900">Include Camera</p>
                      <p className="text-xs text-gray-500 font-medium">+ ₹449 to total price</p>
                    </div>
                  </label>
                </div>
              </div>
            )}

            {/* Primary Action Buttons */}
            <div className="space-y-2.5 pt-1">
              {VIRTUAL_FIT_SUPPORTED_IDS.includes(product.id) && (
                <button
                  type="button"
                  onClick={() => openVirtualFit(product)}
                  className="w-full bg-black hover:bg-[#111328] text-white border border-gray-900 hover:border-[#3B429F] py-3.5 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.14em] uppercase cursor-pointer shadow-md"
                >
                  <Monitor className="w-4 h-4 text-[#7c85ff]" />
                  <span>SEE IT ON YOUR DASHBOARD</span>
                </button>
              )}

              {outOfStock ? (
                <div className="w-full py-4 px-4 bg-gray-200 text-gray-600 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] rounded-xl text-center select-none cursor-not-allowed">
                  Out of Stock — Currently Unavailable
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        if (!user) {
                          setIsAuthModalOpen(true);
                          return;
                        }
                        buyNowCheckout(finalProduct);
                      }}
                      className="flex-1 bg-[#3B429F] hover:bg-[#2B308B] active:bg-[#20246B] text-white text-xs sm:text-sm font-extrabold py-3.5 rounded-xl transition shadow-lg shadow-indigo-900/20 cursor-pointer text-center"
                    >
                      Buy Now
                    </button>

                    <button
                      onClick={() => {
                        const added = addToCart(finalProduct, 1);
                        if (added) {
                          setIsCartOpen(true);
                        }
                      }}
                      className="px-5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl transition flex items-center justify-center gap-2 text-xs font-bold cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4 text-[#3B429F]" />
                      <span>Add to Cart</span>
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      const carDetails = carMake ? ` for my ${carMake} ${carModel} (${carYear})` : '';
                      const effectivePrice = getEffectiveUnitPrice(finalProduct);
                      const waText = encodeURIComponent(`Hello VOEUX Team, I am interested in ordering the "${finalProduct.name}" (₹${effectivePrice?.toLocaleString('en-IN')})${carDetails}. Could you please assist me with order, payment, and delivery?`);
                      window.open(`https://wa.me/919999484530?text=${waText}`, '_blank');
                    }}
                    className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Order via WhatsApp</span>
                  </button>
                </>
              )}
            </div>

            {/* Minimalist Trust Features Row (Positioned BELOW Action Buttons) */}
            <div className="grid grid-cols-3 gap-3 pt-2 text-center text-xs font-semibold text-gray-700">
              <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 flex flex-col items-center gap-1">
                <ShieldCheck className="w-5 h-5 text-[#3B429F]" />
                <span>1 Year Warranty*</span>
              </div>
              <div
                onClick={() => {
                  setActivePage('terms');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 flex flex-col items-center gap-1 cursor-pointer hover:border-emerald-300 hover:bg-emerald-50/20 transition group"
              >
                <RefreshCw className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-gray-900">7 Days Replacement*</span>
                <span className="text-[10px] text-gray-500 font-normal leading-tight text-center">Transit damage / major defect</span>
                <span className="text-[10px] text-[#3B429F] font-bold underline mt-0.5">View Terms</span>
              </div>
              <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 flex flex-col items-center gap-1">
                <Truck className="w-5 h-5 text-[#3B429F]" />
                <span>Free Express Delivery</span>
              </div>
            </div>

            {/* Noise-Style Accordions (Description, Key Features, Specifications) */}
            <div className="pt-4 border-t border-gray-200 divide-y divide-gray-200">
              
              {/* Description Accordion */}
              <div className="py-4">
                <button
                  onClick={() => toggleAccordion('description')}
                  className="w-full flex items-center justify-between font-bold text-sm text-gray-900 text-left cursor-pointer"
                >
                  <span>Description</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions.description ? 'rotate-180' : ''}`} />
                </button>
                {openAccordions.description && (
                  <div className="pt-3 text-xs text-gray-600 leading-relaxed font-medium">
                    {product.description}
                  </div>
                )}
              </div>

              {/* Key Features Accordion */}
              <div className="py-4">
                <button
                  onClick={() => toggleAccordion('features')}
                  className="w-full flex items-center justify-between font-bold text-sm text-gray-900 text-left cursor-pointer"
                >
                  <span>Key Features</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions.features ? 'rotate-180' : ''}`} />
                </button>
                {openAccordions.features && (
                  <ul className="pt-3 space-y-2 text-xs text-gray-700 font-medium">
                    {product.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3B429F] mt-1.5 shrink-0"></span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Specifications Accordion */}
              <div className="py-4">
                <button
                  onClick={() => toggleAccordion('specs')}
                  className="w-full flex items-center justify-between font-bold text-sm text-gray-900 text-left cursor-pointer"
                >
                  <span>Specifications</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions.specs ? 'rotate-180' : ''}`} />
                </button>
                {openAccordions.specs && (
                  <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {Object.entries(product.fullSpecs).map(([k, v]) => (
                      <div key={k} className="py-1.5 border-b border-gray-100 flex justify-between gap-3">
                        <span className="text-gray-500 font-medium">{k}</span>
                        <span className="font-semibold text-gray-900 text-right">{v}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Mobile & Tablet Unboxing Video — Strictly Below Product Specifications and Above "ENGINEERED FROM THE CIRCUIT UP" */}
            {unboxingVideoSrc && !isDesktopViewport && (
              <div className="flex lg:hidden w-full pt-8 mt-4 border-t border-gray-200 justify-center">
                <UnboxingVideoShowcase src={unboxingVideoSrc} productName={product.name} />
              </div>
            )}

          </div>

        </div>
      </div>

      {/* Full-Width Features Banner (Strictly Below Description, Key Features & Specifications) - Fits exactly within screen with zero cropping */}
      {featuresImage && (
        <div className="w-full my-6 sm:my-10 overflow-hidden flex items-center justify-center">
          <div
            onClick={() => {
              setZoomImage(featuresImage);
              setIsZoomOpen(true);
            }}
            className="w-full max-w-full flex items-center justify-center cursor-pointer select-none"
          >
            <img
              src={featuresImage}
              alt={`${product.name} Key Features & Highlights`}
              className={`w-full max-w-full h-auto max-h-[85vh] object-contain mx-auto block ${outOfStock ? 'grayscale opacity-80' : ''}`}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      )}

      {/* What's Inside Matters to VOEUX® — PCB Quality Comparison for All Android Players */}
      {product.category === 'android-players' && (
        <div className="w-full my-6 sm:my-10">
          <PcbQualitySection
            onImageClick={(src) => {
              setZoomImage(src);
              setIsZoomOpen(true);
            }}
          />
        </div>
      )}

      {/* Main Container for A+ Rich Content, FAQs, Reviews, and Recently Viewed */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 max-w-7xl space-y-16">

        {/* A+ Rich Content Section */}
        {product.aPlusContent && product.aPlusContent.length > 0 && (
          <div className="border-t border-gray-200 pt-8 pb-8 text-left space-y-10">
            <div className="space-y-12 lg:space-y-16">
              {product.aPlusContent.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center space-y-5 max-w-4xl mx-auto">
                  <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-gray-100 bg-gray-50/50 p-2">
                    <img src={item.image} alt={item.title} className={`w-full h-auto object-contain max-h-[600px] rounded-2xl ${outOfStock ? 'grayscale opacity-80' : ''}`} />
                  </div>
                  <div className="px-6 max-w-2xl">
                    <h3 className="text-xl sm:text-2xl font-black text-gray-900">{item.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600 mt-2 sm:mt-3 leading-relaxed font-medium">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQs Dropdown Section */}
        <div className="border-t border-gray-200 pt-12 text-left space-y-6">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-[#3B429F] uppercase">Help & Support</span>
            <h2 className="text-2xl font-extrabold text-gray-900 mt-0.5">Frequently Asked Questions</h2>
          </div>

          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {(product.category === 'subwoofers' ? [
              {
                q: 'How do I register for the 1-Year Official Warranty?',
                a: 'You can register your warranty in under 60 seconds. Click "Register Warranty" in the main menu, enter your Certificate ID or Order ID, and select your purchase date and email. We will send your official Warranty Certificate to your email. The subwoofer has a 1-year domestic warranty on manufacturing defects only.'
              },
              {
                q: 'Is this subwoofer compatible with my car model?',
                a: 'Yes. At just 6.8 cm deep with a 25.4 cm (10-inch) driver, the SVX-UND001 is built to fit under the front seats of most hatchbacks, sedans and SUVs, including Maruti, Hyundai, Tata, Kia, Mahindra, Honda and Toyota. It can also be placed in the boot. It works with factory stereos and aftermarket Android players.'
              },
              {
                q: 'What is included in the box?',
                a: '1 x Underseat subwoofer, 1 x Bass volume remote control (with cable), 1 x Wiring harness, 4 x Screws and a small metal plate.'
              },
              {
                q: 'Do I need a separate amplifier to run this subwoofer?',
                a: 'No. It is a powered (active) subwoofer with a built-in amplifier, rated at 120W RMS and 900W peak power handling. Just connect the included wiring harness to your car battery and audio source. The wired bass remote lets you adjust the bass level from the driver\'s seat.'
              },
              {
                q: 'How do shipping, delivery and replacement work?',
                a: (
                  <span>
                    We offer Free Express Delivery across India via reliable logistics partners.{' '}
                    All products are backed by a <strong>7-Day Hassle-Free Replacement Guarantee</strong> (applies for any problem arising during transit or any major manufacturing defect —{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePage('terms');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#3B429F] font-bold underline hover:text-[#2B308B] cursor-pointer inline"
                    >
                      View Terms
                    </button>
                    ) and 1-Year Official Warranty.
                  </span>
                )
              }
            ] : product.category === 'speakers-soundbars' ? [
              {
                q: 'How do I register for the 1-Year Official Warranty?',
                a: 'You can register your warranty in under 60 seconds! Click on "Register Warranty" in the main menu, enter your Certificate ID or Order ID, select your purchase date and email. We will generate your official Warranty Certificate and send it directly to your email.'
              },
              {
                q: 'How do I connect the Soundbar to my TV, phone, or home audio system?',
                a: 'The VOEUX 160W Soundbar supports multiple connectivity modes: Bluetooth 5.0 wireless, HDMI ARC (for seamless TV remote control), Optical Audio, Coaxial, 3.5mm AUX, and USB media playback.'
              },
              {
                q: 'Can I use this as twin vertical tower speakers?',
                a: 'Yes! Features an innovative 2-in-1 separable design. You can use it as a single horizontal soundbar mounted under your TV, or separate it into twin vertical tower speakers with the included stand bases.'
              },
              {
                q: 'What is included in the box package?',
                a: 'Package includes 1 VOEUX 160W Convertible Soundbar unit, 1 Dedicated Bass Subwoofer, 1 Wireless Remote Control, 2 Tower Stand Bases, Power Cable, AUX Cable, and 1-Year Warranty Card.'
              },
              {
                q: 'How do shipping, delivery and replacement work?',
                a: (
                  <span>
                    A standard shipping fee of ₹399 applies for the soundbar (charges will be paid directly to the shipping company / courier partner).{' '}
                    All products are backed by a <strong>7-Day Hassle-Free Replacement Guarantee</strong> (applies for any problem arising during transit or any major manufacturing defect —{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePage('terms');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#3B429F] font-bold underline hover:text-[#2B308B] cursor-pointer inline"
                    >
                      View Terms
                    </button>
                    ) and 1-Year Official Warranty.
                  </span>
                )
              }
            ] : (product.category === 'car-speakers' || product.id?.includes('speakers')) ? [
              {
                q: 'How do I register for the 1-Year Official Warranty?',
                a: 'You can register your warranty in under 60 seconds! Click on "Register Warranty" in the main menu, enter your Certificate ID or Order ID, select your purchase date and email. We will generate your official Warranty Certificate and send it directly to your email.'
              },
              {
                q: 'Are these speakers compatible with my car doors?',
                a: product.name?.includes('6.5')
                  ? 'Yes! The VOEUX 6.5-Inch (VE-CS606PT2, 460W) speakers feature a standard 16.51 cm circular door-mount form factor designed to fit factory door speaker slots in front and rear doors of Maruti, Hyundai, Tata, Mahindra, Kia, Honda, Toyota, and most Indian passenger cars.'
                  : 'Yes! The VOEUX 6-Inch (VE-CS606, 380W) speakers feature a standard 15.24 cm circular door-mount form factor designed to fit factory door slots in Maruti, Hyundai, Tata, Mahindra, Kia, Honda, Toyota, and most Indian passenger cars.'
              },
              {
                q: 'What is included in the box package?',
                a: product.name?.includes('6.5')
                  ? 'The package includes 1 Pair (2 Units) of VOEUX Premium 6.5-Inch Coaxial Speakers (VE-CS606PT2, 460W Peak / 75W RMS), 2 protective metal mesh grilles, and mounting screw accessories.'
                  : 'The package includes 1 Pair (2 Units) of VOEUX Premium 6-Inch Coaxial Speakers (VE-CS606, 380W Peak / 75W RMS), 2 protective metal mesh grilles, and mounting screw accessories.'
              },
              {
                q: 'Do I need a separate amplifier to run these speakers?',
                a: 'No, an external amplifier is not required! With high sensitivity (91-93 dB) and rated 75W RMS handling, these 2-way coaxial speakers can run directly off your factory stereo or aftermarket Android player. Connecting them to an external amplifier delivers even punchier bass.'
              },
              {
                q: 'How do shipping, delivery and replacement work?',
                a: (
                  <span>
                    A standard shipping fee of ₹199 applies for the speaker set (charges will be paid directly to the shipping company / courier partner).{' '}
                    All products are backed by a <strong>7-Day Hassle-Free Replacement Guarantee</strong> (applies for any problem arising during transit or any major manufacturing defect —{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePage('terms');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#3B429F] font-bold underline hover:text-[#2B308B] cursor-pointer inline"
                    >
                      View Terms
                    </button>
                    ) and 1-Year Official Warranty.
                  </span>
                )
              }
            ] : [
              {
                q: 'How do I register for the 1-Year Official Warranty?',
                a: 'You can register your warranty in under 60 seconds! Click on "Register Warranty" in the main menu, enter your Certificate ID or Order ID, select your purchase date and email. We will generate your official Warranty Certificate and send it directly to your email.'
              },
              {
                q: 'Is this product compatible with my car model?',
                a: 'VOEUX Android Players and Car Amplifiers are designed with Double DIN universal fitment standards. They fit standard dashboard slots for Maruti, Hyundai, Tata, Kia, Mahindra, Honda, Toyota and other major car manufacturers across India.'
              },
              {
                q: 'What is included in the box?',
                a: 'Each product package includes the main VOEUX hardware unit, complete plug-and-play wiring harness, GPS Antenna (for Android players), AHD Rear View Night-Vision Camera, mounting accessories, and warranty documentation.'
              },
              {
                q: 'How do shipping, delivery and replacement work?',
                a: (
                  <span>
                    We offer Free Express Delivery across India via reliable logistics partners.{' '}
                    All products are backed by a <strong>7-Day Hassle-Free Replacement Guarantee</strong> (applies for any problem arising during transit or any major manufacturing defect —{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePage('terms');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#3B429F] font-bold underline hover:text-[#2B308B] cursor-pointer inline"
                    >
                      View Terms
                    </button>
                    ) and 1-Year Official Warranty.
                  </span>
                )
              }
            ]).map((faq, idx) => (
              <div key={idx} className="py-4">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between font-bold text-sm text-gray-900 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#3B429F] shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openFaqs[idx] ? 'rotate-180' : ''}`} />
                </button>
                {openFaqs[idx] && (
                  <p className="pt-2 pl-6 text-xs text-gray-600 font-medium leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recently Viewed Products Section */}
        {recentlyViewed && recentlyViewed.filter(p => p && p.id !== product.id).length > 0 && (
          <div className="border-t border-gray-200 pt-12 text-left space-y-6">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-[#3B429F] uppercase">Browsing History</span>
              <h2 className="text-2xl font-extrabold text-gray-900 mt-0.5">Recently Viewed Products</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {recentlyViewed.filter(p => p && p.id !== product.id).slice(0, 4).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* High-Resolution Zoom Lightbox Modal */}
      {isZoomOpen && (
        <div
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-8 animate-in fade-in duration-200 select-none"
        >
          {/* Top Bar with Title & Close Button */}
          <div className="w-full flex items-center justify-between z-10 text-white pb-4 border-b border-gray-800">
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white">{product.name}</h3>
              <p className="text-xs text-gray-400">High-Resolution Zoomed View</p>
            </div>

            <button
              onClick={() => setIsZoomOpen(false)}
              className="p-2.5 rounded-full bg-gray-900 hover:bg-gray-800 text-white border border-gray-700 transition"
              aria-label="Close Zoom View"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Main Zoomed Image Container (Supports Touch & Mouse Swipe + Fixed Height) */}
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              if (!zoomImage && galleryImages.length > 1) {
                zoomSwipeStartX.current = e.touches[0]?.clientX ?? null;
              }
            }}
            onTouchEnd={(e) => {
              if (zoomImage || galleryImages.length <= 1 || zoomSwipeStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? zoomSwipeStartX.current;
              const dx = endX - zoomSwipeStartX.current;
              zoomSwipeStartX.current = null;
              if (Math.abs(dx) > 40) {
                const next =
                  dx < 0
                    ? (activeImgIdx + 1) % galleryImages.length
                    : (activeImgIdx - 1 + galleryImages.length) % galleryImages.length;
                setActiveImgIdx(next);
                setSelectedImg(galleryImages[next]);
              }
            }}
            onMouseDown={(e) => {
              if (!zoomImage && galleryImages.length > 1) {
                zoomSwipeStartX.current = e.clientX;
              }
            }}
            onMouseUp={(e) => {
              if (zoomImage || galleryImages.length <= 1 || zoomSwipeStartX.current === null) return;
              const dx = e.clientX - zoomSwipeStartX.current;
              zoomSwipeStartX.current = null;
              if (Math.abs(dx) > 45) {
                const next =
                  dx < 0
                    ? (activeImgIdx + 1) % galleryImages.length
                    : (activeImgIdx - 1 + galleryImages.length) % galleryImages.length;
                setActiveImgIdx(next);
                setSelectedImg(galleryImages[next]);
              }
            }}
            className="relative flex-1 w-full max-w-6xl h-[70vh] sm:h-[78vh] flex items-center justify-center py-4 overflow-hidden"
          >
            <img
              src={zoomImage || galleryImages[activeImgIdx] || selectedImg}
              alt={product.name}
              draggable={false}
              className="w-full h-full max-h-[78vh] max-w-full object-contain rounded-2xl shadow-2xl transition-opacity duration-200"
            />

            {/* Prev & Next Controls if Gallery has multiple items and not viewing custom banner */}
            {!zoomImage && galleryImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const prevIdx = (activeImgIdx - 1 + galleryImages.length) % galleryImages.length;
                    setActiveImgIdx(prevIdx);
                    setSelectedImg(galleryImages[prevIdx]);
                  }}
                  className="absolute left-2 sm:left-6 p-3 rounded-full bg-gray-900/90 hover:bg-gray-800 text-white border border-gray-700 transition flex items-center justify-center shadow-xl cursor-pointer"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const nextIdx = (activeImgIdx + 1) % galleryImages.length;
                    setActiveImgIdx(nextIdx);
                    setSelectedImg(galleryImages[nextIdx]);
                  }}
                  className="absolute right-2 sm:right-6 p-3 rounded-full bg-gray-900/90 hover:bg-gray-800 text-white border border-gray-700 transition flex items-center justify-center shadow-xl cursor-pointer"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Gallery Thumbnails */}
          {galleryImages.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-3 overflow-x-auto pt-4 max-w-full [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setZoomImage('');
                    setActiveImgIdx(idx);
                    setSelectedImg(img);
                  }}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition shrink-0 bg-gray-900 p-0.5 cursor-pointer ${
                    !zoomImage && activeImgIdx === idx ? 'border-cyan-400 shadow-lg ring-2 ring-cyan-400/40' : 'border-gray-800 opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" draggable={false} className="w-full h-full object-contain rounded-lg" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
