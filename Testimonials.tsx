import React from 'react';
import { MapPin, Phone, MessageSquare, Clock, Map, Sparkles, Navigation } from 'lucide-react';

export default function AboutContact() {
  const addressText = '04 شارع الأمير عبد القادر، بن باديس، سيدي بلعباس، الجزائر';
  
  // Custom WhatsApp redirect URL for quick general inquiries
  const whatsappInquiryUrl = 'https://wa.me/213673527872?text=' + encodeURIComponent('السلام عليكم متجر Lock 22، أريد الاستفسار عن كوليكشن الفساتين والحجابات الجديدة المتوفرة لديكم.');

  return (
    <section className="bg-brand-pink/40 border-y border-brand-gold/20 py-16 sm:py-24" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" dir="rtl">
          
          {/* Right Column: About and Contacts Information (7/12 width) */}
          <div className="lg:col-span-7 space-y-8 text-right select-none">
            
            <div className="space-y-3">
              <span className="text-brand-gold-dark text-xs font-bold leading-wider tracking-widest uppercase block font-cairo">
                قصة الإبداع والأصالة ✨
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-black font-cairo">
                حول متجرنا <span className="text-brand-gold">Lock 22</span>
              </h2>
              <div className="h-1 w-20 bg-brand-gold rounded-full" />
            </div>

            <p className="text-neutral-600 font-tajawal text-sm sm:text-base leading-relaxed max-w-2xl">
              تأسس متجر <span className="font-semibold text-brand-black">Lock 22</span> ليُعيد تعريف أزياء المرأة العصرية في الغرب الجزائري. نحن نؤمن بأن الحشمة والوقار يُشكلان الركن الأساسي للأناقة والجمال. ننتقي ببالغ الحرص والتدقيق خامات الحرير، الستان، والكريب الإيطالي والتركي الممتاز، لتوفير تصاميم حصرية تناسب هيبتكِ الراقية في جميع مناسباتك وعطلاتك اليومية.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 font-tajawal text-right">
              {/* Feature Box 1 */}
              <div className="p-4 bg-white rounded-xl border border-brand-pink shadow-sm space-y-1">
                <h4 className="text-sm font-bold text-brand-black font-cairo flex items-center gap-1.5 justify-start">
                  <span className="text-brand-gold text-base">⭐</span>
                  <span>الخامات المستوردة بريميوم</span>
                </h4>
                <p className="text-xs text-neutral-500 leading-normal">
                  نوفر أحدث كولكشن من إسطنبول وباريس لخامات وتصاميم مريحة وجاذبة تدوم طويلاً.
                </p>
              </div>

              {/* Feature Box 2 */}
              <div className="p-4 bg-white rounded-xl border border-brand-pink shadow-sm space-y-1">
                <h4 className="text-sm font-bold text-brand-black font-cairo flex items-center gap-1.5 justify-start">
                  <span className="text-brand-gold text-base">📍</span>
                  <span>في قلب سيدي بلعباس</span>
                </h4>
                <p className="text-xs text-neutral-500 leading-normal">
                  موقعنا يسهل الوصول إليه وتجربة الفكرة مباشرة لجميع عميلاتنا بولايات الغرب الجزائري.
                </p>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4 pt-4 border-t border-brand-gold/15" id="contact">
              <h3 className="text-lg font-bold font-cairo text-brand-black mb-4">تفاصيل الاتصال والموقع:</h3>
              
              <div className="space-y-3.5 text-sm sm:text-base">
                
                {/* 1. Address row */}
                <div className="flex items-start gap-3 justify-start">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold-dark flex-shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-xs text-neutral-400 font-bold font-cairo">عنوان المعرض الفعلي:</span>
                    <span className="font-semibold text-brand-black font-tajawal leading-relaxed">
                      {addressText}
                    </span>
                  </div>
                </div>

                {/* 2. Phone row */}
                <div className="flex items-start gap-3 justify-start">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold-dark flex-shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-xs text-neutral-400 font-bold font-cairo">رقم الهاتف للطلب السريع:</span>
                    <a href="tel:0673527872" className="font-mono font-extrabold text-brand-black hover:text-brand-gold transition-colors">
                      0673527872
                    </a>
                  </div>
                </div>

                {/* 3. Opening hours row */}
                <div className="flex items-start gap-3 justify-start">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold-dark flex-shrink-0">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-xs text-neutral-400 font-bold font-cairo">ساعات العمل:</span>
                    <span className="font-semibold text-brand-black font-tajawal">
                      يومياً من الساعة 09:30 صباحاً حتى السابعة مساءً 🕖 (الجمعة استراحة)
                    </span>
                  </div>
                </div>

              </div>

              {/* High End WhatsApp Button CTA */}
              <div className="pt-4 flex">
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold font-cairo px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-3 shadow-lg shadow-emerald-600/10 focus:outline-none transform hover:scale-[1.02]"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>راسلنا مباشرة عبر الواتساب واستفسري فوراً</span>
                </a>
              </div>

            </div>

          </div>

          {/* Left Column: Styled Interactive Google Maps Mock Container (5/12 width) */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-white rounded-3xl p-5 border border-brand-gold/20 shadow-xl space-y-4" id="google-maps-box">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-gold-dark font-cairo flex items-center gap-1.5">
                  <Map className="w-4 h-4" />
                  <span>موقع متجر Lock 22 بسيدي بلعباس</span>
                </span>
                <span className="text-[10px] bg-brand-pink text-brand-dark-text font-bold px-2 py-0.5 rounded">
                  Amir Abdelkader St.
                </span>
              </div>

              {/* Styled Mock Google Map Visual Canvas with Vector detailing */}
              <div className="relative bg-emerald-50 h-[300px] rounded-2xl overflow-hidden border border-brand-pink shadow-inner select-none">
                
                {/* Simulated Grid Blocks / Streets Map Canvas */}
                <span className="absolute inset-0 bg-neutral-100 opacity-60 pointer-events-none" />
                {/* Real Sidi Bel Abbes Map Representation style */}
                <div className="absolute inset-0 p-4 font-tajawal text-[10px] text-neutral-500">
                  
                  {/* Grid lines */}
                  <div className="absolute top-1/3 left-0 w-full h-[15px] bg-white border-y border-neutral-300 transform -rotate-12 flex items-center justify-center font-bold">
                    شارع الأمير عبد القادر - Amir Abdelkader St.
                  </div>
                  <div className="absolute top-0 left-1/3 w-[15px] h-full bg-white border-x border-neutral-300 transform rotate-12 flex items-center justify-center font-bold">
                    نهج الاستقلال
                  </div>
                  <div className="absolute bottom-1/4 left-0 w-full h-[12px] bg-white border-y border-neutral-300 transform -rotate-6 flex items-center justify-center font-bold font-tajawal">
                    حديقة التسلية Sidi Bel Abbès Amusement Park 🌱
                  </div>

                  {/* Neighboring styled landmarks */}
                  <div className="absolute top-8 right-6 bg-white border border-neutral-200/80 px-2 py-1 rounded shadow-xs font-semibold">
                    🕌 مسجد بن باديس الكبير
                  </div>
                  <div className="absolute bottom-12 left-10 bg-white border border-neutral-200/80 px-2 py-1 rounded shadow-xs font-semibold">
                    🏫 مدرسة الأمير عبد القادر
                  </div>

                  {/* Floating Core Lock 22 Location Pin */}
                  <div className="absolute top-[40%] right-[42%] z-10 flex flex-col items-center">
                    
                    {/* Animated Pulsing Golden Pin */}
                    <div className="relative flex h-10 w-10 items-center justify-center">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-40"></span>
                      <div className="relative rounded-full h-8 w-8 bg-brand-black border-2 border-brand-gold flex items-center justify-center text-xs shadow-xl">
                        👑
                      </div>
                    </div>
                    
                    {/* Location tooltip text */}
                    <div className="bg-brand-black text-white text-xs border border-brand-gold/60 font-bold px-3 py-1.5 rounded-lg shadow-xl mt-1.5 whitespace-nowrap flex items-center gap-1 animate-fadeIn">
                      <Sparkles className="w-3 h-3 text-brand-gold" />
                      <span>متجر LOCK 22</span>
                    </div>

                  </div>
                </div>

                {/* Direct address badge at the bottom of map */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs p-3 rounded-xl border border-neutral-200 flex items-center justify-between text-xs font-tajawal">
                  <span className="font-medium text-neutral-600 truncate mr-1">Ben Badis, Sidi Bel Abbès, Algeria</span>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(addressText)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-brand-black text-white font-extrabold px-3 py-2 rounded-lg flex items-center gap-1 hover:bg-brand-gold hover:text-brand-black transition-all"
                  >
                    <Navigation className="w-3.5 h-3.5 text-brand-gold" />
                    <span>توجيه</span>
                  </a>
                </div>

              </div>

              {/* Local notes helpful link template */}
              <div className="text-xs text-neutral-500 font-tajawal flex gap-2 items-start text-right leading-relaxed pt-2">
                <span>🚘</span>
                <p>
                  يقع متجرنا في حي بن باديس العريق بسيدي بلعباس، بمحاذاة الشارع التجاري الرئيسي، حيث يتوفر موقف سيارات مريح جداً لتسوق آمن ويسير.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
