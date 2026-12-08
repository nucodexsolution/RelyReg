import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { logAdminActivity } from '../../lib/cms';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { AdminBreadcrumb, LoadingSkeleton, StatusBadge } from '../../components/admin/AdminUI';

export function UsersManager() {
  const [users, setUsers] = useState<any[]>([]);
  const [roles, setRoles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { notify } = useToast();

  const load = async () => {
    if (!supabase) return setLoading(false);
    const [uRes, rRes] = await Promise.all([
      supabase.from('profiles').select('*, roles(id, name, label)').order('created_at', { ascending: false }),
      supabase.from('roles').select('*').order('label'),
    ]);
    setUsers(uRes.data || []);
    setRoles(rRes.data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const updateRole = async (userId: string, roleId: string) => {
    if (!supabase) return;
    const { error } = await supabase.from('profiles').update({ role_id: roleId }).eq('id', userId);
    if (error) notify('error', error.message);
    else {
      await logAdminActivity('Updated User Role', 'profile', userId, { roleId });
      notify('success', 'User role updated.');
      load();
    }
  };

  const toggleActive = async (u: any) => {
    if (!supabase) return;
    const { error } = await supabase.from('profiles').update({ is_active: !u.is_active }).eq('id', u.id);
    if (error) notify('error', error.message);
    else {
      await logAdminActivity(u.is_active ? 'Deactivated User' : 'Activated User', 'profile', u.id);
      notify('success', 'User status updated.');
      load();
    }
  };

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-6">
      <div>
        <AdminBreadcrumb items={[{ label: 'User Management' }]} />
        <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
          User &amp; Access Management
        </h1>
        <p className="text-xs text-[#687787] mt-1">
          Admin accounts are provisioned via Supabase Authentication and assigned roles here. Public registration is disabled.
        </p>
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
                  <select
                    value={u.role_id || ''}
                    onChange={(e) => updateRole(u.id, e.target.value)}
                    className="px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm bg-white"
                  >
                    <option value="">No Role</option>
                    {roles.map((r) => (
                      <option key={r.id} value={r.id}>{r.label}</option>
                    ))}
                  </select>
                </td>
                <td className="px-5 py-3.5">
                  <button type="button" onClick={() => toggleActive(u)}>
                    <StatusBadge status={u.is_active ? 'active' : 'inactive'} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function RolesManager() {
  const [roles, setRoles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) return setLoading(false);
    supabase
      .from('roles')
      .select('*, role_permissions(permissions(code, module))')
      .order('label')
      .then(({ data }) => {
        setRoles(data || []);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-6">
      <div>
        <AdminBreadcrumb items={[{ label: 'Roles & Permissions' }]} />
        <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
          Roles &amp; Permissions Matrix
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {roles.map((role) => {
          const perms = (role.role_permissions || []).map((rp: any) =>
            Array.isArray(rp.permissions) ? rp.permissions[0] : rp.permissions
          ).filter(Boolean);

          return (
            <div key={role.id} className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-lg font-bold text-[#142D45]">{role.label}</h2>
                <span className="text-[11px] font-mono bg-[#F5F7FA] px-2 py-0.5 rounded-sm border border-[#E5EAF0]">
                  {role.name}
                </span>
              </div>
              <p className="text-xs text-[#687787]">{role.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {perms.map((p: any) => (
                  <span
                    key={p.code}
                    className="text-[11px] font-medium px-2 py-0.5 bg-[#F5F7FA] text-[#176B9B] border border-[#E5EAF0] rounded-sm"
                  >
                    {p.code}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ActivityLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) return setLoading(false);
    supabase
      .from('activity_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(({ data }) => {
        setLogs(data || []);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-6">
      <div>
        <AdminBreadcrumb items={[{ label: 'Activity Logs' }]} />
        <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
          System Activity Logs
        </h1>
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

  const handleSave = async () => {
    if (!supabase || !profile) return;
    const { error } = await supabase.from('profiles').update({ full_name: fullName.trim() }).eq('id', profile.id);
    if (error) notify('error', error.message);
    else {
      await refreshProfile();
      notify('success', 'Profile updated.');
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
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Email</label>
          <input
            type="text"
            disabled
            value={profile?.email || ''}
            className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm bg-slate-50 text-[#687787]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Assigned Role</label>
          <div className="text-sm font-semibold text-[#176B9B]">{profile?.role_label || 'Staff'}</div>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm"
        >
          <Save className="w-4 h-4" /> Save Profile
        </button>
      </div>
    </div>
  );
}
