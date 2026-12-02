import { Link } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ClipboardList, ArrowRight, Sliders, Phone } from 'lucide-react';
import { useQuoteCart } from '../context/QuoteCartContext';
import { SmartImage } from './SmartImage';
import { COMPANY_INFO } from '../data/content';

export function QuoteDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, clearCart } =
    useQuoteCart();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <aside
        className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        aria-label="Quote Cart Drawer"
      >
        {/* Header */}
        <div className="bg-[#121A45] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="w-5 h-5 text-[#DE781E]" />
            <div>
              <h2 className="font-display uppercase text-xl font-bold tracking-wide leading-none">
                Your Quote Cart
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Fast factory-direct quotes from Winder, GA
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="p-1.5 rounded hover:bg-white/10 text-slate-200 hover:text-white cursor-pointer"
            aria-label="Close Quote Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="w-16 h-16 rounded-full bg-[#F3F5F8] mx-auto flex items-center justify-center mb-4">
                <ClipboardList className="w-8 h-8 text-[#24379A]" />
              </div>
              <h3 className="font-display uppercase text-xl font-bold text-[#121A45]">
                Your Quote List Is Empty
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Configure an Ultra-Light Aluminum Trench Box or add spreaders and accessories to receive a same-day manufacturer quote.
              </p>
              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  to="/configurator"
                  onClick={closeDrawer}
                  className="inline-flex items-center justify-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider font-bold py-3 px-5 rounded transition-colors"
                >
                  <Sliders className="w-4 h-4" />
                  Launch Trench Box Builder
                </Link>
                <Link
                  to="/products"
                  onClick={closeDrawer}
                  className="inline-flex items-center justify-center gap-2 bg-[#F3F5F8] hover:bg-[#E5E9F0] text-[#121A45] font-display uppercase tracking-wider font-bold py-3 px-5 rounded transition-colors"
                >
                  Browse Products &amp; Accessories
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-200">
                <span>
                  {items.length} line {items.length === 1 ? 'item' : 'items'} configured
                </span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-slate-500 hover:text-red-600 underline cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 p-3.5 rounded-lg border border-slate-200 bg-[#F9FAFC]"
                >
                  <div className="w-20 h-20 rounded bg-[#1C3194] overflow-hidden shrink-0">
                    <SmartImage
                      src={item.image}
                      fallbackSrc={item.fallbackImage || `${import.meta.env.BASE_URL}images/studio-aluminum-box.jpg`}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/products/${item.productSlug}`}
                        onClick={closeDrawer}
                        className="font-display uppercase text-sm font-bold text-[#121A45] hover:text-[#24379A] leading-snug"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-snug">
                      {item.configurationSummary}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-slate-300 rounded bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-[#121A45]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[11px] font-mono uppercase text-[#24379A] font-semibold">
                        Quote Item
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 p-6 bg-[#F3F5F8] space-y-3">
            <div className="text-xs text-slate-600 flex items-center justify-between">
              <span>Freight &amp; factory-direct pricing included in quote</span>
              <span className="font-mono font-semibold text-[#121A45]">No obligation</span>
            </div>
            <Link
              to="/contact"
              onClick={closeDrawer}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-base font-bold py-3.5 px-6 rounded shadow-md transition-colors"
            >
              Proceed to Quote Request
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={closeDrawer}
                className="text-xs font-semibold text-[#24379A] hover:underline cursor-pointer"
              >
                &larr; Continue Configuring
              </button>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#121A45] hover:text-[#DE781E]"
              >
                <Phone className="w-3.5 h-3.5 text-[#DE781E]" />
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
