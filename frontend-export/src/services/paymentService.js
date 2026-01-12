import { mockApi } from './mockBackend';

// Frontend Service wrapping the Mock API
// This would normally call fetch('/api/payments/...')

export const paymentService = {
  processPayment: async (userId, plan, method) => {
    try {
      console.log(`[PaymentService] Initiating ${method} payment for ${plan.name}`);
      
      const response = await mockApi.payment.process({
        userId,
        planId: plan.id,
        amount: plan.price,
        method: method,
        tokensToAdd: plan.tokens
      });

      return response;
    } catch (error) {
      console.error('Payment Error:', error);
      throw error;
    }
  }
};