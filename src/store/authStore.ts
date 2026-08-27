import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Role } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

// Mock users
const MOCK_USERS: (User & { password: string })[] = [
  { id: 'E001', name: 'Nguyễn Quốc Bảo', email: 'admin@bizmanager.vn', password: 'admin123', role: 'admin', department: 'Ban Giám đốc' },
  { id: 'E002', name: 'Trần Thị Minh Anh', email: 'minhanh@bizmanager.vn', password: 'manager123', role: 'manager', department: 'Kinh doanh' },
  { id: 'E004', name: 'Phạm Ngọc Hà', email: 'ngochang@bizmanager.vn', password: 'staff123', role: 'staff', department: 'Kinh doanh' },
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string): Promise<boolean> => {
        await new Promise(resolve => setTimeout(resolve, 800)); // simulate API
        const found = MOCK_USERS.find(u => u.email === email && u.password === password);
        if (found) {
          const { password: _, ...user } = found;
          set({ user, isAuthenticated: true });
          return true;
        }
        return false;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'biz-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

export const hasPermission = (role: Role, action: string): boolean => {
  const permissions: Record<Role, string[]> = {
    admin: ['*'],
    manager: ['dashboard', 'orders', 'products', 'customers', 'reports', 'employees.view', 'employees.edit'],
    staff: ['orders.view', 'orders.edit', 'products.view', 'customers.view'],
  };

  const perms = permissions[role];
  if (perms.includes('*')) return true;
  return perms.some(p => p === action || p.startsWith(action.split('.')[0] + '.'));
};
