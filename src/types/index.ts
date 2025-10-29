// Product interface
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating: number;
  stock: number;
}

// Cart item interface
export interface CartItem extends Product {
  quantity: number;
}

// User interface
export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

// Order interface
export interface Order {
  id: number;
  userId: number;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}