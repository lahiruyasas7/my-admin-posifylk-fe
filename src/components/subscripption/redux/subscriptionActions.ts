import { SubscriptionData } from "../subsctionType";

export const subscriptionActionTypes = {
    GET_USER_DETAILS: 'GET_USER_DETAILS',
    GET_USER_DETAILS_SUCCESS: 'GET_USER_DETAILS_SUCCESS',
    GET_USER_DETAILS_SUCCESS_FAIL: 'GET_USER_DETAILS_SUCCESS_FAIL',
    CREATE_SUBSCRIPTION: 'CREATE_SUBSCRIPTION'
}

export function getUserDetails(tenantCode: string) {
    return { type: subscriptionActionTypes.GET_USER_DETAILS, tenantCode };
  }

  export function createSubscription(payload: SubscriptionData) {
    return { type: subscriptionActionTypes.CREATE_SUBSCRIPTION, payload }
  }