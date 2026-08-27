import React, { useState, useMemo } from 'react';
import {
  Search, Plus, ShoppingCart, Eye,
  CheckCircle, Truck, Clock, Package, XCircle
} from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import {
  formatCurrency, getOrderStatusLabel, getOrderStatusColor,
  getPaymentMethodLabel, mockCustomers, mockEmployees, mockProducts
} from '../../data/mockData';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Pagination } from '../../components/ui/Pagination';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import type { Order, OrderStatus } from '../../types';
import { toast } from 'sonner';

const PAGE_SIZE = 10;

const statusOptions: { value: OrderStatus | ''; label: string }[] = [
  { value: '', label: 'Tất cả trạng thái' },
  { value: 'pending', label: 'Chờ xử lý' },
  { value: 'confirmed', label: 'Đã xác nhận' },
  { value: 'processing', label: 'Đang xử lý' },
  { value: 'shipping', label: 'Đang giao' },
  { value: 'completed', label: 'Hoàn thành' },
  { value: 'cancelled', label: 'Đã hủy' },
];

const nextStatus: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: 'confirmed',
  confirmed: 'processing',
  processing: 'shipping',
  shipping: 'completed',
};

const nextStatusLabel: Partial<Record<OrderStatus, string>> = {
  pending: 'Xác nhận',
  confirmed: 'Bắt đầu xử lý',
  processing: 'Giao hàng',
  shipping: 'Hoàn thành',
};

const statusIcon: Record<OrderStatus, React.ReactNode> = {
  pending: <Clock size={14} />,
  confirmed: <CheckCircle size={14} />,
  processing: <Package size={14} />,
  shipping: <Truck size={14} />,
  completed: <CheckCircle size={14} />,
  cancelled: <XCircle size={14} />,
};

