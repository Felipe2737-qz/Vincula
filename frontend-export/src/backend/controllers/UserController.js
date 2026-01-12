import { User } from '../models/User';

export class UserController {
  static async consumeToken(userId) {
    const user = User.findById(userId);
    if (!user) throw new Error('User not found');

    // Logic: Free first, then Purchased
    if (user.tokens.free > 0) {
      user.tokens.free--;
    } else if (user.tokens.purchased > 0) {
      user.tokens.purchased--;
    } else {
      throw new Error('Insufficient tokens');
    }

    User.update(userId, { tokens: user.tokens });
    return user;
  }
}