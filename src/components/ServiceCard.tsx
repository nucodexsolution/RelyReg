import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  FileCheck2,
  ShieldCheck,
  FlaskConical,
  ClipboardCheck,
  RefreshCw,
} from 'lucide-react';
import { ServiceData } from '../data/services';

const iconMap = {
  FileCheck2,
  ShieldCheck,
  FlaskConical,
  ClipboardCheck,
  RefreshCw,
};

interface ServiceCardProps {
  service: ServiceData;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.iconName];

  return (
    <article className="group h-full flex flex-col justify-between bg-white border border-slate-200 rounded-sm p-7 transition-all duration-200 hover:border-[#176B9B] hover:shadow-card">
      <div>
        <div className="w-11 h-11 rounded-sm bg-[#F5F8FA] border border-slate-200/80 text-[#176B9B] flex items-center justify-center mb-5 group-hover:bg-[#142D45] group-hover:text-white group-hover:border-[#142D45] transition-colors">
          <Icon className="w-5 h-5" />
        </div>

        <h3 className="font-heading text-xl font-bold text-[#142D45] group-hover:text-[#176B9B] transition-colors">
          {service.title}
        </h3>

        <p className="text-sm text-[#687787] leading-relaxed mt-3">
          {service.shortDescription}
        </p>

        <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2.5">
          {service.highlights.slice(0, 5).map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[#1C2D3D]">
              <Check className="w-4 h-4 text-[#16A6A0] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 pt-4 border-t border-slate-100">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B9B] hover:text-[#142D45] transition-colors"
        >
          Learn More
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
