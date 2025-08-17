export const productActionTypes = {
  GET_PRODUCT_DATA: 'GET_PRODUCT_DATA',
  GET_PRODUCT_DATA_SUCCESS: 'GET_PRODUCT_DATA_SUCCESS',
  GET_PRODUCT_DATA_FAIL: 'GET_PRODUCT_DATA_FAIL',
  ADD_PRODUCT: 'ADD_PRODUCT',
  DELETE_PRODUCT: 'DELETE_PRODUCT',
  SET_IS_PRODUCT_ADDING: 'SET_IS_PRODUCT_ADDING',
  SET_IS_PRODUCT_DELETING: 'SET_IS_PRODUCT_DELETING',
  UPDATE_PRODUCT: 'UPDATE_PRODUCT',
};

export interface AddProduct {
  productId?: string;
  storeId: string;
  categoryId: string;
  name: string;
  description: string;
  price?: string;
  barcode: string;
  quantityInStock?: string;
}

export function getAllProduct(page=1) {
  return { type: productActionTypes.GET_PRODUCT_DATA,
      page
   };
}

export function addProduct(payload: AddProduct) {
  return {
    type: productActionTypes.ADD_PRODUCT,
    payload,
  };
}
export interface UpdateProductProps {
  payload: AddProduct;
  productId: string;
}
export function updateProduct({ productId, payload }: UpdateProductProps) {
  return {
    type: productActionTypes.UPDATE_PRODUCT,
    productId,
    payload,
  };
}

export function deleteProduct(productId: string) {
  return {
    type: productActionTypes.DELETE_PRODUCT,
    productId,
  };
}

export function setIsAddLoader(data: boolean) {
  return {
    type: productActionTypes.SET_IS_PRODUCT_ADDING,
    data,
  };
}

export function setDeleteLoader(data: boolean) {
  return {
    type: productActionTypes.SET_IS_PRODUCT_DELETING,
    data,
  };
}
