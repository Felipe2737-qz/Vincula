import { User } from '../models/User';
import { Transaction } from '../models/Transaction';

export class AdminController {
  
  static async getDashboardStats() {
    const users = User.getAll();
    const transactions = Transaction.getAll();
    
    const totalRevenue = transactions.reduce((acc, t) => acc + (parseFloat(t.amount) || 0), 0);
    
    return {
      totalUsers: users.length,
      totalTransactions: transactions.length,
      revenue: totalRevenue.toFixed(2),
      activeUsers: users.filter(u => new Date(u.tokens.lastReset) > new Date(Date.now() - 86400000)).length
    };
  }

  static async getAllUsers() {
    return User.getAll().map(({ password, ...u }) => u); // Exclude passwords
  }
}