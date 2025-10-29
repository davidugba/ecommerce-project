import { Product } from '../types';

// Mock product data for the portfolio
export const mockProducts: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "High-quality wireless headphones with noise cancellation and premium sound quality.",
    category: "Electronics",
    rating: 4.8,
    stock: 15
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Advanced fitness tracking with heart rate monitoring and GPS capabilities.",
    category: "Electronics",
    rating: 4.6,
    stock: 23
  },
  {
    id: 3,
    name: "Minimalist Backpack",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    description: "Stylish and functional backpack perfect for daily use and travel.",
    category: "Fashion",
    rating: 4.5,
    stock: 8
  },
  {
    id: 4,
    name: "Organic Coffee Beans",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
    description: "Premium organic coffee beans sourced from sustainable farms.",
    category: "Food",
    rating: 4.9,
    stock: 50
  },
  {
    id: 5,
    name: "Smartphone Case",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400",
    description: "Durable and stylish protective case for your smartphone.",
    category: "Electronics",
    rating: 4.3,
    stock: 32
  },
  {
    id: 6,
    name: "Gaming Mechanical Keyboard",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400",
    description: "Professional mechanical keyboard with RGB backlighting for gaming.",
    category: "Electronics",
    rating: 4.7,
    stock: 12
  },
  {
    id: 7,
    name: "Yoga Mat",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1506629905962-eeff02e71e7a?w=400",
    description: "High-quality non-slip yoga mat for comfortable practice.",
    category: "Sports",
    rating: 4.4,
    stock: 18
  },
  {
    id: 8,
    name: "Desk Plant Set",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
    description: "Beautiful set of small plants perfect for your desk or workspace.",
    category: "Home",
    rating: 4.6,
    stock: 25
  }
];

export const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Food",
  "Sports",
  "Home"
];