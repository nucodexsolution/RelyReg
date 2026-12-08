import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { CmsProvider, useCms } from './contexts/CmsContext';
import { apiFetch } from './lib/api';
import { MainLayout } from './layouts/MainLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { ProtectedRoute } from './components/admin/ProtectedRoute';

// Public Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import {
  RegulatoryAffairs,
  QualityManagement,
  Validation,
  AuditCompliance,
  OngoingQMS,
  DynamicServicePage,
  DynamicCmsPage,
} from './pages/ServicePages';
import { Industries } from './pages/Industries';
import { Resources } from './pages/Resources';
import { ArticleDetails } from './pages/ArticleDetails';
import { Contact } from './pages/Contact';
import { Consultation } from './pages/Consultation';
import { PrivacyPolicy, TermsAndConditions } from './pages/LegalPage';

// Admin Pages
import { AdminLogin, AdminForgotPassword } from './pages/admin/Login';
import { AdminDashboard } from './pages/admin/Dashboard';
import { LiveAnalyticsPage } from './pages/admin/LiveAnalytics';
import { PagesList, PageEditor } from './pages/admin/PagesManager';
import { ServicesList, ServiceEditor } from './pages/admin/ServicesManager';
import {
  IndustriesManager,
  RegulatoryFrameworksManager,
  SimpleTaxonomyManager,
} from './pages/admin/TaxonomyManagers';
import { ArticlesList, ArticleEditor } from './pages/admin/ArticlesManager';
import { MediaLibrary } from './pages/admin/MediaLibrary';
import { EnquiriesList, EnquiryDetail } from './pages/admin/EnquiriesManager';
import { SeoManager, WebsiteSettingsPage } from './pages/admin/SeoAndSettings';
import {
  UsersManager,
  RolesManager,
  ActivityLogsPage,
  AdminProfilePage,
} from './pages/admin/UsersAndSystem';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'RelyReg',
  alternateName: 'RelyReg Regulatory & Compliance Experts',
  url: 'https://new.relyreg.com',
  logo: 'https://new.relyreg.com/Logo.png',
  telephone: '+919601893213',
  email: 'contact@relyreg.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  sameAs: ['https://www.linkedin.com/company/relyreg'],
  description:
    'Medical device regulatory affairs and compliance consultancy providing CDSCO registration, ISO 13485 QMS, process validation IQ/OQ/PQ, and global market access services.',
};

