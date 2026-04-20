import { Product, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    nameEn: 'Nomō Scented Motion Sickness Band',
    nameAr: 'رباط نومو المعطر لدوار الحركة',
    descriptionEn: 'Fast-acting peppermint aromatherapy meets P6 acupressure to stop nausea in seconds.',
    descriptionAr: 'علاج عطري بالنعناع سريع المفعول مع ضغط إبري P6 لوقف الغثيان في ثوانٍ.',
    price: 350,
    category: 'nausea',
    colors: ['Black', 'Purple', 'Pink', 'Blue', 'Nude'],
    image: 'https://picsum.photos/seed/nausea/400/400',
    featuresEn: ['Drug-Free', 'Doctor-Invented', 'Waterproof', 'Washable'],
    featuresAr: ['خالٍ من الأدوية', 'من ابتكار الأطباء', 'مقاوم للماء', 'قابل للغسل'],
    howItWorksEn: 'Studies show that the P6 acupressure point on your wrist sends a signal to your brain to stop nausea.',
    howItWorksAr: 'تظهر الدراسات أن نقطة الضغط الإبري P6 على معصمك ترسل إشارة إلى عقلك لوقف الغثيان.',
    packSize: '2 per pack'
  },
  {
    id: '2',
    nameEn: 'Nomō Morning Sickness / Pregnancy Band',
    nameAr: 'رباط نومو لغثيان الصباح / الحمل',
    descriptionEn: 'Gentle, natural relief for morning sickness during all stages of pregnancy.',
    descriptionAr: 'راحة طبيعية لطيفة لغثيان الصباح خلال جميع مراحل الحمل.',
    price: 350,
    category: 'pregnancy',
    colors: ['Nude'],
    image: 'https://picsum.photos/seed/pregnancy/400/400',
    featuresEn: ['Safe for Pregnancy', 'Natural Nausea Relief', 'Adjustable Fit'],
    featuresAr: ['آمن أثناء الحمل', 'راحة طبيعية من الغثيان', 'قياس قابل للتعديل'],
    howItWorksEn: 'Peppermint aromatherapy helps soothe the stomach while pressure stops the nausea signal.',
    howItWorksAr: 'يساعد العلاج العطري بالنعناع على تهدئة المعدة بينما يوقف الضغط إشارة الغثيان.',
    packSize: '2 per pack'
  },
  {
    id: '3',
    nameEn: 'Nomō Kids Motion Sickness Band',
    nameAr: 'رباط نومو لدوار الحركة للأطفال',
    descriptionEn: 'Sized specifically for petite wrists. Perfect for car rides and travel.',
    descriptionAr: 'مصمم خصيصاً للمعاصم الصغيرة. مثالي لرحلات السيارة والسفر.',
    price: 275,
    category: 'kids',
    colors: ['Nude'],
    sizes: ['Petite'],
    image: 'https://picsum.photos/seed/kids/400/400',
    featuresEn: ['Kids Formula', 'Non-Toxic', 'Cute Colors', 'One-Size Fits All Kids'],
    featuresAr: ['تركيبة للأطفال', 'غير سام', 'ألوان جذابة', 'مقاس واحد يناسب الجميع'],
    howItWorksEn: 'The same clinical technology adjusted for kid-sized comfort.',
    howItWorksAr: 'نفس التكنولوجيا السريرية معدلة لتناسب راحة الأطفال.',
    packSize: '2 per pack'
  },
  {
    id: '4',
    nameEn: 'Nomō Migraine Relief Band',
    nameAr: 'رباط نومو لتخفيف الصداع النصفي',
    descriptionEn: 'Pressure points targeted to relieve tension and reduce migraine severity.',
    descriptionAr: 'نقاط ضغط مستهدفة لتخفيف التوتر وتقليل حدة الصداع النصفي.',
    price: 400,
    category: 'migraine',
    colors: ['Grey'],
    image: 'https://picsum.photos/seed/migraine/400/400',
    featuresEn: ['Drug-Free Tension Relief', 'Helps with Light Sensitivity', 'Wear it Anywhere'],
    featuresAr: ['تخفيف التوتر بدون أدوية', 'يساعد في حساسية الضوء', 'ارتديه في أي مكان'],
    howItWorksEn: 'Targeted pressure on specific meridians helps regulate nervous system response to pain.',
    howItWorksAr: 'يساعد الضغط المستهدف على خطوط طول محددة في تنظيم استجابة الجهاز العصبي للألم.',
    packSize: '1 per pack'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'morning-sickness-pregnancy-guide',
    titleEn: 'Morning Sickness During Pregnancy: A Natural Guide to Relief',
    titleAr: 'غثيان الصباح أثناء الحمل: دليل طبيعي للتخلص منه',
    excerptEn: 'Learn how to manage pregnancy nausea without medication using natural methods.',
    excerptAr: 'تعرفي على كيفية التعامل مع غثيان الحمل بدون أدوية باستخدام طرق طبيعية.',
    contentEn: '...',
    contentAr: '...',
    image: 'https://picsum.photos/seed/blog1/800/400',
    date: '2024-03-20'
  },
  {
    slug: 'prevent-motion-sickness-car-trips',
    titleEn: 'How to Prevent Motion Sickness on Long Car Trips',
    titleAr: 'كيفية منع دوار الحركة في رحلات السيارة الطويلة',
    excerptEn: 'Tips and tricks for a smooth journey for the whole family.',
    excerptAr: 'نصائح وحيل لرحلة هادئة لجميع أفراد الأسرة.',
    contentEn: '...',
    contentAr: '...',
    image: 'https://picsum.photos/seed/blog2/800/400',
    date: '2024-03-18'
  },
  {
    slug: 'understanding-migraine-triggers',
    titleEn: 'Understanding Migraine Triggers and Natural Remedies',
    titleAr: 'فهم مسببات الصداع النصفي والعلاجات الطبيعية',
    excerptEn: 'Identify what causes your headaches and how to stop them naturally.',
    excerptAr: 'تعرف على مسببات الصداع لديك وكيفية إيقافها طبيعياً.',
    contentEn: '...',
    contentAr: '...',
    image: 'https://picsum.photos/seed/blog3/800/400',
    date: '2024-03-15'
  },
  {
    slug: 'managing-nausea-chemotherapy',
    titleEn: 'Managing Nausea During Chemotherapy: Natural Options',
    titleAr: 'التعامل مع الغثيان أثناء العلاج الكيماوي: خيارات طبيعية',
    excerptEn: 'Complementary natural options to support you during treatment.',
    excerptAr: 'خيارات طبيعية تكميلية لدعمك أثناء العلاج.',
    contentEn: '...',
    contentAr: '...',
    image: 'https://picsum.photos/seed/blog4/800/400',
    date: '2024-03-12'
  },
  {
    slug: 'science-of-acupressure-peppermint',
    titleEn: 'The Science of P6 Acupressure and Peppermint Aromatherapy',
    titleAr: 'علم الضغط الإبري P6 والعلاج العطري بالنعناع',
    excerptEn: 'The biological mechanism behind Nomō bands.',
    excerptAr: 'الآلية البيولوجية وراء رباط معصم نومو.',
    contentEn: '...',
    contentAr: '...',
    image: 'https://picsum.photos/seed/blog5/800/400',
    date: '2024-03-10'
  }
];

