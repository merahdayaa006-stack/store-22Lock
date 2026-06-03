import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Sparkles, 
  Trash2, 
  Search, 
  Grid, 
  Smartphone, 
  MapPin, 
  Clock, 
  PhoneCall, 
  X, 
  Check, 
  ChevronUp, 
  Award,
  BookOpen
} from 'lucide-react';

import { Product, CartItem } from './types';
import { PRODUCTS } from './data';

// Component imports
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import AboutContact from './components/AboutContact';
import Testimonials from './components/Testimonials';

export default function App() {
  // Core states
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const [activeProductPreview, setActiveProductPreview] = useState<Product | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Custom toast notification popups
  const [toasts, setToasts] = useState<{ id: string; text: string; type: 'success' | 'info' }[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor window scrolls for a scroll-to-top floating indicator
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync favorites with local storage or standard states
  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const isFav = prev.includes(id);
      let nextFavorites: string[];
      if (isFav) {
        nextFavorites = prev.filter(itemIdx => itemIdx !== id);
        triggerToast('تمت الإزالة من قائمتكِ المفضلة.', 'info');
      } else {
        nextFavorites = [...prev, id];
        triggerToast('تم الإضافة بنقرة نجاح إلى مفضلتِك! 💖', 'success');
      }
      return nextFavorites;
    });
  };

  // Trigger pretty, self-dismissing toast notifications
  const triggerToast = (text: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Add items securely to shopping cart drawer
  const addToCart = (product: Product, size: string, color: string) => {
    const finalSize = size || product.sizes[0] || 'قياس موحد';
    const finalColor = color || product.colors[0]?.name || 'افتراضي';

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => 
          item.product.id === product.id && 
          item.selectedSize === finalSize && 
          item.selectedColor === finalColor
      );

      let newCart: CartItem[] = [...prevCart];
      if (existingIdx > -1) {
        // Increment quantity limit
        newCart[existingIdx].quantity += 1;
      } else {
        newCart.push({
          product,
          quantity: 1,
          selectedSize: finalSize,
          selectedColor: finalColor
        });
      }
      return newCart;
    });

    triggerToast(`تمت إضافة ${product.name} إلى حقيبتكِ بنجاح! 🛍️`, 'success');
    setIsCartOpen(true);
  };

  // Update item quantities from cart panels
  const updateCartQuantity = (productId: string, size: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeCartItem(productId, size, color);
      return;
    }
    setCart((prevCart) => 
      prevCart.map((item) => 
        item.product.id === productId && item.selectedSize === size && item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Remove specific elements from cart
  const removeCartItem = (productId: string, size: string, color: string) => {
    setCart((prevCart) => 
      prevCart.filter((item) => 
        !(item.product.id === productId && item.selectedSize === size && item.selectedColor === color)
      )
    );
    triggerToast('تمت إزالة الموديل من السلة.', 'info');
  };

  // Filter products directly based on selections & search inputs
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'new') return product.isNew;
    if (selectedCategory === 'best') return product.isBestSeller;
    return product.category === selectedCategory;
  });

  // Scroll smoothly to specified view anchors
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative font-tajawal min-h-screen bg-[#fcfbfb] text-brand-dark-text selection:bg-brand-gold/40 scroll-smooth" dir="rtl" id="store-app">
      
      {/* Interactive Topbar & Navigation */}
      <Navbar 
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        favoritesCount={favorites.length}
        scrollToSection={scrollToSection}
        onSelectCategory={(category) => {
          setSelectedCategory(category);
          scrollToSection('products');
        }}
      />

      {/* Immersive Fashion Hero slider banner */}
      <Hero 
        onShopClick={() => scrollToSection('categories')}
        onContactClick={() => {
          // Pre-formatted query template direct to WhatsApp
          const whatsappNumber = "213673527872";
          const text = "السلام عليكم متجر Lock 22، أريد الاستفسار عن الموديلات الجديدة ومواعيد تجهيز طلبيات سيدي بلعباس.";
          window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
        }}
      />

      {/* Elegant Categories Quick Selector buttons */}
      <section className="py-16 bg-white border-b border-brand-pink select-none" id="categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-2">
            <span className="text-brand-gold-dark text-xs sm:text-sm font-extrabold block font-cairo">فئات المجموعات الفخمة</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-black font-cairo">تسوّقي المجموعات حسب اختياركِ</h2>
            <div className="h-1 w-12 bg-brand-gold rounded-full mx-auto" />
          </div>

          {/* Flexible buttons layout */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 max-w-4xl mx-auto font-cairo text-sm">
            {[
              { id: 'all', label: 'كافة الموديلات ✨' },
              { id: 'dresses', label: 'الفساتين التركية 👗' },
              { id: 'sets', label: 'الأطقم النسائية 🧥' },
              { id: 'hijabs', label: 'الحجابات الفاخرة 🧕' },
              { id: 'new', label: 'وصلنا حديثاً 🌱' },
              { id: 'best', label: 'الأكثر مبيعاً 🔥' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-3 rounded-xl font-bold border transition-all duration-300 transform active:scale-95 cursor-pointer focus:outline-none ${
                  selectedCategory === cat.id
                    ? 'bg-brand-black text-white border-brand-black shadow-md'
                    : 'bg-brand-pink/30 text-brand-dark-text border-brand-pink hover:border-brand-gold hover:bg-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main product display grid section */}
      <section className="py-16 sm:py-24" id="products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header row / Result count */}
          <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-between gap-4 border-b border-brand-pink pb-6">
            <div className="text-right">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-black font-cairo flex items-center gap-2">
                <Grid className="w-6 h-6 text-brand-gold" />
                <span>الموديلات المتوفرة في الكولكشن</span>
              </h2>
              <p className="text-xs text-neutral-400 mt-1 font-tajawal">
                نعرض لكِ منتجات مستوحاة من ثراء الأقمشة الأنيقة والتفاصيل الملكية.
              </p>
            </div>
            
            <span className="text-xs sm:text-sm bg-brand-pink text-brand-gold-dark font-extrabold font-cairo px-4 py-2 rounded-xl">
               مجموع الطلبات المفصلة: {filteredProducts.length} موديل راقي
            </span>
          </div>

          {/* Live search feedback / tags */}
          {searchQuery && (
            <div className="bg-neutral-50 px-5 py-3.5 rounded-xl border border-brand-pink flex items-center justify-between text-xs font-tajawal max-w-xl text-right">
              <span>نتائج البحث لـ: <b>"{searchQuery}"</b></span>
              <button 
                onClick={() => setSearchQuery('')}
                className="text-neutral-400 hover:text-brand-black transition-colors focus:outline-none"
              >
                إلغاء البحث ×
              </button>
            </div>
          )}

          {/* Products Loop Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 space-y-4 select-none">
              <div className="text-5xl">📦</div>
              <h3 className="text-lg font-bold font-cairo text-brand-black">عذراً، لم نجد أي موديلات مطابقة</h3>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto font-tajawal leading-relaxed">
                حاولي تعديل كلمات البحث أو اختيار فئة أخرى من القائمة العلوية لتألق مبهر.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="bg-brand-black text-white text-xs font-bold font-cairo px-5 py-2.5 rounded-full hover:bg-neutral-800 transition-colors focus:outline-none"
              >
                عرض الموديلات كافة
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 justify-center">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id}
                  product={product}
                  onProductClick={(p) => setActiveProductPreview(p)}
                  onAddToCart={addToCart}
                  isFavorite={favorites.includes(product.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Styled Testimonials / reviews section */}
      <Testimonials />

      {/* Detailed local About & Contacts info with Google Maps */}
      <AboutContact />

      {/* High-end Styled brand footer */}
      <footer className="bg-brand-black text-white pt-16 pb-8 border-t border-brand-gold/20 font-tajawal select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/5 text-right">
          
          {/* Logo / brand intro (5/12 width) */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-2xl font-extrabold font-cairo text-white">
              LOCK <span className="text-brand-gold">22</span>
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-md">
               سلسلة أزياء نسائية فاخرة مستوردة تركز على جودة التفاصيل ورقي الملابس المحتشمة لتناسب رغباتكِ اللامتناهية في التميز بهيبة متدينة وراقية في سيدي بلعباس والجزائر كافة.
            </p>
            
            {/* Algerian Local Trust Seal */}
            <div className="flex gap-2 items-center text-xs text-brand-gold font-semibold pt-2">
              <span>🇩🇿</span>
              <span>شحن وتوصيل لكامل التراب الوطني الجزائري</span>
            </div>
          </div>

          {/* Quick Links Column (3/12 width) */}
          <div className="md:col-span-3 space-y-4 font-cairo">
            <h4 className="text-sm font-bold text-brand-pink-dark">روابط سريعة</h4>
            <div className="flex flex-col gap-2.5 text-xs text-neutral-400">
              <button onClick={() => scrollToSection('hero')} className="hover:text-brand-gold text-right w-fit cursor-pointer">الرئيسية</button>
              <button onClick={() => { setSelectedCategory('dresses'); scrollToSection('products'); }} className="hover:text-brand-gold text-right w-fit cursor-pointer">الفساتين التركية</button>
              <button onClick={() => { setSelectedCategory('sets'); scrollToSection('products'); }} className="hover:text-brand-gold text-right w-fit cursor-pointer">الأطقم قطعتين</button>
              <button onClick={() => { setSelectedCategory('hijabs'); scrollToSection('products'); }} className="hover:text-brand-gold text-right w-fit cursor-pointer">الحجابات الممتازة</button>
            </div>
          </div>

          {/* Contact Details Column (4/12 width) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-brand-pink-dark font-cairo">خدمة الزبائن</h4>
            <div className="space-y-3 text-xs text-neutral-400">
              <div className="flex items-start gap-2 justify-start">
                <MapPin className="w-4 h-4 text-brand-gold-dark flex-shrink-0" />
                <span>04 شارع الأمير عبد القادر، بن باديس، سيدي بلعباس.</span>
              </div>
              <div className="flex items-center gap-2 justify-start">
                <PhoneCall className="w-4 h-4 text-brand-gold-dark flex-shrink-0" />
                <a href="tel:0673527872" className="font-mono hover:text-white transition-colors">0673527872</a>
              </div>
              <div className="flex items-center gap-2 justify-start">
                <Clock className="w-4 h-4 text-brand-gold-dark flex-shrink-0" />
                <span>يومياً من السبت إلى الخميس (09:30 - 19:00)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer copyrighted and Algerian flags */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500 font-tajawal">
          <div className="flex items-center gap-2">
            <span>صنع بكل حب وفخر لولاية سيدي بلعباس والجزائر الحبيبة ✨🇩🇿</span>
          </div>
          <div>
            <span>جميع الحقوق محفوظة © {new Date().getFullYear()} متجر <b className="text-brand-gold font-cairo">Lock 22</b> الأزياء الفاخرة.</span>
          </div>
        </div>
      </footer>

      {/* Product Information Detail Modal dialog */}
      <ProductDetailsModal 
        product={activeProductPreview}
        onClose={() => setActiveProductPreview(null)}
        onAddToCart={addToCart}
        isFavorite={activeProductPreview ? favorites.includes(activeProductPreview.id) : false}
        onToggleFavorite={toggleFavorite}
      />

      {/* Cart checkout drawer overlay */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
        onClearCart={() => setCart([])}
      />

      {/* Notification Toast Stack in the lower right (RTL left bottom) overlay screen */}
      <div className="fixed bottom-6 right-6 sm:left-6 sm:right-auto z-50 flex flex-col gap-2.5 max-w-sm w-full h-auto pointer-events-none" id="toasts-stack">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -80, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -80, scale: 0.9 }}
              className={`p-4 rounded-xl border shadow-lg flex items-start gap-2.5 pointer-events-auto text-right ${
                t.type === 'success' 
                  ? 'bg-brand-black text-white border-brand-gold/40 shadow-brand-gold/15'
                  : 'bg-white text-brand-dark-text border-neutral-200'
              }`}
            >
              <div className="w-5 h-5 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold text-xs flex-shrink-0 pt-0.5">
                {t.type === 'success' ? '✓' : 'ℹ'}
              </div>
              <p className="text-xs font-semibold leading-normal font-tajawal">{t.text}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Floating Scroll to Top button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 sm:right-6 sm:left-auto z-40 bg-brand-black text-white hover:bg-brand-gold hover:text-brand-black p-3 rounded-full shadow-xl transition-all duration-300 focus:outline-none ring-1 ring-brand-gold/30"
          title="الرجوع للأعلى"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
