import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Globe2, ShieldCheck, FileCheck2, FlaskConical } from 'lucide-react';
import { useCms } from '../contexts/CmsContext';

const heroHighlights = [
  {
    icon: FileCheck2,
    title: 'Regulatory Strategy',
    description: 'CDSCO, EU MDR, EU IVDR & US FDA submission readiness',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Management',
    description: 'ISO 13485:2016 implementation, SOPs & MDSAP alignment',
  },
  {
    icon: FlaskConical,
    title: 'Validation & Audits',
    description: 'IQ/OQ/PQ qualification, internal audits & CAPA support',
  },
];

export function Hero() {
  const prefersReduced = useReducedMotion();
  const { pages } = useCms();
  const homePage = pages.find((p) => p.slug === 'home');
  const heroSec = homePage?.sections?.find((s) => s.section_type === 'hero' && s.is_enabled !== false);
  const c = heroSec?.content || {};

  const eyebrow = c.eyebrow || 'Medical Device Regulatory & Quality Partner • Global Markets';
  const heading = c.heading || 'Navigate Regulatory Complexity. Achieve Quality Excellence.';
  const description =
    c.description ||
    'Delivering structured regulatory strategy, ISO 13485 quality systems, and compliance support to medical device and IVD manufacturers across global markets.';
  const primaryText = c.primaryCtaText || 'Explore Our Services';
  const primaryUrl = c.primaryCtaUrl || '/services';
  const secondaryText = c.secondaryCtaText || 'Schedule a Consultation';
  const secondaryUrl = c.secondaryCtaUrl || '/consultation';
  const imageUrl = c.imageUrl || '/images/hero-medtech.jpg';

  return (
    <section className="relative overflow-hidden bg-[#10253B] text-white">
      {/* Full-bleed atmospheric background image blended into deep navy */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src={imageUrl}
          alt=""
          className="w-full h-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2338] via-[#10253B]/92 to-[#10253B]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2338] via-transparent to-[#0F2338]/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {/* Subtle Pill Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-medium text-slate-200 mb-7">
            <Globe2 className="w-3.5 h-3.5 text-[#16A6A0]" />
            <span>{eyebrow}</span>
          </div>

          {/* Editorial Display Headline */}
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight text-white">
            {heading}
          </h1>

          {/* Concise Supporting Description */}
          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {description}
          </p>

          {/* Dual Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to={primaryUrl}
              className="inline-flex items-center justify-center gap-2 bg-[#176B9B] hover:bg-[#1c7db5] text-white font-semibold text-sm px-6 py-3.5 rounded-md transition-colors shadow-sm"
            >
              {primaryText}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={secondaryUrl}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-sm px-6 py-3.5 rounded-md backdrop-blur-sm transition-colors"
            >
              {secondaryText}
            </Link>
          </div>
        </motion.div>

        {/* Bottom 3-Column Feature Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl"
        >
          {heroHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-[#16A6A0] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-heading text-sm font-bold text-white">{item.title}</h2>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
