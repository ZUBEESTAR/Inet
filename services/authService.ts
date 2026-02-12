import { User } from '../types';

const API_BASE = '/api';

export const authService = {
  // Init is no longer strictly needed but kept for compatibility
  init: () => {},

  getUsers: async (): Promise<User[]> => {
    try {
      const response = await fetch(`${API_BASE}/users`);
      return await response.json();
    } catch (error) {
      console.error("Failed to fetch users", error);
      return [];
    }
  },

  register: async (data: any): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return await response.json();
    } catch (error) {
      return { success: false, message: 'Network error during registration' };
    }
  },

  createUser: async (data: any): Promise<{ success: boolean; message: string }> => {
    // Admin creating user uses the same register endpoint internally or a specific admin one
    // Reuse register logic for now
    return authService.register(data);
  },

  login: async (identifier: string, password: string): Promise<{ success: boolean; user?: User; message: string }> => {
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password })
      });
      
      const result = await response.json();
      
      if (result.success && result.user) {
        localStorage.setItem('inet_current_user', JSON.stringify(result.user));
      }
      return result;
    } catch (error) {
      return { success: false, message: 'Network connection failed' };
    }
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

  updateUserStatus: async (userId: string, status: string): Promise<void> => {
    await fetch(`${API_BASE}/users/${userId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
  },

  updateUser: async (userId: string, data: Partial<User>): Promise<void> => {
    // Basic implementation - in real app would use PUT endpoint
    console.log("Update user not fully implemented in demo API", userId, data);
  },

  deleteUser: async (userId: string): Promise<void> => {
    await fetch(`${API_BASE}/users/${userId}`, {
      method: 'DELETE'
    });
  }
};