export const GOVERNORATES = [
  { nameEn: 'Cairo', nameAr: 'القاهرة', shipping: 50 },
  { nameEn: 'Giza', nameAr: 'الجيزة', shipping: 50 },
  { nameEn: 'Alexandria', nameAr: 'الإسكندرية', shipping: 100 },
  { nameEn: 'Port Said', nameAr: 'بورسعيد', shipping: 100 },
  { nameEn: 'Suez', nameAr: 'السويس', shipping: 100 },
  { nameEn: 'Dakahlia', nameAr: 'الدقهلية', shipping: 100 },
  { nameEn: 'Damietta', nameAr: 'دمياط', shipping: 100 },
  { nameEn: 'Sharkia', nameAr: 'الشرقية', shipping: 100 },
  { nameEn: 'Kaliobia', nameAr: 'القليوبية', shipping: 100 },
  { nameEn: 'Kafr el-Sheikh', nameAr: 'كفر الشيخ', shipping: 100 },
  { nameEn: 'Gharbia', nameAr: 'الغربية', shipping: 100 },
  { nameEn: 'Monufia', nameAr: 'المنوفية', shipping: 100 },
  { nameEn: 'Beheira', nameAr: 'البحيرة', shipping: 100 },
  { nameEn: 'Ismailia', nameAr: 'الإسماعيلية', shipping: 100 },
  { nameEn: 'Giza', nameAr: 'الجيزة', shipping: 50 },
  { nameEn: 'Beni Suef', nameAr: 'بنى سويف', shipping: 100 },
  { nameEn: 'Fayoum', nameAr: 'الفيوم', shipping: 100 },
  { nameEn: 'Minya', nameAr: 'المنيا', shipping: 100 },
  { nameEn: 'Asyut', nameAr: 'أسيوط', shipping: 100 },
  { nameEn: 'Sohag', nameAr: 'سوهاج', shipping: 100 },
  { nameEn: 'Qena', nameAr: 'قنا', shipping: 100 },
  { nameEn: 'Aswan', nameAr: 'أسوان', shipping: 100 },
  { nameEn: 'Luxor', nameAr: 'الأقصر', shipping: 100 },
  { nameEn: 'Red Sea', nameAr: 'البحر الأحمر', shipping: 100 },
  { nameEn: 'New Valley', nameAr: 'الوادى الجديد', shipping: 100 },
  { nameEn: 'Matrouh', nameAr: 'مطروح', shipping: 100 },
  { nameEn: 'North Sinai', nameAr: 'شمال سيناء', shipping: 100 },
  { nameEn: 'South Sinai', nameAr: 'جنوب سيناء', shipping: 100 }
];
