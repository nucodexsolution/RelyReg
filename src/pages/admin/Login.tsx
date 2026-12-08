import { useState, FormEvent } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signIn, isConfigured } = useAuth();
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

          {!isConfigured && (
            <div className="mt-5 p-3.5 bg-amber-50 border border-amber-200 rounded-sm text-xs text-amber-950 space-y-1.5">
              <div className="font-semibold flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                Supabase Connection Required
              </div>
              <p className="leading-relaxed">
                Add <code className="bg-amber-100 px-1 rounded">VITE_SUPABASE_URL</code> and{' '}
                <code className="bg-amber-100 px-1 rounded">VITE_SUPABASE_ANON_KEY</code> to your{' '}
                <code className="bg-amber-100 px-1 rounded">.env</code> file and run the SQL migrations in{' '}
                <code className="bg-amber-100 px-1 rounded">supabase/migrations/</code> to enable live authentication and CMS storage.
              </p>
            </div>
          )}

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
              disabled={submitting || !isConfigured}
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
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setError('Supabase is not configured.');
      return;
    }
    setLoading(true);
    setError('');
    const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/admin/login`,
    });
    setLoading(false);
    if (err) setError(err.message);
    else setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-center py-12 px-4">
      <div className="sm:mx-auto sm:w-full sm:max-w-md bg-white border border-[#E5EAF0] rounded-sm shadow-card p-8">
        <h1 className="font-heading text-xl font-bold text-[#142D45]">Reset Admin Password</h1>
        <p className="text-xs text-[#687787] mt-1">
          Enter your administrator email to receive a password reset link.
        </p>

        {sent ? (
          <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-sm text-xs text-emerald-900 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>If an account exists for {email}, a reset link has been sent.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-sm text-xs text-red-800">
                {error}
              </div>
            )}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@relyreg.com"
              className="w-full px-3.5 py-2.5 text-sm border border-[#E5EAF0] rounded-sm focus:outline-none focus:border-[#176B9B]"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-sm font-semibold rounded-sm"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        )}

        <div className="mt-5 text-center">
          <Link to="/admin/login" className="text-xs font-medium text-[#176B9B] hover:underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
