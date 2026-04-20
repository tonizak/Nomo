import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ShieldCheck, HeartPulse, Zap } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-serif text-brand-text">
          {isRtl ? 'ثورة في الوعي بالصحة' : 'The Science of Nomō'}
        </h1>
        <p className="text-xl text-brand-text/60 italic">
          "A dual-action approach to nausea relief that works in seconds."
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
         <img 
          src="https://picsum.photos/seed/p6/600/600" 
          alt="Acupressure Point P6" 
          className="rounded-[3rem] shadow-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-brand-mint text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
            <div>
              <h3 className="text-xl font-bold mb-2">P6 Acupressure</h3>
              <p className="text-brand-text/70">By applying consistent pressure to the P6 meridian on the wrist, Nomō sends a signal to the brain, effectively "short-circuiting" the nausea response before it starts.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-brand-mint text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
            <div>
              <h3 className="text-xl font-bold mb-2">Peppermint Aromatherapy</h3>
              <p className="text-brand-text/70">The bands are infused with medical-grade peppermint essential oil. Inhaling the cooling scent helps relax stomach muscles and provides immediate psychological relief.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-12 rounded-[3rem] border border-brand-mint-light space-y-8">
        <h2 className="text-3xl font-serif text-center">Clinically Proven Results</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <p className="text-5xl font-bold text-brand-mint">80%</p>
            <p className="text-sm font-medium">Reduction in Nausea</p>
          </div>
          <div className="space-y-2">
            <p className="text-5xl font-bold text-brand-mint">30s</p>
            <p className="text-sm font-medium">Time to Relief</p>
          </div>
          <div className="space-y-2">
            <p className="text-5xl font-bold text-brand-mint">0</p>
            <p className="text-sm font-medium">Side Effects</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
