import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import {
  RegulatoryAffairs,
  QualityManagement,
  Validation,
  AuditCompliance,
  OngoingQMS,
} from './pages/ServicePages';
import { Industries } from './pages/Industries';
import { Resources } from './pages/Resources';
import { ArticleDetails } from './pages/ArticleDetails';
import { Contact } from './pages/Contact';
import { Consultation } from './pages/Consultation';
import { PrivacyPolicy, TermsAndConditions } from './pages/LegalPage';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'RelyReg',
  alternateName: 'RelyReg Regulatory & Compliance Experts',
  url: 'https://relyreg.com',
  logo: 'https://relyreg.com/Logo.png',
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

export function App() {
  return (
    <BrowserRouter>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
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
          <Route path="/industries" element={<Industries />} />
          <Route path="/blogs" element={<Resources />} />
          <Route path="/blogs/:slug" element={<ArticleDetails />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<ArticleDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
