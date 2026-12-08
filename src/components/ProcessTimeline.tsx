import { RevealSection, StaggerGrid, StaggerItem } from './MotionPrimitives';

const steps = [
  {
    number: '01',
    title: 'Understand',
    description:
      "Understand the manufacturer's products, operations and regulatory requirements.",
  },
  {
    number: '02',
    title: 'Assess',
    description:
      'Review the existing regulatory documentation, quality systems and compliance status.',
  },
  {
    number: '03',
    title: 'Strategize',
    description:
      'Develop a practical regulatory and quality improvement roadmap.',
  },
  {
    number: '04',
    title: 'Implement',
    description:
      'Support the implementation of required documentation, procedures and compliance activities.',
  },
  {
    number: '05',
    title: 'Maintain',
    description:
      'Provide ongoing support for quality system effectiveness and regulatory readiness.',
  },
];

export function ProcessTimeline() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16A6A0] mb-3">
            Our Consulting Approach
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#142D45] leading-tight">
            A Structured Approach to Regulatory &amp; Quality Excellence.
          </h2>
          <p className="mt-4 text-base text-[#687787] leading-relaxed">
            Every engagement follows a disciplined, transparent five-stage methodology designed to build lasting internal capability and audit readiness.
          </p>
        </RevealSection>

        {/* Horizontal Timeline on Desktop / Vertical on Mobile */}
        <StaggerGrid className="mt-14 relative">
          {/* Desktop connecting line */}
          <div
            className="hidden lg:block absolute top-7 left-8 right-8 h-px bg-slate-200 z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
            {steps.map((step, index) => (
              <StaggerItem key={step.number} className="relative flex lg:flex-col gap-5 lg:gap-0">
                {/* Mobile vertical connector */}
                {index < steps.length - 1 && (
                  <div
                    className="lg:hidden absolute left-7 top-14 bottom-[-2rem] w-px bg-slate-200"
                    aria-hidden="true"
                  />
                )}

                {/* Step Number Badge */}
                <div className="w-14 h-14 rounded-sm bg-[#142D45] text-white font-heading font-extrabold text-lg flex items-center justify-center shrink-0 border-4 border-white shadow-sm lg:mb-6">
                  <span className="text-[#16A6A0]">{step.number}</span>
                </div>

                {/* Step Content */}
                <div className="bg-[#F5F8FA] lg:bg-transparent border border-slate-200/80 lg:border-0 rounded-sm p-5 lg:p-0 flex-1">
                  <h3 className="font-heading text-lg font-bold text-[#142D45]">
                    {step.number} – {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#687787] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerGrid>
      </div>
    </section>
  );
}
