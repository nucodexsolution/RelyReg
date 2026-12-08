import { useEffect, useState } from 'react';
import { Save, Plus } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { AdminBreadcrumb, LoadingSkeleton, Modal, StatusBadge } from '../../components/admin/AdminUI';

export function UsersManager() {
  const [users, setUsers] = useState<any[]>([]);
  const [roles, setRoles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [roleId, setRoleId] = useState('role-editor');
  const { notify } = useToast();

  const load = async () => {
    const { data } = await apiFetch<{ users: any[]; roles: any[] }>('/api/admin/users');
    setUsers(data?.users || []);
    setRoles(data?.roles || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async () => {
    const { error } = await apiFetch('/api/admin/users', {
      method: 'POST',
      body: JSON.stringify({ full_name: fullName, email, password, role_id: roleId }),
    });
    if (error) notify('error', error);
    else {
      notify('success', 'Admin user created.');
      setModalOpen(false);
      setFullName('');
      setEmail('');
      setPassword('');
      load();
    }
  };

  const updateRole = async (userId: string, nextRoleId: string) => {
    const { error } = await apiFetch(`/api/admin/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify({ role_id: nextRoleId }),
    });
    if (error) notify('error', error);
    else {
      notify('success', 'User role updated.');
      load();
    }
  };

  const toggleActive = async (u: any) => {
    const { error } = await apiFetch(`/api/admin/users/${u.id}`, {
      method: 'PUT',
      body: JSON.stringify({ is_active: !u.is_active }),
    });
    if (error) notify('error', error);
    else {
      notify('success', 'User status updated.');
      load();
    }
  };

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <AdminBreadcrumb items={[{ label: 'User Management' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">User &amp; Access Management</h1>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm">
          <Plus className="w-4 h-4" /> Add Admin User
        </button>
      </div>

      <div className="bg-white border border-[#E5EAF0] rounded-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F5F7FA] border-b border-[#E5EAF0] text-xs uppercase text-[#687787]">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Name</th>
              <th className="px-5 py-3.5 font-semibold">Email</th>
              <th className="px-5 py-3.5 font-semibold">Role</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF0]">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-5 py-3.5 font-semibold text-[#142D45]">{u.full_name}</td>
                <td className="px-5 py-3.5 text-xs text-[#687787]">{u.email}</td>
                <td className="px-5 py-3.5">
                  <select value={u.role_id || ''} onChange={(e) => updateRole(u.id, e.target.value)} className="px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm bg-white">
                    {roles.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
                  </select>
                </td>
                <td className="px-5 py-3.5">
                  <button type="button" onClick={() => toggleActive(u)}><StatusBadge status={u.is_active ? 'active' : 'inactive'} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} title="Add Admin User" onClose={() => setModalOpen(false)} maxWidth="max-w-md">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Full Name *</label>
            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Work Email *</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Password (min 8 chars) *</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Role</label>
            <select value={roleId} onChange={(e) => setRoleId(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm bg-white">
              {roles.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-xs border border-[#E5EAF0] rounded-sm">Cancel</button>
            <button type="button" onClick={handleCreate} className="px-4 py-2 text-xs font-semibold bg-[#142D45] text-white rounded-sm">Create User</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export function RolesManager() {
  const [roles, setRoles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ roles: any[] }>('/api/admin/roles').then(({ data }) => {
      setRoles(data?.roles || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-6">
      <div>
        <AdminBreadcrumb items={[{ label: 'Roles & Permissions' }]} />
        <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">Roles &amp; Permissions Matrix</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {roles.map((role) => (
          <div key={role.id} className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-[#142D45]">{role.label}</h2>
              <span className="text-[11px] font-mono bg-[#F5F7FA] px-2 py-0.5 rounded-sm border border-[#E5EAF0]">{role.name}</span>
            </div>
            <p className="text-xs text-[#687787]">{role.description}</p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {(role.permissions || []).map((code: string) => (
                <span key={code} className="text-[11px] font-medium px-2 py-0.5 bg-[#F5F7FA] text-[#176B9B] border border-[#E5EAF0] rounded-sm">{code}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ActivityLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ logs: any[] }>('/api/admin/activity-logs').then(({ data }) => {
      setLogs(data?.logs || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-6">
      <div>
        <AdminBreadcrumb items={[{ label: 'Activity Logs' }]} />
        <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">System Activity Logs</h1>
      </div>

      <div className="bg-white border border-[#E5EAF0] rounded-sm overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F5F7FA] border-b border-[#E5EAF0] uppercase text-[#687787]">
            <tr>
              <th className="px-4 py-3 font-semibold">Timestamp</th>
              <th className="px-4 py-3 font-semibold">Actor</th>
              <th className="px-4 py-3 font-semibold">Action</th>
              <th className="px-4 py-3 font-semibold">Module</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF0]">
            {logs.map((l) => (
              <tr key={l.id}>
                <td className="px-4 py-3 text-[#687787]">{new Date(l.created_at).toLocaleString()}</td>
                <td className="px-4 py-3 font-medium text-[#142D45]">{l.actor_email || 'System'}</td>
                <td className="px-4 py-3 font-semibold text-[#176B9B]">{l.action}</td>
                <td className="px-4 py-3 text-[#687787]">{l.entity_type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminProfilePage() {
  const { profile, refreshProfile } = useAuth();
  const { notify } = useToast();
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleSave = async () => {
    const { error } = await apiFetch('/api/admin/profile', {
      method: 'PUT',
      body: JSON.stringify({ full_name: fullName.trim() }),
    });
    if (error) notify('error', error);
    else {
      await refreshProfile();
      notify('success', 'Profile updated.');
    }
  };

  const handlePasswordChange = async () => {
    const { error } = await apiFetch('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    if (error) notify('error', error);
    else {
      setCurrentPassword('');
      setNewPassword('');
      notify('success', 'Password changed successfully.');
    }
  };

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <AdminBreadcrumb items={[{ label: 'Profile' }]} />
        <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">My Profile</h1>
      </div>

      <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Full Name</label>
          <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Email</label>
          <input type="text" disabled value={profile?.email || ''} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm bg-slate-50 text-[#687787]" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Assigned Role</label>
          <div className="text-sm font-semibold text-[#176B9B]">{profile?.role_label || 'Staff'}</div>
        </div>
        <button type="button" onClick={handleSave} className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm">
          <Save className="w-4 h-4" /> Save Profile
        </button>
      </div>

      <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
        <h2 className="font-heading text-base font-bold text-[#142D45]">Change Password</h2>
        <div>
          <label className="block text-xs font-semibold mb-1">Current Password</label>
          <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">New Password (min 8 chars)</label>
          <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
        </div>
        <button type="button" onClick={handlePasswordChange} className="px-5 py-2.5 bg-[#176B9B] hover:bg-[#142D45] text-white text-xs font-semibold rounded-sm">
          Update Password
        </button>
      </div>
    </div>
  );
}
