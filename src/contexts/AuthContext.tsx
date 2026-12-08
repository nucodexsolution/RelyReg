import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export type RoleName = 'super_admin' | 'content_manager' | 'editor' | 'enquiry_manager';

export interface AdminProfile {
  id: string;
  full_name: string;
  email: string;
  role_id: string | null;
  role_name: RoleName | null;
  role_label: string | null;
  avatar_url: string | null;
  is_active: boolean;
  permissions: string[];
}

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: AdminProfile | null;
  loading: boolean;
  isConfigured: boolean;
  hasPermission: (code: string) => boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async (uid: string) => {
    if (!supabase) return;
    const { data: prof } = await supabase
      .from('profiles')
      .select('id, full_name, email, role_id, avatar_url, is_active, roles(name, label)')
      .eq('id', uid)
      .single();

    if (!prof) {
      setProfile(null);
      return;
    }

    const roleObj = Array.isArray(prof.roles) ? prof.roles[0] : prof.roles;
    let permissions: string[] = [];

    if (prof.role_id) {
      const { data: rp } = await supabase
        .from('role_permissions')
        .select('permissions(code)')
        .eq('role_id', prof.role_id);

      if (rp) {
        permissions = rp
          .map((row: { permissions: { code: string } | { code: string }[] | null }) => {
            const p = Array.isArray(row.permissions) ? row.permissions[0] : row.permissions;
            return p?.code;
          })
          .filter((c): c is string => Boolean(c));
      }
    }

    setProfile({
      id: prof.id,
      full_name: prof.full_name,
      email: prof.email,
      role_id: prof.role_id,
      role_name: (roleObj?.name as RoleName) ?? null,
      role_label: roleObj?.label ?? null,
      avatar_url: prof.avatar_url,
      is_active: prof.is_active,
      permissions,
    });
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        await loadProfile(data.session.user.id);
      }
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (nextSession?.user) {
        await loadProfile(nextSession.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [loadProfile]);

  const hasPermission = useCallback(
    (code: string) => {
      if (!profile || !profile.is_active) return false;
      if (profile.role_name === 'super_admin') return true;
      return profile.permissions.includes(code);
    },
    [profile]
  );

  const signIn = async (email: string, password: string) => {
    if (!supabase) {
      return { error: 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.' };
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };

    if (data.user) {
      await supabase
        .from('profiles')
        .update({ last_login_at: new Date().toISOString() })
        .eq('id', data.user.id);

      await supabase.from('activity_logs').insert({
        actor_id: data.user.id,
        actor_email: data.user.email,
        action: 'User Login',
        entity_type: 'auth',
        entity_id: data.user.id,
      });
    }
    return { error: null };
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setProfile(null);
    setSession(null);
    setUser(null);
  };

  const refreshProfile = async () => {
    if (user) await loadProfile(user.id);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        profile,
        loading,
        isConfigured: isSupabaseConfigured,
        hasPermission,
        signIn,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
