import React, { useState, useMemo } from 'react';
import { Search, Eye, Users } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { formatCurrency } from '../../data/mockData';
import { Avatar } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { Pagination } from '../../components/ui/Pagination';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import type { Customer } from '../../types';

const PAGE_SIZE = 10;

export const CustomersPage: React.FC = () => {
  const { customers, orders } = useAppStore();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'totalSpent' | 'totalOrders' | 'joinedAt'>('totalSpent');
  const [page, setPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const filtered = useMemo(() => {
    const results = customers.filter(c => {
      return !search || [c.name, c.email, c.phone, c.id].some(s => s.toLowerCase().includes(search.toLowerCase()));
    });
    return [...results].sort((a, b) => {
      if (sortBy === 'totalSpent') return b.totalSpent - a.totalSpent;
      if (sortBy === 'totalOrders') return b.totalOrders - a.totalOrders;
      return new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime();
    });
  }, [customers, search, sortBy]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const getCustomerOrders = (customerId: string) =>
    orders.filter(o => o.customerId === customerId);

  const getTierBadge = (totalSpent: number) => {
    if (totalSpent >= 100000000) return { label: 'VIP', class: 'text-yellow-700 bg-yellow-50' };
    if (totalSpent >= 50000000) return { label: 'Gold', class: 'text-orange-700 bg-orange-50' };
    if (totalSpent >= 20000000) return { label: 'Silver', class: 'text-slate-600 bg-slate-100' };
    return { label: 'Bronze', class: 'text-amber-700 bg-amber-50' };
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-title">Khách hàng</h1>
        <p className="text-muted">{customers.length} khách hàng · Tổng doanh thu: {formatCurrency(customers.reduce((s, c) => s + c.totalSpent, 0))}</p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Tổng khách hàng', value: customers.length, color: 'text-primary-600', bg: 'bg-primary-50' },
          { label: 'VIP (>100M)', value: customers.filter(c => c.totalSpent >= 100000000).length, color: 'text-yellow-700', bg: 'bg-yellow-50' },
          { label: 'Gold (>50M)', value: customers.filter(c => c.totalSpent >= 50000000 && c.totalSpent < 100000000).length, color: 'text-orange-700', bg: 'bg-orange-50' },
          { label: 'Khách mới (2026)', value: customers.filter(c => c.joinedAt.startsWith('2026')).length, color: 'text-success-700', bg: 'bg-success-50' },
        ].map((stat, i) => (
          <div key={i} className={`card p-4 ${stat.bg} border-0`}>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-600 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Tìm khách hàng..." value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }} className="input pl-9" />
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="input sm:w-48">
            <option value="totalSpent">Sắp theo doanh thu</option>
            <option value="totalOrders">Sắp theo số đơn</option>
            <option value="joinedAt">Sắp theo ngày tham gia</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState icon={<Users size={24} />} title="Không tìm thấy khách hàng" />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="table-header">Khách hàng</th>
                    <th className="table-header hidden sm:table-cell">Liên hệ</th>
                    <th className="table-header">Tổng chi</th>
                    <th className="table-header hidden md:table-cell">Số đơn</th>
                    <th className="table-header hidden lg:table-cell">Đơn gần nhất</th>
                    <th className="table-header">Hạng</th>
                    <th className="table-header text-right">Thành phần</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {paginated.map((customer, i) => {
                    const tier = getTierBadge(customer.totalSpent);
                    return (
                      <tr key={customer.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="table-cell">
                          <div className="flex items-center gap-3">
                            <Avatar name={customer.name} size="md" />
                            <div>
                              <p className="text-sm font-semibold text-slate-900">{customer.name}</p>
                              <p className="text-xs text-slate-400">{customer.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="table-cell hidden sm:table-cell">
                          <p className="text-sm text-slate-600">{customer.email}</p>
                          <p className="text-xs text-slate-400">{customer.phone}</p>
                        </td>
                        <td className="table-cell font-semibold text-slate-900">{formatCurrency(customer.totalSpent)}</td>
                        <td className="table-cell hidden md:table-cell text-sm text-slate-600">{customer.totalOrders} đơn</td>
                        <td className="table-cell hidden lg:table-cell text-sm text-slate-500">{customer.lastOrder || '---'}</td>
                        <td className="table-cell">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-semibold ${tier.class}`}>
                            {tier.label}
                          </span>
                        </td>
                        <td className="table-cell">
                          <div className="flex justify-end">
                            <button onClick={() => { setSelectedCustomer(customer); setShowDetailModal(true); }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                              <Eye size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="px-4 border-t border-slate-100">
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
            </div>
          </>
        )}
      </div>

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <Modal isOpen={showDetailModal} onClose={() => setShowDetailModal(false)}
          title="Hồ sơ khách hàng" size="lg"
          footer={<Button variant="secondary" onClick={() => setShowDetailModal(false)}>Dóng</Button>}
        >
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <Avatar name={selectedCustomer.name} size="xl" />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-lg font-bold text-slate-900">{selectedCustomer.name}</h3>
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-semibold ${
                    getTierBadge(selectedCustomer.totalSpent).class
                  }`}>{getTierBadge(selectedCustomer.totalSpent).label}</span>
                </div>
                <p className="text-sm text-slate-500">{selectedCustomer.email} · {selectedCustomer.phone}</p>
                <p className="text-xs text-slate-400">Tham gia: {selectedCustomer.joinedAt}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-primary-50 rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-primary-700">{selectedCustomer.totalOrders}</p>
                <p className="text-xs text-slate-500">Tổng đơn hàng</p>
              </div>
              <div className="bg-success-50 rounded-xl p-3 text-center">
                <p className="text-lg font-bold text-success-700">{formatCurrency(selectedCustomer.totalSpent)}</p>
                <p className="text-xs text-slate-500">Tổng chi tiêu</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 text-center">
                <p className="text-lg font-bold text-slate-700">
                  {selectedCustomer.totalOrders > 0 ? formatCurrency(selectedCustomer.totalSpent / selectedCustomer.totalOrders) : '---'}
                </p>
                <p className="text-xs text-slate-500">Trung bình/đơn</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Lịch sử mua hàng</p>
              <div className="space-y-2 max-h-52 overflow-y-auto">
                {getCustomerOrders(selectedCustomer.id).length === 0 ? (
                  <p className="text-sm text-slate-400 text-center py-4">Chưa có đơn hàng nào</p>
                ) : (
                  getCustomerOrders(selectedCustomer.id).map(order => (
                    <div key={order.id} className="flex items-center justify-between bg-slate-50 rounded-xl p-3">
                      <div>
                        <p className="text-sm font-mono font-semibold text-primary-600">{order.id}</p>
                        <p className="text-xs text-slate-400">{order.createdAt} · {order.items.length} sản phẩm</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-slate-900">{formatCurrency(order.total)}</p>
                        <span className={`text-xs ${
                          order.status === 'completed' ? 'text-success-600' :
                          order.status === 'cancelled' ? 'text-danger-600' : 'text-warning-600'
                        }`}>
                          {order.status === 'completed' ? 'Hoàn thành' : order.status === 'cancelled' ? 'Đã hủy' : 'Đang xử lý'}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
