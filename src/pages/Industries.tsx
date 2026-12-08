import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Activity, Microscope, Rocket, Cpu } from 'lucide-react';
import { useCms } from '../contexts/CmsContext';
import { CTASection } from '../components/CTASection';
import { RevealSection } from '../components/MotionPrimitives';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const iconMap = {
  Activity,
  Microscope,
  Rocket,
  Cpu,
};

export function Industries() {
  const { industries } = useCms();
  useDocumentMeta({
    title: 'Industries We Support | Medical Devices, IVD & MedTech | RelyReg',
    description:
      'Regulatory affairs and quality management consulting tailored for Medical Device Manufacturers, IVD Manufacturers, MedTech Startups, and Healthcare Technology Companies.',
    canonicalPath: '/industries',
  });

  return (
    <>
      <section className="bg-[#142D45] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-regulatory-grid-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16A6A0] mb-3">
            Industries We Support
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold max-w-3xl leading-tight">
            Supporting Innovation Across Medical Technology.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Tailored regulatory and quality consulting aligned to the specific risk profile, technology, and commercial stage of your organization.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {industries.map((ind) => {
            const Icon = iconMap[ind.iconName];
            return (
              <RevealSection key={ind.id}>
                <div
                  id={ind.id}
                  className="scroll-mt-24 bg-[#F5F8FA] border border-slate-200 rounded-sm p-8 lg:p-10"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5 space-y-4">
                      <div className="overflow-hidden rounded-sm border border-slate-200 bg-white">
                        <img
                          src={ind.image}
                          alt={ind.imageAlt}
                          loading="lazy"
                          className="w-full h-48 object-cover"
                        />
                      </div>
                      <div className="flex items-center gap-3 pt-1">
                        <div className="w-10 h-10 rounded-sm bg-[#142D45] text-[#16A6A0] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D45]">
                          {ind.title}
                        </h2>
                      </div>
                      <p className="text-sm sm:text-base text-[#687787] leading-relaxed">
                        {ind.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {ind.applicableFrameworks.map((fw) => (
                          <span
                            key={fw}
                            className="text-xs font-medium px-2.5 py-1 bg-white border border-slate-200 text-[#142D45] rounded-sm"
                          >
                            {fw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="bg-white border border-slate-200 rounded-sm p-6">
                        <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#142D45] mb-3">
                          Key Challenges
                        </h3>
                        <ul className="space-y-2.5 text-sm text-[#687787]">
                          {ind.challenges.map((c) => (
                            <li key={c} className="leading-relaxed">
                              &bull; {c}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-white border border-slate-200 rounded-sm p-6">
                        <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#142D45] mb-3">
                          RelyReg Solutions
                        </h3>
                        <ul className="space-y-2.5 text-sm text-[#1C2D3D]">
                          {ind.solutions.map((s) => (
                            <li key={s} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#16A6A0] shrink-0 mt-0.5" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 pt-4 border-t border-slate-100">
                          <Link
                            to="/consultation"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B9B] hover:text-[#142D45]"
                          >
                            Discuss Sector Requirements <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealSection>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}
