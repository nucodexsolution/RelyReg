import { useState, FormEvent } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || '/admin/dashboard';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setSubmitting(true);
    const res = await signIn(email.trim(), password);
    setSubmitting(false);
    if (res.error) {
      setError(res.error);
    } else {
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
          <Link to="/" className="flex items-center gap-3">
            <img src="/Logo.png" alt="RelyReg" className="h-10 w-auto object-contain" />
            <div>
              <span className="font-heading font-extrabold text-2xl text-[#142D45] block leading-none">
                Rely<span className="text-[#176B9B]">Reg</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#687787] font-semibold">
                Admin &amp; CMS Portal
              </span>
            </div>
          </Link>
        </div>

        <div className="bg-white border border-[#E5EAF0] rounded-sm shadow-card p-8">
          <h1 className="font-heading text-xl font-bold text-[#142D45]">Sign in to Admin Panel</h1>
          <p className="text-xs text-[#687787] mt-1">
            Authorized RelyReg staff only. Public registration is disabled.
          </p>

          {error && (
            <div className="mt-5 p-3 bg-red-50 border border-red-200 rounded-sm text-xs text-red-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45] mb-1.5">
                Work Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#687787] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@relyreg.com"
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-[#E5EAF0] rounded-sm focus:outline-none focus:border-[#176B9B]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45]">
                  Password
                </label>
                <Link to="/admin/forgot-password" className="text-xs font-medium text-[#176B9B] hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#687787] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-[#E5EAF0] rounded-sm focus:outline-none focus:border-[#176B9B]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 bg-[#142D45] hover:bg-[#176B9B] disabled:opacity-50 text-white text-sm font-semibold rounded-sm transition-colors"
            >
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E5EAF0] text-center">
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-[#687787] hover:text-[#142D45]">
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminForgotPassword() {
  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-center py-12 px-4">
      <div className="sm:mx-auto sm:w-full sm:max-w-md bg-white border border-[#E5EAF0] rounded-sm shadow-card p-8 space-y-4">
        <h1 className="font-heading text-xl font-bold text-[#142D45]">Password Reset</h1>
        <p className="text-xs text-[#687787] leading-relaxed">
          For security on self-hosted Hostinger deployments, contact your Super Admin or update{' '}
          <code className="bg-slate-100 px-1 rounded">ADMIN_PASSWORD</code> in your Hostinger environment settings. Once signed in, you can change your password anytime from{' '}
          <strong>Profile</strong>.
        </p>
        <Link to="/admin/login" className="inline-block text-xs font-semibold text-[#176B9B] hover:underline">
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}
