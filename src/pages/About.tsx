import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { CTASection } from '../components/CTASection';
import { RevealSection } from '../components/MotionPrimitives';
import { siteConfig } from '../data/siteConfig';
import { useCms } from '../contexts/CmsContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function About() {
  const { pages } = useCms();
  const aboutPage = pages.find((p) => p.slug === 'about');
  const heroSec = aboutPage?.sections?.find((s) => s.section_type === 'hero')?.content || {};
  const bodySec = aboutPage?.sections?.find((s) => s.section_type === 'text_image')?.content || {};

  useDocumentMeta({
    title: aboutPage?.seo_title || 'About RelyReg | Medical Device Regulatory & Quality Consulting',
    description:
      aboutPage?.seo_description ||
      'Learn about RelyReg’s mission, consulting philosophy, and structured approach to medical device and IVD regulatory and quality excellence.',
    canonicalPath: '/about',
  });

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#142D45] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-regulatory-grid-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16A6A0] mb-3">
            {heroSec.eyebrow || 'About RelyReg'}
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold max-w-3xl leading-tight">
            {heroSec.heading || 'Your Trusted Partner in Medical Device Regulatory & Quality Excellence.'}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {heroSec.description ||
              'RelyReg supports medical device and IVD manufacturers in navigating complex regulatory requirements, establishing effective quality management systems, and maintaining ongoing compliance.'}
          </p>
        </div>
      </section>

      {/* Core Positioning & Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <RevealSection className="lg:col-span-7 space-y-5 text-base text-[#687787] leading-relaxed">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D45]">
                {bodySec.heading || 'Built for Clarity in a Highly Regulated Industry'}
              </h2>
              <p>
                {bodySec.body ||
                  'Medical device and diagnostic manufacturers operate in an environment where regulatory expectations continuously evolve. Whether preparing a first market submission or maintaining an established ISO 13485 quality management system, teams need clear, structured guidance rather than abstract theory.'}
              </p>
              <p>
                {bodySec.body2 ||
                  'RelyReg works as a hands-on consulting partner—translating regulatory standards into practical procedures, traceable technical documentation, and repeatable quality processes tailored to your organization’s operations.'}
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Dedicated medical device & IVD focus',
                  'Lean, audit-ready QMS documentation',
                  'Practical engineering & QA collaboration',
                  'Multi-market regulatory alignment',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#16A6A0] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-[#1C2D3D]">{point}</span>
                  </div>
                ))}
              </div>
            </RevealSection>

            <RevealSection delay={0.1} className="lg:col-span-5 space-y-6">
              <div className="overflow-hidden rounded-sm border border-slate-200 shadow-subtle">
                <img
                  src="/images/about-qms.jpg"
                  alt="Regulatory affairs and quality specialists reviewing medical device documentation"
                  loading="lazy"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="bg-[#F5F8FA] border border-slate-200 rounded-sm p-7 space-y-5">
                <div className="flex items-center gap-3 text-[#142D45]">
                  <ShieldAlert className="w-5 h-5 text-[#176B9B]" />
                  <h3 className="font-heading text-lg font-bold">Independence &amp; Scope</h3>
                </div>
                <p className="text-sm text-[#687787] leading-relaxed">
                  {siteConfig.disclaimer}
                </p>
                <div className="pt-4 border-t border-slate-200">
                  <Link
                    to="/consultation"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B9B] hover:text-[#142D45] transition-colors"
                  >
                    Discuss Your Compliance Goals
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <CTASection />
    </>
  );
}
