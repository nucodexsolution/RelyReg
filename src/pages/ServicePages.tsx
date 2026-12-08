import { useCms } from '../contexts/CmsContext';
import { ServiceDetailTemplate } from './ServiceDetailTemplate';

function ServiceBySlug({ slug }: { slug: string }) {
  const { services } = useCms();
  const service = services.find((s) => s.slug === slug);
  if (!service) return null;
  return <ServiceDetailTemplate service={service} />;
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
