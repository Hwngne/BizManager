import React, { useState } from 'react';
import {
  ShoppingCart, Package, Users, UserCheck, TrendingUp, TrendingDown,
  DollarSign, Clock, CheckCircle, XCircle, Star, ArrowRight, RefreshCw
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useAppStore } from '../../store/appStore';
import { formatCurrency, getOrderStatusColor, getOrderStatusLabel, revenueByMonth, revenueByDay } from '../../data/mockData';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { toast } from 'sonner';


type RevenueFilter = 'day' | 'month';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ChartData = any[];

const COLORS = ['#F59E0B', '#2563EB', '#8B5CF6', '#DC2626'];
const STATUS_COLORS = {
  pending: '#F59E0B',
  confirmed: '#3B82F6',
  processing: '#8B5CF6',
  shipping: '#06B6D4',
  completed: '#16A34A',
  cancelled: '#DC2626',
};

export const DashboardPage: React.FC = () => {
  const { orders, products, customers, employees, addOrder } = useAppStore();
  const [revenueFilter, setRevenueFilter] = useState<RevenueFilter>('month');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Dynamic Date calculation
  // We get the actual current date, but if our mock DB is static, we fallback to the date of the latest order in store to show data.
  const latestOrderDate = orders.length > 0 ? orders[0].createdAt.split(' ')[0] : '2026-08-25';
  const todayStr = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const activeDateStr = orders.some(o => o.createdAt.startsWith(todayStr)) ? todayStr : latestOrderDate;

  // Format display date: YYYY-MM-DD -> DD/MM/YYYY
  const displayDate = (() => {
    const parts = activeDateStr.split('-');
    if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
    return parts[0];
  })();

  // KPI calculations
  const totalRevenue = orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.total, 0);
  const todayOrders = orders.filter(o => o.createdAt.startsWith(activeDateStr));
  const todayRevenue = todayOrders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const processingOrders = orders.filter(o => ['confirmed', 'processing', 'shipping'].includes(o.status)).length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;
  const availableProducts = products.filter(p => p.status === 'available').length;
  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock <= 5).length;
  const activeEmployees = employees.filter(e => e.status === 'active').length;

  // Refresh handler - Simulates fetching new real-time orders
  const handleRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Randomly generate a new simulated order
    if (products.length > 0 && customers.length > 0 && employees.length > 0) {
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      const randomCustomer = customers[Math.floor(Math.random() * customers.length)];
      const randomEmployee = employees[Math.floor(Math.random() * employees.length)];
      
      const newOrderId = `ORD-${Math.floor(100 + Math.random() * 900)}`;
      const quantity = Math.floor(Math.random() * 2) + 1;
      const total = randomProduct.salePrice * quantity;

      addOrder({
        id: newOrderId,
        customerId: randomCustomer.id,
        customerName: randomCustomer.name,
        employeeId: randomEmployee.id,
        employeeName: randomEmployee.name,
        items: [
          {
            productId: randomProduct.id,
            productName: randomProduct.name,
            quantity,
            unitPrice: randomProduct.salePrice
          }
        ],
        total,
        paymentMethod: 'bank_transfer',
        status: 'pending',
        createdAt: activeDateStr
      });

      toast.success(`Hệ thống vừa nhận 1 đơn hàng mới (${newOrderId})!`);
    } else {
      toast.success('Dữ liệu đã được cập nhật mới nhất');
    }

    setIsRefreshing(false);
  };

  // Order status distribution
  const orderStatusData = [
    { name: 'Chờ xử lý', value: pendingOrders, color: STATUS_COLORS.pending },
    { name: 'Đang xử lý', value: processingOrders, color: STATUS_COLORS.processing },
    { name: 'Hoàn thành', value: completedOrders, color: STATUS_COLORS.completed },
    { name: 'Đã hủy', value: cancelledOrders, color: STATUS_COLORS.cancelled },
  ].filter(d => d.value > 0);

  // Top products
  const topProducts = [...products]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  // Recent orders
  const recentOrders = [...orders].slice(0, 8);

  const chartData: ChartData = revenueFilter === 'month' ? revenueByMonth : revenueByDay;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-slate-100 rounded-xl shadow-card-md p-3">
          <p className="text-xs font-semibold text-slate-900 mb-1">{label}</p>
          {payload.map((p: any) => (
            <p key={p.name} className="text-xs text-slate-500">
              <span style={{ color: p.color }}>●</span> {formatCurrency(p.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="text-muted mt-0.5">Tổng quan tình hình kinh doanh — {displayDate}</p>
        </div>
        <button 
          onClick={handleRefresh} 
          disabled={isRefreshing}
          className="btn btn-secondary btn-sm gap-1.5"
        >
          <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
          <span className="hidden sm:inline">{isRefreshing ? 'Đang làm mới...' : 'Làm mới'}</span>
        </button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {/* Total Revenue */}
        <div className="card p-5 col-span-2 lg:col-span-1 xl:col-span-1">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
              <DollarSign size={20} className="text-primary-600" />
            </div>
            <div className="flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg text-success-700 bg-success-50">
              <TrendingUp size={12} />
              +12%
            </div>
          </div>
          <p className="text-xl font-bold text-slate-900">{formatCurrency(totalRevenue)}</p>
          <p className="text-sm font-medium text-slate-600 mt-0.5">Tổng doanh thu</p>
          <p className="text-xs text-slate-400 mt-0.5">So với tháng trước</p>
        </div>

        {/* Today Revenue */}
        <div className="card p-5">
          <div className="w-10 h-10 bg-success-50 rounded-xl flex items-center justify-center mb-3">
            <TrendingUp size={20} className="text-success-600" />
          </div>
          <p className="text-xl font-bold text-slate-900">{formatCurrency(todayRevenue)}</p>
          <p className="text-sm font-medium text-slate-600 mt-0.5">Hôm nay</p>
          <p className="text-xs text-slate-400 mt-0.5">{todayOrders.length} đơn hàng</p>
        </div>

        {/* Pending */}
        <div className="card p-5">
          <div className="w-10 h-10 bg-warning-50 rounded-xl flex items-center justify-center mb-3">
            <Clock size={20} className="text-warning-600" />
          </div>
          <p className="text-xl font-bold text-slate-900">{pendingOrders}</p>
          <p className="text-sm font-medium text-slate-600 mt-0.5">Chờ xử lý</p>
          <p className="text-xs text-slate-400 mt-0.5">Cần xử lý ngay</p>
        </div>

        {/* Total Orders */}
        <div className="card p-5">
          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center mb-3">
            <ShoppingCart size={20} className="text-purple-600" />
          </div>
          <p className="text-xl font-bold text-slate-900">{orders.length}</p>
          <p className="text-sm font-medium text-slate-600 mt-0.5">Tổng đơn hàng</p>
          <p className="text-xs text-success-600 mt-0.5">{completedOrders} hoàn thành</p>
        </div>

        {/* Products */}
        <div className="card p-5">
          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center mb-3">
            <Package size={20} className="text-slate-600" />
          </div>
          <p className="text-xl font-bold text-slate-900">{products.length}</p>
          <p className="text-sm font-medium text-slate-600 mt-0.5">Sản phẩm</p>
          {lowStockProducts > 0 && (
            <p className="text-xs text-warning-600 mt-0.5">{lowStockProducts} sắp hết hàng</p>
          )}
        </div>
      </div>

      {/* Second row KPIs */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-success-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <CheckCircle size={20} className="text-success-600" />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900">{completedOrders}</p>
            <p className="text-xs text-slate-500">Đơn hoàn thành</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-danger-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <XCircle size={20} className="text-danger-600" />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900">{cancelledOrders}</p>
            <p className="text-xs text-slate-500">Đơn đã hủy</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Users size={20} className="text-primary-600" />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900">{customers.length}</p>
            <p className="text-xs text-slate-500">Khách hàng</p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="card p-6 xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="section-title">Doanh thu</h2>
              <p className="text-muted">Theo thời gian</p>
            </div>
            <div className="flex rounded-xl border border-slate-200 overflow-hidden">
              {(['day', 'month'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setRevenueFilter(f)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    revenueFilter === f
                      ? 'bg-primary-600 text-white'
                      : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {f === 'day' ? '7 ngày' : '12 tháng'}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis
                dataKey={revenueFilter === 'day' ? 'day' : 'month'}
                tick={{ fontSize: 11, fill: '#94A3B8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#94A3B8' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(0)}M` : v}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#2563EB"
                strokeWidth={2}
                fill="url(#colorRevenue)"
                dot={false}
                activeDot={{ r: 4, fill: '#2563EB' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Order Status Pie */}
        <div className="card p-6">
          <div className="mb-6">
            <h2 className="section-title">Trạng thái đơn hàng</h2>
            <p className="text-muted">Phân bổ theo trạng thái</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={orderStatusData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {orderStatusData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(val: any) => [`${val} đơn`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {orderStatusData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="section-title">Sản phẩm bán chạy</h2>
              <p className="text-muted">Top 5 sản phẩm</p>
            </div>
            <Star size={18} className="text-warning-500" />
          </div>
          <div className="space-y-3">
            {topProducts.map((product, i) => (
              <div key={product.id} className="flex items-center gap-3">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  i === 0 ? 'bg-warning-50 text-warning-700' :
                  i === 1 ? 'bg-slate-100 text-slate-600' :
                  i === 2 ? 'bg-orange-50 text-orange-700' :
                  'bg-slate-50 text-slate-500'
                }`}>
                  {i + 1}
                </span>
                <img src={product.image} alt={product.name} className="w-9 h-9 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{product.name}</p>
                  <p className="text-xs text-slate-400">{product.category}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-semibold text-slate-900">{product.sold} đã bán</p>
                  <p className="text-xs text-slate-400">{formatCurrency(product.salePrice)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="section-title">Đơn hàng gần đây</h2>
              <p className="text-muted">8 đơn hàng mới nhất</p>
            </div>
          </div>
          <div className="space-y-2.5">
            {recentOrders.map(order => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <div className="flex items-center gap-3">
                  <Avatar name={order.customerName} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{order.customerName}</p>
                    <p className="text-xs text-slate-400">{order.id} · {order.createdAt}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={
                    order.status === 'completed' ? 'green' :
                    order.status === 'cancelled' ? 'red' :
                    order.status === 'pending' ? 'yellow' : 'blue'
                  }>
                    {getOrderStatusLabel(order.status)}
                  </Badge>
                  <span className="text-sm font-semibold text-slate-900 hidden sm:block">
                    {formatCurrency(order.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