export const OrdersPage: React.FC = () => {
  const { orders, updateOrder, cancelOrder, addOrder } = useAppStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | ''>('');
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [orderToCancel, setOrderToCancel] = useState<string | null>(null);
  const [cancelLoading, setCancelLoading] = useState(false);

  // Form states for creating order
  const [orderForm, setOrderForm] = useState({
    customerId: '',
    employeeId: '',
    productId: '',
    quantity: 1,
    paymentMethod: 'cash' as Order['paymentMethod'],
    notes: '',
  });
  const [orderFormErrors, setOrderFormErrors] = useState<Record<string, string>>({});

  const validateOrderForm = () => {
    const errs: Record<string, string> = {};
    if (!orderForm.customerId) errs.customerId = 'Vui lòng chọn khách hàng';
    if (!orderForm.employeeId) errs.employeeId = 'Vui lòng chọn nhân viên';
    if (!orderForm.productId) errs.productId = 'Vui lòng chọn sản phẩm';
    if (orderForm.quantity <= 0) errs.quantity = 'Số lượng phải lớn hơn 0';
    setOrderFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCreateOrder = () => {
    if (!validateOrderForm()) return;

    const customer = mockCustomers.find(c => c.id === orderForm.customerId);
    const employee = mockEmployees.find(e => e.id === orderForm.employeeId);
    const product = mockProducts.find(p => p.id === orderForm.productId);

    if (customer && employee && product) {
      const totalAmount = product.salePrice * orderForm.quantity;
      const newOrderId = `ORD-${String(orders.length + 1).padStart(3, '0')}`;
      
      const newOrder: Order = {
        id: newOrderId,
        customerId: customer.id,
        customerName: customer.name,
        employeeId: employee.id,
        employeeName: employee.name,
        items: [
          {
            productId: product.id,
            productName: product.name,
            quantity: orderForm.quantity,
            unitPrice: product.salePrice,
          }
        ],
        total: totalAmount,
        paymentMethod: orderForm.paymentMethod,
        status: 'pending',
        createdAt: new Date().toISOString().slice(0, 10),
      };

      addOrder(newOrder);
      toast.success(`Tạo đơn hàng ${newOrderId} thành công!`);
      setShowCreateModal(false);
      // Reset form
      setOrderForm({
        customerId: '',
        employeeId: '',
        productId: '',
        quantity: 1,
        paymentMethod: 'cash',
        notes: '',
      });
      setOrderFormErrors({});
    } else {
      toast.error('Có lỗi xảy ra khi trích xuất thông tin đối tượng.');
    }
  };

  const filtered = useMemo(() => {
    return orders.filter(o => {
      const matchSearch = !search || [
        o.id, o.customerName, o.employeeName, ...o.items.map(i => i.productName)
      ].some(s => s.toLowerCase().includes(search.toLowerCase()));
      const matchStatus = !statusFilter || o.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [orders, search, statusFilter]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const handleStatusUpdate = (order: Order) => {
    const next = nextStatus[order.status];
    if (!next) return;
    updateOrder(order.id, { status: next });
    toast.success(`Đơn hàng ${order.id} đã cập nhật sang "${getOrderStatusLabel(next)}"`);
  };

  const handleCancel = async () => {
    if (!orderToCancel) return;
    setCancelLoading(true);
    await new Promise(r => setTimeout(r, 600));
    cancelOrder(orderToCancel);
    toast.success('Hủy đơn hàng thành công');
    setCancelLoading(false);
    setShowCancelConfirm(false);
    setOrderToCancel(null);
    if (showDetailModal) setShowDetailModal(false);
  };

  const badgeVariant = (status: OrderStatus) => {
    if (status === 'completed') return 'green';
    if (status === 'cancelled') return 'red';
    if (status === 'pending') return 'yellow';
    if (status === 'processing') return 'purple';
    return 'blue';
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Đơn hàng</h1>
          <p className="text-muted">{orders.length} đơn hàng tổng cộng</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)} className="gap-2">
          <Plus size={16} /> Tạo đơn hàng
        </Button>
      </div>

      {/* Status summary tabs */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {statusOptions.slice(1).map(s => {
          const count = orders.filter(o => o.status === s.value).length;
          return (
            <button
              key={s.value}
              onClick={() => { setStatusFilter(s.value as OrderStatus); setPage(1); }}
              className={`card p-3 text-center transition-all hover:shadow-card-md ${
                statusFilter === s.value ? 'ring-2 ring-primary-500' : ''
              }`}
            >
              <p className="text-lg font-bold text-slate-900">{count}</p>
              <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm đơn hàng, khách hàng..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="input pl-9"
            />
          </div>
          <select
            value={statusFilter}
            onChange={e => { setStatusFilter(e.target.value as OrderStatus | ''); setPage(1); }}
            className="input sm:w-48"
          >
            {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          {(search || statusFilter) && (
            <Button
              variant="ghost"
              onClick={() => { setSearch(''); setStatusFilter(''); setPage(1); }}
            >
              Xóa bộ lọc
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon={<ShoppingCart size={24} />}
            title="Không tìm thấy đơn hàng"
            description="Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm"
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="table-header">Mã đơn</th>
                    <th className="table-header">Khách hàng</th>
                    <th className="table-header hidden md:table-cell">Sản phẩm</th>
                    <th className="table-header">Tổng tiền</th>
                    <th className="table-header hidden sm:table-cell">Thanh toán</th>
                    <th className="table-header hidden lg:table-cell">Ngày đặt</th>
                    <th className="table-header">Trạng thái</th>
                    <th className="table-header text-right">Đầu việc</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {paginated.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="table-cell">
                        <span className="font-mono text-xs text-primary-600 font-semibold">{order.id}</span>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center gap-2">
                          <Avatar name={order.customerName} size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900 truncate">{order.customerName}</p>
                            <p className="text-xs text-slate-400 hidden sm:block">{order.employeeName}</p>
                          </div>
                        </div>
                      </td>
                      <td className="table-cell hidden md:table-cell">
                        <p className="text-sm text-slate-700 truncate max-w-[200px]">
                          {order.items.map(i => i.productName).join(', ')}
                        </p>
                        <p className="text-xs text-slate-400">{order.items.length} sản phẩm</p>
                      </td>
                      <td className="table-cell">
                        <span className="font-semibold text-slate-900">{formatCurrency(order.total)}</span>
                      </td>
                      <td className="table-cell hidden sm:table-cell">
                        <span className="text-sm text-slate-600">{getPaymentMethodLabel(order.paymentMethod)}</span>
                      </td>
                      <td className="table-cell hidden lg:table-cell text-slate-500 text-sm">{order.createdAt}</td>
                      <td className="table-cell">
                        <Badge variant={badgeVariant(order.status)}>
                          {statusIcon[order.status]}
                          {getOrderStatusLabel(order.status)}
                        </Badge>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => { setSelectedOrder(order); setShowDetailModal(true); }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                            title="Xem chi tiết"
                          >
                            <Eye size={15} />
                          </button>
                          {nextStatus[order.status] && (
                            <button
                              onClick={() => handleStatusUpdate(order)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-success-600 hover:bg-success-50 transition-colors"
                              title={nextStatusLabel[order.status]}
                            >
                              <CheckCircle size={15} />
                            </button>
                          )}
                          {!['completed', 'cancelled'].includes(order.status) && (
                            <button
                              onClick={() => { setOrderToCancel(order.id); setShowCancelConfirm(true); }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-danger-600 hover:bg-danger-50 transition-colors"
                              title="Hủy đơn"
                            >
                              <XCircle size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 border-t border-slate-100">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
                totalItems={filtered.length}
                pageSize={PAGE_SIZE}
              />
            </div>
          </>
        )}
      </div>

      {/* Order Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        title={`Chi tiết đơn hàng ${selectedOrder?.id}`}
        size="lg"
        footer={
          selectedOrder && !['completed', 'cancelled'].includes(selectedOrder.status) ? (
            <div className="flex gap-3 justify-end">
              <Button variant="danger" size="sm" onClick={() => { setOrderToCancel(selectedOrder.id); setShowCancelConfirm(true); }}>
                Hủy đơn
              </Button>
              {nextStatus[selectedOrder.status] && (
                <Button size="sm" onClick={() => { handleStatusUpdate(selectedOrder); setShowDetailModal(false); }}>
                  {nextStatusLabel[selectedOrder.status]}
                </Button>
              )}
            </div>
          ) : null
        }
      >
        {selectedOrder && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Khách hàng</p>
                  <div className="flex items-center gap-2">
                    <Avatar name={selectedOrder.customerName} size="sm" />
                    <p className="text-sm font-semibold">{selectedOrder.customerName}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Nhân viên xử lý</p>
                  <p className="text-sm font-medium">{selectedOrder.employeeName}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Ngày đặt</p>
                  <p className="text-sm font-medium">{selectedOrder.createdAt}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Trạng thái</p>
                  <Badge variant={badgeVariant(selectedOrder.status)}>
                    {getOrderStatusLabel(selectedOrder.status)}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Thanh toán</p>
                  <p className="text-sm font-medium">{getPaymentMethodLabel(selectedOrder.paymentMethod)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Tổng tiền</p>
                  <p className="text-lg font-bold text-primary-600">{formatCurrency(selectedOrder.total)}</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Sản phẩm</p>
              <div className="space-y-2">
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between bg-slate-50 rounded-xl p-3">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.productName}</p>
                      <p className="text-xs text-slate-400">Số lượng: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{formatCurrency(item.unitPrice * item.quantity)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Create Order Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Tạo đơn hàng mới"
        size="md"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Hủy</Button>
            <Button onClick={handleCreateOrder}>Tạo đơn hàng</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="label">Khách hàng *</label>
            <select
              value={orderForm.customerId}
              onChange={e => setOrderForm(p => ({ ...p, customerId: e.target.value }))}
              className={`input ${orderFormErrors.customerId ? 'input-error' : ''}`}
            >
              <option value="">Chọn khách hàng...</option>
              {mockCustomers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {orderFormErrors.customerId && <p className="mt-1 text-xs text-danger-600">{orderFormErrors.customerId}</p>}
          </div>

          <div>
            <label className="label">Nhân viên xử lý *</label>
            <select
              value={orderForm.employeeId}
              onChange={e => setOrderForm(p => ({ ...p, employeeId: e.target.value }))}
              className={`input ${orderFormErrors.employeeId ? 'input-error' : ''}`}
            >
              <option value="">Chọn nhân viên...</option>
              {mockEmployees.filter(e => e.status === 'active').map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
            {orderFormErrors.employeeId && <p className="mt-1 text-xs text-danger-600">{orderFormErrors.employeeId}</p>}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="label">Sản phẩm *</label>
              <select
                value={orderForm.productId}
                onChange={e => setOrderForm(p => ({ ...p, productId: e.target.value }))}
                className={`input ${orderFormErrors.productId ? 'input-error' : ''}`}
              >
                <option value="">Chọn sản phẩm...</option>
                {mockProducts.filter(p => p.status === 'available').map(p => <option key={p.id} value={p.id}>{p.name} - {formatCurrency(p.salePrice)}</option>)}
              </select>
              {orderFormErrors.productId && <p className="mt-1 text-xs text-danger-600">{orderFormErrors.productId}</p>}
            </div>
            <div>
              <label className="label">Số lượng *</label>
              <input
                type="number"
                min="1"
                value={orderForm.quantity}
                onChange={e => setOrderForm(p => ({ ...p, quantity: Math.max(1, Number(e.target.value)) }))}
                className={`input ${orderFormErrors.quantity ? 'input-error' : ''}`}
              />
              {orderFormErrors.quantity && <p className="mt-1 text-xs text-danger-600">{orderFormErrors.quantity}</p>}
            </div>
          </div>

          <div>
            <label className="label">Phương thức thanh toán</label>
            <select
              value={orderForm.paymentMethod}
              onChange={e => setOrderForm(p => ({ ...p, paymentMethod: e.target.value as Order['paymentMethod'] }))}
              className="input"
            >
              <option value="cash">Tiền mặt</option>
              <option value="bank_transfer">Chuyển khoản</option>
              <option value="credit_card">Thẻ tín dụng</option>
              <option value="e_wallet">Ví điện tử</option>
            </select>
          </div>

          <div>
            <label className="label">Ghi chú</label>
            <textarea
              value={orderForm.notes}
              onChange={e => setOrderForm(p => ({ ...p, notes: e.target.value }))}
              className="input h-16 resize-none"
              placeholder="Ghi chú thêm về đơn hàng..."
            />
          </div>

          {/* Pricing Preview Summary */}
          {orderForm.productId && (
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Tổng thanh toán dự tính</p>
                <p className="text-lg font-bold text-primary-600 mt-0.5">
                  {(() => {
                    const prod = mockProducts.find(p => p.id === orderForm.productId);
                    return prod ? formatCurrency(prod.salePrice * orderForm.quantity) : formatCurrency(0);
                  })()}
                </p>
              </div>
              <span className="text-[11px] font-medium text-slate-500 bg-white border border-slate-200 rounded-lg px-2.5 py-1">
                {orderForm.quantity} sản phẩm
              </span>
            </div>
          )}
        </div>
      </Modal>

      {/* Cancel Confirm */}
      <ConfirmDialog
        isOpen={showCancelConfirm}
        onClose={() => { setShowCancelConfirm(false); setOrderToCancel(null); }}
        onConfirm={handleCancel}
        title="Hủy đơn hàng"
        message={`Bạn có chắc chắn muốn hủy đơn hàng ${orderToCancel}? Hành động này không thể hoàn tác.`}
        confirmLabel="Hủy đơn"
        loading={cancelLoading}
      />
    </div>
  );
};