function AnalyticsTracker() {
  const { pathname } = useLocation();
  const { settings } = useCms();
  const gaId = settings.ga_measurement_id;

  useEffect(() => {
    if (!gaId) return;
    const w = window as unknown as { gtag?: (...args: any[]) => void };
    if (typeof w.gtag === 'function') return;
    const scriptId = 'relyreg-ga4-script';
    if (!document.getElementById(scriptId)) {
      const s = document.createElement('script');
      s.id = scriptId;
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(s);

      const inline = document.createElement('script');
      inline.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`;
      document.head.appendChild(inline);
    }
  }, [gaId]);

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    const w = window as unknown as { gtag?: (...args: any[]) => void };
    if (gaId && typeof w.gtag === 'function') {
      w.gtag('config', gaId, { page_path: pathname });
    }
    apiFetch('/api/analytics/track', {
      method: 'POST',
      body: JSON.stringify({
        path: pathname,
        referrer: document.referrer || 'Direct',
        device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
      }),
    });
  }, [pathname, gaId]);

  return null;
}

export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CmsProvider>
          <BrowserRouter>
            <AnalyticsTracker />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
            />
            <Routes>
              {/* Admin Auth Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin-panel" element={<Navigate to="/admin/login" replace />} />
              <Route path="/adminpanel" element={<Navigate to="/admin/login" replace />} />
              <Route path="/admin-pannel" element={<Navigate to="/admin/login" replace />} />
              <Route path="/admin pannel" element={<Navigate to="/admin/login" replace />} />

              {/* Protected Admin CMS Routes */}
              <Route
                path="/admin/*"
                element={
                  <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="analytics" element={<LiveAnalyticsPage />} />
                <Route path="pages" element={<ProtectedRoute permission="pages.manage"><PagesList /></ProtectedRoute>} />
                <Route path="pages/create" element={<ProtectedRoute permission="pages.manage"><PageEditor /></ProtectedRoute>} />
                <Route path="pages/:id/edit" element={<ProtectedRoute permission="pages.manage"><PageEditor /></ProtectedRoute>} />

                <Route path="services" element={<ProtectedRoute permission="services.manage"><ServicesList /></ProtectedRoute>} />
                <Route path="services/create" element={<ProtectedRoute permission="services.manage"><ServiceEditor /></ProtectedRoute>} />
                <Route path="services/:id/edit" element={<ProtectedRoute permission="services.manage"><ServiceEditor /></ProtectedRoute>} />

                <Route path="industries" element={<ProtectedRoute permission="industries.manage"><IndustriesManager /></ProtectedRoute>} />
                <Route path="regulatory-frameworks" element={<ProtectedRoute permission="frameworks.manage"><RegulatoryFrameworksManager /></ProtectedRoute>} />

                <Route path="articles" element={<ProtectedRoute permission="articles.manage"><ArticlesList /></ProtectedRoute>} />
                <Route path="articles/create" element={<ProtectedRoute permission="articles.manage"><ArticleEditor /></ProtectedRoute>} />
                <Route path="articles/:id/edit" element={<ProtectedRoute permission="articles.manage"><ArticleEditor /></ProtectedRoute>} />

                <Route path="categories" element={<ProtectedRoute permission="articles.manage"><SimpleTaxonomyManager table="article_categories" title="Categories" /></ProtectedRoute>} />
                <Route path="tags" element={<ProtectedRoute permission="articles.manage"><SimpleTaxonomyManager table="article_tags" title="Tags" /></ProtectedRoute>} />

                <Route path="media" element={<ProtectedRoute permission="media.manage"><MediaLibrary /></ProtectedRoute>} />

                <Route path="enquiries" element={<ProtectedRoute permission="enquiries.manage"><EnquiriesList /></ProtectedRoute>} />
                <Route path="enquiries/:id" element={<ProtectedRoute permission="enquiries.manage"><EnquiryDetail /></ProtectedRoute>} />

                <Route path="seo" element={<ProtectedRoute permission="seo.manage"><SeoManager /></ProtectedRoute>} />
                <Route path="settings" element={<ProtectedRoute permission="settings.manage"><WebsiteSettingsPage /></ProtectedRoute>} />

                <Route path="users" element={<ProtectedRoute permission="users.manage"><UsersManager /></ProtectedRoute>} />
                <Route path="roles" element={<ProtectedRoute permission="users.manage"><RolesManager /></ProtectedRoute>} />
                <Route path="activity-logs" element={<ProtectedRoute permission="users.manage"><ActivityLogsPage /></ProtectedRoute>} />
                <Route path="profile" element={<AdminProfilePage />} />
                <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
              </Route>

              {/* Public Website Routes */}
              <Route
                path="/*"
                element={
                  <MainLayout>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/services" element={<Services />} />
                      <Route path="/services/regulatory-affairs" element={<RegulatoryAffairs />} />
                      <Route path="/services/quality-management-systems" element={<QualityManagement />} />
                      <Route path="/services/validation-services" element={<Validation />} />
                      <Route path="/services/audit-compliance" element={<AuditCompliance />} />
                      <Route path="/services/ongoing-qms-support" element={<OngoingQMS />} />
                      <Route path="/services/:slug" element={<DynamicServicePage />} />
                      <Route path="/industries" element={<Industries />} />
                      <Route path="/blogs" element={<Resources />} />
                      <Route path="/blogs/:slug" element={<ArticleDetails />} />
                      <Route path="/resources" element={<Resources />} />
                      <Route path="/resources/:slug" element={<ArticleDetails />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/consultation" element={<Consultation />} />
                      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                      <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                      <Route path="/:slug" element={<DynamicCmsPage />} />
                      <Route path="*" element={<Home />} />
                    </Routes>
                  </MainLayout>
                }
              />
            </Routes>
          </BrowserRouter>
        </CmsProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
