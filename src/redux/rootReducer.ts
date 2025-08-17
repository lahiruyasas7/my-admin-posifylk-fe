import { combineReducers } from '@reduxjs/toolkit';
import categoryReducer from '../components/category/redux/categorySlice';
import subscriptionReducer from '@/components/subscripption/redux/subscriptionReducer';
const rootReducer = combineReducers({
  categories: categoryReducer,
  subscriptions: subscriptionReducer,
});

export default rootReducer;
