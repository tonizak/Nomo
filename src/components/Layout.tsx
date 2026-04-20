import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Globe, Phone, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const { cart } = useCart();

  const isRtl = i18n.language === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language, isRtl]);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'ar' : 'en');
  };

  const navItems = [
    { name: t('nav.shop'), path: '/shop' },
    { name: t('nav.how_it_works'), path: '/how-it-works' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.blog'), path: '/blog' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <div className={`min-h-screen flex flex-col font-sans ${isRtl ? 'rtl' : 'ltr'}`}>
      {/* Shipping Banner */}
      <div className="bg-brand-mint-deep text-white py-2 px-4 text-center text-xs font-semibold uppercase tracking-wider">
        {t('shipping.banner')}
      </div>

      {/* Header */}
      <header className="bg-brand-sand/80 backdrop-blur-md sticky top-0 z-50 transition-all border-b border-[#E1EAE7]">
        <div className="max-w-7xl mx-auto px-12 sm:px-12 lg:px-12">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 rtl:space-x-reverse group">
              <div className="logo-leaf transition-transform group-hover:rotate-12"></div>
              <span className="text-3xl font-serif font-bold text-brand-ink tracking-tight">Nomō</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-12 font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-semibold tracking-wide transition-colors hover:text-brand-mint-deep whitespace-nowrap ${
                    location.pathname === item.path ? 'text-brand-mint-deep' : 'text-brand-ink'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-6">
              <button
                onClick={toggleLanguage}
                className="bg-white border border-gray-100 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all hover:border-brand-mint-deep active:scale-95"
              >
                {i18n.language === 'en' ? <span><strong>EN</strong> | العربية</span> : <span>English | <strong>العربية</strong></span>}
              </button>

              <Link to="/cart" className="p-2 text-brand-ink hover:bg-brand-mint/20 rounded-full transition-colors relative">
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-ink text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-brand-sand">
                    {cart.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </Link>

              <button
                className="md:hidden p-2 text-brand-text"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-brand-mint-light overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block text-lg font-medium text-brand-text"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-sand/30 border-t border-brand-sand py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <div className="w-8 h-8 bg-brand-mint rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current">
                     <path d="M12,2C15.5,2 18.5,4.5 19.6,8C21.4,8.5 22.8,10.1 22.8,12C22.8,13.9 21.4,15.5 19.6,16C18.5,19.5 15.5,22 12,22C8.5,22 5.5,19.5 4.4,16C2.6,15.5 1.2,13.9 1.2,12C1.2,10.1 2.6,8.5 4.4,8C5.5,4.5 8.5,2 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z" />
                  </svg>
                </div>
                <span className="text-xl font-serif font-bold">Nomō</span>
              </div>
              <p className="text-sm text-brand-text/70 max-w-xs transition-opacity hover:opacity-100">
                Natural, drug-free relief for nausea and migraines. Clinically proven, doctor-invented.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">{t('nav.shop')}</h4>
              <ul className="space-y-2 text-sm text-brand-text/70">
                <li><Link to="/shop?cat=nausea">Nausea Relief</Link></li>
                <li><Link to="/shop?cat=migraine">Migraine Relief</Link></li>
                <li><Link to="/shop?cat=pregnancy">Pregnancy Relief</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-brand-text/70">
                <li><Link to="/contact">{t('nav.contact')}</Link></li>
                <li><Link to="/faq">FAQ</Link></li>
                <li><Link to="/shipping">Shipping Policy</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="https://instagram.com/nomoband" className="text-brand-text/70 hover:text-brand-mint"><Instagram /></a>
                <a href="tel:0123456789" className="text-brand-text/70 hover:text-brand-mint"><Phone /></a>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-brand-sand/50 text-center text-xs text-brand-text/50">
            © {new Date().getFullYear()} Nomō. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
