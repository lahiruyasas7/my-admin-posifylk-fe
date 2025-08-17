import { userClient } from "@/data/client/user";
import { call, put, takeLatest } from "redux-saga/effects";
import { authActions } from "./authSlice";
import { Axios2 } from "@/data/client/http-client";
import { toast } from "react-toastify";
import { authActionTypes, ChangePasswordByOtpTypes, ForgotPasswordTypes } from "./authActions";

function* fetchUserDetailsSaga(action: any): Generator<any, any, any> {
    try{
        const response = yield call(userClient.fetchUser, { id: action.payload})
        console.log(response);
        yield put(authActions.setUser(response.data));
    }catch(err){
        console.error(err);
        throw new Error('Failed to fetch user details');
    }
}

export function* forgotPasswordSaga(action: {
  type: string;
  payload: ForgotPasswordTypes;
}): Generator<any, void, any> {
  try {
    yield put(authActions.isEmailSubmitLoading(true))
    const response = yield Axios2.post(`api/tenant/forgot-password`, action.payload);
    if (response.status === 201) {

      toast.success("Email send successfully");    
    }
    yield put(authActions.isEmailSubmitLoading(false))
  } catch (e: any) {
    yield put(authActions.isEmailSubmitLoading(false))
    let message = "Email send unsuccessful. Try again";
    if (e?.response?.data?.message) {
      message = `${message}: ${e.response.data.message}`;
    } else if (e?.response?.data?.error) {
      message = `${message}: ${e.response.data.error}`;
    }
    toast.error(message);
    console.error(e);
  }
}

export function* changePasswordByOtpSaga(action: {
    type: string;
    payload: ChangePasswordByOtpTypes;
  }): Generator<any, void, any> {
    try {
      yield put(authActions.isChangePWSubmitLoading(true))
      const response = yield Axios2.post(`api/tenant/reset-password`, action.payload);
      if (response.status === 201) {
       
        toast.success("Password changed successfully");    
      }
      yield put(authActions.isChangePWSubmitLoading(false))
    } catch (e: any) {
      yield put(authActions.isChangePWSubmitLoading(false))
      let message = "Password changed unsuccessful. Try again";
      if (e?.response?.data?.message) {
        message = `${message}: ${e.response.data.message}`;
      } else if (e?.response?.data?.error) {
        message = `${message}: ${e.response.data.error}`;
      }
      toast.error(message);
      console.error(e);
    }
  }



function* watchAuthSaga() {
    yield takeLatest(authActions.fetchUserDetails, fetchUserDetailsSaga);
    yield takeLatest(
        authActionTypes.FORGOT_PASSWORD,
        forgotPasswordSaga,
      );
      yield takeLatest(
        authActionTypes.CHANGE_PASSWORD_BY_OTP,
        changePasswordByOtpSaga,
      );  
}

export default [watchAuthSaga];