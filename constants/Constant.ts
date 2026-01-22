export const FORCE_PROD = false;
export const GCP_PATHNAME = 'https://storage.googleapis.com/';
export const APP_TITLE = 'SILHOUETTE';
export const PRODUCT_BASE_ID = process.env.EXPO_PUBLIC_PRODUCT_BASE_ID;
export const MONTAGES_PER_PAGE = 25;
export const OVERLAY_HEIGHT_DEFAULT = 200;
export const CANVAS_HEIGHT = 1300;
export const RATIO = 4 / 5;
export const CANVAS_WIDTH = CANVAS_HEIGHT * RATIO;
export const SERVER_URL = process.env.EXPO_PUBLIC_SERVER_URL;
export const PARSE_SERVER_URL = process.env.EXPO_PUBLIC_SERVER_URL + '/parse';
export const UPLOAD_IMAGES_URL = process.env.EXPO_PUBLIC_SERVER_URL + '/uploadImage';
export const UPLOAD_CLIENT_IMAGES_URL = process.env.EXPO_PUBLIC_SERVER_URL + '/api/uploadImage';
export const UPLOAD_PROFILE_IMAGE_URL = process.env.EXPO_PUBLIC_SERVER_URL + '/api/uploadProfileImage';
export const PRODUCT_VARIANTS_URL = process.env.EXPO_PUBLIC_SERVER_URL + '/api/product/' + process.env.EXPO_PUBLIC_PRODUCT_BASE_ID;
export const PRODUCT_BACKGROUNDS_URL = process.env.EXPO_PUBLIC_SERVER_URL + '/api/backgrounds';
export const PRODUCT_OVERLAYS_URL = process.env.EXPO_PUBLIC_SERVER_URL + '/api/overlays';
export const DEFAULT_TEMPLATE_ID = process.env.EXPO_PUBLIC_DEFAULT_TEMPLATE_ID;
export const FACEBOOK_APP_ID = process.env.EXPO_PUBLIC_FACEBOOK_APP_ID;
export const LAYOUT_CONTENT_PADDING = 24;
export const APP_STORE_KEY = 'AppStore';
export const API_SERVER_URL = process.env.EXPO_PUBLIC_SERVER_URL + '/api';
export const CLOUD_IMAGE_URL = process.env.EXPO_PUBLIC_IMAGE_SERVER_URL
  ? process.env.EXPO_PUBLIC_IMAGE_SERVER_URL
  : API_SERVER_URL + '/getMontageImage';
export const IMAGEKIT_URL_ENDPOINT = process.env.EXPO_PUBLIC_IMAGEKIT_URL_ENDPOINT;
export const STRIPE_PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY;
export const GOOGLE_MERCHANT_ID = process.env.EXPO_PUBLIC_GOOGLE_MERCHANT_ID;
export const GCS_USERS_BUCKET_NAME = process.env.EXPO_PUBLIC_GCS_USERS_BUCKET_NAME;

export const DEFAULT_PRODUCT = {
  id: 'qn2yzuZaQAaIvR6rMnDD',
  name: 'medium-shot-contemplative-man-seaside.jpg',
  imageUrl: 'https://cdn.filestackcontent.com/qn2yzuZaQAaIvR6rMnDD',
  idVariant: '661d4cc2c259fb0012c050a2',
  edit: {
    x: 0,
    y: 0,
    scale: 1,
    rotation: 0,
  },
};
