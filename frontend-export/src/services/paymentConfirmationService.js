
/**
 * Service to handle payment confirmation API calls
 */
export const confirmPayment = async (planId, paymentMethod, additionalData = {}) => {
  try {
    // In a production environment, this would be a real API call:
    /*
    const response = await fetch('/api/payments/confirm', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify({ 
        planId, 
        paymentMethod, 
        timestamp: new Date().toISOString(),
        ...additionalData 
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Payment confirmation failed');
    }

    return await response.json();
    */

    // MOCK IMPLEMENTATION for frontend-only demo
    // Simulating network delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate randomness (95% success rate)
    const isSuccess = Math.random() > 0.05;
    
    if (!isSuccess) {
      throw new Error('Payment processing failed. Please try again.');
    }

    return {
      success: true,
      message: 'Payment confirmed successfully',
      orderId: `ord_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Payment Confirmation Error:', error);
    throw error;
  }
};
