import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit2, Trash2, Eye, Grid, List, Package } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import {
  formatCurrency, getProductStatusColor, getProductStatusLabel,
  PRODUCT_CATEGORIES
} from '../../data/mockData';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Pagination } from '../../components/ui/Pagination';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import type { Product, ProductStatus } from '../../types';
import { toast } from 'sonner';

const PAGE_SIZE = 12;

export const ProductsPage: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useAppStore();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProductStatus | ''>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [page, setPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [form, setForm] = useState({
    name: '', category: '', costPrice: '', salePrice: '', stock: '', status: 'available' as ProductStatus, image: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.id.toLowerCase().includes(search.toLowerCase());
      const matchCat = !categoryFilter || p.category === categoryFilter;
      const matchStatus = !statusFilter || p.status === statusFilter;
      return matchSearch && matchCat && matchStatus;
    });
  }, [products, search, categoryFilter, statusFilter]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Tên sản phẩm không được để trống';
    if (!form.category) errors.category = 'Vui lòng chọn danh mục';
    if (!form.costPrice || Number(form.costPrice) <= 0) errors.costPrice = 'Giá nhập phải lớn hơn 0';
    if (!form.salePrice || Number(form.salePrice) <= 0) errors.salePrice = 'Giá bán phải lớn hơn 0';
    if (form.stock === '' || Number(form.stock) < 0) errors.stock = 'Tồn kho không được âm';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Helper fallback icons based on category
  const getCategoryFallbackImage = (category: string) => {
    const fallbacks: Record<string, string> = {
      'Điện thoại': 'https://placehold.co/80x80/EFF6FF/2563EB?text=📱',
      'Laptop': 'https://placehold.co/80x80/EFF6FF/2563EB?text=💻',
      'Máy tính bảng': 'https://placehold.co/80x80/F0FDF4/16A34A?text=📲',
      'Đồng hồ thông minh': 'https://placehold.co/80x80/FEF3C7/D97706?text=⌚',
      'Tai nghe': 'https://placehold.co/80x80/EFF6FF/2563EB?text=🎧',
      'Màn hình': 'https://placehold.co/80x80/EDE9FE/7C3AED?text=🖥️',
    };
    return fallbacks[category] || 'https://placehold.co/80x80/E2E8F0/64748B?text=📦';
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Dung lượng ảnh phải dưới 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    const finalImage = form.image.trim() || getCategoryFallbackImage(form.category);
    
    if (isEditing && selectedProduct) {
      updateProduct(selectedProduct.id, {
        name: form.name,
        category: form.category,
        costPrice: Number(form.costPrice),
        salePrice: Number(form.salePrice),
        stock: Number(form.stock),
        status: form.status,
        image: finalImage,
        updatedAt: new Date().toISOString().slice(0, 10),
      });
      toast.success('Cập nhật sản phẩm thành công!');
    } else {
      const newProduct: Product = {
        id: `P${String(products.length + 1).padStart(3, '0')}`,
        name: form.name,
        category: form.category,
        costPrice: Number(form.costPrice),
        salePrice: Number(form.salePrice),
        stock: Number(form.stock),
        status: form.status,
        image: finalImage,
        sold: 0,
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      addProduct(newProduct);
      toast.success('Thêm sản phẩm thành công!');
    }
    setShowFormModal(false);
  };

  const openEditModal = (product: Product) => {
    setSelectedProduct(product);
    setIsEditing(true);
    setForm({
      name: product.name,
      category: product.category,
      costPrice: String(product.costPrice),
      salePrice: String(product.salePrice),
      stock: String(product.stock),
      status: product.status,
      image: product.image || '',
    });
    setFormErrors({});
    setShowFormModal(true);
  };

  const openAddModal = () => {
    setSelectedProduct(null);
    setIsEditing(false);
    setForm({ name: '', category: '', costPrice: '', salePrice: '', stock: '', status: 'available', image: '' });
    setFormErrors({});
    setShowFormModal(true);
  };


  const handleDelete = async () => {
    if (!productToDelete) return;
    setDeleteLoading(true);
    await new Promise(r => setTimeout(r, 600));
    deleteProduct(productToDelete);
    toast.success('Xóa sản phẩm thành công!');
    setDeleteLoading(false);
    setShowDeleteConfirm(false);
    setProductToDelete(null);
  };

  const statusBadge = (status: ProductStatus) => (
    status === 'available' ? 'green' : status === 'out_of_stock' ? 'red' : 'gray'
  ) as 'green' | 'red' | 'gray';

  const FormField = ({ label, name, type = 'text', ...rest }: any) => (
    <div>
      <label className="label">{label}</label>
      <input
        type={type}
        value={form[name as keyof typeof form]}
        onChange={(e) => setForm(prev => ({ ...prev, [name]: e.target.value }))}
        className={`input ${formErrors[name] ? 'input-error' : ''}`}
        {...rest}
      />
      {formErrors[name] && <p className="mt-1 text-xs text-danger-600">{formErrors[name]}</p>}
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Sản phẩm</h1>
          <p className="text-muted">{products.length} sản phẩm tổng cộng</p>
        </div>
        <Button onClick={openAddModal}><Plus size={16} /> Thêm sản phẩm</Button>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text" placeholder="Tìm sản phẩm..."
              value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="input pl-9"
            />
          </div>
          <select value={categoryFilter} onChange={e => { setCategoryFilter(e.target.value); setPage(1); }} className="input sm:w-48">
            <option value="">Tất cả danh mục</option>
            {PRODUCT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }} className="input sm:w-40">
            <option value="">Tất cả trạng thái</option>
            <option value="available">Còn hàng</option>
            <option value="out_of_stock">Hết hàng</option>
            <option value="inactive">Ngừng KD</option>
          </select>
          <div className="flex rounded-xl border border-slate-200 overflow-hidden">
            <button onClick={() => setViewMode('list')} className={`p-2 ${viewMode === 'list' ? 'bg-slate-100' : 'hover:bg-slate-50'}`}>
              <List size={16} className="text-slate-600" />
            </button>
            <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-slate-100' : 'hover:bg-slate-50'}`}>
              <Grid size={16} className="text-slate-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="card">
          <EmptyState icon={<Package size={24} />} title="Không tìm thấy sản phẩm" description="Thử thay đổi bộ lọc" />
        </div>
      ) : viewMode === 'list' ? (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50/50 border-b border-slate-100">
                <tr>
                  <th className="table-header">Sản phẩm</th>
                  <th className="table-header hidden sm:table-cell">Danh mục</th>
                  <th className="table-header">Giá bán</th>
                  <th className="table-header hidden md:table-cell">Giá nhập</th>
                  <th className="table-header">Tồn kho</th>
                  <th className="table-header hidden sm:table-cell">Trạng thái</th>
                  <th className="table-header text-right">Thành phần</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {paginated.map(product => (
                  <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="table-cell">
                      <div className="flex items-center gap-3">
                        <img src={product.image || `https://placehold.co/40x40/EFF6FF/2563EB?text=${product.name[0]}`}
                          alt={product.name} className="w-10 h-10 rounded-xl object-cover flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-slate-900">{product.name}</p>
                          <p className="text-xs text-slate-400 font-mono">{product.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="table-cell hidden sm:table-cell text-slate-600">{product.category}</td>
                    <td className="table-cell font-semibold text-slate-900">{formatCurrency(product.salePrice)}</td>
                    <td className="table-cell hidden md:table-cell text-slate-500">{formatCurrency(product.costPrice)}</td>
                    <td className="table-cell">
                      <span className={`text-sm font-medium ${
                        product.stock === 0 ? 'text-danger-600' :
                        product.stock <= 5 ? 'text-warning-600' : 'text-slate-900'
                      }`}>{product.stock}</span>
                    </td>
                    <td className="table-cell hidden sm:table-cell">
                      <Badge variant={statusBadge(product.status)}>{getProductStatusLabel(product.status)}</Badge>
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => { setSelectedProduct(product); setShowDetailModal(true); }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                          <Eye size={15} />
                        </button>
                        <button onClick={() => openEditModal(product)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-warning-600 hover:bg-warning-50 transition-colors">
                          <Edit2 size={15} />
                        </button>
                        <button onClick={() => { setProductToDelete(product.id); setShowDeleteConfirm(true); }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-danger-600 hover:bg-danger-50 transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 border-t border-slate-100">
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {paginated.map(product => (
              <div key={product.id} className="card p-4 hover:shadow-card-md transition-shadow">
                <img src={product.image || `https://placehold.co/80x80/EFF6FF/2563EB?text=${product.name[0]}`}
                  alt={product.name} className="w-full h-24 object-cover rounded-xl mb-3" />
                <Badge variant={statusBadge(product.status)} className="mb-2">{getProductStatusLabel(product.status)}</Badge>
                <p className="text-sm font-semibold text-slate-900 line-clamp-2 mb-1">{product.name}</p>
                <p className="text-xs text-slate-400 mb-2">{product.category}</p>
                <p className="text-sm font-bold text-primary-600">{formatCurrency(product.salePrice)}</p>
                <p className="text-xs text-slate-400 mb-3">Tồn: {product.stock}</p>
                <div className="flex gap-1">
                  <button onClick={() => openEditModal(product)}
                    className="flex-1 btn btn-secondary btn-sm text-xs">Sửa</button>
                  <button onClick={() => { setProductToDelete(product.id); setShowDeleteConfirm(true); }}
                    className="p-1.5 rounded-xl text-danger-500 hover:bg-danger-50 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="card px-4">
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
          </div>
        </>
      )}

      {/* Form Modal */}
      <Modal
        isOpen={showFormModal} onClose={() => setShowFormModal(false)}
        title={isEditing ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
        size="md"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowFormModal(false)}>Hủy</Button>
            <Button onClick={handleSubmit}>{isEditing ? 'Cập nhật' : 'Thêm sản phẩm'}</Button>
          </div>
        }
      >
        <div className="space-y-4">
          {/* Image Upload Area */}
          <div>
            <label className="label">Hình ảnh sản phẩm</label>
            <div className="flex items-center gap-4">
              <div className="relative group w-20 h-20 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center overflow-hidden bg-slate-50 hover:border-primary-500 transition-colors">
                {form.image ? (
                  <img src={form.image} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center text-xs text-slate-400">
                    <span>Chọn ảnh</span>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  value={form.image}
                  onChange={e => setForm(prev => ({ ...prev, image: e.target.value }))}
                  placeholder="Hoặc dán URL hình ảnh..."
                  className="input text-xs"
                />
                <p className="text-[11px] text-slate-400 mt-1.5">
                  Hỗ trợ định dạng JPG, PNG dưới 2MB. Nếu để trống hệ thống sẽ tự động dùng icon mặc định theo danh mục.
                </p>
              </div>
            </div>
          </div>

          <FormField label="Tên sản phẩm *" name="name" placeholder="Nhập tên sản phẩm" />
          <div>
            <label className="label">Danh mục *</label>
            <select value={form.category} onChange={e => setForm(prev => ({ ...prev, category: e.target.value }))}
              className={`input ${formErrors.category ? 'input-error' : ''}`}>
              <option value="">Chọn danh mục</option>
              {PRODUCT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {formErrors.category && <p className="mt-1 text-xs text-danger-600">{formErrors.category}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Giá nhập (VND) *" name="costPrice" type="number" placeholder="0" />
            <FormField label="Giá bán (VND) *" name="salePrice" type="number" placeholder="0" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Tồn kho *" name="stock" type="number" placeholder="0" />
            <div>
              <label className="label">Trạng thái</label>
              <select value={form.status} onChange={e => setForm(prev => ({ ...prev, status: e.target.value as ProductStatus }))} className="input">
                <option value="available">Còn hàng</option>
                <option value="out_of_stock">Hết hàng</option>
                <option value="inactive">Ngừng kinh doanh</option>
              </select>
            </div>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      {selectedProduct && (
        <Modal isOpen={showDetailModal} onClose={() => setShowDetailModal(false)}
          title="Chi tiết sản phẩm" size="md"
          footer={
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowDetailModal(false)}>Đóng</Button>
              <Button onClick={() => { setShowDetailModal(false); openEditModal(selectedProduct); }}>Chỉnh sửa</Button>
            </div>
          }
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-20 h-20 rounded-2xl object-cover" />
              <div>
                <Badge variant={statusBadge(selectedProduct.status)} className="mb-2">{getProductStatusLabel(selectedProduct.status)}</Badge>
                <h3 className="text-lg font-bold text-slate-900">{selectedProduct.name}</h3>
                <p className="text-sm text-slate-400">{selectedProduct.category} · {selectedProduct.id}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Giá nhập', value: formatCurrency(selectedProduct.costPrice) },
                { label: 'Giá bán', value: formatCurrency(selectedProduct.salePrice) },
                { label: 'Tồn kho', value: `${selectedProduct.stock} sản phẩm` },
                { label: 'Đã bán', value: `${selectedProduct.sold} sản phẩm` },
                { label: 'Lợi nhuận/SP', value: formatCurrency(selectedProduct.salePrice - selectedProduct.costPrice) },
                { label: 'Cập nhật', value: selectedProduct.updatedAt },
              ].map((item, i) => (
                <div key={i} className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-400">{item.label}</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setProductToDelete(null); }}
        onConfirm={handleDelete}
        title="Xóa sản phẩm"
        message="Bạn có chắc chắn muốn xóa sản phẩm này? Hành động này không thể hoàn tác."
        confirmLabel="Xóa"
        loading={deleteLoading}
      />
    </div>
  );
};
