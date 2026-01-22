import { IBackgroundItem } from '@/types/montage.type';
import { create, StateCreator } from 'zustand';

export interface BackgroundState {
  backgrounds: IBackgroundItem[];
  addBackgrounds: (backgrounds: IBackgroundItem[]) => void;
}

const createBackgroundStore: StateCreator<BackgroundState, [], [], BackgroundState> = (set) => ({
  backgrounds: [],
  addBackgrounds: (backgrounds: IBackgroundItem[]) => set({ backgrounds }),
});

export const useBackgroundStore = create<BackgroundState>()(createBackgroundStore);
