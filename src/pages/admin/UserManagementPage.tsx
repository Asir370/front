import React, { useState, useMemo } from 'react';
import {
  UserPlus,
  Search,
  Eye,
  Edit3,
  Power,
  Trash2,
  Filter,
  Shield,
  Mail,
  Phone,
  Calendar,
  MapPin,
  EyeOff,
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { ADMIN_NAV_ITEMS } from './adminNav';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ROLE_LABELS, type User, type UserRole } from '../../types';

interface FormState {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  territory: string;
}

const EMPTY_FORM: FormState = {
  fullName: '',
  email: '',
  phoneNumber: '',
  password: '',
  confirmPassword: '',
  role: 'SALES',
  territory: '',
};

const ROLE_OPTIONS: { value: UserRole; label: string; desc: string }[] = [
  { value: 'ADMIN', label: 'Admin', desc: 'Full system & user management access' },
  { value: 'SALES', label: 'Sales Team', desc: 'Dealers, retailers, orders & targets' },
  { value: 'INVENTORY', label: 'Inventory & Dispatch', desc: 'Stock, GRN & delivery tracking' },
  { value: 'FINANCE', label: 'Finance', desc: 'Invoices, collections & financial reports' },
  { value: 'DEALER', label: 'Dealer / Retailer', desc: 'Catalog ordering, invoices & tracking' },
];

