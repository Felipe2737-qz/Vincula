/**
 * Encryption Utility
 * Simulates bcrypt and crypto functionality for password hashing.
 */

export const encryption = {
  /**
   * Hashes a password (Simulated bcrypt)
   * @param {string} password 
   * @returns {string} hashed password
   */
  hashPassword: (password) => {
    // In Node.js: return await bcrypt.hash(password, 10);
    return `hashed_${btoa(password)}`;
  },

  /**
   * Compares a plain password with a hash
   * @param {string} password 
   * @param {string} hash 
   * @returns {boolean}
   */
  comparePassword: (password, hash) => {
    // In Node.js: return await bcrypt.compare(password, hash);
    return `hashed_${btoa(password)}` === hash;
  },

  /**
   * Generates a JWT-like token
   * @param {Object} payload 
   * @returns {string}
   */
  generateToken: (payload) => {
    // In Node.js: return jwt.sign(payload, process.env.JWT_SECRET);
    const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const body = btoa(JSON.stringify(payload));
    const signature = "simulated_signature";
    return `${header}.${body}.${signature}`;
  }
};