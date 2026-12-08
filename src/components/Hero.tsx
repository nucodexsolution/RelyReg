import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShieldCheck, FileCheck2, FlaskConical, Globe2 } from 'lucide-react';

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#142D45] text-white">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-regulatory-grid-dark pointer-events-none" />
      <div
        className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[#176B9B]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full bg-[#16A6A0]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Content */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white/10 border border-white/15 rounded-sm text-xs font-semibold tracking-wider uppercase text-[#16A6A0]">
              <span className="w-2 h-2 rounded-full bg-[#16A6A0]" />
              Regulatory Affairs | Quality Systems | Validation | Compliance
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.12] tracking-tight text-white">
              Navigate Regulatory Complexity.{' '}
              <span className="text-[#16A6A0]">Achieve Quality Excellence.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Empowering medical device and IVD manufacturers with expert regulatory guidance, quality management solutions and compliance support to build confidence across global markets.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 bg-[#16A6A0] hover:bg-[#13918c] text-[#0E2032] font-bold text-sm px-6 py-3.5 rounded-sm transition-colors shadow-sm"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/consultation"
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
              >
                Schedule a Consultation
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Precision Medical Device QA Photography & Compliance Architecture */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative bg-[#0E2032]/90 border border-white/15 rounded-sm overflow-hidden shadow-elevated">
              {/* Hero Laboratory Image */}
              <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b border-white/10">
                <img
                  src="/images/hero-medtech.jpg"
                  alt="Medical device quality assurance engineer inspecting precision diagnostic equipment in laboratory"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2032] via-[#0E2032]/20 to-transparent" />
                <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-[#16A6A0]">
                      Compliance Architecture
                    </p>
                    <p className="text-sm font-heading font-bold text-white">
                      Medical Device &amp; IVD Lifecycle
                    </p>
                  </div>
                  <Globe2 className="w-5 h-5 text-[#16A6A0]" />
                </div>
              </div>

              <div className="p-6">
                {/* Structured Matrix */}
                <div className="space-y-3">
                  <div className="flex items-start gap-3.5 p-3 bg-white/5 border border-white/10 rounded-sm">
                    <div className="w-9 h-9 rounded-sm bg-[#176B9B]/30 text-[#16A6A0] flex items-center justify-center shrink-0">
                      <FileCheck2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">Regulatory Submissions</div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        CDSCO (MD-5/9/14/15) · EU MDR · EU IVDR · US FDA
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3 bg-white/5 border border-white/10 rounded-sm">
                    <div className="w-9 h-9 rounded-sm bg-[#176B9B]/30 text-[#16A6A0] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">Quality Management Systems</div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        ISO 13485:2016 · ICMED · MDSAP · ISO 14971 Risk Files
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3 bg-white/5 border border-white/10 rounded-sm">
                    <div className="w-9 h-9 rounded-sm bg-[#176B9B]/30 text-[#16A6A0] flex items-center justify-center shrink-0">
                      <FlaskConical className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">Validation &amp; Audit Readiness</div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        IQ / OQ / PQ · Cleanroom &amp; Sterilization · CAPA
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span>Structured Technical Documentation</span>
                  <span className="inline-flex items-center gap-1.5 text-[#16A6A0] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A6A0] animate-pulse" />
                    Audit-Ready Focus
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
