import { call, put, takeLatest } from "redux-saga/effects";
import { checkoutActions } from "./checkoutSlice";
import { inventoryClient } from "@/data/client/inventory";
import { toast } from "react-toastify";
import { categoryClient } from "@/data/client/category";
import { orderClient } from "@/data/client/order";
import Router from 'next/router';
import { Routes } from "@/config/routes";
import { Config } from "@/config";

function* fetchAllInventorySaga(action: any): Generator<any, any, any> {
  try {
    const response = yield call(inventoryClient.nonPaginated, {page: action.page});
    yield put(checkoutActions.setProducts(response.data));
  } catch (error: any) {
    toast.error('Error in retrieving Inventory');
    // yield put({ type: inventoryActionTypes.GET_INVENTORY_DATA_FAIL });
  }
}

function* fetchAllCategoriesSaga(action: any): Generator<any, any, any> {
  try {
    const response = yield call(categoryClient.getAll, action.page);
    yield put(checkoutActions.setCategories(response.data));
  } catch (error: any) {
    toast.error('Error in retrieving Categories');
    // yield put({ type: inventoryActionTypes.GET_INVENTORY_DATA_FAIL });
  }
}

function* createOrderSaga(action:any): Generator<any, any, any>  {
  try{
    const response = yield call(orderClient.create, action.payload.data);
    toast.success('Checkout saved successfully');
    yield put(checkoutActions.createOrderSuccess(response.data));
    
    Router.push(`/${action.payload.storeId}/${Routes.order.list}`, undefined, { 
      locale: Config.defaultLanguage,
    });
  }catch(err){
    console.error(err);
    toast.error('Error in saving Checkout');
  }
}

function* watchCheckoutSaga() {
    yield takeLatest(checkoutActions.fetchAllInventory, fetchAllInventorySaga);
    yield takeLatest(checkoutActions.fetchAllCategory, fetchAllCategoriesSaga);
    yield takeLatest(checkoutActions.createOrderReq, createOrderSaga);
}

export default [watchCheckoutSaga];