import { StorageEnum } from '@/utils/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StateCreator, create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type IMontageEdit = {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  color?: string;
  background?: string;
};

export type IProductOverlay = {
  type: 'image' | 'text';
  edit: IMontageEdit;
  imageUrl?: string;
  text?: string;
};

export type IMontage = {
  id: string;
  name: string;
  imageUrl: string;
  idSwellProduct?: string;
  idVariant?: string;
  idTemplate?: string;
  edit?: IMontageEdit;
  overlays?: IProductOverlay[];
  quantity?: number;
  preview?: string;
  previewImageUrl?: string;
  currentImageUrl?: string;
  version?: string;
  template?: template;
};

export type template = {
  name: string;
  layers: any[];
  objectId: string;
  size: {
    w: number;
    h: number;
  };
  dpi: number;
  backgroundColor: string;
  isDynamic: boolean;
};

export interface MontageState {
  montages: IMontage[];
  selectedMontageIndex: number;
  montage: IMontage | null;
  variantProducts: any[];
  swellAttributes: {
    size: any[];
    material: any[];
  };
  montageLoading: boolean;
  editMontageLoading: boolean;
  previewFile: string;
  selectedMontage: () => IMontage;
  addMontages: (montages: IMontage[]) => void;
  selectMontage: (montage: IMontage | null) => void;
  updateMontage: (montage: IMontage) => void;
  deleteMontage: (montage: IMontage) => void;
  cleanMontages: () => void;
  addVariantsProducts: (variantProducts: any[], attributes: any) => void;
  setMontageLoading: (loading: boolean) => void;
  setPreviewFile: (previewFile: string) => void;
}

const createMontageStore: StateCreator<MontageState, [], [], MontageState> = (set, get) => ({
  montages: [],
  selectedMontageIndex: 0,
  montage: null,
  variantProducts: [],
  swellAttributes: {
    size: [],
    material: [],
  },
  selectedMontage: () => get().montages[get().selectedMontageIndex],
  addMontages: (newMontages: IMontage[]) =>
    set((state) => {
      const montages = [
        ...state.montages,
        ...newMontages.map((p: IMontage) => ({
          edit: { x: 0, y: 0, scale: 1, rotation: 0 },
          ...p,
        })),
      ];

      return {
        montages,
        selectedMontageIndex: montages.length - 1,
      };
    }),
  montageLoading: false,
  editMontageLoading: false,
  previewFile: '',
  selectMontage: (montage: IMontage | null) =>
    set((state) => ({
      selectedMontageIndex: montage ? state.montages.findIndex((m: IMontage) => m.id === montage.id) : 0,
    })),
  updateMontage: (updatedMontage: IMontage) =>
    set((state) => ({ montages: state.montages.map((montage) => (montage.id === updatedMontage.id ? updatedMontage : montage)) })),
  deleteMontage: (montage: IMontage) =>
    set((state) => {
      const montages = state.montages.filter((p) => p.id !== montage.id);
      return {
        montages,
        selectedMontageIndex: state.selectedMontageIndex < montages.length ? state.selectedMontageIndex : montages.length - 1,
      };
    }),
  cleanMontages: () => set(() => ({ montages: [], selectedMontageIndex: 0 })),
  addVariantsProducts: (variantProducts: any[], attributes: any) =>
    set(() => {
      const variantProductsMapped = variantProducts.map((p: any) => ({
        attributes: p.attributes,
        id: p.id,
        name: p.name,
        price: p.price,
        currency: p.currency,
        size: {
          h: (p.attributes.height ?? attributes.height) * 40,
          w: (p.attributes.width ?? attributes.width) * 40,
        },
      }));

      return {
        variantProducts: variantProductsMapped,
        swellAttributes: {
          size: attributes.size,
          material: attributes.material,
        },
      };
    }),
  setMontageLoading: (loading: boolean) => set(() => ({ montageLoading: loading })),
  setPreviewFile: (previewFile: string) => set(() => ({ previewFile })),
});

export const useMontageStore = create<MontageState>()(
  persist(
    (...a) => ({
      ...createMontageStore(...a),
    }),
    {
      name: StorageEnum.Montage,
      partialize: (state) =>
        Object.fromEntries(Object.entries(state).filter(([key]) => !['montageLoading', 'editMontageLoading', 'previewFile'].includes(key))),
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
