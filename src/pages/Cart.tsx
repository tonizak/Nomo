import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, Truck } from 'lucide-react';
import { GOVERNORATES } from '../constants';

const Cart: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();
  const isRtl = i18n.language === 'ar';
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8">
        <h1 className="text-5xl font-serif text-brand-ink">{isRtl ? 'سلة التسوق فارغة' : 'Your cart is empty'}</h1>
        <p className="text-slate-500 max-w-md mx-auto">Looks like you haven't added any relief to your cart yet. Natural wellness is just a few clicks away.</p>
        <Link 
          to="/shop" 
          className="inline-block bg-brand-ink text-white px-10 py-4 rounded-full font-bold transition-all hover:bg-brand-ink/90 shadow-xl"
        >
          {isRtl ? 'تسوق الآن' : 'Start Shopping'}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-12 sm:px-12 lg:px-12 py-16">
      <h1 className="text-4xl font-serif mb-12 text-brand-ink">{isRtl ? 'سلة التسوق' : 'Shopping Cart'}</h1>
      
      <div className="grid lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item, index) => (
            <div key={`${item.product.id}-${index}`} className="flex flex-col sm:flex-row gap-8 p-8 bg-white rounded-[40px] border border-[#E1EAE7] shadow-sm hover:shadow-lg transition-all group">
              <div className="w-32 h-32 bg-brand-sand/50 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center p-4">
                <img 
                  src={item.product.image} 
                  alt={item.product.nameEn} 
                  className="w-full h-full object-cover rounded-full shadow-md transition-transform group-hover:scale-110"
                />
              </div>
              <div className="flex-grow space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif font-bold text-xl text-brand-ink">{isRtl ? item.product.nameAr : item.product.nameEn}</h3>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#98D8C8] mt-1">
                      {item.selectedColor} {item.selectedSize ? ` / ${item.selectedSize}` : ''}
                    </p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(index)}
                    className="text-slate-300 hover:text-red-400 p-2 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex justify-between items-center pt-6">
                  <div className="flex items-center bg-brand-sand/30 rounded-full p-1.5 border border-[#E1EAE7]">
                    <button 
                      onClick={() => updateQuantity(index, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all text-brand-ink"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-5 font-bold text-brand-ink">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all text-brand-ink"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-bold text-brand-ink">{item.product.price * item.quantity} EGP</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-brand-sand/30 p-10 rounded-[40px] border border-[#E1EAE7] h-fit space-y-8 sticky top-32">
          <h2 className="text-2xl font-serif text-brand-ink">{isRtl ? 'ملخص الطلب' : 'Order Summary'}</h2>
          
          <div className="space-y-4 text-sm font-medium">
            <div className="flex justify-between text-slate-500">
              <span>{isRtl ? 'المجموع الفرعي' : 'Subtotal'}</span>
              <span className="text-brand-ink">{subtotal} EGP</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-slate-500">
                <Truck className="w-4 h-4" />
                {isRtl ? 'التوصيل' : 'Shipping'}
              </span>
              <span className="text-[10px] uppercase font-bold text-brand-mint-deep tracking-wider">{isRtl ? 'يحسب عند الدفع' : 'Calculated at checkout'}</span>
            </div>
            
            <div className="pt-6 border-t border-[#E1EAE7] flex justify-between items-center">
              <span className="text-lg font-serif font-bold text-brand-ink">{isRtl ? 'الإجمالي' : 'Estimated Total'}</span>
              <div className="text-right">
                <span className="text-2xl font-bold text-brand-ink block">{subtotal} EGP</span>
                <p className="text-[10px] text-brand-ink/40 italic font-bold uppercase tracking-widest leading-none mt-1">* {isRtl ? 'باستثناء رسوم الشحن' : 'Excl. shipping'}</p>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-brand-ink text-white py-5 rounded-full font-bold flex items-center justify-center space-x-3 rtl:space-x-reverse hover:bg-brand-ink/90 transition-all shadow-xl active:scale-95 group"
          >
            <span>{isRtl ? 'الاستمرار للدفع' : 'Proceed to Checkout'}</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
