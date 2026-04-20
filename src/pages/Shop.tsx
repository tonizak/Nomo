import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../constants';
import { Filter, Search } from 'lucide-react';

const Shop: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const isRtl = i18n.language === 'ar';
  
  const currentCategory = searchParams.get('cat') || 'all';
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', en: 'All Products', ar: 'جميع المنتجات' },
    { id: 'nausea', en: 'Nausea', ar: 'الغثيان' },
    { id: 'migraine', en: 'Migraine', ar: 'الصداع النصفي' },
    { id: 'pregnancy', en: 'Pregnancy', ar: 'الحمل' },
    { id: 'kids', en: 'Kids', ar: 'الأطفال' },
  ];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
    const matchesSearch = p.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.nameAr.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-serif text-brand-text mb-2">
            {isRtl ? 'تسوق الحلول' : 'Shop Solutions'}
          </h1>
          <p className="text-brand-text/60">
            {filteredProducts.length} {isRtl ? 'منتج' : 'products found'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:flex-grow-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text/40 rtl:left-auto rtl:right-3" />
            <input 
              type="text" 
              placeholder={isRtl ? 'بحث...' : 'Search...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64 pl-10 pr-4 py-2 rtl:pr-10 rtl:pl-4 rounded-full border border-brand-mint-light focus:outline-none focus:ring-2 focus:ring-brand-mint"
            />
          </div>
          <div className="flex bg-white p-1.5 rounded-full border border-[#E5E5E5] overflow-x-auto no-scrollbar shadow-sm">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSearchParams({ cat: cat.id })}
                className={`px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all uppercase tracking-wider ${
                  currentCategory === cat.id 
                    ? 'bg-brand-mint-deep text-white shadow-sm' 
                    : 'text-brand-ink/50 hover:text-brand-mint-deep'
                }`}
              >
                {isRtl ? cat.ar : cat.en}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-12">
        <AnimatePresence mode='popLayout'>
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group"
            >
              <Link to={`/product/${product.id}`} className="block h-full bg-white rounded-[40px] border border-[#98D8C8]/30 shadow-[0_20px_40px_-20px_rgba(152,216,200,0.2)] hover:shadow-[0_30px_60px_-20px_rgba(152,216,200,0.3)] transition-all overflow-hidden group border-b-4 border-b-transparent hover:border-b-brand-mint-deep">
                <div className="aspect-square bg-brand-sand/30 relative overflow-hidden p-8 flex items-center justify-center">
                   <div className="absolute inset-0 bg-radial from-brand-mint/40 to-transparent"></div>
                   <img 
                    src={product.image} 
                    alt={isRtl ? product.nameAr : product.nameEn} 
                    className="w-full h-full object-cover rounded-full shadow-md transition-transform group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 right-6">
                    <span className="bg-brand-accent px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-ink shadow-sm">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 text-center">
                  <h3 className="font-serif font-bold text-xl mb-1 group-hover:text-brand-mint-deep transition-colors">
                    {isRtl ? product.nameAr : product.nameEn}
                  </h3>
                  <p className="text-xs text-brand-ink/50 mb-4 line-clamp-1">
                    {isRtl ? product.descriptionAr : product.descriptionEn}
                  </p>
                  <div className="flex justify-between items-center mt-6">
                    <span className="text-xl font-bold text-brand-ink">{product.price} EGP</span>
                    <div className="px-4 py-2 rounded-full bg-brand-mint font-bold text-xs text-brand-ink uppercase tracking-wide group-hover:bg-brand-ink group-hover:text-white transition-all shadow-sm">
                      {isRtl ? 'عرض' : 'View'}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-24 bg-brand-mint/5 rounded-3xl">
          <p className="text-xl font-serif text-brand-text/50">No products found for this criteria.</p>
          <button 
            onClick={() => {setSearchParams({}); setSearchQuery('');}}
            className="mt-4 text-brand-mint font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Shop;
