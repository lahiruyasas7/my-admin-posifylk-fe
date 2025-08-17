import authSaga from "@/components/auth/redux/authSaga";
import categorySaga from "@/components/category/redux/categorySaga";
import checkoutSaga from "@/components/checkout/redux/checkoutSaga";
import inventorySaga from "@/components/product/redux/inventorySaga";
import productSaga from "@/components/product/redux/productSaga";
import shopSaga from "@/components/shop/redux/shopSaga";
import subscriptionSaga from "@/components/subscripption/redux/subscriptionSagas";
import { all, fork } from "redux-saga/effects";

export default function* rootSaga() {
    yield all(categorySaga.map((s) => fork(s)))
    yield all(shopSaga.map((s) => fork(s)))
    yield all(productSaga.map((s) => fork(s)))
    yield all(inventorySaga.map((s) => fork(s)))
    yield all(subscriptionSaga.map((s) => fork(s)))
    yield all(checkoutSaga.map((s) => fork(s)))
    yield all(authSaga.map((s) => fork(s)))
}
