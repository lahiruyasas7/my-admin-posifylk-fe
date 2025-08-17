import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Category, CategoryPaginator } from '@/types';
import { categoryActionTypes } from './categoryActions';

interface CategoryState {
  categories: Category[];
  paginatorInfo: any;
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  categories: [],
  paginatorInfo: null,
  loading: false,
  error: null,
};

export default function categoryReducer(state = initialState, action: any) {
  switch (action.type) {
    case categoryActionTypes.GET_CATEGORY_DATA_SUCCESS: {
      return {
        ...state,
        categories: action.data.data,
        paginatorInfo: action.data.paginatorInfo,
      };
    }
    case categoryActionTypes.GET_CATEGORY_DATA_FAIL:
      return {
        ...state,
        categories: [],
      };
    case categoryActionTypes.SET_IS_CATEGORY_ADDING:
      return {
        ...state,
        addCategoryLoader: action.data,
      };
    case categoryActionTypes.SET_IS_CATEGORY_DELETING:
      return {
        ...state,
        deleteCategoryLoader: action.data,
      };
    default:
      return state;
  }
}
