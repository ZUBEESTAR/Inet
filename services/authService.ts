
import { User } from '../types';

// Mock implementation that simulates an API talking to a database
const DEFAULT_ADMIN: User = {
  id: 'admin-1',
  name: 'System Admin',
  username: 'admin',
  email: 'admin@inetsolutions.in',
  company: 'InetSolutions',
  password: 'admin',
  role: 'admin',
  status: 'active',
  createdAt: 1710000000000
};

export const authService = {
  getUsers: async (): Promise<User[]> => {
    let users: User[] = [];
    try {
      const usersStr = localStorage.getItem('inet_users');
      if (usersStr) {
        users = JSON.parse(usersStr);
      }
    } catch (e) {
      console.warn("Failed to parse users from localStorage, resetting to empty list.", e);
      users = [];
    }
    
    // Ensure data is an array
    if (!Array.isArray(users)) {
      users = [];
    }
    
    // Bootstrap: Ensure at least the default admin exists in the list (case-insensitive check)
    const hasAdmin = users.some(u => 
      u.email.toLowerCase() === DEFAULT_ADMIN.email.toLowerCase() || 
      u.username.toLowerCase() === DEFAULT_ADMIN.username.toLowerCase()
    );
    
    if (!hasAdmin) {
      users = [DEFAULT_ADMIN, ...users];
      localStorage.setItem('inet_users', JSON.stringify(users));
    }
    
    return users;
  },

  register: async (data: Omit<User, 'id' | 'role' | 'status' | 'createdAt'>): Promise<{ success: boolean; message: string }> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const users = await authService.getUsers();
    
    const normalizedEmail = data.email.trim().toLowerCase();
    const normalizedUsername = data.username.trim().toLowerCase();
    
    if (users.some(u => u.email.toLowerCase() === normalizedEmail)) {
      return { success: false, message: 'Email already registered' };
    }

    if (users.some(u => u.username.toLowerCase() === normalizedUsername)) {
      return { success: false, message: 'Username already taken' };
    }

    const newUser: User = {
      ...data,
      email: normalizedEmail,
      username: normalizedUsername,
      id: Math.random().toString(36).substr(2, 9),
      role: 'client',
      status: 'pending',
      createdAt: Date.now()
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem('inet_users', JSON.stringify(updatedUsers));
    return { success: true, message: 'Registration successful' };
  },

  login: async (identifier: string, password: string): Promise<{ success: boolean; user?: User; message: string }> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const users = await authService.getUsers();
    const cleanIdentifier = identifier.trim().toLowerCase();
    const cleanPassword = password.trim();
    
    // Find user with case-insensitive email OR username and exact password match
    const user = users.find(u => 
      (u.email.toLowerCase() === cleanIdentifier || u.username.toLowerCase() === cleanIdentifier) && 
      u.password === cleanPassword
    );

    if (!user) {
      return { success: false, message: 'Invalid credentials. Please use User or Email and correct password.' };
    }

    if (user.status === 'pending') {
      return { success: false, message: 'Account is pending admin approval' };
    }

    if (user.status === 'rejected') {
      return { success: false, message: 'Account has been suspended or rejected' };
    }

    localStorage.setItem('inet_current_user', JSON.stringify(user));
    return { success: true, user, message: 'Login successful' };
  },

  logout: () => {
    localStorage.removeItem('inet_current_user');
  },

  getCurrentUser: (): User | null => {
    try {
      const userStr = localStorage.getItem('inet_current_user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (e) {
      return null;
    }
  },

  // Admin functions
  updateUserStatus: async (userId: string, status: 'active' | 'rejected' | 'pending'): Promise<void> => {
    const users = await authService.getUsers();
    const updatedUsers = users.map(u => u.id === userId ? { ...u, status } : u);
    localStorage.setItem('inet_users', JSON.stringify(updatedUsers));
  },

  createUser: async (userData: Omit<User, 'id' | 'createdAt'>): Promise<{ success: boolean; message: string }> => {
    const users = await authService.getUsers();
    const normalizedEmail = userData.email.trim().toLowerCase();
    const normalizedUsername = userData.username.trim().toLowerCase();
    
    if (users.some(u => u.email.toLowerCase() === normalizedEmail)) {
      return { success: false, message: 'Email already exists' };
    }

    if (users.some(u => u.username.toLowerCase() === normalizedUsername)) {
      return { success: false, message: 'Username already exists' };
    }

    const newUser: User = {
      ...userData,
      email: normalizedEmail,
      username: normalizedUsername,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem('inet_users', JSON.stringify(updatedUsers));
    return { success: true, message: 'User created successfully' };
  },

  updateUser: async (userId: string, data: Partial<User>): Promise<void> => {
    const users = await authService.getUsers();
    const updatedUsers = users.map(u => u.id === userId ? { ...u, ...data } : u);
    localStorage.setItem('inet_users', JSON.stringify(updatedUsers));
  },

  deleteUser: async (userId: string): Promise<void> => {
    const users = await authService.getUsers();
    const updatedUsers = users.filter(u => u.id !== userId);
    localStorage.setItem('inet_users', JSON.stringify(updatedUsers));
  }
};
