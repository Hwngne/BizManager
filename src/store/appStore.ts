import { create } from 'zustand';
import type { Order, Product, Customer, Employee, Notification, PriceHistory } from '../types';
import {
  mockOrders,
  mockProducts,
  mockCustomers,
  mockEmployees,
  mockNotifications,
  mockPriceHistory,
} from '../data/mockData';

interface AppState {
  orders: Order[];
  products: Product[];
  customers: Customer[];
  employees: Employee[];
  notifications: Notification[];
  priceHistory: PriceHistory[];

  // Order actions
  addOrder: (order: Order) => void;
  updateOrder: (id: string, data: Partial<Order>) => void;
  cancelOrder: (id: string) => void;

  // Product actions
  addProduct: (product: Product) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Customer actions
  addCustomer: (customer: Customer) => void;
  updateCustomer: (id: string, data: Partial<Customer>) => void;

  // Employee actions
  addEmployee: (employee: Employee) => void;
  updateEmployee: (id: string, data: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  toggleEmployeeStatus: (id: string) => void;

  // Notification actions
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Price history actions
  addPriceHistory: (entry: PriceHistory) => void;

  // Computed helpers
  getUnreadNotificationsCount: () => number;
}

export const useAppStore = create<AppState>()((set, get) => ({
  orders: [...mockOrders],
  products: [...mockProducts],
  customers: [...mockCustomers],
  employees: [...mockEmployees],
  notifications: [...mockNotifications],
  priceHistory: [...mockPriceHistory],

  // Orders
  addOrder: (order) => set(state => ({ orders: [order, ...state.orders] })),
  updateOrder: (id, data) => set(state => ({
    orders: state.orders.map(o => o.id === id ? { ...o, ...data } : o),
  })),
  cancelOrder: (id) => set(state => ({
    orders: state.orders.map(o => o.id === id ? { ...o, status: 'cancelled' } : o),
  })),

  // Products
  addProduct: (product) => set(state => ({ products: [product, ...state.products] })),
  updateProduct: (id, data) => set(state => ({
    products: state.products.map(p => p.id === id ? { ...p, ...data } : p),
  })),
  deleteProduct: (id) => set(state => ({
    products: state.products.filter(p => p.id !== id),
  })),

  // Customers
  addCustomer: (customer) => set(state => ({ customers: [customer, ...state.customers] })),
  updateCustomer: (id, data) => set(state => ({
    customers: state.customers.map(c => c.id === id ? { ...c, ...data } : c),
  })),

  // Employees
  addEmployee: (employee) => set(state => ({ employees: [employee, ...state.employees] })),
  updateEmployee: (id, data) => set(state => ({
    employees: state.employees.map(e => e.id === id ? { ...e, ...data } : e),
  })),
  deleteEmployee: (id) => set(state => ({
    employees: state.employees.filter(e => e.id !== id),
  })),
  toggleEmployeeStatus: (id) => set(state => ({
    employees: state.employees.map(e =>
      e.id === id ? { ...e, status: e.status === 'active' ? 'inactive' : 'active' } : e
    ),
  })),

  // Notifications
  markNotificationRead: (id) => set(state => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n),
  })),
  markAllNotificationsRead: () => set(state => ({
    notifications: state.notifications.map(n => ({ ...n, read: true })),
  })),

  // Price history
  addPriceHistory: (entry) => set(state => ({
    priceHistory: [entry, ...state.priceHistory],
  })),

  // Computed
  getUnreadNotificationsCount: () => get().notifications.filter(n => !n.read).length,
}));
