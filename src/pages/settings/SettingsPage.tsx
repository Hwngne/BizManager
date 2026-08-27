import React, { useState } from 'react';
import { User, Lock, Bell, Building2, Palette, Shield } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import { getRoleLabel } from '../../data/mockData';
import { toast } from 'sonner';

export const SettingsPage: React.FC = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [saving, setSaving] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Hồ sơ', icon: User },
    { id: 'security', label: 'Bảo mật', icon: Lock },
    { id: 'notifications', label: 'Thông báo', icon: Bell },
    { id: 'company', label: 'Công ty', icon: Building2 },
    { id: 'roles', label: 'Phân quyền', icon: Shield },
  ];

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    toast.success('Cập nhật thành công!');
  };

  const handleChangePassword = async () => {
    if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }
    if (passwordForm.new !== passwordForm.confirm) {
      toast.error('Xác nhận mật khẩu không khớp');
      return;
    }
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    setPasswordForm({ current: '', new: '', confirm: '' });
    toast.success('Đổi mật khẩu thành công!');
  };

  const rolePermissions = [
    { role: 'Admin', permissions: ['Dashboard', 'Đơn hàng', 'Sản phẩm', 'Khách hàng', 'Nhân viên', 'Bảng giá', 'Báo cáo', 'Cài đặt'], color: 'bg-danger-100 text-danger-800' },
    { role: 'Manager', permissions: ['Dashboard', 'Đơn hàng', 'Sản phẩm', 'Khách hàng', 'Nhân viên (giới hạn)', 'Bảng giá', 'Báo cáo'], color: 'bg-warning-100 text-warning-800' },
    { role: 'Staff', permissions: ['Dashboard', 'Đơn hàng (giới hạn)', 'Sản phẩm (xem)', 'Khách hàng (xem)'], color: 'bg-primary-100 text-primary-800' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Cài đặt</h1>
        <p className="text-muted">Quản lý tài khoản và cấu hình hệ thống</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar tabs */}
        <div className="lg:w-52 flex-shrink-0">
          <div className="card p-2">
            <nav className="space-y-0.5">
              {tabs.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}>
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="card p-6 space-y-6">
              <div>
                <h2 className="section-title mb-4">Thông tin cá nhân</h2>
                <div className="flex items-center gap-4 mb-6">
                  <Avatar name={user?.name || ''} size="xl" />
                  <div>
                    <p className="font-bold text-slate-900">{user?.name}</p>
                    <p className="text-sm text-slate-500">{user?.department}</p>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-semibold mt-1 ${
                      user?.role === 'admin' ? 'bg-danger-100 text-danger-700' :
                      user?.role === 'manager' ? 'bg-warning-100 text-warning-700' :
                      'bg-primary-100 text-primary-700'
                    }`}>{user ? getRoleLabel(user.role) : ''}</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Họ và tên</label>
                  <input defaultValue={user?.name} className="input" />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input defaultValue={user?.email} className="input" disabled />
                </div>
                <div>
                  <label className="label">Phòng ban</label>
                  <input defaultValue={user?.department} className="input" disabled />
                </div>
                <div>
                  <label className="label">Vai trò</label>
                  <input defaultValue={user ? getRoleLabel(user.role) : ''} className="input" disabled />
                </div>
              </div>
              <Button onClick={handleSave} loading={saving}>Lưu thay đổi</Button>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card p-6">
              <h2 className="section-title mb-6">Đổi mật khẩu</h2>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="label">Mật khẩu hiện tại</label>
                  <input type="password" value={passwordForm.current}
                    onChange={e => setPasswordForm(p => ({ ...p, current: e.target.value }))}
                    className="input" placeholder="••••••••" />
                </div>
                <div>
                  <label className="label">Mật khẩu mới</label>
                  <input type="password" value={passwordForm.new}
                    onChange={e => setPasswordForm(p => ({ ...p, new: e.target.value }))}
                    className="input" placeholder="••••••••" />
                </div>
                <div>
                  <label className="label">Xác nhận mật khẩu mới</label>
                  <input type="password" value={passwordForm.confirm}
                    onChange={e => setPasswordForm(p => ({ ...p, confirm: e.target.value }))}
                    className="input" placeholder="••••••••" />
                </div>
                <Button onClick={handleChangePassword} loading={saving}>Đổi mật khẩu</Button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card p-6">
              <h2 className="section-title mb-6">Cài đặt thông báo</h2>
              <div className="space-y-4">
                {[
                  { label: 'Đơn hàng mới', desc: 'Nhận thông báo khi có đơn hàng mới', checked: true },
                  { label: 'Sản phẩm sắp hết hàng', desc: 'Cảnh báo khi tồn kho dưới 10', checked: true },
                  { label: 'Thay đổi giá', desc: 'Thông báo khi giá sản phẩm được cập nhật', checked: false },
                  { label: 'Báo cáo hàng tuần', desc: 'Nhận báo cáo tổng hợp vào thứ 2 hàng tuần', checked: true },
                ].map((item, i) => (
                  <div key={i} className="flex items-start justify-between py-3 border-b border-slate-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                    <label className="flex items-center cursor-pointer">
                      <div className="relative">
                        <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                        <div className="w-10 h-6 bg-slate-200 peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer peer-checked:bg-primary-600 transition-colors" />
                        <div className="absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-4 shadow" />
                      </div>
                    </label>
                  </div>
                ))}
              </div>
              <Button onClick={handleSave} loading={saving} className="mt-4">Lưu cài đặt</Button>
            </div>
          )}

          {activeTab === 'company' && (
            <div className="card p-6">
              <h2 className="section-title mb-6">Thông tin công ty</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Tên công ty', value: 'BizManager JSC' },
                  { label: 'Mã số thuế', value: '0123456789' },
                  { label: 'Địa chỉ', value: 'Hà Nội, Việt Nam' },
                  { label: 'Số điện thoại', value: '+84 24 1234 5678' },
                  { label: 'Website', value: 'bizmanager.vn' },
                  { label: 'Email liên hệ', value: 'contact@bizmanager.vn' },
                ].map((field, i) => (
                  <div key={i}>
                    <label className="label">{field.label}</label>
                    <input defaultValue={field.value} className="input" />
                  </div>
                ))}
              </div>
              <Button onClick={handleSave} loading={saving} className="mt-4">Lưu cài đặt</Button>
            </div>
          )}

          {activeTab === 'roles' && (
            <div className="card p-6">
              <h2 className="section-title mb-2">Phân quyền hệ thống</h2>
              <p className="text-muted mb-6">Cấu hình quyền truy cập cho từng vai trò</p>
              <div className="space-y-4">
                {rolePermissions.map((rp, i) => (
                  <div key={i} className="border border-slate-100 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield size={16} className="text-slate-600" />
                      <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${rp.color}`}>{rp.role}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {rp.permissions.map((perm, j) => (
                        <span key={j} className="px-2.5 py-1 bg-slate-50 text-slate-600 rounded-lg text-xs font-medium">
                          {perm}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
