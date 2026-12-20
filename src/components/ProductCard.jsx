import React from 'react';
import { useShop } from '../context/ShopContext';
import { DiwaliPriceDisplay } from './DiwaliPriceDisplay';
import { isProductOutOfStock, isProductLowStockUrgent } from '../utils/eoySale';

export const ProductCard = ({ product }) => {
  if (!product) return null;

  const { setSelectedProductModal } = useShop();
  const outOfStock = isProductOutOfStock(product);
  const lowStockUrgent = isProductLowStockUrgent(product);

  return (
    <div
      onClick={() => setSelectedProductModal(product)}
      className="group flex flex-col space-y-3 cursor-pointer text-left relative"
    >
      {/* Top Image Section */}
      <div className="relative aspect-square rounded-3xl overflow-hidden flex items-center justify-center bg-gray-50/50 p-3">
        {/* Out of Stock Minimalist Tag */}
        {outOfStock && (
          <div className="absolute top-3 left-3 z-10 bg-black/90 text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-1">
            OUT OF STOCK
          </div>
        )}

        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-contain transition-transform duration-500 ease-out ${
            outOfStock
              ? 'grayscale contrast-105 opacity-75'
              : 'group-hover:scale-105'
          }`}
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Product Title, Pricing & Subtle Stock Note */}
      <div className="flex flex-col space-y-1.5 px-1">
        <h3
          className={`text-sm sm:text-lg font-bold transition-colors line-clamp-2 leading-snug ${
            outOfStock
              ? 'text-gray-500'
              : 'text-gray-900 group-hover:text-[#3B429F]'
          }`}
        >
          {product.name}
        </h3>

        {/* Price & Cut Display */}
        <div className="pt-0.5">
          <DiwaliPriceDisplay product={product} size="sm" showBadge={!outOfStock} />
        </div>

        {/* Subtle, unboxed scarcity line ONLY on X80 Dual Knob & Single Knob Piano */}
        {lowStockUrgent && !outOfStock && (
          <p className="text-[11px] text-red-700/85 font-normal tracking-wide">
            Only a few pieces left — hurry up
          </p>
        )}
      </div>
    </div>
  );
};
