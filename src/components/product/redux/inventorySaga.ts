
import { call, put, takeLatest } from 'redux-saga/effects';
import {
  AddInventory,
  inventoryActionTypes,
  getAllInventory,
  updateInventory,
} from './inventoryActions';
import { toast } from 'react-toastify';
import Router, { useRouter } from 'next/router';
import { Routes } from '@/config/routes';
import { Config } from '@/config';
import { inventoryClient } from '@/data/client/inventory';
function* fetchInventorySaga(action: any): Generator<any, any, any> {
  try {
    const response = yield call(inventoryClient.paginated, {page: action.page});

    yield put({
      type: inventoryActionTypes.GET_INVENTORY_DATA_SUCCESS,
      data: response,
    });
  } catch (error: any) {
    toast.error('Error in retrieving Inventory');
    yield put({ type: inventoryActionTypes.GET_INVENTORY_DATA_FAIL });
  }
}
function* fetchOneInventorySaga(action: any): Generator<any, any, any> {
  try {
    const response = yield call(inventoryClient.getOne, action.payload);

    yield put({
      type: inventoryActionTypes.GET_ONE_INVENTORY_DATA_SUCCESS,
      data: response,
    });
  } catch (error: any) {
    toast.error('Error in retrieving Inventory');
    yield put({ type: inventoryActionTypes.GET_ONE_INVENTORY_DATA_FAIL });
  }
}

export function* deleteInventorySaga({ inventoryId }: any): Generator<any, void, any> {
  try {
    const response = yield call(inventoryClient.delete, { id: inventoryId });
    yield put(getAllInventory());
    toast.success('Inventory deleted successfully');
  } catch (error: any) {
    toast.error('Error in deleting Inventory');
  }
}
export function* updateInventorySaga({
  inventoryId,
  storeId,
  payload,
}: any): Generator<any, void, any> {
  try {
    console.log(99,payload)
    const response = yield call(inventoryClient.update, {
      id: inventoryId,
      ...payload,
    });

    yield put(getAllInventory());
    Router.push(`/${storeId}${Routes.productInventory}`, undefined, {
      locale: Config.defaultLanguage,
    });
    toast.success('Inventory update successfully');
  } catch (error: any) {
    console.log(error)
    toast.error('Error in updating Inventory');
  }
}

export function* addInventorySaga(action: {
  type: string;
  payload: {data: AddInventory, storeId: string}
}): Generator<any, void, any> {
  try {
    const response = yield call(inventoryClient.create, action.payload.data);
    // if (response.status === 201) {
    yield put(getAllInventory());
    Router.push(`/${action.payload.storeId}${Routes.productInventory}`, undefined, {
      locale: Config.defaultLanguage,
    });
    toast.success('Inventory added successfully');
    // }
  } catch (e) {
    let message = 'Cannot add Inventory';
    toast.error(message);
    console.error(e);
  }
}

function* watchInventorySaga() {
  yield takeLatest(inventoryActionTypes.GET_INVENTORY_DATA, fetchInventorySaga);
  yield takeLatest(inventoryActionTypes.GET_ONE_INVENTORY_DATA, fetchOneInventorySaga);
  yield takeLatest(inventoryActionTypes.DELETE_INVENTORY, deleteInventorySaga);
  yield takeLatest(inventoryActionTypes.UPDATE_INVENTORY, updateInventorySaga);
  yield takeLatest(inventoryActionTypes.ADD_INVENTORY, addInventorySaga);
}

const inventorySaga = [watchInventorySaga];

export default inventorySaga;
