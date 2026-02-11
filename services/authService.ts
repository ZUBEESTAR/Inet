
import { User } from '../types';

const USERS_KEY = 'inet_users';
const CURRENT_USER_KEY = 'inet_current_user';

// Safe Storage Helpers
const safeStorage = {
  getItem: (key: string) => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  },
  setItem: (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // Ignore
    }
  },
  removeItem: (key: string) => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      // Ignore
    }
  }
};

// Initialize default admin if not exists
const initAuth = () => {
  const users = safeStorage.getItem(USERS_KEY);
  if (!users) {
    const defaultAdmin: User = {
      id: 'admin-1',
      name: 'System Admin',
      email: 'admin@inetsolutions.in',
      company: 'InetSolutions',
      role: 'admin',
      status: 'active',
      password: 'admin', // Simple for demo
      createdAt: Date.now()
    };
    safeStorage.setItem(USERS_KEY, JSON.stringify([defaultAdmin]));
  }
};

// Safe initialization
try {
    initAuth();
} catch (e) {
    console.warn("Auth initialization failed (likely storage restriction)", e);
}

export const authService = {
  getUsers: (): User[] => {
    try {
      return JSON.parse(safeStorage.getItem(USERS_KEY) || '[]');
    } catch {
      return [];
    }
  },

  register: async (data: Omit<User, 'id' | 'role' | 'status' | 'createdAt'>): Promise<{ success: boolean; message: string }> => {
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate delay
    const users = authService.getUsers();
    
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

    users.push(newUser);
    safeStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true, message: 'Registration successful' };
  },

  login: async (email: string, password: string): Promise<{ success: boolean; user?: User; message: string }> => {
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate delay
    const users = authService.getUsers();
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

    safeStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return { success: true, user, message: 'Login successful' };
  },

  logout: () => {
    safeStorage.removeItem(CURRENT_USER_KEY);
  },

  getCurrentUser: (): User | null => {
    try {
      const userStr = safeStorage.getItem(CURRENT_USER_KEY);
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  },

  // Admin functions
  updateUserStatus: async (userId: string, status: 'active' | 'rejected'): Promise<void> => {
    const users = authService.getUsers();
    const updatedUsers = users.map(u => u.id === userId ? { ...u, status } : u);
    safeStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
  },

  createUser: async (userData: Omit<User, 'id' | 'createdAt'>): Promise<{ success: boolean; message: string }> => {
    const users = authService.getUsers();
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: 'User already exists' };
    }

    const newUser: User = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };

    users.push(newUser);
    safeStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true, message: 'User created successfully' };
  },

  updateUser: async (userId: string, data: Partial<User>): Promise<void> => {
    const users = authService.getUsers();
    const updatedUsers = users.map(u => u.id === userId ? { ...u, ...data } : u);
    safeStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
  },

  deleteUser: async (userId: string): Promise<void> => {
    const users = authService.getUsers();
    const updatedUsers = users.filter(u => u.id !== userId);
    safeStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
  }
};
