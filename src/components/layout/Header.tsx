import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Bell, Search, ChevronDown, LogOut, Menu, Settings } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useAppStore } from '../../store/appStore';
import { formatCurrency } from '../../data/mockData';


const breadcrumbMap: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/orders': 'Đơn hàng',
  '/products': 'Sản phẩm',
  '/customers': 'Khách hàng',
  '/employees': 'Nhân viên',
  '/pricing': 'Bảng giá',
  '/reports': 'Báo cáo & Thống kê',
  '/settings': 'Cài đặt',
};

interface HeaderProps {
  onMobileMenuOpen: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMobileMenuOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const { notifications, markNotificationRead, markAllNotificationsRead, getUnreadNotificationsCount } = useAppStore();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const unreadCount = getUnreadNotificationsCount();
  const currentPage = breadcrumbMap[location.pathname] || 'Trang';

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const notifTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      order: '📦', product: '🏷️', employee: '👤', price: '💰', system: '⚙️'
    };
    return icons[type] || '🔔';
  };

  return (
    <header className="bg-white border-b border-slate-100 px-4 md:px-6 py-3 flex items-center gap-4 flex-shrink-0">
      {/* Mobile menu button */}
      <button
        className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        onClick={onMobileMenuOpen}
      >
        <Menu size={20} />
      </button>

      {/* Breadcrumb */}
      <div className="hidden md:flex items-center gap-2 text-sm">
        <span className="text-slate-400">BizManager</span>
        <span className="text-slate-300">/</span>
        <span className="font-medium text-slate-900">{currentPage}</span>
      </div>
      <h1 className="md:hidden font-semibold text-slate-900 text-base">{currentPage}</h1>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div className="hidden md:block relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Tìm kiếm..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="input pl-9 w-56 h-9 text-sm"
        />
      </div>

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-danger-600 text-white text-xs rounded-full flex items-center justify-center font-medium">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>

        {showNotifications && (
          <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-modal border border-slate-100 z-50 animate-slide-up">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900 text-sm">Thông báo</h3>
              {unreadCount > 0 && (
                <button
                  onClick={markAllNotificationsRead}
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                >
                  Đánh dấu tất cả đã đọc
                </button>
              )}
            </div>
            <div className="max-h-72 overflow-y-auto">
              {notifications.slice(0, 8).map(n => (
                <button
                  key={n.id}
                  onClick={() => markNotificationRead(n.id)}
                  className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 ${
                    !n.read ? 'bg-primary-50/30' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-base mt-0.5">{notifTypeIcon(n.type)}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${!n.read ? 'font-semibold text-slate-900' : 'font-medium text-slate-700'}`}>
                        {n.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                    </div>
                    {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-primary-600 mt-1.5 flex-shrink-0" />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* User menu */}
      <div className="relative" ref={userRef}>
        <button
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-slate-100 transition-colors"
        >
          {user && (
            <div style={{
              width: 30, height: 30, flexShrink: 0,
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(37,99,235,0.3)',
            }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'white' }}>
                {user.name.split(' ').map((w: string) => w[0]).slice(-2).join('')}
              </span>
            </div>
          )}
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-slate-900 leading-tight">{user?.name}</p>
            <p className="text-xs text-slate-400">
              {user?.role === 'admin' ? 'Admin' : user?.role === 'manager' ? 'Manager' : 'Staff'}
            </p>
          </div>
          <ChevronDown size={14} className="text-slate-400 hidden md:block" />
        </button>

        {showUserMenu && (
          <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-modal border border-slate-100 z-50 animate-slide-up overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100">
              <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
              <p className="text-xs text-slate-400">{user?.email}</p>
            </div>
            <div className="p-1.5">
              <button
                onClick={() => { navigate('/settings'); setShowUserMenu(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-xl transition-colors"
              >
                <Settings size={15} /> Cài đặt tài khoản
              </button>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-danger-600 hover:bg-danger-50 rounded-xl transition-colors"
              >
                <LogOut size={15} /> Đăng xuất
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
