import { create, StateCreator } from "zustand";
import { IOverlayItem } from "../types/montage.type";

export interface OverlaysState {
  overlays: IOverlayItem[];
  addOverlays: (overlays: IOverlayItem[]) => void;
}
const createOverlayStore: StateCreator<OverlaysState, [], [], OverlaysState> = (set) => ({
  overlays: [{
    imageUrl: '/maskcoeur.png',
    name: 'maskcoeur',
  }, {
    imageUrl: '/mask-cat.png',
    name: 'kat',
  }, {
    imageUrl: '/mask-circle.png',
    name: 'circle',
  },
  ],
  addOverlays: (overlays: IOverlayItem[]) => set({ overlays }),
})

export const useOverlayStore = create<OverlaysState>()(createOverlayStore);
