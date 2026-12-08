import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Layers,
  ShieldCheck,
  Wrench,
  Compass,
  Handshake,
  CheckCircle2,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { ServiceCard } from '../components/ServiceCard';
import { IndustryCard } from '../components/IndustryCard';
import { RegulatoryFramework } from '../components/RegulatoryFramework';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { ArticleCard } from '../components/ArticleCard';
import { CTASection } from '../components/CTASection';
import { RevealSection, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { useCms } from '../contexts/CmsContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const benefits = [
  {
    icon: Award,
    title: 'Specialized Regulatory Knowledge',
    description:
      'Focused domain expertise across medical device and IVD regulatory frameworks, technical documentation, and international quality standards.',
  },
  {
    icon: Compass,
    title: 'Structured Consulting Approach',
    description:
      'Every engagement follows a clear, phased methodology—from initial gap assessment through implementation and ongoing readiness.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality-Focused Solutions',
    description:
      'Emphasis on traceable, audit-ready quality systems and risk management practices built around product safety and compliance.',
  },
  {
    icon: Wrench,
    title: 'Practical Implementation Support',
    description:
      'Hands-on collaboration with your engineering, QA, and regulatory teams to author actionable SOPs, dossiers, and validation protocols.',
  },
  {
    icon: Layers,
    title: 'Industry-Specific Understanding',
    description:
      'Tailored guidance across active medical devices, diagnostics (IVD), SaMD, and MedTech startups entering regulated markets.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Compliance Partnership',
    description:
      'Continuing QMS maintenance, change-control reviews, and regulatory monitoring as your product portfolio and markets grow.',
  },
];

