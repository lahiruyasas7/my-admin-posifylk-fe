import { productClient } from '@/data/client/product';
import { call, put, takeLatest } from 'redux-saga/effects';
import {
  AddProduct,
  productActionTypes,
  getAllProduct,
  updateProduct,
} from './productActions';
import { toast } from 'react-toastify';
import Router, { useRouter } from 'next/router';
import { Routes } from '@/config/routes';
import { Config } from '@/config';
function* fetchCategoriesSaga(action: any): Generator<any, any, any> {
  try {
    const response = yield call(productClient.paginated, {page: action.page});

    yield put({
      type: productActionTypes.GET_PRODUCT_DATA_SUCCESS,
      data: response,
    });
  } catch (error: any) {
    toast.error('Error in retrieving Categories');
    yield put({ type: productActionTypes.GET_PRODUCT_DATA_FAIL });
  }
}

export function* deleteProductSaga({ productId }: any): Generator<any, void, any> {
  try {
    const response = yield call(productClient.delete, { id: productId });
    yield put(getAllProduct());
    toast.success('Product deleted successfully');
  } catch (error: any) {
    toast.error('Error in deleting Product');
  }
}
export function* updateProductSaga({
  productId,
  payload,
}: any): Generator<any, void, any> {
  try {
    console.log("create")
    const response = yield call(productClient.update, {
      id: productId,
      ...payload,
    });

    yield put(getAllProduct());
    Router.push(payload.storeId ? `/${payload.storeId}${Routes.product.list}` : Routes.product.list, undefined, {
      locale: Config.defaultLanguage,
    });
    toast.success('Product update successfully');
  } catch (error: any) {
    toast.error('Error in updating Product');
  }
}

export function* addProductSaga(action: {
  type: string;
  payload: AddProduct;
}): Generator<any, void, any> {
  try {
    console.log("create")
    const response = yield call(productClient.create, action.payload);
    // if (response.status === 201) {
    yield put(getAllProduct());
    Router.push(action.payload.storeId ? `/${action.payload.storeId}${Routes.product.list}` : Routes.product.list, undefined, {
      locale: Config.defaultLanguage,
    });
    toast.success('Product added successfully');
    // }
  } catch (e) {
    let message = 'Cannot add Product';
    toast.error(message);
    console.error(e);
  }
}

function* watchProductSaga() {
  yield takeLatest(productActionTypes.GET_PRODUCT_DATA, fetchCategoriesSaga);
  yield takeLatest(productActionTypes.DELETE_PRODUCT, deleteProductSaga);
  yield takeLatest(productActionTypes.UPDATE_PRODUCT, updateProductSaga);
  yield takeLatest(productActionTypes.ADD_PRODUCT, addProductSaga);
}

const productSaga = [watchProductSaga];

export default productSaga;
