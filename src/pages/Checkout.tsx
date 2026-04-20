import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { GOVERNORATES } from '../constants';
import { ArrowLeft, ShieldCheck, MapPin, Phone, User, Mail } from 'lucide-react';

const Checkout: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { cart, subtotal, clearCart } = useCart();
  const isRtl = i18n.language === 'ar';
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    governorate: '',
    city: '',
    address: '',
    notes: ''
  });

  const [shipping, setShipping] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (subtotal >= 500) {
      setShipping(0);
    } else {
      const selected = GOVERNORATES.find(g => g.nameEn === formData.governorate || g.nameAr === formData.governorate);
      setShipping(selected ? selected.shipping : 0);
    }
  }, [formData.governorate, subtotal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const orderNumber = `NOMO-${Math.floor(100000 + Math.random() * 900000)}`;
      const orderData = {
        orderNumber,
        customer: formData,
        items: cart,
        subtotal,
        shipping,
        total: subtotal + shipping,
        status: 'pending',
        timestamp: serverTimestamp()
      };

      await addDoc(collection(db, 'orders'), orderData);
      
      const summary = {
        orderNumber,
        total: subtotal + shipping,
        items: cart.length
      };

      clearCart();
      navigate('/order-confirmation', { state: summary });
    } catch (error) {
      console.error("Error saving order:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-12 sm:px-12 lg:px-12 py-16">
      <button 
        onClick={() => navigate('/cart')}
        className="flex items-center space-x-2 rtl:space-x-reverse text-brand-ink/40 hover:text-brand-ink mb-12 font-bold uppercase tracking-widest text-[10px]"
      >
        <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
        <span>{isRtl ? 'العودة للسلة' : 'Back to Cart'}</span>
      </button>

      <div className="grid lg:grid-cols-2 gap-20 items-start">
        {/* Left: Checkout Form */}
        <div className="space-y-12">
          <h1 className="text-5xl font-serif text-brand-ink">{isRtl ? 'بيانات الشحن' : 'Shipping Details'}</h1>
          
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/50 flex items-center gap-2">
                  <User className="w-3 h-3 text-brand-mint-deep" />
                  {isRtl ? 'الاسم بالكامل' : 'Full Name'}
                </label>
                <input 
                  required
                  type="text" 
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  className="w-full px-6 py-4 rounded-full border border-[#E1EAE7] focus:border-brand-ink focus:outline-none transition-all placeholder:text-slate-300 font-bold text-brand-ink"
                  placeholder="Youstina Ezzat"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/50 flex items-center gap-2">
                  <Phone className="w-3 h-3 text-brand-mint-deep" />
                  {isRtl ? 'رقم الهاتف' : 'Phone Number'}
                </label>
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-6 py-4 rounded-full border border-[#E1EAE7] focus:border-brand-ink focus:outline-none transition-all placeholder:text-slate-300 font-bold text-brand-ink"
                  placeholder="0123456789"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/50 flex items-center gap-2">
                <Mail className="w-3 h-3 text-brand-mint-deep" />
                {isRtl ? 'البريد الإلكتروني' : 'Email Address'}
              </label>
              <input 
                required
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-6 py-4 rounded-full border border-[#E1EAE7] focus:border-brand-ink focus:outline-none transition-all placeholder:text-slate-300 font-bold text-brand-ink"
                placeholder="name@example.com"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/50 flex items-center gap-2">
                  <MapPin className="w-3 h-3 text-brand-mint-deep" />
                  {isRtl ? 'المحافظة' : 'Governorate'}
                </label>
                <select 
                  required
                  value={formData.governorate}
                  onChange={(e) => setFormData({...formData, governorate: e.target.value})}
                  className="w-full px-6 py-4 rounded-full border border-[#E1EAE7] focus:border-brand-ink focus:outline-none transition-all font-bold text-brand-ink bg-white cursor-pointer"
                >
                  <option value="">Select Governorate</option>
                  {GOVERNORATES.map(g => (
                    <option key={g.nameEn} value={isRtl ? g.nameAr : g.nameEn}>
                      {isRtl ? g.nameAr : g.nameEn}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/50 flex items-center gap-2">
                   <MapPin className="w-3 h-3 text-brand-mint-deep" />
                   {isRtl ? 'المدينة / المنطقة' : 'City / District'}
                </label>
                <input 
                  required
                  type="text" 
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="w-full px-6 py-4 rounded-full border border-[#E1EAE7] focus:border-brand-ink focus:outline-none transition-all placeholder:text-slate-300 font-bold text-brand-ink"
                  placeholder="New Cairo"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/50 flex items-center gap-2">
                <MapPin className="w-3 h-3 text-brand-mint-deep" />
                {isRtl ? 'العنوان بالتفصيل' : 'Detailed Address'}
              </label>
              <textarea 
                required
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                rows={3}
                className="w-full px-8 py-5 rounded-[30px] border border-[#E1EAE7] focus:border-brand-ink focus:outline-none transition-all placeholder:text-slate-300 font-bold text-brand-ink resize-none"
                placeholder="Street name, building number, apartment..."
              />
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-ink text-white py-5 rounded-full font-bold text-xl flex items-center justify-center space-x-3 rtl:space-x-reverse transition-all shadow-xl active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                 <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{isRtl ? 'تأكيد الطلب' : 'Confirm Order'}</span>
                  <ShieldCheck className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Order Summary */}
        <div className="space-y-10 sticky top-32">
          <div className="bg-brand-sand/30 p-10 rounded-[40px] border border-[#E1EAE7] space-y-8 shadow-sm">
            <h2 className="text-2xl font-serif text-brand-ink">{isRtl ? 'ملخص الطلب' : 'Summary'}</h2>
            
            <div className="space-y-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
               {cart.map((item, idx) => (
                 <div key={idx} className="flex justify-between items-center text-sm">
                   <div className="flex items-center gap-4">
                     <div className="w-14 h-14 bg-white rounded-full overflow-hidden flex-shrink-0 p-2 border border-[#E1EAE7] shadow-sm">
                        <img src={item.product.image} alt="" className="w-full h-full object-cover rounded-full" />
                     </div>
                     <div>
                       <p className="font-serif font-bold text-brand-ink leading-tight">{isRtl ? item.product.nameAr : item.product.nameEn}</p>
                       <p className="text-[10px] font-bold uppercase tracking-widest text-brand-mint-deep mt-1">x{item.quantity} • {item.selectedColor}</p>
                     </div>
                   </div>
                   <span className="font-bold text-brand-ink">{item.product.price * item.quantity} EGP</span>
                 </div>
               ))}
            </div>

            <div className="space-y-4 pt-8 border-t border-[#E1EAE7] text-sm">
               <div className="flex justify-between text-slate-500 font-medium">
                 <span>{isRtl ? 'المجموع الفرعي' : 'Subtotal'}</span>
                 <span className="text-brand-ink">{subtotal} EGP</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-slate-500 font-medium">{isRtl ? 'الشحن' : 'Shipping'}</span>
                 <span className={`font-bold uppercase text-xs ${shipping === 0 ? 'text-brand-mint-deep' : 'text-brand-ink'}`}>
                    {shipping === 0 ? (isRtl ? 'مجاني' : 'FREE') : `${shipping} EGP`}
                 </span>
               </div>
               <div className="pt-6 border-t border-[#E1EAE7] flex justify-between items-center">
                 <span className="text-xl font-serif font-bold text-brand-ink">{isRtl ? 'الإجمالي' : 'Total'}</span>
                 <span className="text-3xl font-bold text-brand-ink">{subtotal + shipping} EGP</span>
               </div>
            </div>

            <div className="bg-brand-blue/10 p-6 rounded-[24px] flex items-start gap-3 border border-[#c1daef]">
               <ShieldCheck className="w-5 h-5 text-brand-mint-deep flex-shrink-0" />
               <p className="text-[10px] font-bold uppercase tracking-wider text-[#6495ED] leading-relaxed">
                  {isRtl ? 'طلبك آمن. نحن نستخدم طريقة دفع وتحقق يدوية لضمان سلامة بياناتك.' : 'Your order is secure. We use manual verification to ensure the highest safety for our customers.'}
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
