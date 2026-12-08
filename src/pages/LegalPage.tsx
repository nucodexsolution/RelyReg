import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { siteConfig } from '../data/siteConfig';

export function PrivacyPolicy() {
  useDocumentMeta({
    title: 'Privacy Policy | RelyReg',
    description: 'Privacy Policy for RelyReg regulatory and quality consulting website.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0]">Legal</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#142D45]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#687787]">
          This Privacy Policy template outlines how {siteConfig.brandName} handles business contact information submitted through consultation and enquiry forms. Update this notice with your legal counsel before production deployment.
        </p>
        <div className="space-y-4 text-sm text-[#1C2D3D] leading-relaxed">
          <h2 className="font-heading text-lg font-bold text-[#142D45]">1. Information Collected</h2>
          <p>
            When you submit a consultation or contact enquiry, we collect the business contact details and project context you voluntarily provide (such as name, company name, business email, phone number, and product type).
          </p>
          <h2 className="font-heading text-lg font-bold text-[#142D45]">2. Purpose of Processing</h2>
          <p>
            Submitted information is used solely to evaluate and respond to your regulatory or quality consulting enquiry and to communicate regarding requested services.
          </p>
          <h2 className="font-heading text-lg font-bold text-[#142D45]">3. Contact</h2>
          <p>
            For privacy-related questions, please contact {siteConfig.contact.email}.
          </p>
        </div>
      </div>
    </section>
  );
}

export function TermsAndConditions() {
  useDocumentMeta({
    title: 'Terms & Conditions | RelyReg',
    description: 'Terms and Conditions for RelyReg regulatory and quality consulting website.',
    canonicalPath: '/terms-and-conditions',
  });

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0]">Legal</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#142D45]">
          Terms &amp; Conditions
        </h1>
        <div className="space-y-4 text-sm text-[#1C2D3D] leading-relaxed">
          <h2 className="font-heading text-lg font-bold text-[#142D45]">1. Informational Purpose</h2>
          <p>
            Content published on this website—including regulatory overviews and draft knowledge centre articles—is provided for general informational purposes and does not constitute formal legal advice or a binding regulatory determination.
          </p>
          <h2 className="font-heading text-lg font-bold text-[#142D45]">2. Consulting Scope</h2>
          <p>{siteConfig.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
