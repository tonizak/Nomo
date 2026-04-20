import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Phone, Mail, Instagram, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await addDoc(collection(db, 'contact_submissions'), {
        ...formData,
        timestamp: serverTimestamp()
      });
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      alert("Error sending message.");
      setStatus('idle');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-12 sm:px-12 lg:px-12 py-20">
      <div className="grid md:grid-cols-2 gap-24 items-center">
        <div className="space-y-10">
          <div className="space-y-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-mint-deep">{isRtl ? 'اتصل بنا' : 'Support & Inquiry'}</p>
            <h1 className="text-6xl font-serif text-brand-ink italic">{isRtl ? 'تواصل معنا' : 'Get in Touch'}</h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-md">We're here to help you find the relief you deserve. Reach out for bulk orders, medical support, or collaboration.</p>
          </div>
          
          <div className="space-y-8">
            <a href="tel:0123456789" className="flex items-center gap-6 group">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border border-[#E1EAE7] group-hover:bg-brand-ink group-hover:text-white transition-all shadow-sm">
                  <Phone className="w-6 h-6" />
               </div>
               <div>
                  <p className="text-[10px] font-bold text-brand-mint-deep uppercase tracking-widest leading-none mb-2">Call or WhatsApp</p>
                  <p className="text-2xl font-bold text-brand-ink">0123456789</p>
               </div>
            </a>
            <a href="mailto:hello@nomoband.com" className="flex items-center gap-6 group">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border border-[#E1EAE7] group-hover:bg-brand-ink group-hover:text-white transition-all shadow-sm">
                  <Mail className="w-6 h-6" />
               </div>
               <div>
                  <p className="text-[10px] font-bold text-brand-mint-deep uppercase tracking-widest leading-none mb-2">Email Us</p>
                  <p className="text-2xl font-bold text-brand-ink">hello@nomoband.com</p>
               </div>
            </a>
            <a href="https://instagram.com/nomoband" className="flex items-center gap-6 group">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border border-[#E1EAE7] group-hover:bg-brand-ink group-hover:text-white transition-all shadow-sm">
                  <Instagram className="w-6 h-6" />
               </div>
               <div>
                  <p className="text-[10px] font-bold text-brand-mint-deep uppercase tracking-widest leading-none mb-2">Follow Us</p>
                  <p className="text-2xl font-bold text-brand-ink">@nomoband</p>
               </div>
            </a>
          </div>
        </div>

        <div className="bg-brand-sand/30 p-12 rounded-[50px] border border-[#E1EAE7] shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-mint/20 rounded-full -mr-16 -mt-16"></div>
          {status === 'success' ? (
            <div className="text-center py-20 space-y-6">
              <CheckCircle className="w-20 h-20 text-brand-mint-deep mx-auto" />
              <h2 className="text-3xl font-serif text-brand-ink">Message Sent!</h2>
              <p className="text-slate-500 font-medium">Thank you for reaching out. Our clinical team will get back to you within 24 hours.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="text-brand-ink font-bold uppercase tracking-widest text-[10px] border-b-2 border-brand-mint-deep pb-1 hover:text-brand-mint-deep transition-all"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/50">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-6 py-4 rounded-full border border-white focus:border-brand-ink outline-none transition-all placeholder:text-slate-300 font-bold text-brand-ink shadow-sm"
                  placeholder="Your Name"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/50">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-6 py-4 rounded-full border border-white focus:border-brand-ink outline-none transition-all placeholder:text-slate-300 font-bold text-brand-ink shadow-sm"
                  placeholder="email@example.com"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/50">Inquiry Details</label>
                <textarea 
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-8 py-5 rounded-[30px] border border-white focus:border-brand-ink outline-none transition-all placeholder:text-slate-300 font-bold text-brand-ink resize-none shadow-sm"
                  placeholder="How can we help?"
                />
              </div>
              <button 
                disabled={status === 'submitting'}
                className="w-full bg-brand-ink text-white py-5 rounded-full font-bold text-xl flex items-center justify-center gap-3 hover:bg-brand-ink/90 transition-all shadow-xl active:scale-95 disabled:opacity-50 group"
              >
                {status === 'submitting' ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
