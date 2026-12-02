import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { TscLogo } from './TscLogo';
import { COMPANY_INFO } from '../data/content';

export function Footer() {
  return (
    <footer className="bg-[#0B112E] text-slate-300 border-t border-white/10 pb-16 md:pb-0 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Manufacturing Heritage */}
          <div className="space-y-4">
            <Link to="/" aria-label="Trench System Control Home">
              <TscLogo variant="light" />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              The Southeastern United States&apos; regional manufacturer of ultra-lightweight,
              OSHA-compliant, P.E.-certified aluminum trench boxes, custom shoring, and repair
              services — proudly built in Georgia and shipped nationwide.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 text-xs text-white font-medium">
              <ShieldCheck className="w-4 h-4 text-[#DE781E]" />
              OSHA 29 CFR 1926 Subpart P Compliant
            </div>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded bg-white/10 hover:bg-[#DE781E] text-white text-xs font-semibold transition-colors"
              >
                Instagram
              </a>
              <a
                href={COMPANY_INFO.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded bg-white/10 hover:bg-[#DE781E] text-white text-xs font-semibold transition-colors"
              >
                Facebook
              </a>
              <a
                href={COMPANY_INFO.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded bg-white/10 hover:bg-[#DE781E] text-white text-xs font-semibold transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Column 2: Equipment & Configurator */}
          <div>
            <h3 className="font-display uppercase text-white text-lg font-bold tracking-wider mb-4">
              Equipment
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/products/aluminum-trench-boxes"
                  className="hover:text-[#F08B33] transition-colors"
                >
                  Ultra-Light Aluminum Trench Boxes
                </Link>
              </li>
              <li>
                <Link
                  to="/products/shorlock-end-panel"
                  className="hover:text-[#F08B33] transition-colors"
                >
                  Shorlock End Panels (4-Sided)
                </Link>
              </li>
              <li>
                <Link
                  to="/products/adjustable-spreader-assembly"
                  className="hover:text-[#F08B33] transition-colors"
                >
                  Adjustable Spreader Assemblies
                </Link>
              </li>
              <li>
                <Link
                  to="/products/aluminum-trench-support-legs"
                  className="hover:text-[#F08B33] transition-colors"
                >
                  24&quot; OSHA Support Legs
                </Link>
              </li>
              <li>
                <Link
                  to="/products/wheel-kit-assembly"
                  className="hover:text-[#F08B33] transition-colors"
                >
                  Wheel Kit Assemblies
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-[#F08B33] transition-colors font-semibold text-white"
                >
                  View All Products &amp; Accessories &rarr;
                </Link>
              </li>
              <li>
                <Link
                  to="/configurator"
                  className="text-[#F08B33] hover:text-white font-semibold transition-colors"
                >
                  Interactive Box Configurator &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services & Resources */}
          <div>
            <h3 className="font-display uppercase text-white text-lg font-bold tracking-wider mb-4">
              Services &amp; Safety
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="hover:text-[#F08B33] transition-colors">
                  Custom Aluminum Shoring
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#F08B33] transition-colors">
                  Custom Steel Shoring
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#F08B33] transition-colors">
                  Aluminum &amp; Steel Box Repair
                </Link>
              </li>
              <li>
                <Link to="/safety-resources" className="hover:text-[#F08B33] transition-colors">
                  OSHA Safety Resources
                </Link>
              </li>
              <li>
                <Link to="/classroom" className="hover:text-[#F08B33] transition-colors">
                  Trench Box Classroom
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#F08B33] transition-colors">
                  Excavation FAQs
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F08B33] transition-colors">
                  About Trench System Control
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Quote & Winder, GA Facility */}
          <div className="bg-[#121A45] border border-white/10 rounded-lg p-5 space-y-4">
            <h3 className="font-display uppercase text-white text-lg font-bold tracking-wider">
              Call Us for a Quote
            </h3>
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-center gap-2.5 text-2xl font-display font-bold text-[#F08B33] hover:text-white transition-colors"
            >
              <Phone className="w-5 h-5 shrink-0" />
              {COMPANY_INFO.phoneDisplay}
            </a>
            <div className="space-y-2.5 text-sm text-slate-300">
              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-start gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#7BB6F0] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#7BB6F0] shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.addressLine1}
                  <br />
                  {COMPANY_INFO.addressLine2}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#7BB6F0] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.hours}</span>
              </div>
            </div>
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm font-bold py-2.5 px-4 rounded transition-colors"
            >
              Get In Touch
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <p className="font-mono uppercase tracking-wider text-slate-300">
            Manufactured in Winder, Georgia &bull; Shipping Nationwide
          </p>
        </div>
      </div>
    </footer>
  );
}
