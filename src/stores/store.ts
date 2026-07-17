import { create } from "zustand";

export type Product = {
  id: string | number;
  title: string;
  price: number;
  image: string;
  category: string;
};

// 1. Create a specific type for Cart Items that includes quantity
export type CartItem = Product & {
  quantity: number;
  productId?: string;
  cartItemId?: string;
};

type Store = {
  cart: CartItem[]; // Change from Product[] to CartItem[]
  wishlist: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string | number) => void; 
  updateQuantity: (id: string | number, quantity: number) => void;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (id: string | number) => void;
};

export const useStore = create<Store>((set) => ({
  cart: [],
  wishlist: [],

  // 2. Updated addToCart logic
  addToCart: (product) =>
    set((state) => {
      const exists = state.cart.find((p) => p.id === product.id);
      
      if (exists) {
        // If product already in cart, increment quantity
        return {
          cart: state.cart.map((p) =>
            p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
          ),
        };
      }
      
      // If product is new to cart, add with quantity 1
      return { cart: [...state.cart, { ...product, quantity: 1 }] };
    }),

  // 3. New function to update quantity from the dropdown/selector
  updateQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(1, quantity) } : p
      ),
    })),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  addToWishlist: (product) =>
    set((state) => {
      const exists = state.wishlist.find((p) => p.id === product.id);
      if (exists) return state;
      return { wishlist: [...state.wishlist, product] };
    }),

  removeFromWishlist: (id) =>
    set((state) => ({
      wishlist: state.wishlist.filter((item) => item.id !== id),
    })),
}));