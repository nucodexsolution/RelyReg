import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0E2032] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Company Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="bg-white/95 px-2.5 py-1.5 rounded-sm">
                <img
                  src="/Logo.png"
                  alt="RelyReg Logo"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <span className="font-heading font-extrabold text-xl text-white tracking-tight">
                Rely<span className="text-[#16A6A0]">Reg</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Your trusted partner in medical device and IVD regulatory affairs, quality management systems, validation, and ongoing compliance excellence.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm border-l-2 border-[#16A6A0]/50 pl-3">
              {siteConfig.disclaimer}
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="text-slate-400 hover:text-[#16A6A0] transition-colors"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-slate-400 hover:text-[#16A6A0] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-[#16A6A0] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-slate-400 hover:text-[#16A6A0] transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-slate-400 hover:text-[#16A6A0] transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-[#16A6A0] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Regulatory Frameworks Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white mb-4">
              Frameworks
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services/regulatory-affairs" className="text-slate-400 hover:text-[#16A6A0] transition-colors">
                  CDSCO (India)
                </Link>
              </li>
              <li>
                <Link to="/services/regulatory-affairs" className="text-slate-400 hover:text-[#16A6A0] transition-colors">
                  EU MDR (2017/745)
                </Link>
              </li>
              <li>
                <Link to="/services/regulatory-affairs" className="text-slate-400 hover:text-[#16A6A0] transition-colors">
                  EU IVDR (2017/746)
                </Link>
              </li>
              <li>
                <Link to="/services/regulatory-affairs" className="text-slate-400 hover:text-[#16A6A0] transition-colors">
                  US FDA Pathways
                </Link>
              </li>
              <li>
                <Link to="/services/quality-management-systems" className="text-slate-400 hover:text-[#16A6A0] transition-colors">
                  ISO 13485:2016
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#16A6A0] shrink-0 mt-0.5" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white transition-colors break-all">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#16A6A0] shrink-0 mt-0.5" />
                <a href={siteConfig.contact.phoneHref} className="hover:text-white transition-colors">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#16A6A0] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">{siteConfig.contact.address}</span>
              </li>
              <li className="pt-1">
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-[#16A6A0] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {year} {siteConfig.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
