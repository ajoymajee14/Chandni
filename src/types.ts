export interface Category {
  id: string;
  name: string;
  hindiName?: string;
  iconName: string;
  description: string;
  image: string;
  badge?: string;
  popularItems: string[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  description: string;
  highlights: string[];
  fabric: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  pricePlaceholder: string;
  image: string;
  badge?: string;
  isPopular?: boolean;
  isNewArrival?: boolean;
  isFestive?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  area: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface StoreHighlight {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
