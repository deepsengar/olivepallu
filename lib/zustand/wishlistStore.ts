import { create } from 'zustand';

interface WishlistItem {
  productId: string;
  name: string;
  image: string;
}

interface WishlistState {
  items: WishlistItem[];
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (productId: string) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()((set) => ({
  items: [],
  addToWishlist: (item) => set((state) => {
    if (state.items.find(i => i.productId === item.productId)) return state;
    return { items: [...state.items, item] };
  }),
  removeFromWishlist: (productId) => set((state) => ({
    items: state.items.filter(i => i.productId !== productId),
  })),
  clearWishlist: () => set({ items: [] }),
}));
