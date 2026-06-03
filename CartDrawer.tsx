import React, { useState, useEffect } from 'react';
import { X, Star, ShoppingCart, ShieldCheck, Heart, Truck, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export default function ProductDetailsModal({
  product,
  onClose,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
}: ProductDetailsModalProps) {
  if (!product) return null;

  // Selected State
  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');

  // Reset selected state when product shifts
  useEffect(() => {
    setActiveImage(product.image);
    setSelectedSize(product.sizes[0] || '');
    setSelectedColor(product.colors[0]?.name || '');
  }, [product]);

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-8"
      id="product-details-overlay"
      onClick={onClose}
    >
      {/* Modal Dialog Content Container */}
      <div 
        className="relative bg-white text-brand-dark-text rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl animate-scaleUp my-8"
        onClick={(e) => e.stopPropagation()}
        id="product-modal-dialog"
        dir="rtl"
      >
        {/* Absolute header buttons */}
        <div className="absolute top-4 left-4 flex gap-2 z-10">
          {/* Close trigger */}
          <button
            onClick={onClose}
            className="p-2.5 bg-brand-pink hover:bg-neutral-200 text-brand-black rounded-full transition-all focus:outline-none"
            aria-label="إغلاق النافذة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Image Gallery Column (6/12 width) */}
          <div className="md:col-span-6 bg-brand-pink/40 p-4 sm:p-6 flex flex-col justify-between">
            {/* Primary active preview */}
            <div className="relative pt-[115%] bg-white rounded-2xl overflow-hidden border border-brand-pink mb-4 shadow-inner">
              <img
                src={activeImage}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {product.isBestSeller && (
                <span className="absolute bottom-4 right-4 bg-brand-gold text-brand-black text-[10px] font-extrabold font-cairo px-3 py-1.5 rounded-lg shadow">
                  الأكثر مبيعاً 🌟
                </span>
              )}
            </div>

            {/* Thumbnail selector strips */}
            {product.images.length > 1 && (
              <div className="flex gap-3 justify-center overflow-x-auto py-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-16 h-20 rounded-lg overflow-hidden border-2 cursor-pointer focus:outline-none transition-all ${
                      activeImage === img ? 'border-brand-gold scale-105' : 'border-neutral-200/60 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Selectors Column (6/12 width) */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div className="space-y-6 text-right">
              
              {/* Main Badge + Info Header */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="text-xs text-brand-gold-dark font-extrabold font-cairo tracking-widest uppercase">
                    {product.category === 'dresses' ? 'فساتين تركية فاخرة' : product.category === 'hijabs' ? 'حجابات ممتازة' : 'أطقم قطعتين'}
                  </span>
                  
                  {/* Whislist love toggler */}
                  <button
                    onClick={() => onToggleFavorite(product.id)}
                    className={`flex items-center gap-1.5 text-xs font-semibold focus:outline-none ${
                      isFavorite ? 'text-rose-500 font-bold' : 'text-neutral-400 hover:text-rose-500'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                    <span>{isFavorite ? 'محفوظ في مفضلتي' : 'إضافة المفضلات'}</span>
                  </button>
                </div>
                
                <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black font-cairo leading-tight">
                  {product.name}
                </h2>
              </div>

              {/* Price Tag with local Algerian values */}
              <div className="flex items-baseline gap-3 pb-4 border-b border-brand-pink">
                <span className="text-2xl sm:text-3xl font-extrabold text-brand-black font-mono">
                  {product.price.toLocaleString('ar-DZ')} د.ج
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-neutral-400 line-through font-mono">
                    {product.originalPrice.toLocaleString('ar-DZ')} د.ج
                  </span>
                )}
                {product.originalPrice && (
                  <span className="bg-rose-50 text-rose-600 text-xs font-bold px-2 py-0.5 rounded-md">
                    توفير {(product.originalPrice - product.price).toLocaleString('ar-DZ')} د.ج
                  </span>
                )}
              </div>

              {/* High Fidelity Description */}
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed font-tajawal">
                {product.description}
              </p>

              {/* Color swatch picker */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-brand-black font-cairo">
                  اللون المختار: <span className="text-brand-gold-dark">{selectedColor}</span>
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`relative w-8 h-8 rounded-full border cursor-pointer focus:outline-none flex items-center justify-center transition-all ${
                        selectedColor === color.name 
                          ? 'border-brand-black scale-110 shadow' 
                          : 'border-neutral-200 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColor === color.name && (
                        <Check className={`w-4.5 h-4.5 ${color.hex === '#ffffff' ? 'text-brand-black' : 'text-white'}`} style={{ filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.4))' }} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size selector blocks with standard warning info */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="block text-xs font-bold text-brand-black font-cairo">
                    المقاس: <span className="text-brand-gold-dark">{selectedSize}</span>
                  </span>
                  <span className="text-[10px] text-neutral-400 font-medium">القياسات مطابقة للمعايير التركية Standard 🇹🇷</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-xs font-bold rounded-lg border focus:outline-none transition-all ${
                        selectedSize === size
                          ? 'bg-brand-black text-white border-brand-black shadow-md'
                          : 'bg-white text-brand-black border-neutral-200 hover:border-brand-gold'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Details of fabric, laundry guidance */}
              <div className="space-y-2 pt-4 bg-brand-pink/30 p-4 rounded-xl border border-brand-gold/10">
                <h4 className="text-xs font-bold text-brand-black font-cairo mb-1.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-gold" />
                  <span>تفاصيل الموديل والعناية بالخامة:</span>
                </h4>
                <ul className="text-xs text-neutral-600 space-y-1.5 list-disc list-inside">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="font-tajawal leading-relaxed">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Shipping info widget */}
              <div className="flex items-center gap-3 text-xs text-neutral-500 font-tajawal pt-2">
                <Truck className="w-4 h-4 text-brand-gold-dark flex-shrink-0" />
                <span>
                  توصيل سريع لباب المنزل في 48 ولاية بالجزائر. <b>مجاني محلياً في ولاية سيدي بلعباس!</b>
                </span>
              </div>

            </div>

            {/* Direct Add to Cart Action */}
            <div className="pt-6 mt-6 border-t border-brand-pink flex flex-col gap-3">
              <button
                onClick={() => {
                  onAddToCart(product, selectedSize, selectedColor);
                  onClose();
                }}
                className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-black font-extrabold font-cairo py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-brand-gold/10 focus:outline-none transform hover:scale-[1.02] active:scale-95"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>إضافة إلى حقيبة المشتريات</span>
              </button>
              
              <button
                onClick={onClose}
                className="w-full text-center text-xs font-bold text-neutral-400 hover:text-brand-black py-2 transition-colors focus:outline-none"
              >
                الرجوع ومواصلة التصفح
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
