
import { User } from '../types';

// In a real MySQL setup, this would be your Node.js/Express API URL
const API_BASE_URL = '/api'; 

// Mock implementation that simulates an API talking to MySQL
// Replace these with real fetch(API_BASE_URL + '/...') calls
export const authService = {
  getUsers: async (): Promise<User[]> => {
    // Real: const response = await fetch(`${API_BASE_URL}/users`); return response.json();
    const usersStr = localStorage.getItem('inet_users');
    return usersStr ? JSON.parse(usersStr) : [];
  },

  register: async (data: Omit<User, 'id' | 'role' | 'status' | 'createdAt'>): Promise<{ success: boolean; message: string }> => {
    // Real: POST to /api/register
    await new Promise(resolve => setTimeout(resolve, 800));
    const users = await authService.getUsers();
    
    if (users.find(u => u.email === data.email)) {
      return { success: false, message: 'Email already registered' };
    }

    const newUser: User = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      role: 'client',
      status: 'pending',
      createdAt: Date.now()
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem('inet_users', JSON.stringify(updatedUsers));
    return { success: true, message: 'Registration successful' };
  },

  login: async (email: string, password: string): Promise<{ success: boolean; user?: User; message: string }> => {
    // Real: POST to /api/login
    await new Promise(resolve => setTimeout(resolve, 800));
    const users = await authService.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return { success: false, message: 'Invalid credentials' };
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
    const userStr = localStorage.getItem('inet_current_user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Admin functions
  updateUserStatus: async (userId: string, status: 'active' | 'rejected'): Promise<void> => {
    // Real: PATCH to /api/users/:id/status
    const users = await authService.getUsers();
    const updatedUsers = users.map(u => u.id === userId ? { ...u, status } : u);
    localStorage.setItem('inet_users', JSON.stringify(updatedUsers));
  },

  createUser: async (userData: Omit<User, 'id' | 'createdAt'>): Promise<{ success: boolean; message: string }> => {
    // Real: POST to /api/users
    const users = await authService.getUsers();
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: 'User already exists' };
    }

    const newUser: User = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem('inet_users', JSON.stringify(updatedUsers));
    return { success: true, message: 'User created successfully' };
  },

  updateUser: async (userId: string, data: Partial<User>): Promise<void> => {
    // Real: PUT to /api/users/:id
    const users = await authService.getUsers();
    const updatedUsers = users.map(u => u.id === userId ? { ...u, ...data } : u);
    localStorage.setItem('inet_users', JSON.stringify(updatedUsers));
  },

  deleteUser: async (userId: string): Promise<void> => {
    // Real: DELETE /api/users/:id
    const users = await authService.getUsers();
    const updatedUsers = users.filter(u => u.id !== userId);
    localStorage.setItem('inet_users', JSON.stringify(updatedUsers));
  }
};
