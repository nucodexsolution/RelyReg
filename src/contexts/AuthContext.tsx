import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { apiFetch, getAuthToken, setAuthToken } from '../lib/api';

export type RoleName = 'super_admin' | 'content_manager' | 'editor' | 'enquiry_manager';

export interface AdminProfile {
  id: string;
  full_name: string;
  email: string;
  role_id: string | null;
  role_name: RoleName | null;
  role_label: string | null;
  is_active: boolean;
  permissions: string[];
}

interface AuthContextValue {
  profile: AdminProfile | null;
  loading: boolean;
  hasPermission: (code: string) => boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadMe = useCallback(async () => {
    const token = getAuthToken();
    if (!token) {
      setProfile(null);
      setLoading(false);
      return;
    }
    const { data, error } = await apiFetch<{ profile: AdminProfile }>('/api/auth/me');
    if (error || !data?.profile) {
      setAuthToken(null);
      setProfile(null);
    } else {
      setProfile(data.profile);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadMe();
  }, [loadMe]);

  const hasPermission = useCallback(
    (code: string) => {
      if (!profile || !profile.is_active) return false;
      if (profile.role_name === 'super_admin') return true;
      return profile.permissions.includes(code);
    },
    [profile]
  );

  const signIn = async (email: string, password: string) => {
    const { data, error } = await apiFetch<{ token: string; profile: AdminProfile }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (error || !data?.token || !data?.profile) {
      return { error: error || 'Invalid server response during login.' };
    }
    setAuthToken(data.token);
    setProfile(data.profile);
    return { error: null };
  };

  const signOut = async () => {
    setAuthToken(null);
    setProfile(null);
  };

  const refreshProfile = async () => {
    await loadMe();
  };

  return (
    <AuthContext.Provider
      value={{
        profile,
        loading,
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
