import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "nav": {
        "shop": "Shop",
        "how_it_works": "How it Works",
        "about": "Our Story",
        "blog": "Blog",
        "contact": "Contact",
        "cart": "Cart"
      },
      "hero": {
        "title": "Natural Relief for Nausea & Migraines",
        "subtitle": "Drug-free, clinically proven acupressure wristbands infused with peppermint aromatherapy.",
        "cta": "Shop Now"
      },
      "shipping": {
        "banner": "FREE shipping on orders over 500 EGP",
        "cairo": "Inside Cairo: 50 EGP",
        "outside": "Outside Cairo: 100 EGP"
      },
      "checkout": {
        "order_summary": "Order Summary",
        "payment_instruction": "Please send the total amount via Instapay to 0123456789, then send the payment screenshot via WhatsApp to the same number to confirm your order.",
        "confirm_whatsapp": "Confirm via WhatsApp"
      }
    }
  },
  ar: {
    translation: {
      "nav": {
        "shop": "تسوق",
        "how_it_works": "كيف يعمل",
        "about": "قصتنا",
        "blog": "المدونة",
        "contact": "اتصل بنا",
        "cart": "السلة"
      },
      "hero": {
        "title": "إغاثة طبيعية للغثيان والصداع النصفي",
        "subtitle": "أربطة معصم خالية من الأدوية، مثبتة سريرياً، تعمل بالضغط الإبري ومشبعة بالعلاج العطري بالنعناع.",
        "cta": "تسوق الآن"
      },
      "shipping": {
        "banner": "توصيل مجاني للطلبات فوق 500 ج.م",
        "cairo": "داخل القاهرة: 50 ج.م",
        "outside": "خارج القاهرة: 100 ج.م"
      },
      "checkout": {
        "order_summary": "ملخص الطلب",
        "payment_instruction": "يرجى إرسال المبلغ الإجمالي عبر إنستاباي إلى 0123456789، ثم إرسال لقطة شاشة للدفع عبر واتساب إلى نفس الرقم لتأكيد طلبك.",
        "confirm_whatsapp": "تأكيد عبر واتساب"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
