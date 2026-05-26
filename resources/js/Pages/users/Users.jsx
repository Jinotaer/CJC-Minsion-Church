import { Head, useForm, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import ConfirmationDialog from '@/Components/ConfirmationDialog';
import { Plus, Search, MoreHorizontal } from 'lucide-react';

const statusStyles = {
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-100 text-gray-800',
  banned: 'bg-red-100 text-red-800',
};

const getUserInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const initialConfirmationState = {
  open: false,
  title: '',
  description: '',
  confirmLabel: 'Confirm',
  confirmVariant: 'destructive',
  onConfirm: null,
};

export default function UsersPage({ users, roles }) {
  const { auth } = usePage().props;
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [confirmation, setConfirmation] = useState(initialConfirmationState);
  const permissions = auth?.permissions ?? [];
  const can = (permission) => permissions.includes(permission);
  const canCreateUsers = can('users.create') && can('roles.assign');
  const canEditUsers = can('users.edit') && can('roles.assign');
  const canBanUsers = can('users.ban');
  const canDeleteUsers = can('users.delete');
  const canManageUsers = canEditUsers || canBanUsers || canDeleteUsers;

  const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role_id: '',
    status: 'active',
  });

  const filteredUsers = (users || []).filter((user) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesSearch =
      normalizedQuery === '' ||
      user.name.toLowerCase().includes(normalizedQuery) ||
      user.email.toLowerCase().includes(normalizedQuery) ||
      user.role.toLowerCase().includes(normalizedQuery);

    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const resetFormState = () => {
    reset();
    clearErrors();
    setSelectedUser(null);
  };

  const closeModal = () => {
    setOpen(false);
    setDropdownOpen(null);
    resetFormState();
  };

  const openCreateModal = () => {
    setDropdownOpen(null);
    resetFormState();
    setOpen(true);
  };

  const closeConfirmation = () => {
    setConfirmation(initialConfirmationState);
  };

  const openConfirmation = ({
    title,
    description,
    confirmLabel = 'Confirm',
    confirmVariant = 'destructive',
    onConfirm,
  }) => {
    setConfirmation({
      open: true,
      title,
      description,
      confirmLabel,
      confirmVariant,
      onConfirm,
    });
  };

  const handleConfirmedAction = () => {
    const action = confirmation.onConfirm;
    closeConfirmation();
    action?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const options = {
      preserveScroll: true,
      onSuccess: () => closeModal(),
    };

    if (selectedUser) {
      put(route('admin.users.update', selectedUser.uuid), options);
      return;
    }

    post(route('admin.users.store'), options);
  };

  const handleEdit = (user) => {
    clearErrors();
    setDropdownOpen(null);
    setSelectedUser(user);
    setData({
      name: user.name,
      email: user.email,
      password: '',
      password_confirmation: '',
      role_id: user.role_id ? String(user.role_id) : '',
      status: user.status,
    });
    setOpen(true);
  };

  const handleStatusChange = (user, status, actionLabel) => {
    setDropdownOpen(null);
    openConfirmation({
      title: actionLabel,
      description: `${user.name} will be updated to ${status} status.`,
      confirmLabel: actionLabel,
      confirmVariant: status === 'banned' ? 'destructive' : 'default',
      onConfirm: () => {
        router.put(
          route('admin.users.update-status', user.uuid),
          { status },
          {
            preserveScroll: true,
          },
        );
      },
    });
  };

  const handleDelete = (user) => {
    setDropdownOpen(null);
    openConfirmation({
      title: 'Delete user',
      description: `${user.name} will be permanently removed. This action cannot be undone.`,
      confirmLabel: 'Delete user',
      confirmVariant: 'destructive',
      onConfirm: () => {
        router.delete(route('admin.users.destroy', user.uuid), {
          preserveScroll: true,
        });
      },
    });
  };

  return (
    <>
      <Head title="Users" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">Users</h1>
            <p className="text-sm text-zinc-500 mt-1">Manage staff and contributor accounts.</p>
          </div>
          {canCreateUsers && (
            <button
              onClick={openCreateModal}
              className="flex items-center gap-2 px-4 py-2 bg-[#12097f] text-white rounded-lg hover:bg-[#0d0664] transition"
            >
              <Plus className="h-4 w-4" /> Create User
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-zinc-200 p-4 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 py-2 bg-white border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
              >
                <option value="all">All Roles</option>
                {(roles || []).map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-white border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="banned">Banned</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-zinc-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zinc-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">Created</th>
                  <th className="px-6 py-3 w-12"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-6 py-10 text-center text-sm text-zinc-500">
                      No users found.
                    </td>
                  </tr>
                )}
                {filteredUsers.map((u) => {
                  const statusAction =
                    u.status === 'active'
                      ? { label: 'Deactivate user', value: 'inactive' }
                      : { label: 'Activate user', value: 'active' };
                  const banAction =
                    u.status === 'banned'
                      ? { label: 'Unban user', value: 'active' }
                      : { label: 'Ban user', value: 'banned' };

                  return (
                  <tr key={u.id} className="hover:bg-zinc-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-[#12097f]/10 text-[#12097f] flex items-center justify-center text-xs font-semibold">
                          {getUserInitials(u.name)}
                        </div>
                        <span className="font-medium text-zinc-900">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-600">{u.email}</td>
                    <td className="px-6 py-4"><span className="text-sm text-zinc-700">{u.role}</span></td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold capitalize ${statusStyles[u.status] ?? statusStyles.inactive}`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-zinc-500 text-sm">{u.created}</td>
                    <td className="px-6 py-4">
                      {canManageUsers && (
                        <div className="relative">
                          <button 
                            onClick={() => setDropdownOpen(dropdownOpen === u.id ? null : u.id)}
                            className="p-1 hover:bg-zinc-100 rounded"
                          >
                            <MoreHorizontal className="h-4 w-4 text-zinc-500" />
                          </button>
                          {dropdownOpen === u.id && (
                            <>
                              <div 
                                className="fixed inset-0 z-10" 
                                onClick={() => setDropdownOpen(null)}
                              />
                              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg border border-zinc-200 shadow-lg z-20">
                                {canEditUsers && (
                                  <button
                                    onClick={() => handleEdit(u)}
                                    className={`w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50 ${!canBanUsers && !canDeleteUsers ? 'rounded-lg' : 'rounded-t-lg'}`}
                                  >
                                    Edit user
                                  </button>
                                )}
                                {canBanUsers && (
                                  <button
                                    onClick={() => handleStatusChange(u, statusAction.value, statusAction.label)}
                                    className="w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                                  >
                                    {statusAction.label}
                                  </button>
                                )}
                                {canBanUsers && (
                                  <button
                                    onClick={() => handleStatusChange(u, banAction.value, banAction.label)}
                                    className={`w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50 ${!canDeleteUsers ? 'rounded-b-lg' : ''}`}
                                  >
                                    {banAction.label}
                                  </button>
                                )}
                                {canDeleteUsers && (
                                  <button 
                                    onClick={() => handleDelete(u)}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-b-lg"
                                  >
                                    Delete
                                  </button>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-5 py-3 border-t border-zinc-100 text-xs text-zinc-500">
            <span>Showing {filteredUsers.length} of {(users || []).length}</span>
            <div className="flex gap-1">
              <button className="px-3 py-1 border border-zinc-200 rounded text-sm" disabled>Previous</button>
              <button className="px-3 py-1 border border-zinc-200 rounded text-sm" disabled>Next</button>
            </div>
          </div>
        </div>
      </div>

      {/* Create User Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={closeModal}>
          <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-semibold text-zinc-900 mb-4">
              {selectedUser ? 'Edit User' : 'Create User'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Name</label>
                  <input 
                    type="text" 
                    placeholder="Full name" 
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]" 
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Email</label>
                  <input 
                    type="email" 
                    placeholder="name@church.org" 
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]" 
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Password</label>
                  <input 
                    type="password" 
                    placeholder={selectedUser ? 'Leave blank to keep current password' : ''}
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]" 
                  />
                  {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Confirm Password</label>
                  <input 
                    type="password" 
                    value={data.password_confirmation}
                    onChange={(e) => setData('password_confirmation', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Role</label>
                  <select 
                    value={data.role_id}
                    onChange={(e) => setData('role_id', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
                  >
                    <option value="">Select role</option>
                    {(roles || []).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                  {errors.role_id && <p className="text-xs text-red-600 mt-1">{errors.role_id}</p>}
                </div>
                {canBanUsers && (
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Status</label>
                    <select 
                      value={data.status}
                      onChange={(e) => setData('status', e.target.value)}
                      className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="banned">Banned</option>
                    </select>
                  </div>
                )}
              </div>
              <div className="flex gap-2 mt-6 justify-end">
                <button type="button" onClick={closeModal} className="px-4 py-2 border border-zinc-200 rounded-lg text-sm hover:bg-zinc-50">Cancel</button>
                <button 
                  type="submit"
                  disabled={processing}
                  className="px-4 py-2 bg-[#12097f] text-white rounded-lg text-sm hover:bg-[#0d0664] disabled:opacity-50"
                >
                  {selectedUser ? 'Update user' : 'Create user'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmationDialog
        open={confirmation.open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) {
            closeConfirmation();
          }
        }}
        title={confirmation.title}
        description={confirmation.description}
        confirmLabel={confirmation.confirmLabel}
        confirmVariant={confirmation.confirmVariant}
        onConfirm={handleConfirmedAction}
      />
    </>
  );
}

UsersPage.layout = (page) => <AdminLayout header="Users">{page}</AdminLayout>;
