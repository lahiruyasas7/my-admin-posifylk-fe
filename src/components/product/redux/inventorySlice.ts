import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { inventoryActionTypes } from './inventoryActions';
import { Inventory } from '@/types';

interface InventoryState {
  inventories: Inventory[];
  selected: Inventory | null;
  paginatorInfo: any;
  loading: boolean;
  error: string | null;
}

const initialState: InventoryState = {
  inventories: [],
  selected: null,
  paginatorInfo: null,
  loading: false,
  error: null,
};

export default function inventoryReducer(state = initialState, action: any) {
  switch (action.type) {
    case inventoryActionTypes.GET_INVENTORY_DATA_SUCCESS: {
      return {
        ...state,
        inventories: action.data.data,
        paginatorInfo: action.data.paginatorInfo
      };
    }
    case inventoryActionTypes.CLEAR_SELECTED_INVENTORY: {
      return {
        ...state,
        selected: null
      };
    }
    case inventoryActionTypes.GET_INVENTORY_DATA_FAIL:
      return {
        ...state,
        inventories: [],
      };
    case inventoryActionTypes.GET_ONE_INVENTORY_DATA_SUCCESS: {
      return {
        ...state,
        selected: action.data,
      };
    }
    case inventoryActionTypes.GET_ONE_INVENTORY_DATA_FAIL:
      return {
        ...state,
        selected: null,
      };
    case inventoryActionTypes.SET_IS_INVENTORY_ADDING:
      return {
        ...state,
        addInventoryLoader: action.data,
      };
    case inventoryActionTypes.SET_IS_INVENTORY_DELETING:
      return {
        ...state,
        deleteInventoryLoader: action.data,
      };
    default:
      return state;
  }
}
