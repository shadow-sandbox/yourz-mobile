import {
  GCP_PATHNAME,
  GCS_USERS_BUCKET_NAME,
  MONTAGES_PER_PAGE,
  PRODUCT_BACKGROUNDS_URL,
  PRODUCT_OVERLAYS_URL,
  PRODUCT_VARIANTS_URL,
} from '@/constants/Constant';
import axios from 'axios';
import Parse from 'parse';
import swell from 'swell-js';
const Overlay = Parse.Object.extend('Overlay');

export const getProducts = async ({ page = 1, sort = '', filters = {}, limit = MONTAGES_PER_PAGE }) => {
  try {
    const products = await swell.products.list({
      page,
      limit,
      sort,
      $filters: filters,
      expand: ['variants', 'categories'],
    });
    return products;
  } catch (error) {
    console.log('Error: ', error);
  }
};

export const getProductBySlugOrId = async (slugOrId: string) => {
  try {
    const product = await swell.products.get(slugOrId);
    return product;
  } catch (error) {
    console.log('Error: ', error);
  }
};

export const getAllVariants = async () => {
  return await axios.get(PRODUCT_VARIANTS_URL);
};

export const getAllBackgrounds = async () => {
  return await axios.get(PRODUCT_BACKGROUNDS_URL);
};

export const getAllOverlays = async () => {
  return await axios.get(PRODUCT_OVERLAYS_URL);
};

export const getOverlays = async () => {
  const overlays = await new Parse.Query(Overlay).notEqualTo('deleted', true).descending('updatedAt').find();
  return overlays.map((o) => {
    const overlay = o.toJSON();
    return {
      imageUrl: GCP_PATHNAME + GCS_USERS_BUCKET_NAME + '/overlays/' + overlay.image,
      name: overlay.name,
    };
  });
};
