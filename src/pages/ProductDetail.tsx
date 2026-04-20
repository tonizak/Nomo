import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Check, Star, ShieldCheck, Zap, Info } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const product = PRODUCTS.find(p => p.id === id);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return <div className="py-20 text-center">Product not found</div>;

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left: Image Gallery (simulated) */}
        <motion.div 
          initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="aspect-square bg-white rounded-[2rem] overflow-hidden border border-brand-mint-light">
             <img 
              src={product.image} 
              alt={isRtl ? product.nameAr : product.nameEn} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square bg-white rounded-xl border border-brand-mint-light overflow-hidden cursor-pointer hover:border-brand-mint transition-colors">
                 <img 
                  src={`https://picsum.photos/seed/${product.id}-${i}/200/200`} 
                  alt="Product view" 
                  className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Info */}
        <motion.div 
          initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="space-y-4">
             <div className="flex items-center space-x-2 rtl:space-x-reverse text-brand-mint-deep font-bold text-xs uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" />
                <span>Doctor Invented & Proven</span>
             </div>
             <h1 className="text-4xl md:text-5xl font-serif text-brand-ink">
                {isRtl ? product.nameAr : product.nameEn}
             </h1>
             <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="flex text-brand-accent">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-brand-ink/50 text-xs font-bold uppercase tracking-wide">4.9/5 • 2,400+ reviews</span>
             </div>
             <p className="text-3xl font-bold text-brand-ink">{product.price} EGP</p>
             <p className="text-slate-600 text-lg leading-relaxed max-w-lg">
                {isRtl ? product.descriptionAr : product.descriptionEn}
             </p>
          </div>

          <div className="space-y-8 pt-8 border-t border-[#E1EAE7]">
            {/* Color Selector */}
            {product.colors.length > 0 && (
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest block text-brand-ink/50">{isRtl ? 'الألوان' : 'Select Color'}</label>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-6 py-2 rounded-full border text-sm font-bold transition-all ${
                        selectedColor === color 
                          ? 'border-brand-ink bg-brand-ink text-white shadow-md' 
                          : 'border-[#E1EAE7] bg-white text-brand-ink hover:border-brand-mint-deep'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes && (
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest block text-brand-ink/50">{isRtl ? 'المقاس' : 'Select Size'}</label>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-2 rounded-full border text-sm font-bold transition-all ${
                        selectedSize === size 
                          ? 'border-brand-ink bg-brand-ink text-white shadow-md' 
                          : 'border-[#E1EAE7] bg-white text-brand-ink hover:border-brand-mint-deep'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={isAdded}
                className={`flex-grow py-5 rounded-full font-bold text-lg flex items-center justify-center space-x-3 rtl:space-x-reverse transition-all shadow-xl active:scale-95 ${
                  isAdded 
                    ? 'bg-brand-mint-deep text-white' 
                    : 'bg-brand-ink text-white hover:bg-brand-ink/90'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-6 h-6" />
                    <span>{isRtl ? 'تمت السلة' : 'Added to Cart'}</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-6 h-6" />
                    <span>{isRtl ? 'إضافة إلى السلة' : 'Add to Cart — 350 EGP'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Info */}
          <div className="bg-brand-white p-6 rounded-2xl border border-brand-mint-light">
             <ul className="space-y-3">
                {(isRtl ? product.featuresAr : product.featuresEn).map((f, i) => (
                  <li key={i} className="flex items-center space-x-3 rtl:space-x-reverse text-sm font-medium">
                    <Zap className="w-4 h-4 text-brand-mint" />
                    <span>{f}</span>
                  </li>
                ))}
             </ul>
          </div>
        </motion.div>
      </div>

      {/* Tabs / Detailed Info */}
      <div className="mt-24 space-y-16">
        <section className="bg-brand-sand/50 p-16 rounded-[40px] text-center max-w-4xl mx-auto border border-brand-mint/20">
          <Info className="w-10 h-10 text-brand-mint-deep mx-auto mb-6 opacity-40" />
          <h2 className="text-3xl font-serif mb-6 text-brand-ink">{isRtl ? 'كيف يعمل؟' : 'How it works'}</h2>
          <p className="text-xl text-brand-ink/80 leading-relaxed italic font-serif">
            "{isRtl ? product.howItWorksAr : product.howItWorksEn}"
          </p>
        </section>

        <section className="grid md:grid-cols-3 gap-8">
           <div className="bg-white p-10 rounded-[40px] border border-[#E1EAE7] shadow-sm">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-brand-ink uppercase tracking-wider text-xs">
                <ShieldCheck className="text-brand-mint-deep w-4 h-4" />
                Clinically Proven
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">80% of patients in clinical trials reported significant reduction in nausea within seconds of wearing the band.</p>
           </div>
           <div className="bg-white p-10 rounded-[40px] border border-[#E1EAE7] shadow-sm">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-brand-ink uppercase tracking-wider text-xs">
                <Zap className="text-brand-mint-deep w-4 h-4" />
                Drug-Free Relief
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">No side effects, no drowsiness, and completely safe for pregnant women and children over 2 years old.</p>
           </div>
           <div className="bg-white p-10 rounded-[40px] border border-[#E1EAE7] shadow-sm">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-brand-ink uppercase tracking-wider text-xs">
                <Star className="text-brand-mint-deep w-4 h-4" />
                Money-Back Guarantee
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">If you don't feel relief within 30 days, we'll refund your purchase—no questions asked.</p>
           </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;
