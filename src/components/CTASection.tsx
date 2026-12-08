import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RevealSection } from './MotionPrimitives';
import { useCms } from '../contexts/CmsContext';

export function CTASection() {
  const { pages } = useCms();
  const homePage = pages.find((p) => p.slug === 'home');
  const ctaSec = homePage?.sections?.find((s) => s.section_type === 'cta' && s.is_enabled !== false);
  const c = ctaSec?.content || {};

  return (
    <section className="relative overflow-hidden bg-[#142D45] text-white py-20">
      <div className="absolute inset-0 bg-regulatory-grid-dark pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <RevealSection>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16A6A0] mb-4">
            {c.eyebrow || 'Partner With RelyReg'}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white leading-tight">
            {c.heading || "Let's Strengthen Your Regulatory & Quality Journey."}
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {c.description ||
              'Whether you are establishing a quality management system, preparing for regulatory submissions or improving compliance, RelyReg can help you move forward with clarity and confidence.'}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={c.primaryCtaUrl || '/consultation'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#16A6A0] hover:bg-[#13918c] text-[#0E2032] font-bold text-sm px-7 py-3.5 rounded-sm transition-colors"
            >
              {c.primaryCtaText || 'Schedule a Consultation'}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={c.secondaryCtaUrl || '/contact'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/30 font-semibold text-sm px-7 py-3.5 rounded-sm transition-colors"
            >
              {c.secondaryCtaText || 'Contact Our Team'}
            </Link>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
