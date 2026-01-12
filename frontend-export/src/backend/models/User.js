import { BaseModel } from './BaseModel';

/**
 * User Model
 * Represents the 'users' table in the database.
 */
class UserModel extends BaseModel {
  constructor() {
    super('users');
  }

  /* 
   * SQL Schema Reference:
   * CREATE TABLE users (
   *   id VARCHAR(36) PRIMARY KEY,
   *   name VARCHAR(255) NOT NULL,
   *   email VARCHAR(255) UNIQUE NOT NULL,
   *   password VARCHAR(255) NOT NULL,
   *   role ENUM('user', 'admin') DEFAULT 'user',
   *   tokens_free INT DEFAULT 50,
   *   tokens_purchased INT DEFAULT 0,
   *   last_reset DATETIME,
   *   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   * );
   */
}

export const User = new UserModel();