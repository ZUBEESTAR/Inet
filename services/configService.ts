
import { AppConfig, ThemeColor } from '../types';
import { SERVICES } from '../constants';

const CONFIG_KEY = 'inet_app_config';

const THEMES: Record<ThemeColor, Record<string, string>> = {
  indigo: {
    '--brand-50': '#eef2ff',
    '--brand-100': '#e0e7ff',
    '--brand-200': '#c7d2fe',
    '--brand-300': '#a5b4fc',
    '--brand-400': '#818cf8',
    '--brand-500': '#6366f1',
    '--brand-600': '#4f46e5',
    '--brand-700': '#4338ca',
    '--brand-800': '#3730a3',
    '--brand-900': '#312e81',
    '--brand-950': '#1e1b4b',
  },
  blue: {
    '--brand-50': '#eff6ff',
    '--brand-100': '#dbeafe',
    '--brand-200': '#bfdbfe',
    '--brand-300': '#93c5fd',
    '--brand-400': '#60a5fa',
    '--brand-500': '#3b82f6',
    '--brand-600': '#2563eb',
    '--brand-700': '#1d4ed8',
    '--brand-800': '#1e40af',
    '--brand-900': '#1e3a8a',
    '--brand-950': '#172554',
  },
  purple: {
    '--brand-50': '#faf5ff',
    '--brand-100': '#f3e8ff',
    '--brand-200': '#e9d5ff',
    '--brand-300': '#d8b4fe',
    '--brand-400': '#c084fc',
    '--brand-500': '#a855f7',
    '--brand-600': '#9333ea',
    '--brand-700': '#7e22ce',
    '--brand-800': '#6b21a8',
    '--brand-900': '#581c87',
    '--brand-950': '#3b0764',
  },
  emerald: {
    '--brand-50': '#ecfdf5',
    '--brand-100': '#d1fae5',
    '--brand-200': '#a7f3d0',
    '--brand-300': '#6ee7b7',
    '--brand-400': '#34d399',
    '--brand-500': '#10b981',
    '--brand-600': '#059669',
    '--brand-700': '#047857',
    '--brand-800': '#065f46',
    '--brand-900': '#064e3b',
    '--brand-950': '#022c22',
  },
  rose: {
    '--brand-50': '#fff1f2',
    '--brand-100': '#ffe4e6',
    '--brand-200': '#fecdd3',
    '--brand-300': '#fda4af',
    '--brand-400': '#fb7185',
    '--brand-500': '#f43f5e',
    '--brand-600': '#e11d48',
    '--brand-700': '#be123c',
    '--brand-800': '#9f1239',
    '--brand-900': '#881337',
    '--brand-950': '#4c0519',
  },
  amber: {
    '--brand-50': '#fffbeb',
    '--brand-100': '#fef3c7',
    '--brand-200': '#fde68a',
    '--brand-300': '#fcd34d',
    '--brand-400': '#fbbf24',
    '--brand-500': '#f59e0b',
    '--brand-600': '#d97706',
    '--brand-700': '#b45309',
    '--brand-800': '#92400e',
    '--brand-900': '#78350f',
    '--brand-950': '#451a03',
  }
};

const DEFAULT_CONFIG: AppConfig = {
  theme: 'indigo',
  activeTools: {
    seo: true,
    analytics: true,
    security: true,
    image: true,
    prompts: true,
    video: true,
  },
  activeServices: SERVICES.reduce((acc, s) => ({ ...acc, [s.id]: true }), {} as Record<string, boolean>)
};

// Safe Storage Helper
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
  }
};

export const configService = {
  getConfig: (): AppConfig => {
    try {
      const stored = safeStorage.getItem(CONFIG_KEY);
      if (!stored) return DEFAULT_CONFIG;
      // Merge stored config with defaults to ensure new keys (like 'prompts', 'video') exist if older config is stored
      const parsed = JSON.parse(stored);
      return { 
        ...DEFAULT_CONFIG, 
        ...parsed, 
        activeTools: { ...DEFAULT_CONFIG.activeTools, ...parsed.activeTools } 
      };
    } catch {
      return DEFAULT_CONFIG;
    }
  },

  updateConfig: (newConfig: Partial<AppConfig>) => {
    const current = configService.getConfig();
    const updated = { ...current, ...newConfig };
    safeStorage.setItem(CONFIG_KEY, JSON.stringify(updated));
    configService.applyTheme(updated.theme);
    window.dispatchEvent(new Event('configChange'));
    return updated;
  },

  applyTheme: (color: ThemeColor) => {
    const palette = THEMES[color];
    const root = document.documentElement;
    Object.entries(palette).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  },

  init: () => {
    const config = configService.getConfig();
    configService.applyTheme(config.theme);
  }
};
