import { shallow } from 'zustand/shallow';
import { createWithEqualityFn } from 'zustand/traditional';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  size: string;
}

interface AppStore {
  cart: {
    items: CartItem[];
  };

  addToCart: (item: CartItem) => void;
  removeItemFromCart: (itemId: number) => void;
}

const useAppStore = createWithEqualityFn<AppStore>(
  (set) => ({
    cart: {
      items: [],
    },

    addToCart: (item: CartItem) => {
      set((state) => ({
        cart: {
          items: [...state.cart.items, item],
        },
      }));
    },

    removeItemFromCart: (itemId: number) => {
      set((state) => ({
        cart: { items: state.cart.items.filter((item) => item.id !== itemId) },
      }));
    },
  }),
  shallow
);

export default useAppStore;
