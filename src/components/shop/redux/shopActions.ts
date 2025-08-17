export const shopActionTypes = {
    GET_SHOP_DATA: 'GET_SHOP_DATA',
    GET_SHOP_DATA_SUCCESS: 'GET_SHOP_DATA_SUCCESS',
    GET_SHOP_DATA_FAIL: 'GET_SHOP_DATA_FAIL',
    ADD_SHOP: 'ADD_SHOP',
    DELETE_SHOP: 'DELETE_SHOP',
    SET_IS_SHOP_ADDING: 'SET_IS_SHOP_ADDING',
    SET_IS_SHOP_DELETING: 'SET_IS_SHOP_DELETING',
    UPDATE_SHOP: 'UPDATE_SHOP',
  };
  
  export interface AddShop {
    shopId?: string;
    name: string;
    address: string;
    contactNumber: string;
    status: string;
  }
  
  export function getAllShop(page=1) {
    return { type: shopActionTypes.GET_SHOP_DATA, page };
  }
  
  export function addShop(payload: AddShop) {
    console.log(1111, payload);
    return {
      type: shopActionTypes.ADD_SHOP,
      payload,
    };
  }
  export interface UpdateShopProps {
    payload: AddShop;
    storeId: string;
  }
  export function updateShop({ storeId, payload }: UpdateShopProps) {
    console.log(3333, payload);
    return {
      type: shopActionTypes.UPDATE_SHOP,
      storeId,
      payload,
    };
  }
  
  export function deleteShop(shopId: string) {
    return {
      type: shopActionTypes.DELETE_SHOP,
      shopId,
    };
  }
  
  export function setIsAddLoader(data: boolean) {
    return {
      type: shopActionTypes.SET_IS_SHOP_ADDING,
      data,
    };
  }
  
  export function setDeleteLoader(data: boolean) {
    return {
      type: shopActionTypes.SET_IS_SHOP_DELETING,
      data,
    };
  }
  