
export type ProductCategory = 'Plants' | 'Seeds' | 'Fertilizer' | 'Accessories';

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  scientificName?: string;
  price: number;
  image: string;
  description: string;
  category: ProductCategory;
  tags: string[]; // For recommendation logic
}

export interface Order {
  id: string;
  date: string;
  items: { productId: string; quantity: number; price: number }[];
  total: number;
  status: 'Delivered' | 'Shipped' | 'Processing';
}

export interface User {
  id: string;
  name: string;
  email: string;
  membership: 'None' | 'Bronze' | 'Silver' | 'Gold';
  wishlist: string[]; // Array of product IDs
  orders: Order[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export enum MembershipType {
  BASIC = 5,
  PRO = 15,
  ELITE = 30
}

export interface Recommendation {
  productId: string;
  reason: string;
}
