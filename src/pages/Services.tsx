import { ServiceCard } from '../components/ServiceCard';
import { RegulatoryFramework } from '../components/RegulatoryFramework';
import { CTASection } from '../components/CTASection';
import { RevealSection, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { services } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Services() {
  useDocumentMeta({
    title: 'Regulatory & Quality Consulting Services | RelyReg',
    description:
      'Explore RelyReg’s five core consulting areas: Regulatory Affairs, Quality Management Systems (ISO 13485), Validation Services, Audit & Compliance, and Ongoing QMS Support.',
    canonicalPath: '/services',
  });

  return (
    <>
      <section className="bg-[#142D45] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-regulatory-grid-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16A6A0] mb-3">
            Consulting Services
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold max-w-3xl leading-tight">
            Comprehensive Regulatory &amp; Quality Solutions
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Structured, practical consulting across every stage of the medical device and IVD regulatory lifecycle.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D45]">
              Our Five Practice Areas
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#687787]">
              Select any service below to view detailed deliverables, applicable standards, consulting methodology, and frequently asked questions.
            </p>
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <RegulatoryFramework />
      <CTASection />
    </>
  );
}
