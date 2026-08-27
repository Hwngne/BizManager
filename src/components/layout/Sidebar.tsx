import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingCart, Package, Users, UserCheck,
  Tag, BarChart3, Settings, ChevronLeft, ChevronRight, X
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, requiredRoles: ['admin', 'manager', 'staff'] },
  { path: '/orders', label: 'Đơn hàng', icon: ShoppingCart, requiredRoles: ['admin', 'manager', 'staff'] },
  { path: '/products', label: 'Sản phẩm', icon: Package, requiredRoles: ['admin', 'manager', 'staff'] },
  { path: '/customers', label: 'Khách hàng', icon: Users, requiredRoles: ['admin', 'manager', 'staff'] },
  { path: '/employees', label: 'Nhân viên', icon: UserCheck, requiredRoles: ['admin', 'manager'] },
  { path: '/pricing', label: 'Bảng giá', icon: Tag, requiredRoles: ['admin', 'manager'] },
  { path: '/reports', label: 'Báo cáo', icon: BarChart3, requiredRoles: ['admin', 'manager'] },
  { path: '/settings', label: 'Cài đặt', icon: Settings, requiredRoles: ['admin'] },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, mobileOpen, onMobileClose }) => {
  const { user } = useAuthStore();
  const location = useLocation();

  const visibleItems = navItems.filter(item =>
    user && item.requiredRoles.includes(user.role)
  );

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-[18px] border-b border-slate-100 ${
        collapsed ? 'justify-center' : ''
      }`}>
        <div style={{
          width: 32, height: 32, flexShrink: 0,
          background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
          borderRadius: 9,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 10px rgba(37,99,235,0.35)',
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="font-bold text-slate-900 text-sm leading-tight tracking-tight">BizManager</p>
            <p className="text-xs text-slate-400">Quản lý doanh nghiệp</p>
          </div>
        )}
        <button
          className="ml-auto lg:hidden p-1 rounded-lg text-slate-400 hover:bg-slate-100"
          onClick={onMobileClose}
        >
          <X size={18} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {visibleItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onMobileClose}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? 'sidebar-item-active' : ''} ${collapsed ? 'justify-center px-2' : ''}`
            }
          >
            <item.icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User info */}
      {!collapsed && user && (
        <div className="px-3 py-3 border-t border-slate-100">
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50">
            <div style={{
              width: 28, height: 28, flexShrink: 0,
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'white' }}>
                {user.name.split(' ').map((w: string) => w[0]).slice(-2).join('')}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900 truncate">{user.name}</p>
              <p className="text-xs text-slate-400">
                {user.role === 'admin' ? 'Quản trị viên' : user.role === 'manager' ? 'Quản lý' : 'Nhân viên'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Collapse button desktop */}
      <button
        onClick={onToggle}
        className="hidden lg:flex items-center justify-center w-full p-3 border-t border-slate-100 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Mobile sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-100 shadow-modal transform transition-transform duration-200 lg:hidden ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <SidebarContent />
      </aside>

      {/* Desktop sidebar */}
      <aside className={`hidden lg:flex flex-col bg-white border-r border-slate-100 transition-all duration-200 flex-shrink-0 ${
        collapsed ? 'w-16' : 'w-60'
      }`}>
        <SidebarContent />
      </aside>
    </>
  );
};
