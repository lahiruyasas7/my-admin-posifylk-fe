import { call } from 'redux-saga/effects';
import { orderActionTypes } from './orderActions';
import { toast } from 'react-toastify';
import { OrderCreateClient } from '@/data/client/order-create';

export function* createOrderSaga(action: {
  type: string;
  payload: any;
}): Generator<any, void, any> {
  try {
    const response = yield call(OrderCreateClient.create, action.payload);
    if (response.status === 201) {
      //yield put(getAllCategory());
      // Router.push(Routes.category.list, undefined, {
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
