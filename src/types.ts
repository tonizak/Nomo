export type Product = {
  id: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  price: number;
  category: 'nausea' | 'migraine' | 'pregnancy' | 'kids';
  colors: string[];
  sizes?: string[];
  image: string;
  featuresEn: string[];
  featuresAr: string[];
  howItWorksEn: string;
  howItWorksAr: string;
  packSize: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize?: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    governorate: string;
    city: string;
    address: string;
    notes?: string;
  };
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped';
  timestamp: string;
};

export type BlogPost = {
  slug: string;
  titleEn: string;
  titleAr: string;
  excerptEn: string;
  excerptAr: string;
  contentEn: string;
  contentAr: string;
  image: string;
  date: string;
};
