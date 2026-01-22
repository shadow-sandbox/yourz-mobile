import axios from 'axios';

export const API_SERVER_URL = process.env.EXPO_PUBLIC_SERVER_URL + '/api';

const instance = axios.create();

const multiPartConfig = {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
};

export const requests = {
  get: async (url: string, config?: any) => await instance.get(url, config),
  post: async (url: string, body?: any, config?: any) => await instance.post(url, body, config),
  put: async (url: string, body?: any, config?: any) => await instance.put(url, body, config),
  delete: async (url: string, data?: any) => await instance.delete(url, data),
};

export const MONTAGE_API = {
  getMontagesByUser: async (userId: string, appId?: string) => {
    const response = await requests.get(`${API_SERVER_URL}/getMontagesByUser`, { params: { userId, appId } });
    return response.data;
  },
  createMontage: async (montage: any, template: any) => {
    const response = await requests.post(`${API_SERVER_URL}/createMontage`, { montage, template });
    return response.data;
  },
  createMontages: async (montages: any, templates: any, variants: any, sessionToken: string) => {
    const response = await requests.post(
      `${API_SERVER_URL}/createMontages`,
      { montages, templates, variants },
      { headers: { 'X-Parse-Session-Token': sessionToken } }
    );
    return response.data;
  },
};

export const USER_API = {
  updateAccount: async (params: any) => {
    const response = await requests.post(`${API_SERVER_URL}/updateAccount`, params);
    return response.data;
  },
  resetPassword: async (email: string) => {
    const response = await requests.post(`${API_SERVER_URL}/resetPassword`, { email });
    return response.data;
  },
  uploadProfileImage: async (data: any) => {
    const response = await requests.post(`${API_SERVER_URL}/uploadProfileImage`, data, multiPartConfig);
    return response;
  },
  deleteMontage: async (id: string) => {
    const response = await requests.post(`${API_SERVER_URL}/deleteMontage`, { id });
    return response.data;
  },
  // @TODO use one endpoint for CRUD montage
  updateMontage: async (product: any) => {
    const response = await requests.put(`${API_SERVER_URL}/montage`, { product });
    return response.data;
  },
  linkWithGoogle: async (email: string, authData: any) => {
    const response = await requests.post(`${API_SERVER_URL}/linkWithGoogle`, { email, authData });
    return response.data;
  },
};

export const SWELL_API = {
  loginSwellByToken: async (email: string, password_token: string) => {
    const response = await requests.post(`${API_SERVER_URL}/loginSwellByToken`, { email, password_token });
    return response.data;
  },
};
