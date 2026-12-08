import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { ConsultationForm } from '../components/ConsultationForm';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Consultation() {
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get('service') ?? '';

  useDocumentMeta({
    title: 'Request a Consultation | RelyReg',
    description:
      'Schedule a regulatory affairs, ISO 13485 QMS, validation, or compliance consultation with RelyReg.',
    canonicalPath: '/consultation',
  });

  return (
    <>
      <section className="bg-[#142D45] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-regulatory-grid-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16A6A0] mb-3">
            Consultation Request
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold max-w-3xl leading-tight">
            Schedule a Regulatory &amp; Quality Consultation
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Share your device classification, target markets, and compliance objectives so we can prepare a focused, productive discussion.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F5F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-sm p-7 sm:p-10 shadow-subtle">
              <h2 className="font-heading text-2xl font-extrabold text-[#142D45] mb-2">
                Project &amp; Regulatory Intake Form
              </h2>
              <p className="text-sm text-[#687787] mb-8">
                All fields marked with * are required to help us route your enquiry accurately.
              </p>
              <ConsultationForm defaultService={defaultService} />
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-slate-200 rounded-sm p-7 space-y-5">
                <div className="flex items-center gap-2.5 text-[#142D45]">
                  <ShieldCheck className="w-5 h-5 text-[#16A6A0]" />
                  <h3 className="font-heading text-lg font-bold">What to Expect</h3>
                </div>
                <ul className="space-y-3 text-sm text-[#687787]">
                  {[
                    'Initial scoping discussion focused on your device type and target markets.',
                    'Identification of applicable standards and regulatory documentation requirements.',
                    'Clear outline of proposed consulting phases and deliverables.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#16A6A0] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-slate-100 text-xs text-[#687787] leading-relaxed">
                  {siteConfig.disclaimer}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
