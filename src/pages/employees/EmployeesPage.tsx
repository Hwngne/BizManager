import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit2, Trash2, Eye, Lock, Unlock, Shield, UserCheck } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { getRoleLabel, DEPARTMENTS } from '../../data/mockData';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Pagination } from '../../components/ui/Pagination';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/authStore';
import type { Employee, Role } from '../../types';
import { toast } from 'sonner';

const PAGE_SIZE = 10;

export const EmployeesPage: React.FC = () => {
  const { employees, addEmployee, updateEmployee, deleteEmployee, toggleEmployeeStatus } = useAppStore();
  const { user: currentUser } = useAuthStore();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState<Role | ''>('');
  const [page, setPage] = useState(1);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    name: '', email: '', phone: '', role: 'staff' as Role,
    department: '', position: '', startDate: '2026-08-25', status: 'active' as 'active' | 'inactive',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    return employees.filter(e => {
      const matchSearch = !search || [e.name, e.email, e.id].some(s => s.toLowerCase().includes(search.toLowerCase()));
      const matchDept = !deptFilter || e.department === deptFilter;
      const matchRole = !roleFilter || e.role === roleFilter;
      return matchSearch && matchDept && matchRole;
    });
  }, [employees, search, deptFilter, roleFilter]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Họ tên không được để trống';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Email không hợp lệ';
    if (!form.phone || form.phone.length < 10) errors.phone = 'Số điện thoại không hợp lệ';
    if (!form.department) errors.department = 'Vui lòng chọn phòng ban';
    if (!form.position.trim()) errors.position = 'Chức vụ không được để trống';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    if (isEditing && selectedEmployee) {
      updateEmployee(selectedEmployee.id, { ...form });
      toast.success('Cập nhật thông tin nhân viên thành công!');
    } else {
      const newEmp: Employee = {
        id: `E${String(employees.length + 1).padStart(3, '0')}`,
        ...form,
      };
      addEmployee(newEmp);
      toast.success('Thêm nhân viên thành công!');
    }
    setShowFormModal(false);
  };

  const openEditModal = (emp: Employee) => {
    setSelectedEmployee(emp);
    setIsEditing(true);
    setForm({ name: emp.name, email: emp.email, phone: emp.phone, role: emp.role,
      department: emp.department, position: emp.position, startDate: emp.startDate, status: emp.status });
    setFormErrors({});
    setShowFormModal(true);
  };

  const openAddModal = () => {
    setSelectedEmployee(null);
    setIsEditing(false);
    setForm({ name: '', email: '', phone: '', role: 'staff', department: '', position: '', startDate: '2026-08-25', status: 'active' });
    setFormErrors({});
    setShowFormModal(true);
  };

  const handleDelete = async () => {
    if (!employeeToDelete) return;
    setDeleteLoading(true);
    await new Promise(r => setTimeout(r, 600));
    deleteEmployee(employeeToDelete);
    toast.success('Xóa nhân viên thành công!');
    setDeleteLoading(false);
    setShowDeleteConfirm(false);
  };

  const handleToggleStatus = (emp: Employee) => {
    toggleEmployeeStatus(emp.id);
    toast.success(`Tài khoản ${emp.name} đã ${emp.status === 'active' ? 'bị khóa' : 'mở khóa'}`);
  };

  const roleBadge = (role: Role) => role === 'admin' ? 'red' : role === 'manager' ? 'yellow' : 'blue';
  const canEdit = currentUser?.role === 'admin';

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Nhân viên</h1>
          <p className="text-muted">{employees.length} nhân viên · {employees.filter(e => e.status === 'active').length} đang hoạt động</p>
        </div>
        {canEdit && <Button onClick={openAddModal}><Plus size={16} /> Thêm nhân viên</Button>}
      </div>

      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Tìm nhân viên..." value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }} className="input pl-9" />
          </div>
          <select value={deptFilter} onChange={e => { setDeptFilter(e.target.value); setPage(1); }} className="input sm:w-44">
            <option value="">Tất cả phòng ban</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={roleFilter} onChange={e => { setRoleFilter(e.target.value as any); setPage(1); }} className="input sm:w-36">
            <option value="">Tất cả vai trò</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="staff">Staff</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState icon={<UserCheck size={24} />} title="Không tìm thấy nhân viên" />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="table-header">Nhân viên</th>
                    <th className="table-header hidden sm:table-cell">Phòng ban</th>
                    <th className="table-header hidden md:table-cell">Chức vụ</th>
                    <th className="table-header">Vai trò</th>
                    <th className="table-header hidden lg:table-cell">Ngày bắt đầu</th>
                    <th className="table-header">Trạng thái</th>
                    <th className="table-header text-right">Thành phần</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {paginated.map(emp => (
                    <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="table-cell">
                        <div className="flex items-center gap-3">
                          <Avatar name={emp.name} size="md" />
                          <div>
                            <p className="text-sm font-semibold text-slate-900">{emp.name}</p>
                            <p className="text-xs text-slate-400">{emp.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="table-cell hidden sm:table-cell text-sm text-slate-600">{emp.department}</td>
                      <td className="table-cell hidden md:table-cell text-sm text-slate-600">{emp.position}</td>
                      <td className="table-cell">
                        <Badge variant={roleBadge(emp.role)}>{getRoleLabel(emp.role)}</Badge>
                      </td>
                      <td className="table-cell hidden lg:table-cell text-sm text-slate-500">{emp.startDate}</td>
                      <td className="table-cell">
                        <Badge variant={emp.status === 'active' ? 'green' : 'gray'}>
                          {emp.status === 'active' ? 'Hoạt động' : 'Bị khóa'}
                        </Badge>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => { setSelectedEmployee(emp); setShowDetailModal(true); }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                            <Eye size={15} />
                          </button>
                          {canEdit && (
                            <>
                              <button onClick={() => openEditModal(emp)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-warning-600 hover:bg-warning-50 transition-colors">
                                <Edit2 size={15} />
                              </button>
                              {emp.id !== currentUser?.id && (
                                <button onClick={() => handleToggleStatus(emp)}
                                  className={`p-1.5 rounded-lg transition-colors ${
                                    emp.status === 'active'
                                      ? 'text-slate-400 hover:text-danger-600 hover:bg-danger-50'
                                      : 'text-slate-400 hover:text-success-600 hover:bg-success-50'
                                  }`}>
                                  {emp.status === 'active' ? <Lock size={15} /> : <Unlock size={15} />}
                                </button>
                              )}
                              {emp.id !== currentUser?.id && emp.role !== 'admin' && (
                                <button onClick={() => { setEmployeeToDelete(emp.id); setShowDeleteConfirm(true); }}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-danger-600 hover:bg-danger-50 transition-colors">
                                  <Trash2 size={15} />
                                </button>
                              )}
                            </>
                          )}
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
          </>
        )}
      </div>

      {/* Form Modal */}
      <Modal isOpen={showFormModal} onClose={() => setShowFormModal(false)}
        title={isEditing ? 'Chỉnh sửa nhân viên' : 'Thêm nhân viên mới'} size="md"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowFormModal(false)}>Hủy</Button>
            <Button onClick={handleSubmit}>{isEditing ? 'Cập nhật' : 'Thêm nhân viên'}</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="label">Họ và tên *</label>
            <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              className={`input ${formErrors.name ? 'input-error' : ''}`} placeholder="Nguyễn Văn A" />
            {formErrors.name && <p className="mt-1 text-xs text-danger-600">{formErrors.name}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Email *</label>
              <input value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                className={`input ${formErrors.email ? 'input-error' : ''}`} placeholder="email@bizmanager.vn" />
              {formErrors.email && <p className="mt-1 text-xs text-danger-600">{formErrors.email}</p>}
            </div>
            <div>
              <label className="label">Số điện thoại *</label>
              <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                className={`input ${formErrors.phone ? 'input-error' : ''}`} placeholder="0901234567" />
              {formErrors.phone && <p className="mt-1 text-xs text-danger-600">{formErrors.phone}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Phòng ban *</label>
              <select value={form.department} onChange={e => setForm(p => ({ ...p, department: e.target.value }))}
                className={`input ${formErrors.department ? 'input-error' : ''}`}>
                <option value="">Chọn phòng ban</option>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              {formErrors.department && <p className="mt-1 text-xs text-danger-600">{formErrors.department}</p>}
            </div>
            <div>
              <label className="label">Chức vụ *</label>
              <input value={form.position} onChange={e => setForm(p => ({ ...p, position: e.target.value }))}
                className={`input ${formErrors.position ? 'input-error' : ''}`} placeholder="Nhân viên kinh doanh" />
              {formErrors.position && <p className="mt-1 text-xs text-danger-600">{formErrors.position}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Vai trò</label>
              <select value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value as Role }))} className="input">
                <option value="staff">Nhân viên</option>
                <option value="manager">Quản lý</option>
                {currentUser?.role === 'admin' && <option value="admin">Admin</option>}
              </select>
            </div>
            <div>
              <label className="label">Ngày bắt đầu</label>
              <input type="date" value={form.startDate} onChange={e => setForm(p => ({ ...p, startDate: e.target.value }))} className="input" />
            </div>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      {selectedEmployee && (
        <Modal isOpen={showDetailModal} onClose={() => setShowDetailModal(false)} title="Thông tin nhân viên" size="sm"
          footer={
            canEdit ? (
              <div className="flex gap-3 justify-end">
                <Button variant="secondary" onClick={() => setShowDetailModal(false)}>Dóng</Button>
                <Button onClick={() => { setShowDetailModal(false); openEditModal(selectedEmployee); }}>Chỉnh sửa</Button>
              </div>
            ) : null
          }
        >
          <div className="space-y-4">
            <div className="flex flex-col items-center text-center">
              <Avatar name={selectedEmployee.name} size="xl" className="mb-3" />
              <h3 className="font-bold text-slate-900">{selectedEmployee.name}</h3>
              <p className="text-sm text-slate-500">{selectedEmployee.position}</p>
              <div className="flex gap-2 mt-2">
                <Badge variant={roleBadge(selectedEmployee.role)}>{getRoleLabel(selectedEmployee.role)}</Badge>
                <Badge variant={selectedEmployee.status === 'active' ? 'green' : 'gray'}>
                  {selectedEmployee.status === 'active' ? 'Hoạt động' : 'Bị khóa'}
                </Badge>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Mã NV', value: selectedEmployee.id },
                { label: 'Email', value: selectedEmployee.email },
                { label: 'Điện thoại', value: selectedEmployee.phone },
                { label: 'Phòng ban', value: selectedEmployee.department },
                { label: 'Ngày vào', value: selectedEmployee.startDate },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50">
                  <span className="text-xs text-slate-400">{item.label}</span>
                  <span className="text-sm font-medium text-slate-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}

      <ConfirmDialog isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setEmployeeToDelete(null); }}
        onConfirm={handleDelete} title="Xóa nhân viên"
        message="Bạn có chắc chắn muốn xóa nhân viên này?"
        confirmLabel="Xóa" loading={deleteLoading} />
    </div>
  );
};
