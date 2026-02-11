import { User } from '../types';

// STORAGE KEYS
const USERS_KEY = 'inet_db_users';
const CURRENT_USER_KEY = 'inet_current_user';

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Initial Admin User
const DEFAULT_ADMIN: User = {
  id: 'admin-1',
  name: 'System Admin',
  username: 'admin',
  email: 'admin@inetsolutions.in',
  company: 'InetSolutions',
  role: 'admin',
  status: 'active',
  password: 'admin', // In a real app, never store plain text
  createdAt: Date.now(),
  mobile: '0000000000'
};

export const authService = {
  // Initialize 'Database'
  init: () => {
    const users = localStorage.getItem(USERS_KEY);
    if (!users) {
      localStorage.setItem(USERS_KEY, JSON.stringify([DEFAULT_ADMIN]));
    }
  },

  getUsers: async (): Promise<User[]> => {
    await delay(500);
    const usersStr = localStorage.getItem(USERS_KEY);
    return usersStr ? JSON.parse(usersStr) : [DEFAULT_ADMIN];
  },

  register: async (data: Omit<User, 'id' | 'role' | 'status' | 'createdAt'>): Promise<{ success: boolean; message: string }> => {
    await delay(800);
    authService.init();
    
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    
    // Check duplicates
    if (users.find(u => u.email === data.email || u.username === data.username)) {
      return { success: false, message: 'User with this email or username already exists' };
    }

    const newUser: User = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      role: 'client',
      status: 'pending', // Pending approval
      createdAt: Date.now()
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    return { success: true, message: 'Registration successful! Please wait for admin approval.' };
  },

  createUser: async (data: any): Promise<{ success: boolean; message: string }> => {
    // Admin creating user directly
    await delay(500);
    authService.init();
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    
    const newUser: User = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };
    
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true, message: 'User created' };
  },

  login: async (identifier: string, password: string): Promise<{ success: boolean; user?: User; message: string }> => {
    await delay(600);
    authService.init();
    
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const user = users.find(u => (u.email === identifier || u.username === identifier) && u.password === password);

    if (user) {
      if (user.status !== 'active') {
        return { success: false, message: `Account is ${user.status}. Please contact support.` };
      }
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      return { success: true, user, message: 'Login successful' };
    }

    return { success: false, message: 'Invalid credentials' };
  },

  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getCurrentUser: (): User | null => {
    try {
      const userStr = localStorage.getItem(CURRENT_USER_KEY);
      return userStr ? JSON.parse(userStr) : null;
    } catch (e) {
      return null;
    }
  },

  updateUserStatus: async (userId: string, status: string): Promise<void> => {
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
      users[index].status = status as any;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  },

  updateUser: async (userId: string, data: Partial<User>): Promise<void> => {
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
      users[index] = { ...users[index], ...data };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  },

  deleteUser: async (userId: string): Promise<void> => {
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const filtered = users.filter(u => u.id !== userId);
    localStorage.setItem(USERS_KEY, JSON.stringify(filtered));
  }
};