import { StorageEnum } from '@/utils/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StateCreator, create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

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

export interface TemplateState {
  templates: template[];
  addTemplates: (templates: template[]) => void;
}

const createTemplateStore: StateCreator<TemplateState, [], [], TemplateState> = (set) => ({
  templates: [],
  addTemplates: (newTemplate: template[]) => set(() => ({ templates: newTemplate })),
});

export const useTemplateStore = create<TemplateState>()(
  persist(
    (...a) => ({
      ...createTemplateStore(...a),
    }),
    {
      name: StorageEnum.Template,
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
