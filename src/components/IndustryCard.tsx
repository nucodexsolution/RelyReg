import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Microscope, Rocket, Cpu } from 'lucide-react';
import { IndustryData } from '../data/industries';

const iconMap = {
  Activity,
  Microscope,
  Rocket,
  Cpu,
};

export function IndustryCard({ industry }: { industry: IndustryData }) {
  const Icon = iconMap[industry.iconName];

  return (
    <article className="group flex flex-col justify-between bg-white border border-slate-200 rounded-sm overflow-hidden transition-all duration-200 hover:border-[#176B9B] hover:shadow-card">
      <div>
        <div className="relative h-44 w-full overflow-hidden bg-[#F5F8FA] border-b border-slate-200">
          <img
            src={industry.image}
            alt={industry.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 w-9 h-9 rounded-sm bg-[#142D45]/90 text-[#16A6A0] flex items-center justify-center backdrop-blur-sm">
            <Icon className="w-4 h-4" />
          </div>
        </div>

        <div className="p-6">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#687787]">
            Sector Focus
          </span>
          <h3 className="font-heading text-xl font-bold text-[#142D45] mt-1">{industry.title}</h3>
          <p className="text-sm text-[#687787] leading-relaxed mt-2.5">{industry.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {industry.applicableFrameworks.slice(0, 3).map((fw) => (
              <span
                key={fw}
                className="text-[11px] font-medium px-2.5 py-1 bg-[#F5F8FA] text-[#142D45] border border-slate-200/80 rounded-sm"
              >
                {fw}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-slate-100">
        <Link
          to={`/industries#${industry.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B9B] hover:text-[#142D45] transition-colors"
        >
          Explore Solutions
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
