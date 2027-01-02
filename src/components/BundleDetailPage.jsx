import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowLeft, ShoppingCart, MessageSquare, ShieldCheck, RefreshCw, Truck, ChevronDown, Package } from 'lucide-react';
import { DiwaliPriceDisplay } from './DiwaliPriceDisplay';
import { getEoyPricing, getEoySalePhase, getEffectiveUnitPrice, isProductOutOfStock } from '../utils/eoySale';
import { ProductImageGallery } from './ProductImageGallery';

export const BundleDetailPage = ({ bundle }) => {
  const { setActivePage, addToCart, setIsCartOpen, productsList, user, setIsAuthModalOpen, buyNowCheckout, addToast } = useShop();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [speakerVariant, setSpeakerVariant] = useState('all-6.5'); // 'all-6', 'all-6.5', 'mix'
  const [carMake, setCarMake] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('2026');
  const [salePhase, setSalePhase] = useState(() => getEoySalePhase());

  useEffect(() => {
    const check = () => setSalePhase(getEoySalePhase());
    const interval = setInterval(check, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSpeakerVariant('all-6.5');
  }, [bundle]);

  if (!bundle) return null;

  const playerProduct = productsList.find(p => p.id === bundle.bundleConfig.player) || {};
  const speaker6 = productsList.find(p => p.id === 'voeux-svx001-6inch-speakers') || {};
  const speaker65 = productsList.find(p => p.id === 'voeux-svx005-6-5inch-speakers') || {};
  const is6InchOutOfStock = isProductOutOfStock(speaker6);
  const isVariantOutOfStock = (variant) =>
    is6InchOutOfStock && (variant === 'all-6' || variant === 'mix');

  // Calculate pricing based on speaker variant
  const playerMrp = playerProduct.originalPrice || 0;
  const speaker6Mrp = speaker6.originalPrice || 6999;
  const speaker65Mrp = speaker65.originalPrice || 8500;

  let basePrice = bundle.price;
  let finalMrp = bundle.originalPrice;

  if (bundle.id === 'bundle-ts7-4-speakers-frame') {
    if (speakerVariant === 'all-6') {
      basePrice = 10999;
      finalMrp = playerMrp + (speaker6Mrp * 2);
    } else if (speakerVariant === 'all-6.5') {
      basePrice = 12199;
      finalMrp = playerMrp + (speaker65Mrp * 2);
    } else if (speakerVariant === 'mix') {
      basePrice = 11599;
      finalMrp = playerMrp + speaker6Mrp + speaker65Mrp;
    }
  } else if (bundle.id === 'bundle-single-knob-4-speakers-frame') {
    if (speakerVariant === 'all-6') {
      basePrice = 13999;
      finalMrp = playerMrp + (speaker6Mrp * 2);
    } else if (speakerVariant === 'all-6.5') {
      basePrice = 16399;
      finalMrp = playerMrp + (speaker65Mrp * 2);
    } else if (speakerVariant === 'mix') {
      basePrice = 15199;
      finalMrp = playerMrp + speaker6Mrp + speaker65Mrp;
    }
  } else {
    // X80 bundle (keeping user's exact requested MRPs)
    if (speakerVariant === 'all-6') {
      basePrice = 13999;
      finalMrp = 54997;
    } else if (speakerVariant === 'all-6.5') {
      basePrice = 16399;
      finalMrp = 57999;
    } else if (speakerVariant === 'mix') {
      basePrice = 15199;
      finalMrp = 56498;
    }
  }

  const finalPrice = basePrice;

  const handleAddToCart = () => {
    if (isVariantOutOfStock(speakerVariant)) {
      addToast('Options with 6-Inch Speakers are currently out of stock. Please choose 4x 6.5-Inch Speakers.', 'warning');
      return;
    }
    if (!carMake.trim() || !carModel.trim()) {
      addToast('Please enter your car Make and Model for the custom fitting frame.', 'error');
      return;
    }
    const cartItem = {
      ...bundle,
      price: finalPrice,
      originalPrice: finalMrp,
      selectedVariant: speakerVariant,
      carMake,
      carModel,
      carYear,
      noCouponAllowed: true
    };
    addToCart(cartItem, 1);
    setIsCartOpen(true);
  };

  const handleBuyNowCheckout = () => {
    if (isVariantOutOfStock(speakerVariant)) {
      addToast('Options with 6-Inch Speakers are currently out of stock. Please choose 4x 6.5-Inch Speakers.', 'warning');
      return;
    }
    if (!carMake.trim() || !carModel.trim()) {
      addToast('Please enter your car Make and Model for the custom fitting frame.', 'error');
      return;
    }
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    const cartItem = {
      ...bundle,
      price: finalPrice,
      originalPrice: finalMrp,
      selectedVariant: speakerVariant,
      carMake,
      carModel,
      carYear,
      noCouponAllowed: true
    };
    buyNowCheckout(cartItem);
  };

  const getBasePriceForVariant = (variant) => {
    if (bundle.id === 'bundle-ts7-4-speakers-frame') {
      if (variant === 'all-6') return 10999;
      if (variant === 'all-6.5') return 12199;
      return 11599;
    } else if (bundle.id === 'bundle-single-knob-4-speakers-frame') {
      if (variant === 'all-6') return 13999;
      if (variant === 'all-6.5') return 16399;
      return 15199;
    } else {
      if (variant === 'all-6') return 13999;
      if (variant === 'all-6.5') return 16399;
      return 15199;
    }
  };

  const getPriceForVariant = (variant) => {
    return getBasePriceForVariant(variant);
  };

  const tabs = [
    { id: 'overview', shortLabel: 'Overview', label: 'Bundle Overview' },
    { id: 'player', shortLabel: 'Stereo', label: 'Android Stereo' },
    { id: 'speakers', shortLabel: 'Speakers', label: 'Car Speakers (4x)' },
    { id: 'frame', shortLabel: 'Frame', label: 'Fitting Frame' }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Top Header / Back Button */}
      <div className="w-full border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button 
            onClick={() => setActivePage('bundles')}
            className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-[#3B429F] transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Bundles
          </button>
        </div>
      </div>

      {/* Top Product Section: Left Image (Starts from Screen Left Edge) & Right Details */}
      <div className="w-full pb-10 border-b border-gray-100">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-start">
          
          {/* Left Column: Image - Constant-Height Swipeable Gallery */}
          <div className="lg:col-span-7 xl:col-span-7 2xl:col-span-7 w-full flex flex-col justify-start pl-0 pr-0">
            <ProductImageGallery
              images={
                Array.isArray(bundle.gallery) && bundle.gallery.length > 0
                  ? bundle.gallery
                  : [bundle.image]
              }
              alt={bundle.name}
              badge={
                <span className="absolute top-4 left-4 bg-[#3B429F] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full z-20 shadow-md flex items-center gap-1.5 pointer-events-none">
                  <Package className="w-3.5 h-3.5" />
                  Bundle Offer
                </span>
              }
            />
          </div>

          {/* Right Column: Info & Actions */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 w-full px-4 sm:px-6 lg:px-8 xl:pr-14 2xl:pr-20 space-y-6 text-left pt-2 lg:pt-4">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
              {bundle.name}
            </h1>
            
            <div className="py-4 border-y border-gray-200">
              <DiwaliPriceDisplay
                product={bundle}
                overridePrice={basePrice}
                overrideMrp={finalMrp}
                size="lg"
              />
            </div>

            {/* Speaker Variant Selector */}
            <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
              <label className="block text-sm font-bold text-gray-900">Select Speaker Variant</label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { value: 'all-6.5', label: '4x 6.5-Inch Speakers' },
                  { value: 'all-6', label: '4x 6-Inch Speakers' },
                  { value: 'mix', label: '2x 6-Inch + 2x 6.5-Inch Speakers' },
                ].map((opt) => {
                  const vPrice = getPriceForVariant(opt.value);
                  const variantOos = isVariantOutOfStock(opt.value);
                  const { salePrice: vAfterSale, hasSaleDiscount } = getEoyPricing(bundle, vPrice, salePhase);
                  return (
                    <label
                      key={opt.value}
                      className={`flex items-center justify-between gap-2 sm:gap-3 p-3 rounded-lg border transition ${
                        variantOos
                          ? 'bg-gray-100/80 border-gray-200 opacity-65 cursor-not-allowed select-none'
                          : speakerVariant === opt.value
                          ? 'bg-indigo-50 border-[#3B429F] cursor-pointer'
                          : 'bg-white border-gray-200 cursor-pointer hover:border-gray-300'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <input
                          type="radio"
                          name="speaker"
                          value={opt.value}
                          disabled={variantOos}
                          checked={speakerVariant === opt.value}
                          onChange={(e) => {
                            if (!variantOos) setSpeakerVariant(e.target.value);
                          }}
                          className="text-[#3B429F] disabled:opacity-40 shrink-0"
                        />
                        <span
                          className={`text-xs sm:text-sm font-semibold ${
                            variantOos ? 'text-gray-400 line-through' : 'text-gray-800'
                          }`}
                        >
                          {opt.label}
                        </span>
                      </span>

                      <span className="text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 flex items-center gap-2">
                        {variantOos ? (
                          <span className="bg-black text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] px-2 py-0.5">
                            OUT OF STOCK
                          </span>
                        ) : hasSaleDiscount ? (
                          <span className="inline-flex items-baseline gap-1.5">
                            <span className="text-gray-400 line-through font-medium">₹{vPrice.toLocaleString('en-IN')}</span>
                            <span className="text-gray-900 font-extrabold">₹{vAfterSale.toLocaleString('en-IN')}</span>
                          </span>
                        ) : (
                          <span className="text-gray-800">₹{vPrice.toLocaleString('en-IN')}</span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Frame Car Details */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-4">
              <p className="text-sm font-bold text-gray-900">Custom Fitting Frame Details</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
            </div>

            {/* Actions */}
            <div className="space-y-2.5 pt-1">
              <div className="flex gap-2">
                <button
                  onClick={handleBuyNowCheckout}
                  className="flex-1 bg-[#3B429F] hover:bg-[#2B308B] active:bg-[#20246B] text-white text-xs sm:text-sm font-extrabold py-3.5 rounded-xl transition shadow-lg shadow-indigo-900/20 cursor-pointer text-center"
                >
                  Buy Now
                </button>

                <button
                  onClick={handleAddToCart}
                  className="px-5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl transition flex items-center justify-center gap-2 text-xs font-bold cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B429F]" />
                  <span className="hidden sm:inline">Add to Cart</span>
                </button>
              </div>

              <button
                onClick={() => {
                  const carDetails = carMake ? ` for my ${carMake} ${carModel} (${carYear})` : '';
                  const variantLabel = speakerVariant === 'all-6' ? '4x 6-inch speakers' : (speakerVariant === 'all-6.5' ? '4x 6.5-inch speakers' : '2x 6-inch + 2x 6.5-inch speakers');
                  const effectiveBundlePrice = getEffectiveUnitPrice({ ...bundle, price: finalPrice });
                  const waText = encodeURIComponent(`Hello VOEUX Team, I am interested in ordering the "${bundle.name}" Combo Package (₹${effectiveBundlePrice.toLocaleString('en-IN')}) with ${variantLabel}${carDetails}. Could you please guide me with order and delivery?`);
                  window.open(`https://wa.me/919999484530?text=${waText}`, '_blank');
                }}
                className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Order via WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Tabs Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        <div className="mt-6 border-t border-gray-200 pt-8">
          <div className="grid grid-cols-4 sm:flex sm:overflow-x-auto border-b border-gray-200">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-1 sm:px-6 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer text-center sm:text-left flex-1 sm:flex-initial whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'border-[#3B429F] text-[#3B429F]' 
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <p className="text-sm text-gray-700 leading-relaxed font-medium">{bundle.description}</p>
                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                  {bundle.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3B429F] mt-1.5 shrink-0"></span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'player' && playerProduct && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <img src={playerProduct.image} alt={playerProduct.name} className="w-full sm:w-32 h-auto sm:h-32 object-contain rounded-xl bg-white border border-gray-200 p-2" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{playerProduct.name}</h3>
                    <p className="text-sm text-gray-600 mt-2 leading-relaxed">{playerProduct.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(playerProduct.fullSpecs || {}).map(([k, v]) => (
                    <div key={k} className="py-2 border-b border-gray-100">
                      <span className="block text-[10px] uppercase font-bold text-gray-400">{k}</span>
                      <span className="block text-sm font-semibold text-gray-900">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'speakers' && (
              <div className="space-y-8">
                {speakerVariant === 'mix' ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* 6-Inch Column */}
                    <div className="space-y-6">
                      <div className="flex flex-col items-start gap-4 bg-gray-50 p-5 rounded-2xl border border-gray-100 h-full">
                        <img src={speaker6.image} alt={speaker6.name} className="w-full max-w-[200px] mx-auto h-auto object-contain rounded-xl bg-white border border-gray-200 p-2" />
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 text-center">2x {speaker6.name}</h3>
                          <p className="text-sm text-gray-600 mt-2 leading-relaxed">{speaker6.description}</p>
                        </div>
                        <div className="grid grid-cols-1 gap-3 w-full mt-4">
                          {Object.entries(speaker6.fullSpecs || {}).map(([k, v]) => (
                            <div key={k} className="py-2 border-b border-gray-100">
                              <span className="block text-[10px] uppercase font-bold text-gray-400">{k}</span>
                              <span className="block text-sm font-semibold text-gray-900">{v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    {/* 6.5-Inch Column */}
                    <div className="space-y-6">
                      <div className="flex flex-col items-start gap-4 bg-gray-50 p-5 rounded-2xl border border-gray-100 h-full">
                        <img src={speaker65.image} alt={speaker65.name} className="w-full max-w-[200px] mx-auto h-auto object-contain rounded-xl bg-white border border-gray-200 p-2" />
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 text-center">2x {speaker65.name}</h3>
                          <p className="text-sm text-gray-600 mt-2 leading-relaxed">{speaker65.description}</p>
                        </div>
                        <div className="grid grid-cols-1 gap-3 w-full mt-4">
                          {Object.entries(speaker65.fullSpecs || {}).map(([k, v]) => (
                            <div key={k} className="py-2 border-b border-gray-100">
                              <span className="block text-[10px] uppercase font-bold text-gray-400">{k}</span>
                              <span className="block text-sm font-semibold text-gray-900">{v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {speakerVariant === 'all-6' ? (
                      <>
                        <div className="flex flex-col sm:flex-row items-start gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                          <img src={speaker6.image} alt={speaker6.name} className="w-full sm:w-32 h-auto sm:h-32 object-contain rounded-xl bg-white border border-gray-200 p-2" />
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">4x {speaker6.name}</h3>
                            <p className="text-sm text-gray-600 mt-2 leading-relaxed">{speaker6.description}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {Object.entries(speaker6.fullSpecs || {}).map(([k, v]) => (
                            <div key={k} className="py-2 border-b border-gray-100">
                              <span className="block text-[10px] uppercase font-bold text-gray-400">{k}</span>
                              <span className="block text-sm font-semibold text-gray-900">{v}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex flex-col sm:flex-row items-start gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                          <img src={speaker65.image} alt={speaker65.name} className="w-full sm:w-32 h-auto sm:h-32 object-contain rounded-xl bg-white border border-gray-200 p-2" />
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">4x {speaker65.name}</h3>
                            <p className="text-sm text-gray-600 mt-2 leading-relaxed">{speaker65.description}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {Object.entries(speaker65.fullSpecs || {}).map(([k, v]) => (
                            <div key={k} className="py-2 border-b border-gray-100">
                              <span className="block text-[10px] uppercase font-bold text-gray-400">{k}</span>
                              <span className="block text-sm font-semibold text-gray-900">{v}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'frame' && (
              <div className="space-y-4 max-w-2xl">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-black text-gray-900 mb-2">Custom Dashboard Fitting Frame</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    This bundle includes a custom-molded ABS plastic fitting frame specifically designed for your vehicle's make and model. This ensures the Android player sits flush against your dashboard just like a factory-installed system, leaving no gaps or loose edges. 
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
