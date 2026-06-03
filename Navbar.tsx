export interface Product {
  id: string;
  name: string;
  category: 'dresses' | 'hijabs' | 'sets' | 'new' | 'best';
  price: number; // in DZD (د.ج)
  originalPrice?: number; // for discount display
  image: string;
  images: string[]; // secondary view carousel images
  description: string;
  details: string[]; // fabric type, length, fit, style guidance
  sizes: string[]; // S, M, L, XL, Standard, etc.
  colors: { name: string; hex: string }[];
  rating: number;
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  city: string; // e.g. سيدي بلعباس
}

export interface AlgerianWilaya {
  code: string;
  name: string;
  shippingFee: number;
}
