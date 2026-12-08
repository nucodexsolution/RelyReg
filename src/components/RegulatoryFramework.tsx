import { Info } from 'lucide-react';
import { useCms } from '../contexts/CmsContext';
import { RevealSection, StaggerGrid, StaggerItem } from './MotionPrimitives';

export function RegulatoryFramework() {
  const { frameworks } = useCms();
  const regionalFrameworks = frameworks.filter((fw) => fw.region !== 'International');
  const internationalStandards = frameworks.filter((fw) => fw.region === 'International');

  return (
    <section className="py-20 lg:py-24 bg-[#F5F8FA] border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0] mb-3">
            Regulatory Expertise
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#142D45] leading-tight">
            Navigating Global Medical Device Regulatory Frameworks.
          </h2>
          <p className="mt-4 text-base text-[#687787] leading-relaxed">
            RelyReg supports manufacturers in aligning technical documentation and quality systems with applicable regional and international medical device standards.
          </p>
        </RevealSection>

        {/* Row 1: 4 Regional Regulatory Authorities */}
        <div className="mt-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#687787] mb-4">
            Regional Regulatory Frameworks
          </p>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {regionalFrameworks.map((fw) => (
              <StaggerItem key={fw.id} className="h-full">
                <div className="h-full bg-white border border-slate-200 rounded-sm p-6 flex flex-col justify-between hover:border-[#176B9B] transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-[#142D45] text-white rounded-sm">
                        {fw.region}
                      </span>
                      <span className="font-heading text-sm font-extrabold text-[#176B9B]">
                        {fw.code}
                      </span>
                    </div>

                    <h3 className="font-heading text-base font-bold text-[#142D45] leading-snug">
                      {fw.fullName}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#687787] leading-relaxed">
                      {fw.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {fw.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="text-[11px] font-medium text-[#1C2D3D] bg-[#F5F8FA] px-2.5 py-1 rounded-sm border border-slate-200/70"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Row 2: 3 International Standards */}
        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#687787] mb-4">
            International Quality &amp; Risk Standards
          </p>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {internationalStandards.map((fw) => (
              <StaggerItem key={fw.id} className="h-full">
                <div className="h-full bg-white border border-slate-200 rounded-sm p-6 flex flex-col justify-between hover:border-[#176B9B] transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-[#176B9B] text-white rounded-sm">
                        {fw.region}
                      </span>
                      <span className="font-heading text-sm font-extrabold text-[#176B9B]">
                        {fw.code}
                      </span>
                    </div>

                    <h3 className="font-heading text-base font-bold text-[#142D45] leading-snug">
                      {fw.fullName}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#687787] leading-relaxed">
                      {fw.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {fw.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="text-[11px] font-medium text-[#1C2D3D] bg-[#F5F8FA] px-2.5 py-1 rounded-sm border border-slate-200/70"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        <RevealSection className="mt-8">
          <div className="flex items-start gap-3 bg-white border border-slate-200 rounded-sm p-4 sm:p-5 text-xs sm:text-sm text-[#687787]">
            <Info className="w-5 h-5 text-[#176B9B] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#142D45]">Regulatory Notice:</strong> Applicable regulatory requirements depend on device classification, intended purpose, product type, target market, and current legislation. RelyReg provides independent regulatory and quality consulting and is not a Notified Body, certification authority, or government regulator.
            </p>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
