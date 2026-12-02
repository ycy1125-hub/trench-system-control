import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ClipboardList,
  Menu,
  X,
  Sliders,
  ShieldCheck,
  BookOpen,
  HelpCircle,
  FileDown,
  ArrowRight,
  Wrench,
} from 'lucide-react';
import { TscLogo } from './TscLogo';
import { COMPANY_INFO } from '../data/content';
import { TSC_MEDIA } from '../data/catalog';
import { useQuoteCart } from '../context/QuoteCartContext';

export function Navbar() {
  const { totalCount, openDrawer } = useQuoteCart();
  const [productsOpen, setProductsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const productsTimeout = useRef<number | null>(null);
  const resourcesTimeout = useRef<number | null>(null);

  useEffect(() => {
    setProductsOpen(false);
    setResourcesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const openProducts = () => {
    if (productsTimeout.current) window.clearTimeout(productsTimeout.current);
    setResourcesOpen(false);
    setProductsOpen(true);
  };

  const closeProductsDelayed = () => {
    productsTimeout.current = window.setTimeout(() => setProductsOpen(false), 160);
  };

  const openResources = () => {
    if (resourcesTimeout.current) window.clearTimeout(resourcesTimeout.current);
    setProductsOpen(false);
    setResourcesOpen(true);
  };

  const closeResourcesDelayed = () => {
    resourcesTimeout.current = window.setTimeout(() => setResourcesOpen(false), 160);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `font-display uppercase tracking-wider text-sm font-semibold transition-colors px-2 xl:px-2.5 py-2 flex items-center gap-1 whitespace-nowrap ${
      isActive ? 'text-[#F08B33]' : 'text-white hover:text-[#F08B33]'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full shadow-lg print:hidden">
      {/* Top Industrial Utility Bar — beats Allen Trench Safety by surfacing phone, hours, and USA manufacturing upfront */}
      <div className="bg-[#0B112E] border-b border-white/10 text-xs text-slate-300 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-[#DE781E]" />
              Made in USA • OSHA &amp; P.E. Certified
            </span>
            <span className="text-white/25">|</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#7BB6F0]" />
              Winder, GA Manufacturer • Nationwide Shipping
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#7BB6F0]" />
              {COMPANY_INFO.email}
            </a>
            <span className="text-white/25">|</span>
            <span className="text-slate-400">{COMPANY_INFO.hours}</span>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-bold text-[#F08B33] hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="bg-[#121A45] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[68px] sm:h-[74px] flex items-center justify-between gap-2 sm:gap-3">
          <Link to="/" aria-label="Trench System Control Home" className="min-w-0 shrink">
            <TscLogo variant="light" />
          </Link>

          {/* Desktop Single-Row Nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0" aria-label="Primary Navigation">
            {/* Products Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={openProducts}
              onMouseLeave={closeProductsDelayed}
            >
              <button
                type="button"
                onClick={() => {
                  if (productsTimeout.current) window.clearTimeout(productsTimeout.current);
                  setResourcesOpen(false);
                  setProductsOpen((v) => !v);
                }}
                aria-expanded={productsOpen}
                className={`font-display uppercase tracking-wider text-sm font-semibold transition-colors px-2 xl:px-2.5 py-2 flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                  location.pathname.startsWith('/products') || productsOpen
                    ? 'text-[#F08B33]'
                    : 'text-white hover:text-[#F08B33]'
                }`}
              >
                Products
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    productsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <NavLink to="/configurator" className={navLinkClass}>
              <Sliders className="w-3.5 h-3.5 text-[#DE781E]" />
              Box Builder
            </NavLink>

            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>

            {/* Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={openResources}
              onMouseLeave={closeResourcesDelayed}
            >
              <button
                type="button"
                onClick={() => setResourcesOpen((v) => !v)}
                aria-expanded={resourcesOpen}
                className={`font-display uppercase tracking-wider text-sm font-semibold transition-colors px-2.5 py-2 flex items-center gap-1 cursor-pointer ${
                  ['/safety-resources', '/classroom', '/faqs'].includes(location.pathname) ||
                  resourcesOpen
                    ? 'text-[#F08B33]'
                    : 'text-white hover:text-[#F08B33]'
                }`}
              >
                Resources
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    resourcesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {resourcesOpen && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="bg-[#0E163B] border border-white/15 rounded-lg shadow-2xl p-2 space-y-1">
                    <Link
                      to="/safety-resources"
                      className="flex items-start gap-3 p-3 rounded-md hover:bg-white/10 transition-colors"
                    >
                      <ShieldCheck className="w-5 h-5 text-[#DE781E] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-display uppercase text-sm font-semibold text-white tracking-wide">
                          OSHA Safety Resources
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          29 CFR 1926 Subpart P rules, soil types &amp; guides
                        </div>
                      </div>
                    </Link>
                    <Link
                      to="/classroom"
                      className="flex items-start gap-3 p-3 rounded-md hover:bg-white/10 transition-colors"
                    >
                      <BookOpen className="w-5 h-5 text-[#7BB6F0] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-display uppercase text-sm font-semibold text-white tracking-wide">
                          Trench Box Classroom
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          Field articles on sizing, safety &amp; regulations
                        </div>
                      </div>
                    </Link>
                    <Link
                      to="/faqs"
                      className="flex items-start gap-3 p-3 rounded-md hover:bg-white/10 transition-colors"
                    >
                      <HelpCircle className="w-5 h-5 text-[#7BB6F0] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-display uppercase text-sm font-semibold text-white tracking-wide">
                          Excavation FAQs
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          Sizes, stacking, shipping &amp; P.E. certification
                        </div>
                      </div>
                    </Link>
                    <a
                      href={COMPANY_INFO.brochureUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start gap-3 p-3 rounded-md hover:bg-white/10 transition-colors border-t border-white/10 mt-1"
                    >
                      <FileDown className="w-5 h-5 text-[#DE781E] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-display uppercase text-sm font-semibold text-white tracking-wide">
                          Download Free Brochure (PDF)
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          S48-84 specs, stacking &amp; 4-sided options
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right CTA & Quote Cart Cluster */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openDrawer}
              className="relative inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
              aria-label={`Open Quote Cart (${totalCount} items)`}
            >
              <ClipboardList className="w-4 h-4 text-[#F08B33] shrink-0" />
              <span className="hidden xl:inline font-display uppercase text-xs font-semibold tracking-wider whitespace-nowrap">
                Quote Cart
              </span>
              <span
                className={`min-w-5 h-5 px-1 rounded-full text-[11px] font-bold flex items-center justify-center ${
                  totalCount > 0
                    ? 'bg-[#DE781E] text-white'
                    : 'bg-white/20 text-slate-200'
                }`}
              >
                {totalCount}
              </span>
            </button>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm font-bold px-3.5 xl:px-4 py-2.5 rounded transition-colors shadow-md whitespace-nowrap"
            >
              Get a Quote
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Visual Products Mega-Menu (Desktop — inspired by Allen Trench Safety, upgraded with Configurator card) */}
        {productsOpen && (
          <div
            onMouseEnter={openProducts}
            onMouseLeave={closeProductsDelayed}
            className="hidden lg:block absolute left-0 right-0 top-full bg-[#0E163B] border-b border-white/15 shadow-2xl z-40"
          >
            <div className="max-w-7xl mx-auto px-6 py-7 grid grid-cols-4 gap-6">
              <Link
                to="/products/aluminum-trench-boxes"
                className="group rounded-lg bg-[#1A2D85]/70 hover:bg-[#24379A] border border-white/10 overflow-hidden transition-all"
              >
                <div className="h-36 bg-[#1C3194] overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={TSC_MEDIA.studioAluminumBox}
                    alt="Ultra-Light Aluminum Trench Boxes"
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-mono uppercase text-[#F08B33] font-semibold">
                    2x5&apos; to 4x10&apos; Panels
                  </span>
                  <h3 className="font-display uppercase text-white text-lg font-bold tracking-wide mt-0.5">
                    Aluminum Trench Boxes
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    P.E.-certified corrugated shields up to 12 ft deep. Pickup-bed portable.
                  </p>
                </div>
              </Link>

              <Link
                to="/products/shorlock-end-panel"
                className="group rounded-lg bg-[#1A2D85]/70 hover:bg-[#24379A] border border-white/10 overflow-hidden transition-all"
              >
                <div className="h-36 bg-[#1C3194] overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={TSC_MEDIA.studio4Sided}
                    alt="4-Sided Shorlock End Panel Systems"
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-mono uppercase text-[#7BB6F0] font-semibold">
                    3-Sided &amp; 4-Sided
                  </span>
                  <h3 className="font-display uppercase text-white text-lg font-bold tracking-wide mt-0.5">
                    Shorlock End Panels
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Locking aluminum end walls for manholes, valve pits &amp; unstable soils.
                  </p>
                </div>
              </Link>

              <Link
                to="/products?category=accessories"
                className="group rounded-lg bg-[#1A2D85]/70 hover:bg-[#24379A] border border-white/10 overflow-hidden transition-all"
              >
                <div className="h-36 bg-[#1C3194] overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={TSC_MEDIA.studioAccessories}
                    alt="Spreaders and Trench Box Accessories"
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-mono uppercase text-[#7BB6F0] font-semibold">
                    7 OEM Accessories
                  </span>
                  <h3 className="font-display uppercase text-white text-lg font-bold tracking-wide mt-0.5">
                    Spreaders &amp; Accessories
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Fixed &amp; adjustable spreaders, 24&quot; legs, wheel kits, slings &amp; pins.
                  </p>
                </div>
              </Link>

              {/* Highlighted Interactive Configurator Promo Card */}
              <div className="rounded-lg bg-gradient-to-br from-[#DE781E] to-[#B8590C] p-5 flex flex-col justify-between text-white shadow-lg">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider bg-black/20 px-2.5 py-1 rounded-full">
                    <Sliders className="w-3 h-3" /> Interactive Tool
                  </span>
                  <h3 className="font-display uppercase text-2xl font-bold tracking-wide mt-3 leading-tight">
                    Build Your Complete Trench Box
                  </h3>
                  <p className="text-xs text-white/90 mt-2 leading-relaxed">
                    Match panel size, fixed or adjustable spreaders, and 1-click OSHA accessories with our Depth Helper.
                  </p>
                </div>
                <div className="space-y-2 mt-4">
                  <Link
                    to="/configurator"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#121A45] hover:bg-[#0B112E] text-white font-display uppercase tracking-wider text-sm font-bold py-2.5 px-4 rounded transition-colors"
                  >
                    Launch Configurator
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/products"
                    className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white/95 hover:underline py-1"
                  >
                    Browse All Products &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0E163B] border-b border-white/15 px-4 py-5 space-y-4 max-h-[calc(100vh-74px)] overflow-y-auto">
          <div className="flex flex-col gap-1">
            <Link
              to="/products"
              className="font-display uppercase text-base font-semibold text-white py-2.5 px-3 rounded hover:bg-white/10 flex items-center justify-between"
            >
              All Products &amp; Accessories
              <ArrowRight className="w-4 h-4 text-[#DE781E]" />
            </Link>
            <Link
              to="/products/aluminum-trench-boxes"
              className="text-sm text-slate-300 py-2 px-6 hover:text-white"
            >
              &bull; Ultra-Light Aluminum Trench Boxes
            </Link>
            <Link
              to="/products/shorlock-end-panel"
              className="text-sm text-slate-300 py-2 px-6 hover:text-white"
            >
              &bull; Shorlock End Panels (4-Sided)
            </Link>
            <Link
              to="/configurator"
              className="font-display uppercase text-base font-semibold text-[#F08B33] py-2.5 px-3 rounded bg-white/5 hover:bg-white/10 flex items-center gap-2"
            >
              <Sliders className="w-4 h-4" />
              Interactive Box Configurator
            </Link>
            <Link
              to="/services"
              className="font-display uppercase text-base font-semibold text-white py-2.5 px-3 rounded hover:bg-white/10 flex items-center gap-2"
            >
              <Wrench className="w-4 h-4 text-[#7BB6F0]" />
              Custom Fabrication &amp; Repair
            </Link>
            <Link
              to="/safety-resources"
              className="font-display uppercase text-base font-semibold text-white py-2.5 px-3 rounded hover:bg-white/10"
            >
              OSHA Safety Resources
            </Link>
            <Link
              to="/classroom"
              className="font-display uppercase text-base font-semibold text-white py-2.5 px-3 rounded hover:bg-white/10"
            >
              Trench Box Classroom
            </Link>
            <Link
              to="/faqs"
              className="font-display uppercase text-base font-semibold text-white py-2.5 px-3 rounded hover:bg-white/10"
            >
              FAQs
            </Link>
            <Link
              to="/about"
              className="font-display uppercase text-base font-semibold text-white py-2.5 px-3 rounded hover:bg-white/10"
            >
              About TSC
            </Link>
            <Link
              to="/contact"
              className="font-display uppercase text-base font-semibold text-white py-2.5 px-3 rounded hover:bg-white/10"
            >
              Contact &amp; Quote Request
            </Link>
          </div>

          <div className="pt-4 border-t border-white/15 space-y-3">
            <a
              href={COMPANY_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 bg-white/10 text-[#F08B33] font-display uppercase tracking-wider font-bold py-3 rounded"
            >
              <Phone className="w-4 h-4" />
              Call {COMPANY_INFO.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#DE781E] text-white font-display uppercase tracking-wider font-bold py-3 rounded"
            >
              Request a Fast Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
