import { categoryClient } from '@/data/client/category';
import { call, put, takeLatest } from 'redux-saga/effects';
import {
  AddCategory,
  categoryActionTypes,
  getAllCategory,
  updateCategory,
} from './categoryActions';
import { toast } from 'react-toastify';
import Router, { useRouter } from 'next/router';
import { Routes } from '@/config/routes';
import { Config } from '@/config';
function* fetchCategoriesSaga(action: any): Generator<any, any, any> {
  try {
    const response = yield call(categoryClient.paginated, action.page);
    yield put({
      type: categoryActionTypes.GET_CATEGORY_DATA_SUCCESS,
      data: response,
    });
  } catch (error: any) {
    toast.error('Error in retrieving Categories');
    yield put({ type: categoryActionTypes.GET_CATEGORY_DATA_FAIL });
  }
}

export function* deleteCategorySaga({
  categoryId,
}: any): Generator<any, void, any> {
  try {
    const response = yield call(categoryClient.delete, { id: categoryId });

    yield put(getAllCategory());
    toast.success('Category deleted successfully');
  } catch (error: any) {
    toast.error('Error in deleting Category');
  }
}
export function* updateCategorySaga({
  categoryId,
  payload,
}: any): Generator<any, void, any> {
  try {
    const response = yield call(categoryClient.update, {
      id: categoryId,
      ...payload,
    });

    yield put(getAllCategory());
    Router.push(Routes.category.list, undefined, {
      locale: Config.defaultLanguage,
    });
    toast.success('Category update successfully');
  } catch (error: any) {
    toast.error('Error in updating Category');
  }
}

export function* addCategorySaga(action: {
  type: string;
  payload: AddCategory;
}): Generator<any, void, any> {
  try {
    const response = yield call(categoryClient.create, action.payload);
    // if (response.status === 201) {
    yield put(getAllCategory());
    Router.push(Routes.category.list, undefined, {
      locale: Config.defaultLanguage,
    });
    toast.success('Category added successfully');
    // }
  } catch (e) {
    let message = 'Cannot add Category';
    toast.error(message);
    console.error(e);
  }
}

function* watchCategorySaga() {
  yield takeLatest(categoryActionTypes.GET_CATEGORY_DATA, fetchCategoriesSaga);
  yield takeLatest(categoryActionTypes.DELETE_CATEGORY, deleteCategorySaga);
  yield takeLatest(categoryActionTypes.UPDATE_CATEGORY, updateCategorySaga);
  yield takeLatest(categoryActionTypes.ADD_CATEGORY, addCategorySaga);
}

const categorySaga = [watchCategorySaga];

export default categorySaga;
