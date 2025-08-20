export const orderActionTypes = {
  CREATE_ORDER: 'CREATE_ORDER',
};

export function createOrder(payload: any) {
  return {
    type: orderActionTypes.CREATE_ORDER,
    payload,
  };
}
