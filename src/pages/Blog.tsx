import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <div className="max-w-7xl mx-auto px-12 sm:px-12 lg:px-12 py-20">
      <div className="text-center mb-24 max-w-3xl mx-auto">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-mint-deep mb-4">{isRtl ? 'المدونة والوعي الصحي' : 'Clinical Insights & Wellness'}</p>
        <h1 className="text-6xl font-serif text-brand-ink mb-6 italic">
          {isRtl ? 'المجلة الصحية' : 'The Health Journal'}
        </h1>
        <p className="text-slate-500 text-xl font-medium leading-relaxed">
          {isRtl 
            ? 'نصائح الخبراء والوعي بالصحة الطبيعية لمساعدتك على العيش بدون غثيان.' 
            : 'Expert tips and natural health awareness to help you live nausea-free.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
        {BLOG_POSTS.map((post, idx) => (
          <motion.article 
            key={post.slug}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.8 }}
            className="group flex flex-col h-full"
          >
            <Link to={`/blog/${post.slug}`} className="block relative aspect-[4/5] rounded-[50px] overflow-hidden border border-[#E1EAE7] shadow-sm mb-10">
               <img 
                src={post.image} 
                alt={isRtl ? post.titleAr : post.titleEn} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-ink">{post.date}</span>
              </div>
            </Link>
            <div className="flex-grow flex flex-col px-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-mint-deep mb-3 opacity-60">Wellness Guide</p>
              <h2 className="text-2xl font-serif font-bold text-brand-ink mb-4 group-hover:text-brand-mint-deep transition-colors leading-tight">
                {isRtl ? post.titleAr : post.titleEn}
              </h2>
              <p className="text-slate-500 font-medium line-clamp-3 mb-8 flex-grow leading-relaxed">
                {isRtl ? post.excerptAr : post.excerptEn}
              </p>
              <Link 
                to={`/blog/${post.slug}`} 
                className="inline-flex items-center gap-3 text-brand-ink font-bold uppercase tracking-[0.2em] text-[10px] group transition-colors hover:text-brand-mint-deep"
              >
                <span>{isRtl ? 'اقرأ المزيد' : 'Read Full Post'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
