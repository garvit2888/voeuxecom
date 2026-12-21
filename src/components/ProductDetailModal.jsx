import React, { useState, useRef } from 'react';
import { useShop } from '../context/ShopContext';
import { CAR_MODELS } from '../data/products';
import { DiwaliPriceDisplay } from './DiwaliPriceDisplay';
import { ProductImageGallery } from './ProductImageGallery';
import { isProductOutOfStock, isProductLowStockUrgent } from '../utils/eoySale';
import { VIRTUAL_FIT_SUPPORTED_IDS } from './VirtualFitPage';
import {
  X,
  ShieldCheck,
  CheckCircle,
  RotateCw,
  Truck,
  RefreshCw,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  MessageSquare,
  ZoomIn,
  HelpCircle,
  Zap,
  ShoppingCart,
  Monitor
} from 'lucide-react';

export const ProductDetailModal = () => {
  const {
    selectedProductModal,
    setSelectedProductModal,
    setActivePage,
    addToCart,
    setIsCartOpen,
    user,
    setIsAuthModalOpen,
    buyNowCheckout,
    openVirtualFit
  } = useShop();

  if (!selectedProductModal) return null;

  const product = selectedProductModal;
  const galleryImages = Array.isArray(product.gallery) && product.gallery.length > 0 ? product.gallery : [product.image];
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedImg, setSelectedImg] = useState(galleryImages[0] || product.image);
  const zoomSwipeStartX = useRef(null);
  const [is360Mode, setIs360Mode] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [checkMake, setCheckMake] = useState('');
  const [checkModel, setCheckModel] = useState('');
  const [checkYear, setCheckYear] = useState('2024');
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [includeFrame, setIncludeFrame] = useState(false);
  const [includeCamera, setIncludeCamera] = useState(false);

  const [openAccordions, setOpenAccordions] = useState({
    description: true,
    features: true,
    specs: false
  });

  const [openFaqs, setOpenFaqs] = useState({});

  const toggleAccordion = (key) => {
    setOpenAccordions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleFaq = (idx) => {
    setOpenFaqs(prev => ({ ...prev, [idx]: !prev[idx] }));
  };
  const availableModels = CAR_MODELS.find(c => c.make === checkMake)?.models || [];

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
    nameExtra = ` + Frame (${checkMake ? `${checkMake} ${checkModel} ${checkYear}`.trim() : 'Custom Fit'}) + Camera`;
  } else if (includeFrame) {
    nameExtra = ` + Frame (${checkMake ? `${checkMake} ${checkModel} ${checkYear}`.trim() : 'Custom Fit'})`;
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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-200 text-gray-900 max-h-[92vh] flex flex-col">
        
        {/* Top Noise-style Header Bar */}
        <div className="p-3.5 sm:px-6 bg-slate-900 text-white flex items-center justify-between text-xs font-semibold">
          <div className="flex items-center space-x-1.5 text-gray-300 text-[11px] truncate">
            <span>Home</span>
            <ChevronRight className="w-3 h-3 text-gray-500" />
            <span className="capitalize">{product.category.replace('-', ' ')}</span>
            <ChevronRight className="w-3 h-3 text-gray-500" />
            <span className="text-white font-bold truncate">{product.name}</span>
          </div>

          <button
            onClick={() => setSelectedProductModal(null)}
            className="p-1.5 rounded-full bg-slate-800 text-gray-300 hover:text-white hover:bg-slate-700 transition shrink-0 ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Main Content Container */}
        <div className="overflow-y-auto p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Constant-Height Swipeable Image Gallery */}
          <div className="lg:col-span-6 space-y-5">
            <ProductImageGallery
              images={galleryImages}
              alt={product.name}
              outOfStock={outOfStock}
              compact
              activeIndex={activeImgIdx}
              onIndexChange={(idx, img) => {
                setActiveImgIdx(idx);
                setSelectedImg(img || '');
              }}
              onImageClick={() => setIsZoomOpen(true)}
            />
          </div>

          {/* Right Column: Clean Product Info & Pricing */}
          <div className="lg:col-span-6 space-y-5 text-left">
            
            {/* Title & Short Specs */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#3B429F]">
                  OFFICIAL VOEUX® PRODUCT
                </span>
                {outOfStock && (
                  <span className="bg-black text-white text-[9px] font-bold uppercase tracking-[0.18em] px-2 py-0.5">
                    OUT OF STOCK
                  </span>
                )}
              </div>
              
              <h1 className={`text-xl sm:text-2xl font-extrabold leading-snug ${outOfStock ? 'text-gray-500' : 'text-gray-900'}`}>
                {product.name}
              </h1>

              <p className="text-xs text-gray-600 font-medium pt-0.5">
                {product.shortSpecs.join(' • ')}
              </p>
            </div>

            {/* Price Row with End of Year 10% OFF Cut Price Display */}
            <div className="space-y-1.5 py-3 border-y border-gray-200">
              <DiwaliPriceDisplay
                product={product}
                overridePrice={product.price + extraPrice}
                overrideMrp={product.originalPrice + extraPrice}
                size="md"
                showBadge={!outOfStock}
              />
              <p className="text-[10px] text-gray-500 font-medium">(MRP Inclusive of all taxes)</p>
              {lowStockUrgent && !outOfStock && (
                <p className="text-[11px] text-red-700/90 font-normal tracking-wide pt-0.5">
                  Only a few pieces left — hurry up.
                </p>
              )}
            </div>

            {/* Frame Checkbox & Car Details (Only for Android Players) */}
            {product.category === 'android-players' && (
              <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeFrame}
                    onChange={(e) => setIncludeFrame(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-[#3B429F] focus:ring-[#3B429F]"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-gray-900">Include Custom Fitting Frame</p>
                    <p className="text-[10px] text-gray-500 font-medium">+ ₹1,000 to total price</p>
                  </div>
                </label>

                {includeFrame && (
                  <div className="pt-2 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[9px] font-bold text-gray-500 uppercase mb-1">Make / Brand</label>
                      <input type="text" value={checkMake} onChange={(e) => setCheckMake(e.target.value)} placeholder="e.g. Hyundai" className="w-full text-[10px] p-1.5 rounded-lg border border-gray-200 bg-white" />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-gray-500 uppercase mb-1">Model</label>
                      <input type="text" value={checkModel} onChange={(e) => setCheckModel(e.target.value)} placeholder="e.g. Creta" className="w-full text-[10px] p-1.5 rounded-lg border border-gray-200 bg-white" />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-gray-500 uppercase mb-1">Year</label>
                      <select value={checkYear} onChange={(e) => setCheckYear(e.target.value)} className="w-full text-[10px] p-1.5 rounded-lg border border-gray-200 bg-white">
                        {Array.from({length: 27}, (_, i) => 2026 - i).map(y => <option key={y} value={y}>{y}</option>)}
                      </select>
                    </div>
                  </div>
                )}

                {/* Camera Checkbox */}
                <div className="pt-2.5 border-t border-gray-200">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCamera}
                      onChange={(e) => setIncludeCamera(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-[#3B429F] focus:ring-[#3B429F]"
                    />
                    <div className="flex-1">
                      <p className="text-xs font-bold text-gray-900">Include Camera</p>
                      <p className="text-[10px] text-gray-500 font-medium">+ ₹449 to total price</p>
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
                <div className="w-full py-3.5 px-4 bg-gray-200 text-gray-600 text-xs font-bold uppercase tracking-[0.18em] rounded-xl text-center select-none cursor-not-allowed">
                  Out of Stock — Currently Unavailable
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        if (!user) {
                          setSelectedProductModal(null);
                          setIsAuthModalOpen(true);
                          return;
                        }
                        setSelectedProductModal(null);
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
                          setSelectedProductModal(null);
                        } else {
                          setSelectedProductModal(null);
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
                      const carDetails = checkMake ? ` for my ${checkMake} ${checkModel} (${checkYear})` : '';
                      const waText = encodeURIComponent(`Hello VOEUX Team, I am interested in ordering the "${finalProduct.name}" (₹${finalProduct.price?.toLocaleString('en-IN')})${carDetails}. Could you please assist me with order, payment, and delivery?`);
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

            {/* Trust Features Grid (Positioned BELOW Action Buttons) */}
            <div className="grid grid-cols-3 gap-3 pt-2 text-center text-[11px] font-semibold text-gray-700">
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 flex flex-col items-center gap-1">
                <ShieldCheck className="w-5 h-5 text-[#3B429F]" />
                <span>1 Year Warranty*</span>
              </div>
              <div
                onClick={() => {
                  setSelectedProductModal(null);
                  setActivePage('terms');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-gray-50 p-2.5 rounded-xl border border-gray-200 flex flex-col items-center gap-1 cursor-pointer hover:border-emerald-300 hover:bg-emerald-50/20 transition group"
              >
                <RefreshCw className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-gray-900 text-[11px]">7 Days Replacement*</span>
                <span className="text-[9px] text-gray-500 font-normal leading-tight text-center">Transit damage / major defect</span>
                <span className="text-[9px] text-[#3B429F] font-bold underline mt-0.5">View Terms</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 flex flex-col items-center gap-1">
                <Truck className="w-5 h-5 text-[#3B429F]" />
                <span>Free Express Delivery</span>
              </div>
            </div>

            {/* Noise Accordions */}
            <div className="pt-2 border-t border-gray-200 divide-y divide-gray-200">
              
              {/* Description */}
              <div className="py-3">
                <button
                  onClick={() => toggleAccordion('description')}
                  className="w-full flex items-center justify-between font-bold text-xs text-gray-900 text-left cursor-pointer"
                >
                  <span>Description</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions.description ? 'rotate-180' : ''}`} />
                </button>
                {openAccordions.description && (
                  <div className="pt-2 text-xs text-gray-600 leading-relaxed font-medium">
                    {product.description}
                  </div>
                )}
              </div>

              {/* Key Features */}
              <div className="py-3">
                <button
                  onClick={() => toggleAccordion('features')}
                  className="w-full flex items-center justify-between font-bold text-xs text-gray-900 text-left cursor-pointer"
                >
                  <span>Key Features</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions.features ? 'rotate-180' : ''}`} />
                </button>
                {openAccordions.features && (
                  <ul className="pt-2 space-y-1.5 text-xs text-gray-700 font-medium">
                    {product.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3B429F] mt-1.5 shrink-0"></span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Specifications */}
              <div className="py-3">
                <button
                  onClick={() => toggleAccordion('specs')}
                  className="w-full flex items-center justify-between font-bold text-xs text-gray-900 text-left cursor-pointer"
                >
                  <span>Specifications</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions.specs ? 'rotate-180' : ''}`} />
                </button>
                {openAccordions.specs && (
                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {Object.entries(product.fullSpecs).map(([k, v]) => (
                      <div key={k} className="py-1 border-b border-gray-100 flex justify-between gap-3">
                        <span className="text-gray-500 font-medium">{k}</span>
                        <span className="font-semibold text-gray-900 text-right">{v}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* FAQs Dropdown Section in Modal */}
        <div className="border-t border-gray-200 bg-gray-50 p-4 sm:p-6 space-y-4 text-xs text-left">
          <h3 className="font-extrabold text-sm text-gray-900">Frequently Asked Questions</h3>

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
                        setSelectedProductModal(null);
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
                q: 'How do I register for the 1-Year Warranty?',
                a: 'Click "Register Warranty" in the menu, enter your Order ID, purchase date and email to receive your official Warranty Certificate.'
              },
              {
                q: 'How do I connect the Soundbar to my TV or phone?',
                a: 'Supports Bluetooth 5.0 wireless, HDMI ARC (for TV remote control), Optical Audio, AUX, and USB media playback.'
              },
              {
                q: 'Can I use this as twin vertical tower speakers?',
                a: 'Yes! Features a 2-in-1 separable design for horizontal soundbar or dual vertical tower speaker setup.'
              },
              {
                q: 'What is included in the box?',
                a: 'Includes VOEUX 160W Convertible Soundbar unit, Subwoofer, Remote Control, 2 Tower Bases, and cables.'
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
                        setSelectedProductModal(null);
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
                q: 'How do I register for the 1-Year Warranty?',
                a: 'Click "Register Warranty" in the menu, enter your Order ID, purchase date and email to receive your official Warranty Certificate.'
              },
              {
                q: 'Are these speakers compatible with my car doors?',
                a: product.name?.includes('6.5')
                  ? 'Yes! Universal 6.5" (16.51 cm) circular door-mount fitment for front and rear doors of Maruti, Hyundai, Tata, Mahindra, Kia, Honda, Toyota, etc.'
                  : 'Yes! Universal 6" (15.24 cm) circular door-mount fitment for front and rear doors of Maruti, Hyundai, Tata, Mahindra, Kia, Honda, Toyota, etc.'
              },
              {
                q: 'What is included in the box package?',
                a: product.name?.includes('6.5')
                  ? '1 Pair (2 Units) of 6.5" Coaxial Speakers (VE-CS606PT2, 460W Peak / 75W RMS), protective metal mesh grilles, and mounting hardware.'
                  : '1 Pair (2 Units) of 6" Coaxial Speakers (VE-CS606, 380W Peak / 75W RMS), protective metal mesh grilles, and mounting hardware.'
              },
              {
                q: 'Do I need an external amplifier to run these speakers?',
                a: 'No. They run directly from your car stereo or Android player thanks to high sensitivity and 75W RMS handling, though an amplifier provides extra punch.'
              },
              {
                q: 'How do shipping, delivery and replacement work?',
                a: (
                  <span>
                    A standard shipping fee of ₹199 applies for the speaker set (charges will be paid directly to the shipping company / courier partner).{' '}
                    Backed by a <strong>7-Day Replacement Guarantee</strong> (applies for any problem arising during transit or any major manufacturing defect —{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProductModal(null);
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
                q: 'How do I register for the 1-Year Warranty?',
                a: 'Click "Register Warranty" in the menu, enter your Order ID, purchase date and email to receive your official Warranty Certificate.'
              },
              {
                q: 'Is this product compatible with my car model?',
                a: 'Designed with Double DIN universal fitment standards for Maruti, Hyundai, Tata, Kia, Mahindra, Honda, Toyota and other major cars.'
              },
              {
                q: 'What is included in the box?',
                a: 'Includes VOEUX hardware unit, plug-and-play harness, GPS Antenna, AHD Rear View Camera, and warranty documents.'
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
                        setSelectedProductModal(null);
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
              <div key={idx} className="py-3">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between font-bold text-xs text-gray-900 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-3.5 h-3.5 text-[#3B429F] shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${openFaqs[idx] ? 'rotate-180' : ''}`} />
                </button>
                {openFaqs[idx] && (
                  <p className="pt-2 pl-5 text-[11px] text-gray-600 font-medium leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* High-Resolution Zoom Lightbox Modal */}
      {isZoomOpen && (
        <div
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-8 animate-in fade-in duration-200 select-none"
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

          {/* Center Main Zoomed Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              if (galleryImages.length > 1) {
                zoomSwipeStartX.current = e.touches[0]?.clientX ?? null;
              }
            }}
            onTouchEnd={(e) => {
              if (galleryImages.length <= 1 || zoomSwipeStartX.current === null) return;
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
            className="relative flex-1 w-full max-w-5xl h-[70vh] flex items-center justify-center py-4 overflow-hidden"
          >
            <img
              src={galleryImages[activeImgIdx] || selectedImg}
              alt={product.name}
              draggable={false}
              className="w-full h-full max-h-[75vh] max-w-full object-contain rounded-2xl shadow-2xl transition-opacity duration-200"
            />

            {/* Prev & Next Controls if Gallery has multiple items */}
            {galleryImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const prevIdx = (activeImgIdx - 1 + galleryImages.length) % galleryImages.length;
                    setActiveImgIdx(prevIdx);
                    setSelectedImg(galleryImages[prevIdx]);
                  }}
                  className="absolute left-2 sm:left-6 p-3 rounded-full bg-gray-900/90 hover:bg-gray-800 text-white border border-gray-700 transition flex items-center justify-center shadow-xl"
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
                  className="absolute right-2 sm:right-6 p-3 rounded-full bg-gray-900/90 hover:bg-gray-800 text-white border border-gray-700 transition flex items-center justify-center shadow-xl"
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
              className="flex items-center gap-3 overflow-x-auto pt-4 max-w-full"
            >
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveImgIdx(idx);
                    setSelectedImg(img);
                  }}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    activeImgIdx === idx ? 'border-cyan-400 shadow-lg ring-2 ring-cyan-400/40' : 'border-gray-800 opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