export function Home() {
  const { pages, services, industries, articles } = useCms();
  const homePage = pages.find((p) => p.slug === 'home');
  const getSec = (type: string) =>
    homePage?.sections?.find((s) => s.section_type === type && s.is_enabled !== false)?.content || {};

  const introSec = getSec('text_image');
  const servicesSec = getSec('service_cards');
  const industriesSec = getSec('industry_cards');
  const articlesSec = getSec('article_listing');

  useDocumentMeta({
    title: homePage?.seo_title || 'RelyReg | Medical Device Regulatory & Quality Consulting',
    description:
      homePage?.seo_description ||
      'RelyReg helps medical device and IVD manufacturers navigate CDSCO, EU MDR, EU IVDR, US FDA, ISO 13485, validation, and compliance.',
    canonicalPath: '/',
  });

  const featuredArticles = articles.slice(0, 6);

  return (
    <>
      {/* Section 2: Hero */}
      <Hero />

      {/* Section 3: Introduction to RelyReg */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealSection className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0] mb-3">
                  {introSec.eyebrow || 'About RelyReg'}
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#142D45] leading-tight">
                  {introSec.heading || 'Regulatory Expertise. Quality Excellence. Trusted Partnership.'}
                </h2>
                <div className="mt-5">
                  <Link
                    to={introSec.ctaUrl || '/about'}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B9B] hover:text-[#142D45] transition-colors"
                  >
                    {introSec.ctaText || 'Discover RelyReg'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="overflow-hidden rounded-sm border border-slate-200 shadow-subtle">
                <img
                  src={introSec.imageUrl || '/images/about-qms.jpg'}
                  alt="RelyReg regulatory and quality assurance specialists reviewing medical device technical documentation"
                  loading="lazy"
                  className="w-full h-56 object-cover"
                />
              </div>
            </RevealSection>

            <RevealSection delay={0.1} className="lg:col-span-7 space-y-6 text-base text-[#687787] leading-relaxed">
              <p>
                {introSec.body ||
                  'RelyReg is an independent regulatory affairs and quality management consulting practice dedicated exclusively to medical device and in vitro diagnostic (IVD) manufacturers. We support organizations in establishing clear regulatory strategies, building compliant quality management systems, and preparing technical documentation for global market access.'}
              </p>
              <p>
                {introSec.body2 ||
                  'Our consulting philosophy centers on clarity and operational practicality. Rather than burdening teams with generic templates or excessive bureaucracy, we work alongside your internal stakeholders to design lean, traceable compliance frameworks that withstand regulatory scrutiny.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A6A0] shrink-0 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-[#142D45]">Regulatory Strategy</div>
                    <p className="text-xs text-[#687787] mt-0.5">Pathway &amp; dossier clarity</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A6A0] shrink-0 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-[#142D45]">Quality Systems</div>
                    <p className="text-xs text-[#687787] mt-0.5">ISO 13485 &amp; MDSAP alignment</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A6A0] shrink-0 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-[#142D45]">Audit Readiness</div>
                    <p className="text-xs text-[#687787] mt-0.5">Validation &amp; CAPA rigor</p>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Section 4: Services Overview */}
      <section className="py-20 lg:py-24 bg-[#F5F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0] mb-3">
                {servicesSec.eyebrow || 'Our Services'}
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#142D45] leading-tight">
                {servicesSec.heading || 'Comprehensive Regulatory & Quality Solutions'}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B9B] hover:text-[#142D45] transition-colors shrink-0"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <StaggerItem key={service.id} className="h-full">
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
            <StaggerItem className="h-full">
              <div className="h-full flex flex-col justify-between bg-[#142D45] text-white border border-[#142D45] rounded-sm p-7">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#16A6A0] mb-4">
                    Tailored Advisory
                  </span>
                  <h3 className="font-heading text-xl font-bold text-white leading-snug">
                    Not Sure Which Regulatory Pathway Applies?
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mt-3">
                    Share your device classification, target markets, and current QMS status to receive a structured regulatory and quality roadmap.
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-white/15">
                  <Link
                    to="/consultation"
                    className="inline-flex items-center gap-2 bg-[#16A6A0] hover:bg-[#13918c] text-[#0E2032] font-bold text-sm px-5 py-2.5 rounded-sm transition-colors"
                  >
                    Schedule a Consultation
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Section 5: Industries We Support */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0] mb-3">
              {industriesSec.eyebrow || 'Industries We Support'}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#142D45] leading-tight">
              {industriesSec.heading || 'Supporting Innovation Across Medical Technology.'}
            </h2>
            <p className="mt-4 text-base text-[#687787] leading-relaxed">
              {industriesSec.description ||
                'We partner with manufacturers, OEMs, and emerging innovators across the medical device and diagnostic ecosystem.'}
            </p>
          </RevealSection>

          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry) => (
              <StaggerItem key={industry.id}>
                <IndustryCard industry={industry} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Section 6: Regulatory Expertise */}
      <RegulatoryFramework />

      {/* Section 7: Our Consulting Approach */}
      <ProcessTimeline />

      {/* Section 8: Why RelyReg? */}
      <section className="py-20 lg:py-24 bg-[#F5F8FA] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0] mb-3">
              Why RelyReg
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#142D45] leading-tight">
              Why Choose RelyReg as Your Regulatory Partner?
            </h2>
          </RevealSection>

          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full bg-white border border-slate-200 rounded-sm p-6">
                    <div className="w-10 h-10 rounded-sm bg-[#142D45]/5 text-[#176B9B] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#142D45]">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#687787] leading-relaxed">{item.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Section 9: Featured Insights */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0] mb-3">
                {articlesSec.eyebrow || 'Regulatory Blogs'}
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#142D45] leading-tight">
                {articlesSec.heading || 'Knowledge That Supports Better Compliance.'}
              </h2>
              <p className="mt-3 text-sm text-[#687787]">
                {articlesSec.description ||
                  'Technical blog posts and introductory guides on medical device regulations, quality systems, and validation. Demonstration drafts are clearly marked.'}
              </p>
            </div>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B9B] hover:text-[#142D45] transition-colors shrink-0"
            >
              View All Blog Posts
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <StaggerItem key={article.id}>
                <ArticleCard article={article} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Section 10: Final CTA */}
      <CTASection />
    </>
  );
}
