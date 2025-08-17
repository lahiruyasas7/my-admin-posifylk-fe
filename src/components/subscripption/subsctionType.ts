export interface TenantData {
    tenant_id: string;
    name: string;
    email: string;
    datasourceId: string;
    code: string;
    contactNumber: string;
    address: string;
    role: string;
    created_at: string; 
    datasource: {
      id: string;
      url: string;
    };
    payment_eligibility: boolean;
    Subscription: {
      subscriptionId: string;
      orderId: string;
      items: string;
      totalAmount: string;
      userEmail: string;
      status: string;
      customer_token: string;
      createdAt: string; 
      updatedAt: string; 
      tenant_id: string;
      subscriptionPayment: SubscriptionPayment[];
    };
  }
  
  export interface SubscriptionPayment {
    payment_id: string;
    payhere_payment_id: string;
    payhere_status_message: string | null;
    payment_amount: string;
    payment_date: string; 
    status: string;
    md5sig: string;
    subscriptionId: string;
    createdAt: string; 
    updatedAt: string; 
  }

  export interface SubscriptionData {
    items: string;
    totalAmount: string;
    user: UserDetails;
  }
  
  export interface UserDetails {
    tenant_id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
  }