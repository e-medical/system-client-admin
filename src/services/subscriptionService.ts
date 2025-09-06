
import api from '../utill/interceptor/axios';

// Define the type for the planData based on the API response
export interface PlanData {
    basePrice: number;
    billingType: string;
    nextBillingDate:string;
    planName: string;
    status: boolean;
    systems: SystemItem[]
}

export interface SystemItem {
    system: string;
    isActive: boolean;
}

export interface SubscriptionResponse {
    data: PlanData;
    success: boolean;
}

// Define types for renewSubscription request
export type PaymentType = 'SLIP' | 'GATEWAY';

export interface RenewSubscriptionRequest {
    paymentType: PaymentType;
    price: number;
    paymentSlip?: File;
}

export interface RenewSubscriptionResponse {
    success: boolean;
    message: string;
    data?: {
        subscription: {
            propertyId: string;
            applicationUserId: string;
            hospitalId: string;
            planId: string;
            accountType: string;
            billingType: string;
            paymentType: PaymentType;
            paymentSlip?: { url: string; key: string };
            basePrice: number;
            addOns?: { additionalPrice: number }[];
            totalPrice: number;
            paymentStatus: string;
            startDate: string;
            endDate: string;
        };
    };
    errors?: string[];
}

// Get user payment history
export const getUserPaymentHistory = async (userId: string): Promise<any> => {
    const response = await api.get(`/subscriptions/user-payment-history/${userId}`);
    return response.data;
};

// Get user's subscription plan
export const getMySubscriptionPlan = async (): Promise<SubscriptionResponse> => {
    const response = await api.get('/subscriptions/get-my-plan');
    return response.data;
};

// Renew a subscription
export const renewSubscription = async (data: RenewSubscriptionRequest): Promise<RenewSubscriptionResponse> => {
    const formData = new FormData();
    formData.append('paymentType', data.paymentType);
    formData.append('price', data.price.toString());
    if (data.paymentSlip) {
        formData.append('paymentSlip', data.paymentSlip);
    }

    const response = await api.post('/subscriptions/renew', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
};