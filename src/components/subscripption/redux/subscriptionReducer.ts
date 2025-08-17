import { subscriptionActionTypes } from './subscriptionActions';

const initialState = {
  userDetails: null
};

export default function subscriptionReducer(state = initialState, action: any) {
  switch (action.type) {
    case subscriptionActionTypes.GET_USER_DETAILS_SUCCESS:
      return {
        ...state,
        userDetails: action.data,
      };
    case subscriptionActionTypes.GET_USER_DETAILS_SUCCESS_FAIL:
      return {
        ...state,
        userDetails: null,
      };

    default:
      return state;
  }
}
