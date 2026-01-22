import { create, StateCreator } from 'zustand';

type IAppStore = {
  count: number;
  increase: () => void;
  decrease: () => void;
  reset: () => void;
};

export const createAppStore: StateCreator<IAppStore, [], [], IAppStore> = (set) => ({
  count: 0,
  increase: () => set((state) => ({ count: state.count + 1 })),
  decrease: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
});

export const useAppStore = create<IAppStore>(createAppStore);
