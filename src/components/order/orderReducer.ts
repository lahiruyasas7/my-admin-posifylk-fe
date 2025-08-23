import { orderActionTypes } from './redux/orderActions';

interface orderState {}

const initialState: any = {
  orders: [],
};

export default function categoryReducer(state = initialState, action: any) {
  switch (action.type) {
    case orderActionTypes.GET_ALL_ORDERS_SUCCESS: {
      return {
        ...state,
        orders: action.data,
      };
    }
    case orderActionTypes.GET_ALL_ORDERS_FAILURE:
      return {
        ...state,
        orders: [],
      };

    default:
      return state;
  }
}