export const UserManagementPage: React.FC = () => {
  const { users, currentUser, createUser, updateUser, toggleUserStatus, deleteUser } = useAuth();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const [createOpen, setCreateOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [viewUser, setViewUser] = useState<User | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);

  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [showPass, setShowPass] = useState(false);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.phoneNumber.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q);
      const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
      const matchesStatus = statusFilter === 'ALL' || u.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const validateForm = (isEdit: boolean): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
    if (!form.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
    if (!form.phoneNumber.trim()) errors.phoneNumber = 'Phone number is required.';

    if (!isEdit || form.password.length > 0) {
      if (form.password.length < 6) {
        errors.password = 'Password must be at least 6 characters.';
      }
      if (form.password !== form.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match.';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const openCreateModal = () => {
    setForm(EMPTY_FORM);
    setFormErrors({});
    setShowPass(false);
    setCreateOpen(true);
  };

  const openEditModal = (user: User) => {
    setForm({
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      password: '',
      confirmPassword: '',
      role: user.role,
      territory: user.territory || '',
    });
    setFormErrors({});
    setShowPass(false);
    setEditUser(user);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm(false)) return;

    const result = createUser({
      fullName: form.fullName,
      email: form.email,
      phoneNumber: form.phoneNumber,
      password: form.password,
      role: form.role,
      territory: form.territory || 'Assigned Region',
    });

    if (!result.success) {
      setFormErrors({ email: result.error });
      return;
    }

    setCreateOpen(false);
    showToast(
      'User created successfully',
      `${form.fullName} (${ROLE_LABELS[form.role]}) can now log in via the common login page.`,
      'success'
    );
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editUser || !validateForm(true)) return;

    const duplicate = users.some(
      (u) => u.id !== editUser.id && u.email.toLowerCase() === form.email.trim().toLowerCase()
    );
    if (duplicate) {
      setFormErrors({ email: 'Another user already uses this email.' });
      return;
    }

    updateUser(editUser.id, {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phoneNumber: form.phoneNumber.trim(),
      role: form.role,
      territory: form.territory.trim() || 'Assigned Region',
      ...(form.password ? { password: form.password } : {}),
    });

    setEditUser(null);
    showToast('User updated', `Changes saved for ${form.fullName}.`, 'success');
  };

  const handleToggleStatus = (user: User) => {
    if (currentUser?.id === user.id) {
      showToast('Action blocked', 'You cannot deactivate your own active Admin session.', 'error');
      return;
    }
    toggleUserStatus(user.id);
    const next = user.status === 'Active' ? 'Inactive' : 'Active';
    showToast(
      `User ${next === 'Active' ? 'activated' : 'deactivated'}`,
      `${user.fullName} is now ${next}.`,
      next === 'Active' ? 'success' : 'info'
    );
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    if (currentUser?.id === deleteTarget.id) {
      showToast('Action blocked', 'You cannot delete the currently signed-in account.', 'error');
      return;
    }
    deleteUser(deleteTarget.id);
    showToast('User deleted', `${deleteTarget.fullName} was removed from E26 Trade.`, 'info');
    setDeleteTarget(null);
  };

  return (
    <DashboardLayout
      navItems={ADMIN_NAV_ITEMS}
      pageTitle="User Management"
      pageSubtitle="Provision accounts, assign operational roles, and manage access across E26 Trade"
    >
      {/* Top Action & Filter Bar */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, phone, or ID..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-blue-500/15"
              />
            </div>

            {/* Role Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400 hidden sm:block" />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
              >
                <option value="ALL">All Roles</option>
                {ROLE_OPTIONS.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4.5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700 transition-colors shrink-0"
          >
            <UserPlus className="h-4 w-4" />
            <span>Create User</span>
          </button>
        </div>

        {/* Summary Strip */}
        <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span>
            Showing <strong className="text-slate-900">{filteredUsers.length}</strong> of{' '}
            <strong className="text-slate-900">{users.length}</strong> users
          </span>
          <span>•</span>
          <span>
            Active: <strong className="text-emerald-600">{users.filter((u) => u.status === 'Active').length}</strong>
          </span>
          <span>•</span>
          <span>
            Inactive: <strong className="text-slate-700">{users.filter((u) => u.status === 'Inactive').length}</strong>
          </span>
        </div>
      </div>

      {/* Users Table */}
      <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/90 border-b border-slate-200/80 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3.5 font-semibold">User</th>
                <th className="px-4 py-3.5 font-semibold">Contact</th>
                <th className="px-4 py-3.5 font-semibold">Role</th>
                <th className="px-4 py-3.5 font-semibold">Status</th>
                <th className="px-4 py-3.5 font-semibold">Created</th>
                <th className="px-6 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500">
                    No users match your search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const isSelf = currentUser?.id === user.id;
                  return (
                    <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-bold text-slate-700">
                            {user.fullName
                              .split(' ')
                              .map((p) => p[0])
                              .join('')
                              .slice(0, 2)
                              .toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-900">{user.fullName}</span>
                              {isSelf && (
                                <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-600">
                                  YOU
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500">{user.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-xs font-medium text-slate-800">{user.email}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{user.phoneNumber}</p>
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge label={ROLE_LABELS[user.role]} variant={user.role === 'ADMIN' ? 'info' : 'purple'} />
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge label={user.status} dot />
                      </td>
                      <td className="px-4 py-4 text-xs text-slate-500">{user.createdAt}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setViewUser(user)}
                            title="View user details"
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => openEditModal(user)}
                            title="Edit user"
                            className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleToggleStatus(user)}
                            title={user.status === 'Active' ? 'Deactivate user' : 'Activate user'}
                            className={`rounded-lg p-2 transition-colors ${
                              user.status === 'Active'
                                ? 'text-emerald-600 hover:bg-amber-50 hover:text-amber-600'
                                : 'text-slate-400 hover:bg-emerald-50 hover:text-emerald-600'
                            }`}
                          >
                            <Power className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(user)}
                            title="Delete user"
                            className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit User Modal */}
      <Modal
        isOpen={createOpen || Boolean(editUser)}
        onClose={() => {
          setCreateOpen(false);
          setEditUser(null);
        }}
        title={editUser ? 'Edit User Account' : 'Create New User'}
        subtitle={
          editUser
            ? `Updating account ${editUser.id}`
            : 'Provision a new user who can immediately log in through the common login page.'
        }
        maxWidth="max-w-xl"
      >
        <form onSubmit={editUser ? handleEditSubmit : handleCreateSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="e.g. Aarav Desai"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-3 focus:ring-blue-500/15"
              />
              {formErrors.fullName && <p className="mt-1 text-xs text-rose-600">{formErrors.fullName}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                value={form.phoneNumber}
                onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                placeholder="+91 98200 12345"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-3 focus:ring-blue-500/15"
              />
              {formErrors.phoneNumber && (
                <p className="mt-1 text-xs text-rose-600">{formErrors.phoneNumber}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="user@e26trade.com"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-3 focus:ring-blue-500/15"
              />
              {formErrors.email && <p className="mt-1 text-xs text-rose-600">{formErrors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Territory / Department
              </label>
              <input
                type="text"
                value={form.territory}
                onChange={(e) => setForm({ ...form, territory: e.target.value })}
                placeholder="e.g. West Zone / Warehouse B"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-3 focus:ring-blue-500/15"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Role Selection *
            </label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-3 focus:ring-blue-500/15"
            >
              {ROLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label} — {opt.desc}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                {editUser ? 'New Password (optional)' : 'Password *'}
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder={editUser ? 'Leave blank to keep current' : 'Min 6 characters'}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-3 focus:ring-blue-500/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {formErrors.password && <p className="mt-1 text-xs text-rose-600">{formErrors.password}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                {editUser ? 'Confirm New Password' : 'Confirm Password *'}
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="Re-enter password"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-3 focus:ring-blue-500/15"
              />
              {formErrors.confirmPassword && (
                <p className="mt-1 text-xs text-rose-600">{formErrors.confirmPassword}</p>
              )}
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setCreateOpen(false);
                setEditUser(null);
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 shadow-sm"
            >
              {editUser ? 'Save Changes' : 'Save User'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View User Modal */}
      <Modal
        isOpen={Boolean(viewUser)}
        onClose={() => setViewUser(null)}
        title="User Account Details"
        subtitle={viewUser?.id}
        maxWidth="max-w-md"
      >
        {viewUser && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white">
                {viewUser.fullName
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">{viewUser.fullName}</h4>
                <div className="mt-1 flex items-center gap-2">
                  <StatusBadge label={ROLE_LABELS[viewUser.role]} variant="info" />
                  <StatusBadge label={viewUser.status} dot />
                </div>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-700">
                <Mail className="h-4 w-4 text-slate-400" />
                <span>{viewUser.email}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <Phone className="h-4 w-4 text-slate-400" />
                <span>{viewUser.phoneNumber}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span>{viewUser.territory || 'Headquarters'}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <Shield className="h-4 w-4 text-slate-400" />
                <span>Role Key: {viewUser.role}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span>
                  Created {viewUser.createdAt}
                  {viewUser.lastLogin ? ` • Last login: ${viewUser.lastLogin}` : ''}
                </span>
              </div>
            </div>

            <div className="pt-3 flex justify-end">
              <button
                onClick={() => setViewUser(null)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete User Account"
        description={`Are you sure you want to permanently remove ${deleteTarget?.fullName} (${deleteTarget?.email})? They will no longer be able to sign in.`}
        confirmLabel="Delete User"
      />
    </DashboardLayout>
  );
};
