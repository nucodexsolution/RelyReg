import { useParams } from 'react-router-dom';
import { useCms } from '../contexts/CmsContext';
import { ServiceDetailTemplate } from './ServiceDetailTemplate';
import { ServiceCard } from '../components/ServiceCard';
import { IndustryCard } from '../components/IndustryCard';
import { RegulatoryFramework } from '../components/RegulatoryFramework';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { CTASection } from '../components/CTASection';
import { ArticleCard } from '../components/ArticleCard';
import { Home } from './Home';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

function ServiceBySlug({ slug }: { slug: string }) {
  const { services } = useCms();
  const service = services.find((s) => s.slug === slug);
  if (!service) return null;
  return <ServiceDetailTemplate service={service} />;
}

export function DynamicServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const { services } = useCms();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <Home />;
  return <ServiceDetailTemplate service={service} />;
}

export function DynamicCmsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { pages, services, industries, articles } = useCms();
  const page = pages.find((p) => p.slug === slug);

  useDocumentMeta({
    title: page?.seo_title || page?.title || 'RelyReg',
    description: page?.seo_description || 'RelyReg regulatory and quality consulting.',
    canonicalPath: page ? `/${page.slug}` : '/',
  });

  if (!page) return <Home />;

  const enabledSections = (page.sections || []).filter((s) => s.is_enabled !== false);

  return (
    <>
      <section className="bg-[#142D45] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold">{page.title}</h1>
        </div>
      </section>

      {enabledSections.map((sec, idx) => {
        const content = sec.content || {};
        if (sec.section_type === 'service_cards') {
          return (
            <section key={idx} className="py-16 bg-[#F5F8FA]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {services.map((s) => <ServiceCard key={s.id} service={s} />)}
              </div>
            </section>
          );
        }
        if (sec.section_type === 'industry_cards') {
          return (
            <section key={idx} className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-6">
                {industries.map((i) => <IndustryCard key={i.id} industry={i} />)}
              </div>
            </section>
          );
        }
        if (sec.section_type === 'regulatory_frameworks') {
          return <RegulatoryFramework key={idx} />;
        }
        if (sec.section_type === 'process_timeline') {
          return <ProcessTimeline key={idx} />;
        }
        if (sec.section_type === 'cta') {
          return <CTASection key={idx} />;
        }
        if (sec.section_type === 'article_listing') {
          return (
            <section key={idx} className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {articles.slice(0, 6).map((a) => <ArticleCard key={a.id} article={a} />)}
              </div>
            </section>
          );
        }
        return (
          <section key={idx} className="py-14 bg-white border-b border-slate-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
              {(content.heading || sec.title) && (
                <h2 className="font-heading text-2xl font-bold text-[#142D45]">
                  {content.heading || sec.title}
                </h2>
              )}
              {content.body && <p className="text-base text-[#687787] leading-relaxed">{content.body}</p>}
            </div>
          </section>
        );
      })}

      <CTASection />
    </>
  );
}

export function RegulatoryAffairs() {
  return <ServiceBySlug slug="regulatory-affairs" />;
}

export function QualityManagement() {
  return <ServiceBySlug slug="quality-management-systems" />;
}

export function Validation() {
  return <ServiceBySlug slug="validation-services" />;
}

export function AuditCompliance() {
  return <ServiceBySlug slug="audit-compliance" />;
}

export function OngoingQMS() {
  return <ServiceBySlug slug="ongoing-qms-support" />;
}
