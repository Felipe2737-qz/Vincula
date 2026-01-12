import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { config } from "@/config/env"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Simulating utils/logger.js
export const logger = {
  info: (msg, meta = {}) => {
    if (config.env !== 'production') {
      console.log(`[INFO] ${msg}`, meta);
    }
  },
  error: (msg, error) => {
    console.error(`[ERROR] ${msg}`, error);
  },
  warn: (msg) => {
    console.warn(`[WARN] ${msg}`);
  }
};

// Simulating utils/encryption.js (Basic for frontend)
export const encryption = {
  encrypt: (text) => {
    // NOTE: This is NOT secure for real production secrets on frontend
    // Just a placeholder for the requested architecture
    return btoa(text);
  },
  decrypt: (hash) => {
    try {
      return atob(hash);
    } catch {
      return null;
    }
  }
};