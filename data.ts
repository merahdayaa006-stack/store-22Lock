import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowLeft, MessageSquare } from 'lucide-react';

interface HeroProps {
  onShopClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onShopClick, onContactClick }: HeroProps) {
  return (
    <section className="relative bg-brand-black text-white min-h-[85vh] flex items-center overflow-hidden" id="hero">
      {/* Decorative luxury gradient layers */}
      <div className="absolute inset-0 bg-radial-at-t from-brand-pink-dark/15 via-black to-brand-black z-0 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-pink/10 rounded-full blur-2xl pointer-events-none" />

      {/* Grid structure for copy and imagery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Right Column: Hero copywriting */}
          <div className="lg:col-span-7 space-y-8 select-none text-right">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/10 border border-brand-gold/30 rounded-full text-brand-gold text-xs sm:text-sm font-semibold mb-2">
                <span>✨ تشكيلة الصيف والخريف الحصرية 2026</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-cairo leading-tight text-white mb-2">
                سحر الأصالة و <span className="text-brand-gold">جمال الحشمة</span>
              </h1>
              <p className="text-xl sm:text-2xl text-brand-pink font-light font-cairo" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                متجر <span className="font-extrabold text-brand-gold">Lock 22</span> يمنحكِ فخامة وأناقة تليق بهيبتكِ الفريدة.
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-neutral-300 font-tajawal leading-relaxed text-sm sm:text-base max-w-2xl lg:ml-0"
            >
              اكتشفي أرقى تشكيلة من الفساتين التركية الفاخرة، الحجابات البريميوم المصنوعة خصيصاً في إسطنبول، والأطقم النسائية المنسقة التي تعبر عن ذوقكِ الرفيع. متجرنا يجمع لكِ الجودة الأرقى في قلب سيدي بلعباس مع خدمة توصيل سريعة وممتازة.
            </motion.p>

            {/* Premium CTA Buttons inside hero section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <button
                onClick={onShopClick}
                className="bg-brand-gold hover:bg-brand-gold-dark text-brand-black text-sm font-bold font-cairo px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-3 transform hover:scale-105 active:scale-95 shadow-xl shadow-brand-gold/10 focus:outline-none"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>تسوقي المجموعات الحالية</span>
              </button>

              <button
                onClick={onContactClick}
                className="bg-transparent hover:bg-white/5 border border-brand-pink-dark/40 hover:border-brand-gold text-brand-pink hover:text-brand-gold text-sm font-bold font-cairo px-6 py-4 rounded-full transition-all duration-300 flex items-center gap-2 focus:outline-none"
              >
                <span>استشارة عبر واتساب</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Mini Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="pt-8 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-3 justify-start font-tajawal text-xs text-neutral-400"
            >
              <div className="flex items-center gap-2">
                <span className="text-brand-gold text-base">👑</span>
                <span>خامات تركية مستوردة 100%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-brand-gold text-base">🤝</span>
                <span>الدفع آمن عند الاستلام (COD)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-brand-gold text-base">💫</span>
                <span>تقييمات متميزة من عميلاتنا</span>
              </div>
            </motion.div>
          </div>

          {/* Left Column: Curated Fashion Collage / Hero Photo */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="relative w-full max-w-[360px] sm:max-w-[400px] h-[480px] sm:h-[550px] rounded-2xl overflow-hidden border-2 border-brand-gold/50 shadow-2xl"
              id="hero-image-frame"
            >
              {/* Main Premium Modest Model Photo */}
              <img
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80"
                alt="نموذج فستان راقي متجر Lock 22"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              
              {/* Embedded floating details badge for contextual richness */}
              <div className="absolute bottom-6 right-6 left-6 bg-brand-black/85 backdrop-blur-md rounded-xl p-4 border border-brand-gold/30 text-right select-none">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-brand-gold text-[10px] font-bold">الأكثر طلباً للأعراس والمناسبات ⭐️</span>
                  <span className="text-white text-xs font-bold font-mono">8,900د.ج</span>
                </div>
                <h3 className="text-white text-sm font-semibold font-cairo">فستان وردة الأنيق - ستان تركي ناعم</h3>
                <p className="text-neutral-400 text-xs mt-1 font-tajawal line-clamp-1">قصة دقيقة مريحة تعكس الفخامة اللامتناهية.</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
