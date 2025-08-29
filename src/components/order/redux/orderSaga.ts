import { call, put, takeLatest } from 'redux-saga/effects';
import { orderActionTypes } from './orderActions';
import { toast } from 'react-toastify';
import { OrderCreateClient } from '@/data/client/order-create';
import { get } from 'lodash';

export function* createOrderSaga(action: {
  type: string;
  payload: any;
}): Generator<any, void, any> {
  try {
    const response = yield call(OrderCreateClient.create, action.payload);
    if (response.status === 201) {
      //yield put(getAllCategory());
      // Router.push(Routes.Order.list, undefined, {
      //   locale: Config.defaultLanguage,
      // });
      toast.success('Order created successfully');
    }
  } catch (e) {
    let message = 'Cannot create Order';
    toast.error(message);
    console.error(e);
  }
}

function* getAllOrderSaga(action: any): Generator<any, any, any> {
  try {
    const response = yield call(OrderCreateClient.paginated, action.page);
    yield put({
      type: orderActionTypes.GET_ALL_ORDERS_SUCCESS,
      data: response,
    });
  } catch (error: any) {
    toast.error('Error in retrieving Orders');
    yield put({ type: orderActionTypes.GET_ALL_ORDERS_FAILURE });
  }
}

export function* updateCategorySaga({
  categoryId,
  payload,
}: any): Generator<any, void, any> {
  try {
    const response = yield call(OrderCreateClient.update, {
      categoryId,
      payload,
    });

    toast.success('Order update successfully');
  } catch (error: any) {
    toast.error('Error in updating Order');
  }
}

function* watchOrderSaga() {
  yield takeLatest(orderActionTypes.GET_ALL_ORDERS, getAllOrderSaga);
  yield takeLatest(orderActionTypes.CREATE_ORDER, createOrderSaga);
}

const orderSaga = [watchOrderSaga];

export default orderSaga;
