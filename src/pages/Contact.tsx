import { Mail, Phone, MapPin, Clock, Linkedin } from 'lucide-react';
import { ConsultationForm } from '../components/ConsultationForm';
import { useCms } from '../contexts/CmsContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Contact() {
  const { settings } = useCms();
  useDocumentMeta({
    title: 'Contact Us | RelyReg Regulatory & Quality Consulting',
    description:
      'Get in touch with RelyReg for medical device regulatory affairs, ISO 13485 QMS implementation, validation, and audit readiness consulting.',
    canonicalPath: '/contact',
  });

  return (
    <>
      <section className="bg-[#142D45] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-regulatory-grid-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16A6A0] mb-3">
            Contact Us
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold max-w-3xl leading-tight">
            Connect With Our Consulting Team
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Reach out to discuss your regulatory pathway, quality management system requirements, or upcoming audit readiness needs.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-[#F5F8FA] border border-slate-200 rounded-sm p-7 space-y-6">
                <h2 className="font-heading text-xl font-bold text-[#142D45]">
                  Direct Contact Details
                </h2>

                <div className="space-y-4 text-sm text-[#1C2D3D]">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#176B9B] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#687787]">
                        Email
                      </div>
                      <a
                        href={`mailto:${settings.official_email}`}
                        className="font-medium hover:text-[#176B9B]"
                      >
                        {settings.official_email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#176B9B] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#687787]">
                        Telephone
                      </div>
                      <span>{settings.phone_number}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#176B9B] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#687787]">
                        Office Address
                      </div>
                      <span className="text-[#687787]">{settings.address}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#176B9B] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#687787]">
                        Business Hours
                      </div>
                      <span className="text-[#687787]">{settings.business_hours}</span>
                    </div>
                  </div>
                </div>

                {settings.social_linkedin && (
                  <div className="pt-4 border-t border-slate-200">
                    <a
                      href={settings.social_linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B9B] hover:text-[#142D45]"
                    >
                      <Linkedin className="w-4 h-4" />
                      Connect on LinkedIn
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-sm p-7 sm:p-9">
              <h2 className="font-heading text-2xl font-extrabold text-[#142D45] mb-2">
                Send an Enquiry
              </h2>
              <p className="text-sm text-[#687787] mb-7">
                Complete the form below with your product and regulatory context.
              </p>
              <ConsultationForm source="Contact Form" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
