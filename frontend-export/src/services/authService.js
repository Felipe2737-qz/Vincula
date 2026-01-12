
import { toast } from '@/components/ui/use-toast';

// Helper to simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock user database in localStorage
const getUsers = () => {
  const users = localStorage.getItem('mock_users');
  return users ? JSON.parse(users) : [];
};

const saveUsers = (users) => {
  localStorage.setItem('mock_users', JSON.stringify(users));
};

export const authService = {
  // Login
  login: async (email, password) => {
    await delay(1000); // Simulate network latency
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    // Generate mock token
    const token = `mock-jwt-token-${Date.now()}-${user.id}`;
    localStorage.setItem('authToken', token);
    
    const userData = { ...user };
    delete userData.password; // Never return password
    
    localStorage.setItem('currentUser', JSON.stringify(userData));
    return { user: userData, token };
  },

  // Signup
  register: async (name, email, password) => {
    await delay(1200);
    const users = getUsers();
    
    if (users.find(u => u.email === email)) {
      throw new Error('Email already registered');
    }

    const newUser = {
      id: `user_${Date.now()}`,
      name,
      email,
      password, // In real app, this MUST be hashed
      tokens: { free: 10, purchased: 0 },
      avatar: null,
      preferences: { theme: 'dark' },
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    const token = `mock-jwt-token-${Date.now()}-${newUser.id}`;
    localStorage.setItem('authToken', token);
    
    const userData = { ...newUser };
    delete userData.password;
    
    localStorage.setItem('currentUser', JSON.stringify(userData));
    return { user: userData, token };
  },

  // Logout
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
  },

  // Get Current User (Me)
  getCurrentUser: async () => {
    // In a real app, this would verify the token with the backend
    const token = localStorage.getItem('authToken');
    if (!token) return null;

    // Verify "session"
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      return JSON.parse(storedUser);
    }
    return null;
  },

  // Forgot Password
  forgotPassword: async (email) => {
    await delay(1000);
    const users = getUsers();
    const user = users.find(u => u.email === email);
    
    if (!user) {
      // Security: Don't reveal if user exists
      return true;
    }
    
    // In real app: Send email. Here: Set a mock reset token
    const resetToken = `reset-${Date.now()}`;
    localStorage.setItem(`reset_token_${email}`, resetToken);
    
    console.log(`[DEV] Reset Token for ${email}: ${resetToken}`);
    return true;
  },

  // Reset Password
  resetPassword: async (token, newPassword) => {
    await delay(1000);
    // In real app, verify token against DB.
    // For mock, we'd need to know which email this token belongs to, 
    // but simplified: we'll just allow it if called correctly in this flow
    
    return true; 
  },

  // Update Profile
  updateProfile: async (userId, data) => {
    await delay(800);
    const users = getUsers();
    const index = users.findIndex(u => u.id === userId);
    
    if (index === -1) throw new Error('User not found');
    
    users[index] = { ...users[index], ...data };
    saveUsers(users);
    
    const updatedUser = { ...users[index] };
    delete updatedUser.password;
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    return updatedUser;
  },

  // Change Password
  changePassword: async (userId, currentPassword, newPassword) => {
    await delay(1000);
    const users = getUsers();
    const index = users.findIndex(u => u.id === userId);
    
    if (index === -1) throw new Error('User not found');
    
    if (users[index].password !== currentPassword) {
      throw new Error('Current password incorrect');
    }
    
    users[index].password = newPassword;
    saveUsers(users);
    return true;
  }
};
