import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Shop, ShopPaginator } from '@/types';
import { shopActionTypes } from './shopActions';

interface ShopState {
  shops: Shop[];
  paginatorInfo: any;
  loading: boolean;
  error: string | null;
}

const initialState: ShopState = {
  shops: [],
  paginatorInfo: null,
  loading: false,
  error: null,
};

export default function shopReducer(state = initialState, action: any) {
  switch (action.type) {
    case shopActionTypes.GET_SHOP_DATA_SUCCESS: {
      return {
        ...state,
        shops: action.data.data,
        paginatorInfo: action.data.paginatorInfo
      };
    }
    case shopActionTypes.GET_SHOP_DATA_FAIL:
      return {
        ...state,
        shops: [],
      };
    case shopActionTypes.SET_IS_SHOP_ADDING:
      return {
        ...state,
        addShopLoader: action.data,
      };
    case shopActionTypes.SET_IS_SHOP_DELETING:
      return {
        ...state,
        deleteShopLoader: action.data,
      };
    default:
      return state;
  }
}
