import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Building2,
  Globe2,
  BookOpen,
  FolderTree,
  Tags,
  Image as ImageIcon,
  MessageSquare,
  SearchCheck,
  Settings,
  Users,
  Shield,
  Activity,
  UserCircle,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Bell,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

interface NavGroup {
  label: string;
  items: {
    label: string;
    to: string;
    icon: typeof LayoutDashboard;
    permission?: string;
  }[];
}

const navGroups: NavGroup[] = [
  {
    label: 'Dashboard',
    items: [{ label: 'Overview', to: '/admin/dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Website Management',
    items: [
      { label: 'Pages', to: '/admin/pages', icon: FileText, permission: 'pages.manage' },
      { label: 'Services', to: '/admin/services', icon: Briefcase, permission: 'services.manage' },
      { label: 'Industries', to: '/admin/industries', icon: Building2, permission: 'industries.manage' },
      { label: 'Regulatory Frameworks', to: '/admin/regulatory-frameworks', icon: Globe2, permission: 'frameworks.manage' },
    ],
  },
  {
    label: 'Content Management',
    items: [
      { label: 'Articles / Blog', to: '/admin/articles', icon: BookOpen, permission: 'articles.manage' },
      { label: 'Categories', to: '/admin/categories', icon: FolderTree, permission: 'articles.manage' },
      { label: 'Tags', to: '/admin/tags', icon: Tags, permission: 'articles.manage' },
      { label: 'Media Library', to: '/admin/media', icon: ImageIcon, permission: 'media.manage' },
    ],
  },
  {
    label: 'Business Management',
    items: [
      { label: 'Enquiries & Leads', to: '/admin/enquiries', icon: MessageSquare, permission: 'enquiries.manage' },
    ],
  },
  {
    label: 'SEO & Configuration',
    items: [
      { label: 'SEO Management', to: '/admin/seo', icon: SearchCheck, permission: 'seo.manage' },
      { label: 'Website Settings', to: '/admin/settings', icon: Settings, permission: 'settings.manage' },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'User Management', to: '/admin/users', icon: Users, permission: 'users.manage' },
      { label: 'Roles & Permissions', to: '/admin/roles', icon: Shield, permission: 'users.manage' },
      { label: 'Activity Logs', to: '/admin/activity-logs', icon: Activity, permission: 'users.manage' },
      { label: 'Profile', to: '/admin/profile', icon: UserCircle },
    ],
  },
];

export function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newEnquiryCount, setNewEnquiryCount] = useState(0);
  const { profile, hasPermission, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from('enquiries')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'New')
      .then(({ count }: { count: number | null }) => {
        if (typeof count === 'number') setNewEnquiryCount(count);
      });
  }, [location.pathname]);

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  const sidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-[#142D45] text-slate-200 select-none">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-white/10 shrink-0">
        <Link to="/admin/dashboard" className="flex items-center gap-2.5 overflow-hidden">
          <div className="bg-white px-1.5 py-1 rounded-sm shrink-0">
            <img src="/Logo.png" alt="RelyReg" className="h-6 w-auto object-contain" />
          </div>
          {(!collapsed || isMobile) && (
            <div className="truncate">
              <span className="font-heading font-extrabold text-sm text-white block leading-none">
                Rely<span className="text-[#16A6A0]">Reg</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400">CMS Admin</span>
            </div>
          )}
        </Link>

        {!isMobile ? (
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="p-1.5 rounded-sm text-slate-400 hover:text-white hover:bg-white/10"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="p-1.5 rounded-sm text-slate-400 hover:text-white"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Admin sidebar">
        {navGroups.map((group) => {
          const visibleItems = group.items.filter(
            (item) => !item.permission || hasPermission(item.permission)
          );
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.label}>
              {(!collapsed || isMobile) && (
                <div className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  {group.label}
                </div>
              )}
              <div className="space-y-0.5">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      title={collapsed && !isMobile ? item.label : undefined}
                      className={`flex items-center gap-3 px-2.5 py-2 rounded-sm text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#176B9B] text-white'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/10 shrink-0">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-2.5 py-2 rounded-sm text-xs font-medium text-slate-300 hover:bg-red-500/20 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {(!collapsed || isMobile) && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1C2D3D] flex">
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          collapsed ? 'w-[68px]' : 'w-64'
        }`}
      >
        <div className="fixed top-0 left-0 bottom-0 z-30" style={{ width: collapsed ? 68 : 256 }}>
          {sidebarContent(false)}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full">{sidebarContent(true)}</div>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-[#E5EAF0] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-sm text-[#142D45] hover:bg-slate-100"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B9B] hover:text-[#142D45]"
            >
              View Public Website
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/admin/enquiries"
              className="relative p-2 text-[#687787] hover:text-[#142D45] rounded-sm hover:bg-slate-100"
              title="New Enquiries"
            >
              <Bell className="w-4 h-4" />
              {newEnquiryCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#16A6A0] text-[#0E2032] text-[10px] font-bold flex items-center justify-center">
                  {newEnquiryCount}
                </span>
              )}
            </Link>

            <Link
              to="/admin/profile"
              className="flex items-center gap-2.5 pl-3 border-l border-[#E5EAF0]"
            >
              <div className="w-8 h-8 rounded-sm bg-[#142D45] text-white text-xs font-bold flex items-center justify-center">
                {profile?.full_name?.slice(0, 2).toUpperCase() || 'AD'}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-[#142D45] leading-none">
                  {profile?.full_name || 'Administrator'}
                </div>
                <div className="text-[11px] text-[#687787] mt-0.5">
                  {profile?.role_label || 'Staff'}
                </div>
              </div>
            </Link>
          </div>
        </header>

        {/* Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
