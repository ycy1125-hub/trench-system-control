import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, Sliders, ShieldCheck, LayoutGrid, Grid2X2 } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/catalog';
import { SmartImage } from '../components/SmartImage';

type CategoryFilter = 'all' | Product['category'];

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as CategoryFilter) || 'all';

  const [category, setCategory] = useState<CategoryFilter>(
    ['all', 'trench-boxes', 'spreaders', 'accessories'].includes(initialCat) ? initialCat : 'all'
  );
  const [query, setQuery] = useState('');
  const [denseGrid, setDenseGrid] = useState(false);

  const handleCategoryChange = (next: CategoryFilter) => {
    setCategory(next);
    if (next === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = category === 'all' || p.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <div className="w-full bg-[#F3F5F8] min-h-screen">
      {/* Dark Navy Collection Header (Allen-inspired, high contrast & cleanly structured) */}
      <section className="bg-[#121A45] text-white py-14 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F08B33] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Made in USA &bull; OSHA &amp; P.E. Certified Equipment
            </div>
            <h1 className="font-display uppercase text-4xl sm:text-5xl font-bold tracking-wide">
              Aluminum Trench Boxes &amp; Accessories
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every TSC aluminum trench box, spreader assembly, and accessory is built for
              pickup-truck transport, rapid assembly, and P.E.-certified OSHA protection up to 12
              feet deep. Configure any item to add it to your Quote Cart.
            </p>
          </div>
          <Link
            to="/configurator"
            className="inline-flex items-center justify-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm font-bold px-6 py-3.5 rounded shadow-lg transition-colors self-start lg:self-auto shrink-0"
          >
            <Sliders className="w-4 h-4" />
            Launch Interactive Box Builder
          </Link>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="bg-white border-b border-slate-200 sticky top-[74px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All Products (${PRODUCTS.length})` },
                { id: 'trench-boxes', label: 'Aluminum Trench Boxes' },
                { id: 'spreaders', label: 'Spreaders' },
                { id: 'accessories', label: 'Accessories & 4-Sided' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategoryChange(tab.id)}
                className={`px-4 py-2 rounded font-display uppercase tracking-wider text-xs font-bold transition-colors cursor-pointer ${
                  category === tab.id
                    ? 'bg-[#121A45] text-white'
                    : 'bg-[#F3F5F8] text-slate-700 hover:bg-[#E5E9F0]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Grid Toggle */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search boxes, legs, pins..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded bg-white text-[#121A45] focus:outline-none focus:border-[#24379A]"
              />
            </div>

            <div className="hidden lg:inline-flex items-center border border-slate-200 rounded overflow-hidden">
              <button
                type="button"
                onClick={() => setDenseGrid(false)}
                className={`p-2 cursor-pointer ${
                  !denseGrid ? 'bg-[#121A45] text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
                aria-label="3-column grid view"
              >
                <Grid2X2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setDenseGrid(true)}
                className={`p-2 cursor-pointer ${
                  denseGrid ? 'bg-[#121A45] text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
                aria-label="4-column grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
            <h2 className="font-display uppercase text-2xl font-bold text-[#121A45]">
              No Matching Equipment Found
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Try clearing your search or contact us for custom aluminum &amp; steel shoring fabrication.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategoryChange('all');
              }}
              className="mt-5 px-5 py-2.5 bg-[#24379A] text-white font-display uppercase tracking-wider text-xs font-bold rounded cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              denseGrid ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-6`}
          >
            {filtered.map((product) => (
              <Link
                key={product.slug}
                to={`/products/${product.slug}`}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#24379A]/40 transition-all flex flex-col"
              >
                <div className="relative h-60 bg-[#121A45] overflow-hidden">
                  <SmartImage
                    src={product.image}
                    fallbackSrc={product.fallbackImage}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="bg-[#0B112E]/90 text-white text-[10px] font-mono uppercase px-2 py-1 rounded">
                      {product.categoryLabel}
                    </span>
                    {product.badge && (
                      <span className="bg-[#DE781E] text-white text-[10px] font-mono uppercase font-bold px-2 py-1 rounded">
                        {product.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[11px] font-mono text-slate-400 uppercase">
                      SKU: {product.sku}
                    </div>
                    <h2 className="font-display uppercase text-xl font-bold text-[#121A45] group-hover:text-[#24379A] transition-colors mt-0.5 leading-snug">
                      {product.name}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {product.tagline}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-[#24379A] bg-[#E1EDF5] px-2.5 py-1 rounded">
                      Factory Quote
                    </span>
                    <span className="inline-flex items-center gap-1 font-display uppercase tracking-wider text-xs font-bold text-[#DE781E] group-hover:translate-x-0.5 transition-transform">
                      Configure &amp; Quote <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
