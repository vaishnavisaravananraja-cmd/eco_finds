export interface User {
  id: string;
  email: string;
  password: string;
  username: string;
  createdAt: Date;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  imageUrl?: string;
  sellerId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  productId: string;
  quantity: number;
  addedAt: Date;
}

export interface Purchase {
  id: string;
  productId: string;
  buyerId: string;
  sellerId: string;
  purchaseDate: Date;
  price: number;
}

export interface AppState {
  currentUser: User | null;
  products: Product[];
  cart: CartItem[];
  purchases: Purchase[];
}

export const CATEGORIES = [
  'Electronics',
  'Clothing',
  'Furniture',
  'Books',
  'Sports',
  'Home & Garden',
  'Toys',
  'Beauty',
  'Automotive',
  'Other'
] as const;

export type Category = typeof CATEGORIES[number];
