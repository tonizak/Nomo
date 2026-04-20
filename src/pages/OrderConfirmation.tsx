import React from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Phone, MessageCircle, Copy, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const OrderConfirmation: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { state } = useLocation();
  const isRtl = i18n.language === 'ar';

  if (!state) return <div className="py-20 text-center">Order not found</div>;

  const { orderNumber, total } = state;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const whatsappMessage = encodeURIComponent(`Hi Nomō! I'd like to confirm my order: ${orderNumber}. Total: ${total} EGP.`);
  const whatsappUrl = `https://wa.me/20123456789?text=${whatsappMessage}`;

  return (
    <div className="max-w-4xl mx-auto px-12 sm:px-12 lg:px-12 py-20 text-center">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="space-y-10"
      >
        <div className="w-24 h-24 bg-brand-mint rounded-full flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle className="w-10 h-10 text-brand-mint-deep" />
        </div>
        
        <div className="space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-mint-deep">{isRtl ? 'تم استلام طلبك' : 'Order Received'}</p>
          <h1 className="text-5xl font-serif text-brand-ink">{isRtl ? 'شكراً لثقتك في نومو!' : 'Thank you for choosing Nomō.'}</h1>
          <p className="text-lg text-slate-500 font-bold uppercase tracking-widest text-xs">
            {isRtl ? `رقم الطلب: ${orderNumber}` : `Reference: ${orderNumber}`}
          </p>
        </div>

        <div className="bg-brand-sand/30 p-12 rounded-[40px] border border-[#E1EAE7] space-y-10 shadow-sm">
          <div className="space-y-2">
            <h2 className="text-2xl font-serif text-brand-ink">{isRtl ? 'كيفية تفعيل الطلب' : 'Activation Steps'}</h2>
            <p className="text-sm text-slate-400">Complete these two quick steps to finalize your shipment.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10 text-left rtl:text-right">
             <div className="space-y-6 bg-white p-10 rounded-[30px] border border-white shadow-md relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-mint/10 rounded-full -mr-8 -mt-8"></div>
                <div className="flex items-center gap-4 relative">
                  <div className="w-10 h-10 rounded-full bg-brand-ink text-white flex items-center justify-center font-bold text-sm">1</div>
                  <h3 className="font-serif font-bold text-lg text-brand-ink">Bank / Instapay</h3>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">Transfer the total amount to verify your order:</p>
                <div className="flex items-center justify-between bg-brand-sand/50 p-4 rounded-2xl border border-[#E1EAE7] group-hover:border-brand-ink transition-all">
                  <span className="font-mono font-bold text-brand-ink text-lg tracking-wider">0123456789</span>
                  <button onClick={() => copyToClipboard('0123456789')} className="p-3 bg-white text-brand-ink rounded-full shadow-sm hover:scale-110 active:scale-95 transition-all">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex justify-between items-center bg-brand-ink text-white p-4 rounded-2xl">
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Pay exactly</span>
                  <span className="text-lg font-bold">{total} EGP</span>
                </div>
             </div>

             <div className="space-y-6 bg-white p-10 rounded-[30px] border border-white shadow-md relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/20 rounded-full -mr-8 -mt-8"></div>
                <div className="flex items-center gap-4 relative">
                   <div className="w-10 h-10 rounded-full bg-brand-ink text-white flex items-center justify-center font-bold text-sm">2</div>
                   <h3 className="font-serif font-bold text-lg text-brand-ink">WhatsApp</h3>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">Send a screenshot of your transaction to receive your tracking link instantly.</p>
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-brand-ink text-white py-5 rounded-full font-bold flex items-center justify-center space-x-3 rtl:space-x-reverse hover:bg-brand-ink/90 transition-all shadow-xl active:scale-95 group"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Send Screenshot</span>
                </a>
                <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest mt-4">Verified by Nomō Support</p>
             </div>
          </div>
        </div>

        <div className="pt-10">
          <Link 
            to="/shop" 
            className="inline-flex items-center gap-3 text-brand-ink font-bold uppercase tracking-[0.2em] text-[10px] hover:text-brand-mint-deep transition-colors group"
          >
            {isRtl ? 'العودة للتسوق' : 'Return to Shop'}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2 rtl:group-hover:-translate-x-2" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderConfirmation;
