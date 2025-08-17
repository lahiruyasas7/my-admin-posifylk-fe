import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import rootSaga from './rootSaga';
import rootReducer from './rootReducer';
import categoryReducer from '@/components/category/redux/categorySlice';
import shopReducer from '@/components/shop/redux/shopSlice';
import productReducer from '@/components/product/redux/productSlice';
import inventoryReducer from '@/components/product/redux/inventorySlice';
import subscriptionReducer from '@/components/subscripption/redux/subscriptionReducer';
import checkoutReducer from '../components/checkout/redux/checkoutSlice';
import authReducer from '../components/auth/redux/authSlice';

// create the saga middleware
const sagaMiddleware = createSagaMiddleware();

// configure the store
const store = configureStore({
  reducer: { categoryReducer, shops: shopReducer, products: productReducer, inventories: inventoryReducer, checkout: checkoutReducer,
    auth: authReducer,
    subscriptionReducer 
},
  middleware: (getDefaultMiddlware) =>
    // add the saga middleware
    getDefaultMiddlware({
      serializableCheck: false,
      thunk: false,
    }).concat(sagaMiddleware),
});

// run the saga
sagaMiddleware.run(rootSaga);

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
