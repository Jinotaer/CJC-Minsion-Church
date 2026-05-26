import { Head, useForm, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import ConfirmationDialog from '@/Components/ConfirmationDialog';
import { Plus, Search, Shield, Edit, Trash2 } from 'lucide-react';

const initialConfirmationState = {
  open: false,
  title: '',
  description: '',
  confirmLabel: 'Confirm',
  confirmVariant: 'destructive',
  onConfirm: null,
};

export default function RolesPage({ roles: rolesData, availablePermissions = [] }) {
  const { auth } = usePage().props;
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState(null);
  const [confirmation, setConfirmation] = useState(initialConfirmationState);
  const permissions = auth?.permissions ?? [];
  const can = (permission) => permissions.includes(permission);
  const canCreateRoles = can('roles.create');
  const canEditRoles = can('roles.edit');
  const canDeleteRoles = can('roles.delete');

  const { data, setData, post, put, processing, errors, reset } = useForm({
    name: '',
    description: '',
    status: 'active',
    permissions: [],
  });

  const filteredRoles = (rolesData || []).filter((role) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (normalizedQuery === '') {
      return true;
    }

    return (
      role.name.toLowerCase().includes(normalizedQuery) ||
      (role.description || '').toLowerCase().includes(normalizedQuery)
    );
  });

  const closeModal = () => {
    setOpen(false);
    setSelectedRole(null);
    reset();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedRole) {
      put(route('admin.roles.update', selectedRole.uuid), {
        preserveScroll: true,
        onSuccess: () => closeModal(),
      });
      return;
    }

    post(route('admin.roles.store'), {
      preserveScroll: true,
      onSuccess: () => closeModal(),
    });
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

  const handleDelete = (role) => {
    openConfirmation({
      title: 'Delete role',
      description: `${role.name} will be permanently removed. Roles with assigned users cannot be deleted.`,
      confirmLabel: 'Delete role',
      confirmVariant: 'destructive',
      onConfirm: () => {
        router.delete(route('admin.roles.destroy', role.uuid), {
          preserveScroll: true,
        });
      },
    });
  };

  const handleEdit = (role) => {
    setSelectedRole(role);
    setData({
      name: role.name,
      description: role.description,
      status: role.status,
      permissions: role.permissions || [],
    });
    setOpen(true);
  };

  return (
    <>
      <Head title="Roles" />

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">Roles & Permissions</h1>
            <p className="text-sm text-zinc-500 mt-1">Manage user roles and their permissions.</p>
          </div>
          {canCreateRoles && (
            <button
              onClick={() => {
                setSelectedRole(null);
                reset();
                setOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-[#12097f] text-white rounded-lg hover:bg-[#0d0664] transition"
            >
              <Plus className="h-4 w-4" /> Create Role
            </button>
          )}
        </div>

        <div className="bg-white rounded-xl border border-zinc-200 p-4 shadow-sm">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search roles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRoles.length === 0 && (
            <div className="md:col-span-2 lg:col-span-3 bg-white rounded-xl border border-zinc-200 px-6 py-10 text-center text-sm text-zinc-500 shadow-sm">
              No roles found.
            </div>
          )}
          {filteredRoles.map((role) => (
            <div key={role.id} className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden hover:shadow-md transition">
              <div className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg bg-[#12097f]/10 flex items-center justify-center">
                      <Shield className="h-6 w-6 text-[#12097f]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-zinc-900">{role.name}</h3>
                      <p className="text-xs text-zinc-500">{role.users} users</p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-zinc-600 mb-4">{role.description}</p>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-zinc-500 uppercase">Permissions</p>
                  <div className="flex flex-wrap gap-1">
                    {(role.permissions || []).slice(0, 3).map((perm) => (
                      <span key={perm} className="px-2 py-1 bg-zinc-100 text-zinc-700 text-xs rounded">
                        {perm.replace(/[_\.]/g, ' ')}
                      </span>
                    ))}
                    {(role.permissions || []).length > 3 && (
                      <span className="px-2 py-1 bg-zinc-100 text-zinc-700 text-xs rounded">
                        +{role.permissions.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-zinc-200 px-6 py-3 bg-zinc-50 flex items-center justify-between">
                <span className="text-xs text-zinc-500">Created {role.created}</span>
                <div className="flex gap-2">
                  {canEditRoles && (
                    <button 
                      onClick={() => handleEdit(role)}
                      className="p-1.5 hover:bg-white rounded text-[#12097f]"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  )}
                  {canDeleteRoles && (
                    <button 
                      onClick={() => handleDelete(role)}
                      className="p-1.5 hover:bg-white rounded text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={closeModal}>
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-semibold text-zinc-900 mb-4">
              {selectedRole ? 'Edit Role' : 'Create Role'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Role Name</label>
                <input
                  type="text"
                  placeholder="e.g., Content Manager"
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
                />
                {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Description</label>
                <textarea
                  placeholder="Brief description of this role"
                  rows={3}
                  value={data.description}
                  onChange={(e) => setData('description', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-3">Permissions</label>
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {availablePermissions.map((group) => {
                    const categoryPerms = group.permissions || [];

                    if (categoryPerms.length === 0) {
                      return null;
                    }

                    return (
                      <div key={group.category}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-xs font-semibold text-zinc-500 uppercase">{group.category}</h4>
                          <button
                            type="button"
                            onClick={() => {
                              const categoryPermIds = categoryPerms.map((permission) => permission.id);
                              const allSelected = categoryPermIds.every((id) => data.permissions.includes(id));

                              if (allSelected) {
                                setData('permissions', data.permissions.filter((permission) => !categoryPermIds.includes(permission)));
                              } else {
                                setData('permissions', [...new Set([...data.permissions, ...categoryPermIds])]);
                              }
                            }}
                            className="text-xs font-medium text-[#12097f] hover:text-[#0d0664]"
                          >
                            {categoryPerms.every((permission) => data.permissions.includes(permission.id)) ? 'Deselect All' : 'Select All'}
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {categoryPerms.map((permission) => (
                            <label key={permission.id} className="flex items-center gap-2 p-2 hover:bg-zinc-50 rounded cursor-pointer">
                              <input
                                type="checkbox"
                                checked={data.permissions.includes(permission.id)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setData('permissions', [...data.permissions, permission.id]);
                                  } else {
                                    setData('permissions', data.permissions.filter((item) => item !== permission.id));
                                  }
                                }}
                                className="h-4 w-4 rounded border-zinc-300 text-[#12097f] focus:ring-[#12097f]"
                              />
                              <span className="text-sm text-zinc-700">{permission.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Status</label>
                <select
                  value={data.status}
                  onChange={(e) => setData('status', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div className="flex gap-2 mt-6 justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-zinc-200 rounded-lg text-sm hover:bg-zinc-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={processing}
                  className="px-4 py-2 bg-[#12097f] text-white rounded-lg text-sm hover:bg-[#0d0664] disabled:opacity-50"
                >
                  {selectedRole ? 'Update Role' : 'Create Role'}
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

RolesPage.layout = (page) => <AdminLayout header="Roles">{page}</AdminLayout>;
