import { useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Send, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface FormValues {
  fullName: string;
  companyName: string;
  businessEmail: string;
  contactNumber: string;
  country: string;
  companyType: string;
  serviceRequired: string;
  productType: string;
  message: string;
  privacyConsent: boolean;
}

const initialValues: FormValues = {
  fullName: '',
  companyName: '',
  businessEmail: '',
  contactNumber: '',
  country: '',
  companyType: '',
  serviceRequired: '',
  productType: '',
  message: '',
  privacyConsent: false,
};

const serviceOptions = [
  'Regulatory Affairs',
  'ISO 13485',
  'EU MDR / IVDR',
  'US FDA',
  'Validation',
  'Audit & Compliance',
  'Ongoing QMS Support',
  'Other',
];

const companyTypes = [
  'Medical Device Manufacturer',
  'In Vitro Diagnostic (IVD) Manufacturer',
  'Medical Technology Startup',
  'Medical Device OEM / Contract Manufacturer',
  'Healthcare Technology Company',
  'Medical Device Importer / Exporter',
  'Other',
];

export function ConsultationForm({ defaultService = '' }: { defaultService?: string }) {
  const [values, setValues] = useState<FormValues>({
    ...initialValues,
    serviceRequired: defaultService,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!values.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!values.companyName.trim()) nextErrors.companyName = 'Company name is required.';
    if (!values.businessEmail.trim()) {
      nextErrors.businessEmail = 'Business email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.businessEmail)) {
      nextErrors.businessEmail = 'Please enter a valid business email address.';
    }
    if (!values.contactNumber.trim()) nextErrors.contactNumber = 'Contact number is required.';
    if (!values.country.trim()) nextErrors.country = 'Country is required.';
    if (!values.companyType) nextErrors.companyType = 'Please select your company type.';
    if (!values.serviceRequired) nextErrors.serviceRequired = 'Please select a service.';
    if (!values.productType.trim()) nextErrors.productType = 'Please specify your product type.';
    if (!values.message.trim() || values.message.trim().length < 15) {
      nextErrors.message = 'Please provide a brief overview (at least 15 characters).';
    }
    if (!values.privacyConsent) {
      nextErrors.privacyConsent = 'Please confirm your consent to process this enquiry.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const endpoint = import.meta.env.VITE_CONSULTATION_API_URL as string | undefined;
    if (!endpoint) {
      setStatus('error');
      setStatusMessage(
        'Form submission endpoint is not configured yet (VITE_CONSULTATION_API_URL). Please send your enquiry directly via email using the link below.'
      );
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus('success');
      setStatusMessage(
        'Thank you. Your consultation request has been submitted. Our team will review your requirements and respond shortly.'
      );
      setValues(initialValues);
    } catch {
      setStatus('error');
      setStatusMessage(
        'We could not submit your enquiry to the server right now. Please email our team directly using the fallback link below.'
      );
    }
  };

  const handleChange = (field: keyof FormValues, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Regulatory Consultation Enquiry: ${values.serviceRequired || 'General'} - ${values.companyName || 'New Enquiry'}`
  );
  const mailtoBody = encodeURIComponent(
    `Full Name: ${values.fullName}\nCompany: ${values.companyName}\nEmail: ${values.businessEmail}\nPhone: ${values.contactNumber}\nCountry: ${values.country}\nCompany Type: ${values.companyType}\nService Required: ${values.serviceRequired}\nProduct Type: ${values.productType}\n\nMessage:\n${values.message}`
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-sm text-emerald-900 text-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <p>{statusMessage}</p>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="p-4 bg-amber-50 border border-amber-200 rounded-sm text-amber-900 text-sm space-y-2"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p>{statusMessage}</p>
          </div>
          <div className="pl-8">
            <a
              href={`mailto:${siteConfig.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="inline-flex items-center gap-2 font-semibold text-[#142D45] underline hover:text-[#176B9B]"
            >
              <Mail className="w-4 h-4" />
              Send Enquiry via Email ({siteConfig.contact.email})
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45] mb-1.5">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Dr. / Mr. / Ms. Full Name"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#176B9B] focus:ring-1 focus:ring-[#176B9B]"
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45] mb-1.5">
            Company Name *
          </label>
          <input
            id="companyName"
            type="text"
            value={values.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            placeholder="Manufacturer or Organization Name"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#176B9B] focus:ring-1 focus:ring-[#176B9B]"
          />
          {errors.companyName && <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>}
        </div>

        <div>
          <label htmlFor="businessEmail" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45] mb-1.5">
            Business Email *
          </label>
          <input
            id="businessEmail"
            type="email"
            value={values.businessEmail}
            onChange={(e) => handleChange('businessEmail', e.target.value)}
            placeholder="name@company.com"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#176B9B] focus:ring-1 focus:ring-[#176B9B]"
          />
          {errors.businessEmail && <p className="mt-1 text-xs text-red-600">{errors.businessEmail}</p>}
        </div>

        <div>
          <label htmlFor="contactNumber" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45] mb-1.5">
            Contact Number *
          </label>
          <input
            id="contactNumber"
            type="tel"
            value={values.contactNumber}
            onChange={(e) => handleChange('contactNumber', e.target.value)}
            placeholder="+91 98000 00000"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#176B9B] focus:ring-1 focus:ring-[#176B9B]"
          />
          {errors.contactNumber && <p className="mt-1 text-xs text-red-600">{errors.contactNumber}</p>}
        </div>

        <div>
          <label htmlFor="country" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45] mb-1.5">
            Country *
          </label>
          <input
            id="country"
            type="text"
            value={values.country}
            onChange={(e) => handleChange('country', e.target.value)}
            placeholder="e.g., India, Germany, United States"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#176B9B] focus:ring-1 focus:ring-[#176B9B]"
          />
          {errors.country && <p className="mt-1 text-xs text-red-600">{errors.country}</p>}
        </div>

        <div>
          <label htmlFor="companyType" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45] mb-1.5">
            Company Type *
          </label>
          <select
            id="companyType"
            value={values.companyType}
            onChange={(e) => handleChange('companyType', e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm bg-white focus:outline-none focus:border-[#176B9B] focus:ring-1 focus:ring-[#176B9B]"
          >
            <option value="">Select company type</option>
            {companyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.companyType && <p className="mt-1 text-xs text-red-600">{errors.companyType}</p>}
        </div>

        <div>
          <label htmlFor="serviceRequired" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45] mb-1.5">
            Service Required *
          </label>
          <select
            id="serviceRequired"
            value={values.serviceRequired}
            onChange={(e) => handleChange('serviceRequired', e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm bg-white focus:outline-none focus:border-[#176B9B] focus:ring-1 focus:ring-[#176B9B]"
          >
            <option value="">Select service</option>
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.serviceRequired && <p className="mt-1 text-xs text-red-600">{errors.serviceRequired}</p>}
        </div>

        <div>
          <label htmlFor="productType" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45] mb-1.5">
            Product Type *
          </label>
          <input
            id="productType"
            type="text"
            value={values.productType}
            onChange={(e) => handleChange('productType', e.target.value)}
            placeholder="e.g., Class B Diagnostic Analyzer, Surgical Instrument, SaMD"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#176B9B] focus:ring-1 focus:ring-[#176B9B]"
          />
          {errors.productType && <p className="mt-1 text-xs text-red-600">{errors.productType}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#142D45] mb-1.5">
          Project Scope &amp; Message *
        </label>
        <textarea
          id="message"
          rows={4}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Briefly describe your device, target markets, current QMS status, and timeline."
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#176B9B] focus:ring-1 focus:ring-[#176B9B]"
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={values.privacyConsent}
            onChange={(e) => handleChange('privacyConsent', e.target.checked)}
            className="mt-1 w-4 h-4 rounded-sm border-slate-300 text-[#176B9B] focus:ring-[#176B9B]"
          />
          <span className="text-xs text-[#687787] leading-relaxed">
            I consent to RelyReg processing the information submitted in this form to respond to my regulatory consulting enquiry in accordance with the Privacy Policy.
          </span>
        </label>
        {errors.privacyConsent && <p className="mt-1 text-xs text-red-600">{errors.privacyConsent}</p>}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center gap-2 bg-[#142D45] hover:bg-[#176B9B] disabled:opacity-60 text-white font-semibold text-sm px-7 py-3.5 rounded-sm transition-colors"
      >
        <Send className="w-4 h-4" />
        {status === 'submitting' ? 'Submitting...' : 'Submit Consultation Request'}
      </button>
    </form>
  );
}
