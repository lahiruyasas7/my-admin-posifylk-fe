export const inventoryActionTypes = {
  GET_INVENTORY_DATA: 'GET_INVENTORY_DATA',
  GET_INVENTORY_DATA_SUCCESS: 'GET_INVENTORY_DATA_SUCCESS',
  GET_INVENTORY_DATA_FAIL: 'GET_INVENTORY_DATA_FAIL',
  GET_ONE_INVENTORY_DATA: 'GET_ONE_INVENTORY_DATA',
  GET_ONE_INVENTORY_DATA_SUCCESS: 'GET_ONE_INVENTORY_DATA_SUCCESS',
  GET_ONE_INVENTORY_DATA_FAIL: 'GET_ONE_INVENTORY_DATA_FAIL',
  ADD_INVENTORY: 'ADD_INVENTORY',
  DELETE_INVENTORY: 'DELETE_INVENTORY',
  SET_IS_INVENTORY_ADDING: 'SET_IS_INVENTORY_ADDING',
  SET_IS_INVENTORY_DELETING: 'SET_IS_INVENTORY_DELETING',
  UPDATE_INVENTORY: 'UPDATE_INVENTORY',
  CLEAR_SELECTED_INVENTORY: 'CLEAR_SELECTED_INVENTORY',
};

export interface AddInventory {
  storeId?: string;
  inventoryId?: string;
  productId: string;
  productPrice: number;
  quantityInStock: string;
  qrCode: string;
  sku: number;
}

export function getAllInventory(page = 1) {
  return { type: inventoryActionTypes.GET_INVENTORY_DATA, page };
}
export function getOneInventory(id: string) {
  return { type: inventoryActionTypes.GET_ONE_INVENTORY_DATA, payload: id };
}

export function addInventory(payload: {
  storeId: string,
  data: AddInventory
}) {
  return {
    type: inventoryActionTypes.ADD_INVENTORY,
    payload,
  };
}
export interface UpdateInventoryProps {
  payload: AddInventory;
  inventoryId: string;
  storeId: string;
}
export function updateInventory({
  inventoryId,
  payload,
  storeId,
}: UpdateInventoryProps) {
  return {
    type: inventoryActionTypes.UPDATE_INVENTORY,
    inventoryId,
    storeId,
    payload,
  };
}

export function deleteInventory(inventoryId: string) {
  return {
    type: inventoryActionTypes.DELETE_INVENTORY,
    inventoryId,
  };
}

export function setIsAddLoader(data: boolean) {
  return {
    type: inventoryActionTypes.SET_IS_INVENTORY_ADDING,
    data,
  };
}

export function setDeleteLoader(data: boolean) {
  return {
    type: inventoryActionTypes.SET_IS_INVENTORY_DELETING,
    data,
  };
}
