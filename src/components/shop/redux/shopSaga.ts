import { shopClient } from '@/data/client/shop';
import { call, put, takeLatest } from 'redux-saga/effects';
import {
  AddShop,
  shopActionTypes,
  getAllShop,
  updateShop,
} from './shopActions';
import { toast } from 'react-toastify';
import Router, { useRouter } from 'next/router';
import { Routes } from '@/config/routes';
import { Config } from '@/config';
function* fetchCategoriesSaga(action: any): Generator<any, any, any> {
  try {
    const response = yield call(shopClient.paginated, action.page);

    yield put({
      type: shopActionTypes.GET_SHOP_DATA_SUCCESS,
      data: response,
    });
  } catch (error: any) {
    toast.error('Error in retrieving Categories');
    yield put({ type: shopActionTypes.GET_SHOP_DATA_FAIL });
  }
}

export function* deleteShopSaga({ shopId }: any): Generator<any, void, any> {
  try {
    const response = yield call(shopClient.delete, { id: shopId });

    yield put(getAllShop());
    toast.success('Shop deleted successfully');
  } catch (error: any) {
    toast.error('Error in deleting Shop');
  }
}
export function* updateShopSaga({
  storeId,
  payload,
}: any): Generator<any, void, any> {
  try {
    console.log("update")
    const response = yield call(shopClient.update, {
      id: storeId,
      ...payload,
    });

    yield put(getAllShop());
    Router.push(Routes.shop.list, undefined, {
      locale: Config.defaultLanguage,
    });
    toast.success('Shop update successfully');
  } catch (error: any) {
    toast.error('Error in updating Shop');
  }
}

export function* addShopSaga(action: {
  type: string;
  payload: AddShop;
}): Generator<any, void, any> {
  try {
    console.log("create")
    const response = yield call(shopClient.create, action.payload);
    // if (response.status === 201) {
    yield put(getAllShop());
    Router.push(Routes.shop.list, undefined, {
      locale: Config.defaultLanguage,
    });
    toast.success('Shop added successfully');
    // }
  } catch (e) {
    let message = 'Cannot add Shop';
    toast.error(message);
    console.error(e);
  }
}

function* watchShopSaga() {
  yield takeLatest(shopActionTypes.GET_SHOP_DATA, fetchCategoriesSaga);
  yield takeLatest(shopActionTypes.DELETE_SHOP, deleteShopSaga);
  yield takeLatest(shopActionTypes.UPDATE_SHOP, updateShopSaga);
  yield takeLatest(shopActionTypes.ADD_SHOP, addShopSaga);
}

const shopSaga = [watchShopSaga];

export default shopSaga;
