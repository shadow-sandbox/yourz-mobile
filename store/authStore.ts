import { StorageEnum } from '@/utils/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StateCreator, create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';

type IAuthState = {
  account: any;
  isAuthenticated: boolean;
};

export interface IAuthStore {
  auth: IAuthState;
  login: (accountData: any) => void;
  logout: () => void;
  updateImage: (imageId: string) => void;
}

const initialState: IAuthState = {
  account: null,
  isAuthenticated: false,
};

const createAuthStore: StateCreator<IAuthStore, [], [], IAuthStore> = (set) => ({
  auth: initialState,
  login: async (accountData: any) => {
    set({
      auth: {
        account: accountData,
        isAuthenticated: true,
      },
    });
  },
  logout: async () => {
    set({
      auth: {
        account: null,
        isAuthenticated: false,
      },
    });
  },
  updateImage: async (imageId: string) => {
    set((state) => ({
      auth: {
        ...state.auth,
        account: {
          ...state.auth.account,
          imageId,
        },
      },
    }));
  },
});

export const useAuthStore = create<IAuthStore>()(
  devtools(
    persist(createAuthStore, {
      name: StorageEnum.Auth,
      storage: createJSONStorage(() => AsyncStorage),
    })
  )
);
