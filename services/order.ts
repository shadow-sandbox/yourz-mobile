import swell, { Order, ResultsResponse } from 'swell-js';

export const getOrders = async (): Promise<ResultsResponse<Order>> => {
  try {
    const orders = await swell.account.listOrders();
    return orders;
  } catch (error) {
    console.error('❌ Error orders', error);
    throw error;
  }
};

export const getOrder = async (id: string): Promise<Order> => {
  try {
    const order = await swell.account.getOrder(id);
    if (!order) {
      throw new Error(`Order with id ${id} not found`);
    }
    return order;
  } catch (error) {
    console.error('❌ Error order', error);
    throw error;
  }
};
