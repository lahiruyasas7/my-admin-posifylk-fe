import { put, takeLatest } from 'redux-saga/effects';
import { subscriptionActionTypes } from './subscriptionActions';
import { toast } from 'react-toastify';
import { Axios2 } from '@/data/client/http-client';
import { SubscriptionData } from '../subsctionType';

export function* getUserDetailsSaga(action: {
  type: string;
  tenantCode: string;
}) {
  try {
    const { data } = yield Axios2.get(
      `api/tenant/logged-user-details/${action.tenantCode}`,
    );

    yield put({
      type: subscriptionActionTypes.GET_USER_DETAILS_SUCCESS,
      data: data,
    });
  } catch (e: any) {
    toast.error(e.response?.data?.message || 'Error in retrieving User data');
    yield put({ type: subscriptionActionTypes.GET_USER_DETAILS_SUCCESS_FAIL });
  }
}

export function* createSubscriptionSaga(action: {
  type: string;
  payload: SubscriptionData;
}): Generator<any, void, any> {
  try {
    
    const response = yield Axios2.post(`api/payments/subscribe`, action.payload);
    if (response.status === 201) {
     
      toast.success("Subscription apply successfully");

      const payHereForm = document.createElement("form");
      payHereForm.method = "POST";
      payHereForm.action = "https://sandbox.payhere.lk/pay/preapprove";
      for (const [key, value] of Object.entries(yield response.data)) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value ? value.toString() : "";
        payHereForm.appendChild(input);
      }

      document.body.appendChild(payHereForm);
      payHereForm.submit();
    }
    
  } catch (e: any) {
   
    let message = "Subscription unsuccessful. Try again";
    if (e?.response?.data?.message) {
      message = `${message}: ${e.response.data.message}`;
    } else if (e?.response?.data?.error) {
      message = `${message}: ${e.response.data.error}`;
    }
    toast.error(message);
    console.error(e);
  }
}

function* watchSubscriptionSaga() {
  yield takeLatest(
    subscriptionActionTypes.GET_USER_DETAILS,
    getUserDetailsSaga,
  );
  yield takeLatest(
    subscriptionActionTypes.CREATE_SUBSCRIPTION,
    createSubscriptionSaga,
  );
}

const subscriptionSaga = [watchSubscriptionSaga];

export default subscriptionSaga;
