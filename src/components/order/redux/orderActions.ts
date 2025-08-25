export const orderActionTypes = {
  CREATE_ORDER: 'CREATE_ORDER',
  GET_ALL_ORDERS: 'GET_ALL_ORDERS',
  GET_ALL_ORDERS_SUCCESS: 'GET_ALL_ORDERS_SUCCESS',
  GET_ALL_ORDERS_FAILURE: 'GET_ALL_ORDERS_FAILURE',
};

export function createOrder(payload: any) {
  return {
    type: orderActionTypes.CREATE_ORDER,
    payload,
  };
}

export function getAllOrders(page: number, numOfItems: number) {
  return {
    type: orderActionTypes.GET_ALL_ORDERS,
    page,
    numOfItems,
  };
}
