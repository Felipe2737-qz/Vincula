import { User } from '../models/User';
import { Transaction } from '../models/Transaction';
import { logger } from '../utils/logger';

export class PaymentController {
  
  static async processPayment({ userId, planId, amount, currency, method, tokensToAdd }) {
    logger.info(`Processing ${method} payment`, { userId, amount, currency });

    const user = User.findById(userId);
    if (!user) throw new Error('User not found');

    // 1. Simulate Gateway Interaction (Stripe/PayPal/PIX)
    await new Promise(resolve => setTimeout(resolve, 1500)); 

    // 2. Record Transaction (SQL: INSERT INTO transactions ...)
    const transaction = Transaction.create({
      userId,
      planId,
      amount,
      currency: currency || 'USD',
      method,
      status: 'completed'
    });

    // 3. Update User Balance (SQL: UPDATE users SET ...)
    const newPurchasedTotal = (user.tokens.purchased || 0) + tokensToAdd;
    
    // Merge updates deeply
    const updatedTokens = { ...user.tokens, purchased: newPurchasedTotal };
    User.update(userId, { tokens: updatedTokens });

    logger.info('Payment successful', { transactionId: transaction.id });
    
    return { 
      success: true, 
      transaction,
      user: User.findById(userId) // Return fresh user state
    };
  }
}