import { Platform } from 'react-native';

export enum StorageEnum {
  Auth = 'auth-store',
  Montage = 'montage-store',
  Template = 'template-store',
}

export const deleteCookie = (name: string) => {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

export const System = {
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
  isWeb: Platform.OS === 'web',
};

/**
 * Convert cm to px
 * @param {integer} value
 * @param {integer} dpi
 * @returns
 */
export function cmToPx(value: number, dpi: number = 150) {
  if (value == null) {
    return value;
  }
  const defaultValueInch = 0.39370079; // default value on Inch
  //round to the nearest integer
  return Math.ceil(value * defaultValueInch * dpi);
}
