import { BaseModel } from './BaseModel';

/**
 * Transaction Model
 * Represents the 'transactions' table in the database.
 */
class TransactionModel extends BaseModel {
  constructor() {
    super('transactions');
  }

  /*
   * SQL Schema Reference:
   * CREATE TABLE transactions (
   *   id VARCHAR(36) PRIMARY KEY,
   *   user_id VARCHAR(36),
   *   amount DECIMAL(10,2),
   *   currency VARCHAR(3),
   *   status ENUM('pending', 'completed', 'failed'),
   *   method VARCHAR(20),
   *   FOREIGN KEY (user_id) REFERENCES users(id)
   * );
   */
}

export const Transaction = new TransactionModel();