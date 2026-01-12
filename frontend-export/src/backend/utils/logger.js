import { config } from '../config/env';

/**
 * Logger Utility
 * Standardized logging for the backend.
 */
export const logger = {
  info: (message, meta = {}) => {
    console.log(`[${new Date().toISOString()}] [INFO] ${message}`, meta);
  },
  error: (message, error) => {
    console.error(`[${new Date().toISOString()}] [ERROR] ${message}`, error);
  },
  warn: (message, meta = {}) => {
    console.warn(`[${new Date().toISOString()}] [WARN] ${message}`, meta);
  },
  // In a real Node app, this would write to a file via winston/morgan
};