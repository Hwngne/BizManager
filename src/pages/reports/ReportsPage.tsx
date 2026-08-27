import React, { useState } from 'react';
import { Download, TrendingUp, BarChart3, Package, Users } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useAppStore } from '../../store/appStore';
import { formatCurrency, revenueByMonth } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { toast } from 'sonner';

type DateRange = 'today' | 'week' | 'month' | 'year';

const COLORS = ['#2563EB', '#16A34A', '#F59E0B', '#DC2626', '#8B5CF6', '#06B6D4'];

export const ReportsPage: React.FC = () => {
  const { orders, products, customers, employees } = useAppStore();
  const [dateRange, setDateRange] = useState<DateRange>('month');

  // Stats
  const completedOrders = orders.filter(o => o.status === 'completed');
  const totalRevenue = completedOrders.reduce((s, o) => s + o.total, 0);
  const totalProfit = totalRevenue * 0.24; // ~24% margin
  const cancelledOrders = orders.filter(o => o.status === 'cancelled');
  const cancelRate = orders.length > 0 ? (cancelledOrders.length / orders.length * 100).toFixed(1) : '0';

  // Revenue by category
  const revenueByCategory: Record<string, number> = {};
  orders.filter(o => o.status === 'completed').forEach(order => {
    order.items.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      const category = product?.category || 'Khác';
      revenueByCategory[category] = (revenueByCategory[category] || 0) + item.unitPrice * item.quantity;
    });
  });
  const categoryData = Object.entries(revenueByCategory)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  // Revenue by employee
  const revenueByEmployee: Record<string, { name: string; revenue: number; orders: number }> = {};
  orders.filter(o => o.status === 'completed').forEach(order => {
    if (!revenueByEmployee[order.employeeId]) {
      revenueByEmployee[order.employeeId] = { name: order.employeeName, revenue: 0, orders: 0 };
    }
    revenueByEmployee[order.employeeId].revenue += order.total;
    revenueByEmployee[order.employeeId].orders += 1;
  });
  const employeeData = Object.values(revenueByEmployee)
    .sort((a, b) => b.revenue - a.revenue);

  // Top products
  const topProducts = [...products].sort((a, b) => b.sold - a.sold).slice(0, 8);
  const slowProducts = [...products].filter(p => p.sold > 0).sort((a, b) => a.sold - b.sold).slice(0, 5);

  const handleExport = (format: string) => {
    toast.success(`Đang xuất báo cáo dạng ${format}...`);
    setTimeout(() => toast.success(`Xuất ${format} thành công!`), 1500);
  };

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Báo cáo & Thống kê</h1>
          <p className="text-muted">Thống kê hoạt động kinh doanh</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => handleExport('CSV')}><Download size={14} /> CSV</Button>
          <Button variant="outline" size="sm" onClick={() => handleExport('Excel')}><Download size={14} /> Excel</Button>
          <Button variant="outline" size="sm" onClick={() => handleExport('PDF')}><Download size={14} /> PDF</Button>
        </div>
      </div>

      {/* Date range tabs */}
      <div className="flex rounded-xl border border-slate-200 overflow-hidden w-fit">
        {[{ id: 'today', label: 'Hôm nay' }, { id: 'week', label: 'Tuần này' }, { id: 'month', label: 'Tháng này' }, { id: 'year', label: 'Năm này' }].map(r => (
          <button key={r.id} onClick={() => setDateRange(r.id as DateRange)}
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              dateRange === r.id ? 'bg-primary-600 text-white' : 'text-slate-500 hover:bg-slate-50'
            }`}>
            {r.label}
          </button>
        ))}
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Doanh thu', value: formatCurrency(totalRevenue), icon: <TrendingUp size={20} />, bg: 'bg-primary-50', color: 'text-primary-600', trend: '+12%' },
          { label: 'Lợi nhuận', value: formatCurrency(totalProfit), icon: <BarChart3 size={20} />, bg: 'bg-success-50', color: 'text-success-600', trend: '+8%' },
          { label: 'Đơn hoàn thành', value: completedOrders.length, icon: <Package size={20} />, bg: 'bg-warning-50', color: 'text-warning-600', trend: `Tỷ lệ hủy: ${cancelRate}%` },
          { label: 'Khách hàng', value: customers.length, icon: <Users size={20} />, bg: 'bg-purple-50', color: 'text-purple-600', trend: `${employees.length} nhân viên` },
        ].map((kpi, i) => (
          <div key={i} className="card p-5">
            <div className={`w-10 h-10 ${kpi.bg} rounded-xl flex items-center justify-center mb-3 ${kpi.color}`}>
              {kpi.icon}
            </div>
            <p className="text-xl font-bold text-slate-900">{kpi.value}</p>
            <p className="text-sm font-medium text-slate-600">{kpi.label}</p>
            <p className="text-xs text-slate-400 mt-0.5">{kpi.trend}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="card p-6">
        <h2 className="section-title mb-1">Doanh thu theo tháng</h2>
        <p className="text-muted mb-5">Năm 2026</p>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={revenueByMonth} margin={{ top: 5, right: 5, bottom: 5, left: 10 }}>
            <defs>
              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#16A34A" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false}
              tickFormatter={v => v >= 1000000 ? `${(v / 1000000).toFixed(0)}M` : v} />
            <Tooltip content={<CustomTooltip />} />
            <Legend formatter={(v) => v === 'revenue' ? 'Doanh thu' : 'Lợi nhuận'} />
            <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2} fill="url(#colorRev)" dot={false} />
            <Area type="monotone" dataKey="profit" stroke="#16A34A" strokeWidth={2} fill="url(#colorProfit)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue by Category */}
        <div className="card p-6">
          <h2 className="section-title mb-1">Doanh thu theo danh mục</h2>
          <p className="text-muted mb-5">Phân tích top danh mục</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={categoryData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false}
                tickFormatter={v => `${(v / 1000000).toFixed(0)}M`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} width={80} />
              <Tooltip formatter={(v: any) => [formatCurrency(v), 'Doanh thu']} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue by Employee */}
        <div className="card p-6">
          <h2 className="section-title mb-1">Doanh thu theo nhân viên</h2>
          <p className="text-muted mb-4">Hiệu suất bán hàng</p>
          <div className="space-y-3">
            {employeeData.slice(0, 6).map((emp, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-5 text-xs font-semibold text-slate-400">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-slate-900">{emp.name}</span>
                    <span className="text-sm font-semibold text-slate-900">{formatCurrency(emp.revenue)}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full">
                    <div
                      className="h-1.5 bg-primary-500 rounded-full"
                      style={{ width: `${(emp.revenue / employeeData[0]?.revenue * 100) || 0}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top & Slow products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="section-title mb-4">⭐ Sản phẩm bán chạy</h2>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="w-5 text-xs font-bold text-slate-400">{i + 1}</span>
                <img src={p.image} alt={p.name} className="w-8 h-8 rounded-lg" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{p.name}</p>
                  <p className="text-xs text-slate-400">{p.category}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-slate-900">{p.sold}</p>
                  <p className="text-xs text-slate-400">sản phẩm</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-6">
          <h2 className="section-title mb-4">🐢 Sản phẩm bán chậm</h2>
          <div className="space-y-3">
            {slowProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="w-5 text-xs font-bold text-slate-400">{i + 1}</span>
                <img src={p.image} alt={p.name} className="w-8 h-8 rounded-lg" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{p.name}</p>
                  <p className="text-xs text-slate-400">{p.category}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-warning-600">{p.sold}</p>
                  <p className="text-xs text-slate-400">sản phẩm</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
