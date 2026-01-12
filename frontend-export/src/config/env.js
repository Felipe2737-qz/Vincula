// Simulating backend configuration and environment variables
// In a real app, these would be in a .env file on the server

export const config = {
  env: import.meta.env.MODE || 'development',
  apiBaseUrl: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  security: {
    jwtSecret: 'simulated-jwt-secret-key-do-not-use-in-production',
    saltRounds: 10, // For bcrypt simulation
  },
  database: {
    url: 'localStorage://vincula-db', // Simulated protocol
  },
  payments: {
    stripe: {
      publicKey: 'pk_test_SIMULATED_STRIPE_KEY',
      secretKey: 'sk_test_SIMULATED_STRIPE_SECRET', // server-side only usually
    },
    paypal: {
      clientId: 'sb-client-id-SIMULATED',
      secret: 'sb-secret-SIMULATED',
    },
    pix: {
      key: '00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-426614174000',
    },
  },
  limits: {
    dailyFreeTokens: 50,
    rateLimitWindow: 15 * 60 * 1000, // 15 minutes
    maxRequestsPerWindow: 100,
  },
  admin: {
    email: 'admin@vincula.com',
  }
};