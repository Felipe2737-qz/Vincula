import { User } from '../models/User';
import { encryption } from '../utils/encryption';
import { logger } from '../utils/logger';
import { config } from '../config/env';

export class AuthController {
  
  static async register({ name, email, password }) {
    logger.info('Attempting registration', { email });

    // Validation
    if (!email || !password || !name) {
      throw new Error('Validation Error: Missing fields');
    }

    // Check existing
    const existing = User.findOne(u => u.email === email);
    if (existing) {
      throw new Error('User already exists');
    }

    // Hash password
    const hashedPassword = encryption.hashPassword(password);

    // Create User
    const newUser = User.create({
      name,
      email,
      password: hashedPassword,
      role: email === config.admin.email ? 'admin' : 'user',
      tokens: {
        free: 50,
        purchased: 0,
        lastReset: new Date().toISOString()
      }
    });

    const token = encryption.generateToken({ id: newUser.id, role: newUser.role });
    return { user: newUser, token };
  }

  static async login({ email, password }) {
    // 1. Find User (Prepared Statement simulation)
    const user = User.findOne(u => u.email === email);
    
    if (!user || !encryption.comparePassword(password, user.password)) {
      throw new Error('Invalid credentials');
    }

    // 2. Business Logic: Daily Token Reset
    const updatedUser = AuthController.checkDailyReset(user);

    // 3. Generate Token
    const token = encryption.generateToken({ id: user.id, role: user.role });
    
    return { user: updatedUser, token };
  }

  static async me(token) {
    // Basic JWT verification simulation
    if (!token) throw new Error('Unauthorized');
    
    // In real app: jwt.verify(token)
    try {
      // Decode base64 payload manually for simulation
      const payload = JSON.parse(atob(token.split('.')[1]));
      const user = User.findById(payload.id);
      if (!user) throw new Error('User not found');
      
      return AuthController.checkDailyReset(user);
    } catch (e) {
      throw new Error('Invalid Token');
    }
  }

  // Helper for Daily Reset Logic
  static checkDailyReset(user) {
    const lastReset = new Date(user.tokens.lastReset);
    const now = new Date();
    
    const isDifferentDay = lastReset.getDate() !== now.getDate() || 
                           lastReset.getMonth() !== now.getMonth();

    if (isDifferentDay) {
      user.tokens.free = 50;
      user.tokens.lastReset = now.toISOString();
      User.update(user.id, { tokens: user.tokens });
      logger.info(`Reset daily tokens for user ${user.id}`);
    }
    return user;
  }
}