import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { PRODUCTS, BLOG_POSTS } from '../constants';
import { ArrowRight, CheckCircle, ShieldCheck, HeartPulse } from 'lucide-react';

const Home: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const featuredProducts = PRODUCTS.slice(0, 3);
  const featuredBlog = BLOG_POSTS.slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[520px] flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-12 sm:px-12 lg:px-12 relative z-10 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex gap-3">
              <span className="bg-brand-mint text-brand-ink px-3 py-1.5 rounded text-[11px] font-bold uppercase tracking-wider">
                Doctor Invented
              </span>
              <span className="bg-brand-mint text-brand-ink px-3 py-1.5 rounded text-[11px] font-bold uppercase tracking-wider">
                Drug-Free Relief
              </span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-serif leading-[1.1] text-brand-ink font-normal">
              {isRtl ? <span>إغاثة طبيعية <em>لغثيان الصباح</em>.</span> : <span>Natural relief for <em>morning sickness</em>.</span>}
            </h1>
            
            <p className="text-lg text-slate-600 leading-relaxed max-w-[440px]">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <Link 
                to="/shop" 
                className="bg-brand-ink text-white px-8 py-4 rounded-full font-bold transition-all hover:bg-brand-ink/90 active:scale-95"
              >
                {isRtl ? 'تسوق نومو — ٣٥٠ ج.م' : 'Shop Nomō — 350 EGP'}
              </Link>
              <span className="text-sm text-slate-400 max-w-[140px] leading-snug">
                Clinically proven to stop 80% of nausea.
              </span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="bg-white rounded-[40px] p-10 relative shadow-[0_30px_60px_-20px_rgba(152,216,200,0.2)] border border-[#98D8C8]/30 flex flex-col items-center w-full max-w-sm h-full justify-between">
              <div className="absolute top-0 right-0 bg-brand-accent px-5 py-3 rounded-full font-bold text-lg -mt-4 -mr-4 shadow-lg">
                350 EGP
              </div>
              <div className="w-56 h-56 bg-linear-to-br from-brand-sand to-brand-accent rounded-full flex items-center justify-center mb-8">
                <div className="w-40 h-8 bg-brand-ink rounded-full shadow-lg"></div>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-2xl mb-2">{isRtl ? PRODUCTS[1].nameAr : PRODUCTS[1].nameEn}</h3>
                <p className="text-slate-400 text-sm">Nude • Pack of 2 • Natural Peppermint Scent</p>
              </div>
              <div className="flex gap-2 mt-4">
                <div className="w-3 h-3 rounded-full bg-brand-accent border-2 border-brand-ink"></div>
                <div className="w-3 h-3 rounded-full bg-black"></div>
                <div className="w-3 h-3 rounded-full bg-[#E6C0C7]"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar (Geometric Balanced version) */}
      <section className="bg-white py-8 border-t border-[#E1EAE7] grid grid-cols-2 md:grid-cols-4 px-12 gap-6">
        {[
          { icon: '✓', en: 'Clinically Proven', ar: 'مثبت سريرياً' },
          { icon: '🌿', en: '100% Drug-Free', ar: 'خالٍ من الأدوية 100٪' },
          { icon: '✈️', en: 'Travel-Friendly', ar: 'صديق للسفر' },
          { icon: '★', en: 'Money-Back Guarantee', ar: 'ضمان استرداد الأموال' }
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-sm font-semibold text-brand-ink">
            <div className="w-8 h-8 bg-brand-mint rounded-full flex items-center justify-center text-sm shadow-sm">
              {item.icon}
            </div>
            {isRtl ? item.ar : item.en}
          </div>
        ))}
      </section>

      {/* Recommended for theme spacing: Reduced gaps between sections */}
      <section className="max-w-7xl mx-auto px-12 sm:px-12 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-brand-ink mb-3">Shop Solutions</h2>
          <div className="w-16 h-1 bg-brand-mint-deep mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredProducts.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -8 }}
              className="bg-white rounded-[40px] overflow-hidden border border-brand-mint/50 shadow-[0_20px_40px_-20px_rgba(47,79,79,0.1)] transition-all flex flex-col"
            >
              <Link to={`/product/${product.id}`} className="flex flex-col h-full">
                <div className="aspect-square relative overflow-hidden bg-brand-sand/50 p-8 flex items-center justify-center">
                   <div className="absolute inset-0 bg-radial from-brand-mint/20 to-transparent"></div>
                   <img 
                    src={product.image} 
                    alt={isRtl ? product.nameAr : product.nameEn} 
                    className="w-full h-full object-cover rounded-full shadow-lg transition-transform group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 right-6 bg-brand-accent px-4 py-2 rounded-full font-bold shadow-md">
                    {product.price} EGP
                  </div>
                </div>
                <div className="p-8 text-center space-y-2 flex-grow flex flex-col justify-center">
                  <p className="text-[10px] font-bold text-brand-mint-deep uppercase tracking-widest">{product.category}</p>
                  <h3 className="text-xl font-bold font-serif">{isRtl ? product.nameAr : product.nameEn}</h3>
                  <p className="text-slate-400 text-sm mt-2">{product.packSize}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it Works Teaser */}
      <section className="bg-brand-sand/30 py-32 border-y border-[#E1EAE7]">
        <div className="max-w-7xl mx-auto px-12 grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 relative">
             <div className="absolute inset-0 bg-brand-mint rounded-[40px] translate-x-4 translate-y-4 -z-10"></div>
             <img 
              src="https://picsum.photos/seed/science/800/800" 
              alt="Science of Nomō" 
              className="rounded-[40px] shadow-2xl relative z-0 border-4 border-white"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-8 order-1 md:order-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-mint-deep">{isRtl ? 'العلم خلف الراحة' : 'Clinical Foundation'}</p>
            <h2 className="text-5xl font-serif text-brand-ink leading-tight">{isRtl ? 'العلم خلف الراحة' : 'The Science of Instant Relief'}</h2>
            <p className="text-xl text-slate-500 font-medium leading-relaxed">
              Nomō is the only medical-grade solution that combines the physiological power of P6 acupressure with the instant calming effects of pharmaceutical peppermint aromatherapy.
            </p>
            <ul className="space-y-6">
              {[
                { en: "Acupressure stops the nausea signal", ar: "الضغط الإبري يوقف إشارة الغثيان" },
                { en: "Peppermint aromatherapy calms the stomach", ar: "العلاج بالنعناع يهدئ المعدة" },
                { en: "Drug-free & safe for all ages", ar: "خالٍ من الأدوية وآمن لجميع الأعمار" }
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-brand-ink rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-md">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-lg text-brand-ink leading-none">{isRtl ? item.ar : item.en}</span>
                    <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-bold">Verified Medical Approach</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link 
              to="/how-it-works" 
              className="inline-flex items-center gap-3 text-brand-ink font-bold uppercase tracking-[0.2em] text-[10px] group pt-4"
            >
              <span>{isRtl ? 'اعرف المزيد عن العلم' : 'Learn More About the Science'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Teaser */}
      <section className="max-w-7xl mx-auto px-12 py-32">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-mint-deep mb-2">{isRtl ? 'المدونة' : 'The Wellness Log'}</p>
            <h2 className="text-5xl font-serif text-brand-ink">{isRtl ? 'الصحة والعافية' : 'Health & Wellness'}</h2>
            <p className="text-slate-500 mt-4 max-w-md font-medium">Expert advice for drug-free relief and holistic living from our clinical team.</p>
          </div>
          <Link to="/blog" className="text-brand-ink font-bold uppercase tracking-[0.2em] text-[10px] border-b-2 border-brand-mint-deep pb-1 hover:text-brand-mint-deep transition-colors">View All Posts</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {featuredBlog.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden mb-8 shadow-sm border border-[#E1EAE7] relative">
                <img 
                  src={post.image} 
                  alt={isRtl ? post.titleAr : post.titleEn} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">Expert Insight</span>
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-ink group-hover:text-brand-mint-deep transition-colors leading-tight">
                {isRtl ? post.titleAr : post.titleEn}
              </h3>
              <p className="text-slate-500 mt-4 line-clamp-2 font-medium leading-relaxed">
                {isRtl ? post.excerptAr : post.excerptEn}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
