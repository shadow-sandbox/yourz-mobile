import { Cart } from 'swell-js';

export type ICartItemOption = {
  id: string;
  name: string;
  value: string;
  values?: any[];
  price: number;
};

export type ICartProduct = {
  id: string;
  slug: string;
  name: string;
  description: any;
  images: any[];
  attributes: any;
  options: ICartItemOption[];
  price: number;
  sale: boolean;
  sale_price: number;
  categories: any[];
};

export type ICartItem = {
  id: string;
  product_id: string;
  variant_id: string;
  quantity: number;
  price: number;
  price_total: number;
  product: ICartProduct;
  bundle_items: any[];
  options: any[];
  key: string; // Not from swell
  desc: string; // Not from swell
  variant: any;
  discount_each: number;
};

export interface ICart extends Cart {
  items: ICartItem[];
  item_quantity: number;
  billing: any;
  shipping: any;
  sub_total: number;
  grand_total: number;
  shipment_rating: any;
  currency?: string;
  discount_total?: number;
}

export type ICoupon = {
  name: string;
  id: string;
  description: string | null;
};

export type ICartCoupon = {
  coupon: ICoupon;
  coupon_code: string;
  coupon_id: string;
};
