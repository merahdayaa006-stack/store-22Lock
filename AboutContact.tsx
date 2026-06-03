import React from 'react';
import { Star, Eye, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export default function ProductCard({
  product,
  onProductClick,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  // Calculate discount percentage if original price exists
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden border border-brand-pink border-b-2 hover:border-brand-gold/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
      id={`product-card-${product.id}`}
    >
      {/* Product Image & Hover Action Overlay */}
      <div className="relative pt-[125%] overflow-hidden bg-brand-pink/50">
        
        {/* Badges Overlay */}
        <div className="absolute top-3.5 right-3.5 flex flex-col gap-2 z-10 text-right">
          {product.isNew && (
            <span className="bg-brand-black text-white text-[10px] font-bold font-cairo px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
              جديد
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-brand-gold text-brand-black text-[10px] font-extrabold font-cairo px-2.5 py-1 rounded-md shadow">
              الأكثر مبيعاً 🔥
            </span>
          )}
          {discount > 0 && (
            <span className="bg-rose-600 text-white text-[10px] font-extrabold font-mono px-2.5 py-1 rounded-md shadow">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist Toggling Heart overlay button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          className={`absolute top-3.5 left-3.5 z-10 p-2.5 rounded-full transition-all duration-300 focus:outline-none shadow ${
            isFavorite 
              ? 'bg-rose-50 text-rose-500 scale-110 border border-rose-200' 
              : 'bg-white/80 hover:bg-white text-neutral-500 hover:text-rose-500 hover:scale-115'
          }`}
          aria-label="إضافة للمفضلة"
          id={`fav-btn-${product.id}`}
        >
          <Heart className="w-4.5 h-4.5 fill-current" />
        </button>

        {/* Prime Product Image with zoom effect */}
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />

        {/* Interactive Desktop Hover Cover Overlay */}
        <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => onProductClick(product)}
            className="p-3 bg-white text-brand-black rounded-full hover:bg-brand-gold hover:text-brand-black transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-lg focus:outline-none"
            title="عرض التفاصيل"
          >
            <Eye className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => {
              // Direct Quick Add with standard default size and color
              const fallbackSize = product.sizes[0] || 'قياس موحد';
              const fallbackColor = product.colors[0]?.name || 'افتراضي';
              onAddToCart(product, fallbackSize, fallbackColor);
            }}
            className="p-3 bg-brand-gold text-brand-black rounded-full hover:bg-brand-gold-dark transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-lg delay-75 focus:outline-none"
            title="إضافة سريعة للحقيبة"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Product Information body */}
      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between text-right" dir="rtl">
        <div>
          {/* Category breadcrumb */}
          <span className="text-[10px] text-brand-gold-dark font-bold font-cairo tracking-widest block uppercase mb-1">
            {product.category === 'dresses' ? 'فساتين تركية' : product.category === 'hijabs' ? 'حجابات راقية' : 'أطقم نسائية'}
          </span>
          
          {/* Product Name Title clickable */}
          <h3 
            onClick={() => onProductClick(product)}
            className="text-base font-bold text-brand-dark-text hover:text-brand-gold transition-colors font-cairo leading-snug line-clamp-2 cursor-pointer mb-2"
          >
            {product.name}
          </h3>

          {/* Sparkly ratings */}
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? 'text-brand-gold fill-brand-gold'
                    : 'text-neutral-200 fill-neutral-200'
                }`}
              />
            ))}
            <span className="text-xs text-neutral-400 font-mono font-semibold mr-1.5">{product.rating}</span>
          </div>
        </div>

        {/* Pricing tag & Direct select trigger */}
        <div className="pt-3 border-t border-brand-pink flex justify-between items-center gap-2">
          
          {/* Localized prices in Algerian Dinars DZD (د.ج) */}
          <div className="flex flex-col text-right">
            <span className="text-lg font-extrabold text-brand-black font-mono leading-none">
              {product.price.toLocaleString('ar-DZ')} <span className="text-xs font-cairo font-semibold">د.ج</span>
            </span>
            {product.originalPrice && (
              <span className="text-xs text-neutral-400 line-through font-mono mt-1">
                {product.originalPrice.toLocaleString('ar-DZ')} د.ج
              </span>
            )}
          </div>

          {/* Quick select buttons */}
          <button
            onClick={() => onProductClick(product)}
            className="text-xs font-bold font-cairo text-brand-gold-dark group-hover:text-brand-black bg-brand-pink group-hover:bg-brand-gold px-4 py-2.5 rounded-full transition-all duration-300 focus:outline-none"
          >
            عرض التفاصيل
          </button>
        </div>
      </div>
    </div>
  );
}
