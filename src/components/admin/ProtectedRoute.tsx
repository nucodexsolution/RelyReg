import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LoadingSkeleton } from './AdminUI';
import { ShieldAlert } from 'lucide-react';

export function ProtectedRoute({
  children,
  permission,
}: {
  children: ReactNode;
  permission?: string;
}) {
  const { user, profile, loading, hasPermission } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] p-8">
        <div className="max-w-5xl mx-auto">
          <LoadingSkeleton rows={6} />
        </div>
      </div>
    );
  }

  if (!user || !profile || !profile.is_active) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  if (permission && !hasPermission(permission)) {
    return (
      <div className="bg-white border border-[#E5EAF0] rounded-sm p-10 text-center max-w-lg mx-auto mt-12">
        <ShieldAlert className="w-8 h-8 text-amber-600 mx-auto mb-3" />
        <h2 className="font-heading text-lg font-bold text-[#142D45]">Access Restricted</h2>
        <p className="text-sm text-[#687787] mt-2">
          Your role ({profile.role_label || 'User'}) does not have permission to access this module.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
