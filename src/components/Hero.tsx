import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#142D45] text-white">
      {/* Subtle architectural grid & ambient depth */}
      <div className="absolute inset-0 bg-regulatory-grid-dark pointer-events-none" />
      <div
        className="absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#176B9B]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clean Editorial Copy */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#16A6A0]">
              <span className="w-6 h-px bg-[#16A6A0]" />
              Medical Device &amp; IVD Consulting
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.1] tracking-tight text-white">
              Navigate Regulatory Complexity.{' '}
              <span className="text-[#16A6A0]">Achieve Quality Excellence.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Practical regulatory strategy, ISO 13485 quality systems, and validation support for global medical technology markets.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                to="/consultation"
                className="inline-flex items-center justify-center gap-2 bg-[#16A6A0] hover:bg-[#13918c] text-[#0E2032] font-bold text-sm px-6 py-3.5 rounded-sm transition-colors shadow-sm"
              >
                Book a Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/25 font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
              >
                Explore Services
              </Link>
            </div>

            {/* Minimal Framework Strip */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold tracking-wider uppercase text-slate-400">
              <span>CDSCO</span>
              <span className="text-white/20">/</span>
              <span>EU MDR &amp; IVDR</span>
              <span className="text-white/20">/</span>
              <span>US FDA</span>
              <span className="text-white/20">/</span>
              <span>ISO 13485</span>
            </div>
          </motion.div>

          {/* Right Column: Clean Editorial Visual */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-sm overflow-hidden border border-white/15 shadow-elevated bg-[#0E2032]">
              <img
                src="/images/hero-medtech.jpg"
                alt="Medical device quality assurance engineer inspecting precision diagnostic equipment in laboratory"
                className="w-full h-[340px] sm:h-[400px] lg:h-[440px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E2032]/85 via-[#0E2032]/15 to-transparent" />

              {/* Single Minimal Floating Caption */}
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto bg-[#0E2032]/90 backdrop-blur-md border border-white/15 rounded-sm px-4 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-sm bg-[#16A6A0]/15 text-[#16A6A0] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white tracking-wide">
                    Audit-Ready Regulatory &amp; QMS Partner
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Regulatory Affairs &middot; ISO 13485 &middot; Validation
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
