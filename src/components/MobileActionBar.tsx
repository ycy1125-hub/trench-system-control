import { Link, useLocation } from 'react-router-dom';
import { Phone, Sliders, ClipboardList } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { useQuoteCart } from '../context/QuoteCartContext';

export function MobileActionBar() {
  const { totalCount, openDrawer } = useQuoteCart();
  const location = useLocation();

  // Product detail pages have their own sticky quote bar
  if (location.pathname.startsWith('/products/')) return null;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B112E]/95 backdrop-blur-md border-t border-white/15 px-3 py-2 print:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={COMPANY_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded bg-white/10 text-white font-display uppercase text-xs font-bold tracking-wider"
        >
          <Phone className="w-3.5 h-3.5 text-[#F08B33]" />
          Call Now
        </a>
        <Link
          to="/configurator"
          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded bg-[#DE781E] text-white font-display uppercase text-xs font-bold tracking-wider"
        >
          <Sliders className="w-3.5 h-3.5" />
          Build Box
        </Link>
        <button
          type="button"
          onClick={openDrawer}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded bg-[#24379A] text-white font-display uppercase text-xs font-bold tracking-wider cursor-pointer"
        >
          <ClipboardList className="w-3.5 h-3.5 text-[#F08B33]" />
          Quote ({totalCount})
        </button>
      </div>
    </div>
  );
}
