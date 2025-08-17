import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductPaginator } from '@/types';
import { productActionTypes } from './productActions';

interface ProductState {
  products: Product[];
  paginatorInfo: any;
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  paginatorInfo: null,
  loading: false,
  error: null,
};

export default function productReducer(state = initialState, action: any) {
  switch (action.type) {
    case productActionTypes.GET_PRODUCT_DATA_SUCCESS: {
      return {
        ...state,
        products: action.data.data,
        paginatorInfo: action.data.paginatorInfo
      };
    }
    case productActionTypes.GET_PRODUCT_DATA_FAIL:
      return {
        ...state,
        products: [],
      };
    case productActionTypes.SET_IS_PRODUCT_ADDING:
      return {
        ...state,
        addProductLoader: action.data,
      };
    case productActionTypes.SET_IS_PRODUCT_DELETING:
      return {
        ...state,
        deleteProductLoader: action.data,
      };
    default:
      return state;
  }
}
