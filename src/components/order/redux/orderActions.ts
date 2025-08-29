export const orderActionTypes = {
  CREATE_ORDER: 'CREATE_ORDER',
  GET_ALL_ORDERS: 'GET_ALL_ORDERS',
  GET_ALL_ORDERS_SUCCESS: 'GET_ALL_ORDERS_SUCCESS',
  GET_ALL_ORDERS_FAILURE: 'GET_ALL_ORDERS_FAILURE',
  DELETE_ORDER: 'DELETE_ORDER',
  UPDATE_ORDER: 'UPDATE_ORDER',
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

export function deleteOrder(id: string) {
  return {
    type: orderActionTypes.DELETE_ORDER,
    id,
  };
}

export function updateOrder(id: string, payload: any) {
  return {
    type: orderActionTypes.CREATE_ORDER,
    id,
    payload,
  };
}
