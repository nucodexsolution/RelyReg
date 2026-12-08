import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  FileCheck2,
  ShieldCheck,
  FlaskConical,
  ClipboardCheck,
  RefreshCw,
} from 'lucide-react';
import { useCms } from '../contexts/CmsContext';

const iconMap = {
  FileCheck2,
  ShieldCheck,
  FlaskConical,
  ClipboardCheck,
  RefreshCw,
};

export function Navbar() {
  const { settings, services } = useCms();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-200/80 shadow-subtle'
          : 'bg-white border-slate-200/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3.5 group focus:outline-none">
            <img
              src={settings.logo_url || '/Logo.png'}
              alt={`${settings.company_name} Logo`}
              className="h-[50px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-xl tracking-tight text-[#142D45] leading-none">
                Rely<span className="text-[#176B9B]">Reg</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-[#687787] font-semibold mt-0.5">
                Regulatory &amp; Compliance
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-[#176B9B] font-semibold' : 'text-[#1C2D3D] hover:text-[#176B9B]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors ${
                isActive('/about') ? 'text-[#176B9B] font-semibold' : 'text-[#1C2D3D] hover:text-[#176B9B]'
              }`}
            >
              About Us
            </Link>

            {/* Services Mega Menu Trigger */}
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 text-sm font-medium py-2 transition-colors ${
                  isActive('/services')
                    ? 'text-[#176B9B] font-semibold'
                    : 'text-[#1C2D3D] hover:text-[#176B9B]'
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Mega Menu Panel */}
              {megaOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[780px] z-50">
                  <div className="bg-white border border-slate-200 shadow-elevated rounded-sm p-6">
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#16A6A0]">
                          Consulting Practice Areas
                        </p>
                        <p className="text-sm text-[#687787] mt-0.5">
                          Structured regulatory and quality support for medical device & IVD manufacturers.
                        </p>
                      </div>
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B9B] hover:text-[#142D45] transition-colors"
                      >
                        All Services
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {services.map((service) => {
                        const Icon = iconMap[service.iconName];
                        return (
                          <Link
                            key={service.id}
                            to={`/services/${service.slug}`}
                            className="group flex items-start gap-3.5 p-3 rounded-sm hover:bg-[#F5F8FA] transition-colors border border-transparent hover:border-slate-200/70"
                          >
                            <div className="w-9 h-9 rounded-sm bg-[#142D45]/5 text-[#176B9B] flex items-center justify-center shrink-0 group-hover:bg-[#176B9B] group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-[#142D45] group-hover:text-[#176B9B] transition-colors">
                                {service.title}
                              </div>
                              <p className="text-xs text-[#687787] line-clamp-2 mt-0.5 leading-relaxed">
                                {service.tagline}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/industries"
              className={`text-sm font-medium transition-colors ${
                isActive('/industries') ? 'text-[#176B9B] font-semibold' : 'text-[#1C2D3D] hover:text-[#176B9B]'
              }`}
            >
              Industries
            </Link>
            <Link
              to="/blogs"
              className={`text-sm font-medium transition-colors ${
                isActive('/blogs') || isActive('/resources')
                  ? 'text-[#176B9B] font-semibold'
                  : 'text-[#1C2D3D] hover:text-[#176B9B]'
              }`}
            >
              Blogs
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors ${
                isActive('/contact') ? 'text-[#176B9B] font-semibold' : 'text-[#1C2D3D] hover:text-[#176B9B]'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to={settings.header_cta_url || '/consultation'}
              className="inline-flex items-center gap-2 bg-[#142D45] hover:bg-[#176B9B] text-white text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors shadow-sm"
            >
              {settings.header_cta_text || 'Book a Consultation'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-sm text-[#142D45] hover:bg-[#F5F8FA] transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-5 space-y-2 max-h-[80vh] overflow-y-auto">
            <Link
              to="/"
              className="block px-3 py-2.5 text-sm font-medium text-[#1C2D3D] hover:bg-[#F5F8FA] rounded-sm"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2.5 text-sm font-medium text-[#1C2D3D] hover:bg-[#F5F8FA] rounded-sm"
            >
              About Us
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#1C2D3D] hover:bg-[#F5F8FA] rounded-sm"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-[#16A6A0]/40 ml-3 mt-1">
                  <Link
                    to="/services"
                    className="block px-3 py-2 text-xs font-semibold text-[#176B9B] hover:bg-[#F5F8FA] rounded-sm"
                  >
                    All Services Overview
                  </Link>
                  {services.map((s) => (
                    <Link
                      key={s.id}
                      to={`/services/${s.slug}`}
                      className="block px-3 py-2 text-sm text-[#687787] hover:text-[#142D45] hover:bg-[#F5F8FA] rounded-sm"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/industries"
              className="block px-3 py-2.5 text-sm font-medium text-[#1C2D3D] hover:bg-[#F5F8FA] rounded-sm"
            >
              Industries
            </Link>
            <Link
              to="/blogs"
              className="block px-3 py-2.5 text-sm font-medium text-[#1C2D3D] hover:bg-[#F5F8FA] rounded-sm"
            >
              Blogs
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2.5 text-sm font-medium text-[#1C2D3D] hover:bg-[#F5F8FA] rounded-sm"
            >
              Contact
            </Link>

            <div className="pt-3 border-t border-slate-100">
              <Link
                to="/consultation"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#142D45] hover:bg-[#176B9B] text-white text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
              >
                Book a Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
