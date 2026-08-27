// ============================================================
// TYPES
// ============================================================

export type Role = 'admin' | 'manager' | 'staff';

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipping' | 'completed' | 'cancelled';

export type ProductStatus = 'available' | 'out_of_stock' | 'inactive';

export type EmployeeStatus = 'active' | 'inactive';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  department: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  costPrice: number;
  salePrice: number;
  stock: number;
  status: ProductStatus;
  image?: string;
  updatedAt: string;
  sold: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  lastOrder?: string;
  joinedAt: string;
  avatar?: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  department: string;
  position: string;
  startDate: string;
  status: EmployeeStatus;
  avatar?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  employeeId: string;
  employeeName: string;
  items: OrderItem[];
  total: number;
  paymentMethod: 'cash' | 'bank_transfer' | 'credit_card' | 'e_wallet';
  status: OrderStatus;
  createdAt: string;
  notes?: string;
}

export interface PriceHistory {
  id: string;
  productId: string;
  productName: string;
  oldCostPrice: number;
  newCostPrice: number;
  oldSalePrice: number;
  newSalePrice: number;
  updatedBy: string;
  updatedAt: string;
  reason?: string;
}

export interface Notification {
  id: string;
  type: 'order' | 'product' | 'employee' | 'price' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}
