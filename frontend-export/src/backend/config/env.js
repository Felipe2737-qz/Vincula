export const config = {
  env: import.meta.env.MODE || 'development',
  security: {
    jwtSecret: import.meta.env.VITE_JWT_SECRET || 'dev-secret-do-not-use-in-prod',
    saltRounds: 10,
    rateLimitWindow: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100
  },
  database: {
    host: 'localStorage', // Simulating: process.env.DATABASE_HOST
    name: 'vincula_db',
    user: 'simulated_user',
    pass: 'simulated_pass'
  },
  payments: {
    stripe: { secretKey: 'sk_test_simulated' },
    paypal: { clientId: 'sb_client', clientSecret: 'sb_secret' },
    pix: { key: 'simulated-pix-key' }
  },
  admin: {
    email: 'admin@vincula.com'
  }
};