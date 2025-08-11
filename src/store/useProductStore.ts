import { create } from 'zustand';

export const useProductStore = create((set) => ({
  products: 0,
  // increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ products: 0 }),
  // updateBears: (newBears) => set({ bears: newBears }),
}));
