import { System } from '@/utils/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import swell from 'swell-js';

export const SWELL_PUBLIC_KEY = process.env.EXPO_PUBLIC_SWELL_PUBLIC_KEY!;
export const SWELL_STORE_ID = process.env.EXPO_PUBLIC_SWELL_STORE_ID!;

const initSwell = async () => {
  if (System.isAndroid || System.isIOS) {
    const options = {
      useCamelCase: false,
      session: (await AsyncStorage.getItem('swell-session')) ?? undefined,
    };
    try {
      await swell.init(SWELL_STORE_ID, SWELL_PUBLIC_KEY, options);
    } catch (error) {
      console.log('❌ Error: ', error);
    }
  }
  if (System.isWeb) {
    await swell.init(SWELL_STORE_ID, SWELL_PUBLIC_KEY);
  }
};

initSwell();

export default swell;
