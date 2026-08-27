import React, { useState } from 'react';
import { Tag, Edit2, History, TrendingUp, TrendingDown } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { useAuthStore } from '../../store/authStore';
import { formatCurrency } from '../../data/mockData';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import type { Product, PriceHistory } from '../../types';
import { toast } from 'sonner';

export const PricingPage: React.FC = () => {
  const { products, priceHistory, updateProduct, addPriceHistory } = useAppStore();
  const { user } = useAuthStore();
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'prices' | 'history'>('prices');
  const [form, setForm] = useState({ costPrice: '', salePrice: '', reason: '' });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const canEditPrice = user?.role === 'admin' || user?.role === 'manager';

  const filtered = products.filter(p =>
    !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())
  );

  const openEditModal = (product: Product) => {
    setSelectedProduct(product);
    setForm({ costPrice: String(product.costPrice), salePrice: String(product.salePrice), reason: '' });
    setFormErrors({});
    setShowEditModal(true);
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!form.costPrice || Number(form.costPrice) <= 0) errors.costPrice = 'Giá nhập phải lớn hơn 0';
    if (!form.salePrice || Number(form.salePrice) <= 0) errors.salePrice = 'Giá bán phải lớn hơn 0';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSavePrice = async () => {
    if (!selectedProduct || !validateForm()) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 700));

    const oldCostPrice = selectedProduct.costPrice;
    const oldSalePrice = selectedProduct.salePrice;
    const newCostPrice = Number(form.costPrice);
    const newSalePrice = Number(form.salePrice);

    const historyEntry: PriceHistory = {
      id: `PH${String(priceHistory.length + 1).padStart(3, '0')}`,
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      oldCostPrice, newCostPrice,
      oldSalePrice, newSalePrice,
      updatedBy: user?.name || 'Admin',
      updatedAt: '2026-08-25',
      reason: form.reason || undefined,
    };

    addPriceHistory(historyEntry);
    updateProduct(selectedProduct.id, { costPrice: newCostPrice, salePrice: newSalePrice, updatedAt: '2026-08-25' });
    toast.success('Cập nhật giá sản phẩm thành công!');
    setSaving(false);
    setShowEditModal(false);
  };

  const productHistory = selectedProduct
    ? priceHistory.filter(h => h.productId === selectedProduct.id)
    : priceHistory;

  const margin = (p: Product) => ((p.salePrice - p.costPrice) / p.salePrice * 100).toFixed(1);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-title">Bảng giá</h1>
        <p className="text-muted">Quản lý giá nhập và giá bán sản phẩm</p>
      </div>

      {!canEditPrice && (
        <div className="bg-warning-50 border border-warning-200 rounded-xl p-4 flex items-center gap-3">
          <span className="text-warning-600 text-lg">⚠️</span>
          <p className="text-sm text-warning-800">Bạn chỉ có quyền xem giá. Liên hệ Admin hoặc Manager để cập nhật giá.</p>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-slate-200">
        {[{ id: 'prices', label: 'Bảng giá hiện tại' }, { id: 'history', label: 'Lịch sử thay đổi' }].map(tab => (
          <button key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'prices' ? (
        <div className="space-y-4">
          <div className="card p-4">
            <input type="text" placeholder="Tìm sản phẩm..." value={search}
              onChange={e => setSearch(e.target.value)} className="input" />
          </div>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="table-header">Sản phẩm</th>
                    <th className="table-header">Danh mục</th>
                    <th className="table-header">Giá nhập</th>
                    <th className="table-header">Giá bán</th>
                    <th className="table-header">Biên lợi nhuận</th>
                    <th className="table-header hidden md:table-cell">Cập nhật</th>
                    {canEditPrice && <th className="table-header text-right">Thành phần</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.map(product => {
                    const marginVal = Number(margin(product));
                    return (
                      <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="table-cell">
                          <div className="flex items-center gap-3">
                            <img src={product.image} alt={product.name} className="w-9 h-9 rounded-xl" />
                            <div>
                              <p className="text-sm font-medium text-slate-900">{product.name}</p>
                              <p className="text-xs text-slate-400 font-mono">{product.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="table-cell text-sm text-slate-600">{product.category}</td>
                        <td className="table-cell font-medium text-slate-700">{formatCurrency(product.costPrice)}</td>
                        <td className="table-cell font-semibold text-slate-900">{formatCurrency(product.salePrice)}</td>
                        <td className="table-cell">
                          <div className="flex items-center gap-1.5">
                            <div className={`w-2 h-2 rounded-full ${
                              marginVal >= 20 ? 'bg-success-500' : marginVal >= 10 ? 'bg-warning-500' : 'bg-danger-500'
                            }`} />
                            <span className={`text-sm font-semibold ${
                              marginVal >= 20 ? 'text-success-700' : marginVal >= 10 ? 'text-warning-700' : 'text-danger-700'
                            }`}>{marginVal}%</span>
                          </div>
                        </td>
                        <td className="table-cell hidden md:table-cell text-sm text-slate-400">{product.updatedAt}</td>
                        {canEditPrice && (
                          <td className="table-cell">
                            <div className="flex justify-end gap-1">
                              <button onClick={() => { setSelectedProduct(product); setShowHistoryModal(true); }}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors" title="Lịch sử">
                                <History size={15} />
                              </button>
                              <button onClick={() => openEditModal(product)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-warning-600 hover:bg-warning-50 transition-colors" title="Cập nhật giá">
                                <Edit2 size={15} />
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50/50 border-b border-slate-100">
                <tr>
                  <th className="table-header">Sản phẩm</th>
                  <th className="table-header">Giá cũ → Giá mới</th>
                  <th className="table-header hidden sm:table-cell">Giá nhập thay đổi</th>
                  <th className="table-header">Người cập nhật</th>
                  <th className="table-header hidden md:table-cell">Lý do</th>
                  <th className="table-header">Ngày</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {priceHistory.map(h => {
                  const salePriceChanged = h.oldSalePrice !== h.newSalePrice;
                  const isIncrease = h.newSalePrice > h.oldSalePrice;
                  return (
                    <tr key={h.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="table-cell">
                        <p className="text-sm font-medium text-slate-900">{h.productName}</p>
                        <p className="text-xs text-slate-400 font-mono">{h.productId}</p>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-slate-500 line-through">{formatCurrency(h.oldSalePrice)}</span>
                          <span className="text-slate-300">→</span>
                          <span className={`text-sm font-semibold ${
                            isIncrease ? 'text-danger-600' : 'text-success-600'
                          }`}>{formatCurrency(h.newSalePrice)}</span>
                          {isIncrease ? <TrendingUp size={14} className="text-danger-500" /> : <TrendingDown size={14} className="text-success-500" />}
                        </div>
                      </td>
                      <td className="table-cell hidden sm:table-cell">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-400 line-through">{formatCurrency(h.oldCostPrice)}</span>
                          <span className="text-xs text-slate-300">→</span>
                          <span className="text-xs font-medium text-slate-700">{formatCurrency(h.newCostPrice)}</span>
                        </div>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center gap-2">
                          <Avatar name={h.updatedBy} size="sm" />
                          <span className="text-sm text-slate-700">{h.updatedBy}</span>
                        </div>
                      </td>
                      <td className="table-cell hidden md:table-cell">
                        <p className="text-sm text-slate-500">{h.reason || '---'}</p>
                      </td>
                      <td className="table-cell text-sm text-slate-500">{h.updatedAt}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit Price Modal */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)}
        title={`Cập nhật giá: ${selectedProduct?.name}`} size="sm"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowEditModal(false)}>Hủy</Button>
            <Button loading={saving} onClick={handleSavePrice}>Lưu giá</Button>
          </div>
        }
      >
        {selectedProduct && (
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-xl p-3">
              <p className="text-xs text-slate-500">Giá hiện tại</p>
              <p className="text-sm font-semibold">Nhập: {formatCurrency(selectedProduct.costPrice)} · Bán: {formatCurrency(selectedProduct.salePrice)}</p>
            </div>
            <div>
              <label className="label">Giá nhập mới (VND) *</label>
              <input type="number" value={form.costPrice}
                onChange={e => setForm(p => ({ ...p, costPrice: e.target.value }))}
                className={`input ${formErrors.costPrice ? 'input-error' : ''}`} />
              {formErrors.costPrice && <p className="mt-1 text-xs text-danger-600">{formErrors.costPrice}</p>}
            </div>
            <div>
              <label className="label">Giá bán mới (VND) *</label>
              <input type="number" value={form.salePrice}
                onChange={e => setForm(p => ({ ...p, salePrice: e.target.value }))}
                className={`input ${formErrors.salePrice ? 'input-error' : ''}`} />
              {formErrors.salePrice && <p className="mt-1 text-xs text-danger-600">{formErrors.salePrice}</p>}
            </div>
            {form.salePrice && form.costPrice && (
              <div className="bg-primary-50 rounded-xl p-3">
                <p className="text-xs text-slate-500">Biên lợi nhuận mới</p>
                <p className="text-sm font-bold text-primary-700">
                  {((Number(form.salePrice) - Number(form.costPrice)) / Number(form.salePrice) * 100).toFixed(1)}%
                  &nbsp;· {formatCurrency(Number(form.salePrice) - Number(form.costPrice))}/sản phẩm
                </p>
              </div>
            )}
            <div>
              <label className="label">Lý do thay đổi</label>
              <input type="text" value={form.reason}
                onChange={e => setForm(p => ({ ...p, reason: e.target.value }))}
                placeholder="Ví dụ: Điều chỉnh theo thị trường..." className="input" />
            </div>
          </div>
        )}
      </Modal>

      {/* Price History Modal */}
      {selectedProduct && (
        <Modal isOpen={showHistoryModal} onClose={() => setShowHistoryModal(false)}
          title={`Lịch sử giá: ${selectedProduct.name}`} size="md"
          footer={<Button variant="secondary" onClick={() => setShowHistoryModal(false)}>Dóng</Button>}
        >
          <div className="space-y-2">
            {priceHistory.filter(h => h.productId === selectedProduct.id).length === 0 ? (
              <p className="text-center text-slate-400 py-8">Chưa có lịch sử thay đổi giá</p>
            ) : (
              priceHistory.filter(h => h.productId === selectedProduct.id).map(h => (
                <div key={h.id} className="bg-slate-50 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Avatar name={h.updatedBy} size="sm" />
                      <span className="text-sm font-medium">{h.updatedBy}</span>
                    </div>
                    <span className="text-xs text-slate-400">{h.updatedAt}</span>
                  </div>
                  <p className="text-sm text-slate-600">
                    Giá bán: <span className="line-through text-slate-400">{formatCurrency(h.oldSalePrice)}</span>
                    {' → '}<span className="font-semibold text-slate-900">{formatCurrency(h.newSalePrice)}</span>
                  </p>
                  {h.reason && <p className="text-xs text-slate-400 mt-0.5">{h.reason}</p>}
                </div>
              ))
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};
