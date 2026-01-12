/**
 * SERVER ENTRY POINT (Simulation)
 * 
 * In a real Node.js environment, this would be 'index.js' or 'app.js'.
 * It aggregates the Controllers and exposes them as API endpoints.
 * 
 * Instead of Express Routes (app.post('/login')), we export an object map.
 */

import { AuthController } from '@/backend/controllers/AuthController';
import { PaymentController } from '@/backend/controllers/PaymentController';
import { AdminController } from '@/backend/controllers/AdminController';
import { UserController } from '@/backend/controllers/UserController';
import { logger } from '@/backend/utils/logger';

// Middleware Simulation
const withDelay = async (fn, delay = 500) => {
  await new Promise(r => setTimeout(r, delay));
  try {
    return await fn();
  } catch (error) {
    logger.error('API Error', error);
    throw error;
  }
};

export const mockApi = {
  auth: {
    register: (data) => withDelay(() => AuthController.register(data)),
    login: (data) => withDelay(() => AuthController.login(data)),
    me: (token) => withDelay(() => AuthController.me(token))
  },
  payment: {
    process: (data) => withDelay(() => PaymentController.processPayment(data), 1000)
  },
  admin: {
    getStats: () => withDelay(() => AdminController.getDashboardStats()),
    getUsers: () => withDelay(() => AdminController.getAllUsers())
  },
  user: {
    consumeToken: (id) => withDelay(() => UserController.consumeToken(id), 200)
  }
};