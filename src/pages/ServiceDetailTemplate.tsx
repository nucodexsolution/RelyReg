import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';
import { ServiceData, services } from '../data/services';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { CTASection } from '../components/CTASection';
import { RevealSection } from '../components/MotionPrimitives';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ServiceDetailTemplate({ service }: { service: ServiceData }) {
  useDocumentMeta({
    title: service.seo.title,
    description: service.seo.description,
    canonicalPath: `/services/${service.slug}`,
  });

  const relatedServices = services.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <>
      {/* Service Hero */}
      <section className="bg-[#142D45] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-regulatory-grid-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#16A6A0] font-medium">{service.title}</span>
          </nav>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold max-w-3xl leading-tight">
            {service.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {service.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to={`/consultation?service=${encodeURIComponent(service.shortTitle)}`}
              className="inline-flex items-center gap-2 bg-[#16A6A0] hover:bg-[#13918c] text-[#0E2032] font-bold text-sm px-6 py-3 rounded-sm transition-colors"
            >
              Request Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction & Challenge */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <RevealSection className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0]">
                  Service Overview
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D45] mt-2">
                  {service.tagline}
                </h2>
                <p className="text-base text-[#687787] leading-relaxed mt-3">{service.introduction}</p>
              </div>
              <div className="overflow-hidden rounded-sm border border-slate-200">
                <img
                  src={
                    service.slug === 'validation-services'
                      ? '/images/validation-lab.jpg'
                      : service.slug === 'regulatory-affairs'
                        ? '/images/hero-medtech.jpg'
                        : '/images/about-qms.jpg'
                  }
                  alt={`${service.title} consulting and medical device compliance`}
                  loading="lazy"
                  className="w-full h-56 object-cover"
                />
              </div>
            </RevealSection>

            <RevealSection delay={0.1} className="lg:col-span-6">
              <div className="bg-[#F5F8FA] border border-slate-200 rounded-sm p-7">
                <h3 className="font-heading text-xl font-bold text-[#142D45]">
                  {service.challenge.heading}
                </h3>
                <p className="mt-2.5 text-sm text-[#687787] leading-relaxed">
                  {service.challenge.description}
                </p>
                <ul className="mt-5 space-y-3">
                  {service.challenge.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[#1C2D3D]">
                      <CheckCircle2 className="w-4 h-4 text-[#176B9B] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* How RelyReg Supports Manufacturers */}
      <section className="py-16 lg:py-20 bg-[#F5F8FA] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0] mb-2">
              Our Support Model
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D45]">
              {service.howRelyRegSupports.heading}
            </h2>
            <p className="mt-3 text-base text-[#687787]">
              {service.howRelyRegSupports.description}
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.howRelyRegSupports.pillars.map((pillar, i) => (
              <div key={pillar.title} className="bg-white border border-slate-200 rounded-sm p-6">
                <span className="text-xs font-extrabold text-[#16A6A0]">0{i + 1}</span>
                <h3 className="font-heading text-lg font-bold text-[#142D45] mt-2">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#687787] leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Components */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0] mb-2">
              Scope of Work
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D45]">
              Detailed Service Components
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.components.map((comp) => (
              <div
                key={comp.title}
                className="border border-slate-200 rounded-sm p-6 hover:border-[#176B9B] transition-colors"
              >
                <h3 className="font-heading text-lg font-bold text-[#142D45]">{comp.title}</h3>
                <p className="mt-2.5 text-sm text-[#687787] leading-relaxed">{comp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applicable Standards */}
      <section className="py-16 bg-[#F5F8FA] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D45] mb-8">
            Applicable Standards &amp; Regulations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.standards.map((std) => (
              <div key={std.code} className="bg-white border border-slate-200 rounded-sm p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#176B9B]">
                  {std.code}
                </div>
                <div className="font-heading text-base font-bold text-[#142D45] mt-1">
                  {std.name}
                </div>
                <p className="text-xs text-[#687787] mt-2 leading-relaxed">{std.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consulting Methodology */}
      <ProcessTimeline />

      {/* FAQs */}
      <section className="py-16 lg:py-20 bg-[#F5F8FA] border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D45] mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="bg-white border border-slate-200 rounded-sm p-6">
                <h3 className="font-heading text-base font-bold text-[#142D45] flex items-start gap-2.5">
                  <HelpCircle className="w-5 h-5 text-[#16A6A0] shrink-0 mt-0.5" />
                  <span>{faq.question}</span>
                </h3>
                <p className="mt-2.5 text-sm text-[#687787] leading-relaxed pl-7">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#142D45] mb-8">
            Related Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                to={`/services/${rel.slug}`}
                className="group border border-slate-200 rounded-sm p-6 hover:border-[#176B9B] transition-colors"
              >
                <h3 className="font-heading text-lg font-bold text-[#142D45] group-hover:text-[#176B9B]">
                  {rel.title}
                </h3>
                <p className="mt-2 text-sm text-[#687787] line-clamp-2">{rel.shortDescription}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B9B]">
                  Explore Service <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
