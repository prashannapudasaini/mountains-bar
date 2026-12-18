import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { MENU_CATEGORIES, PRODUCTS } from '../data/siteData';
import { useCart } from '../context/CartContext';

export default function ShopPage() {
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const { addItem, setMiniCartOpen } = useCart();

  const filtered = useMemo(() => {
    const base =
      category === 'all'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === category);

    if (sortBy === 'price-asc') base.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') base.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') base.sort((a, b) => b.rating - a.rating);
    return base;
  }, [category, sortBy]);

  return (
    <>
      <PageBanner
        title="Our Store"
        image="/assets/dishes/indian-feast-banner.jpg"
        breadcrumbs={[{ label: 'Shop' }]}
      />

      <section className="py-20 bg-[#1C1B19]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          {/* Filter + Sort Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-white/15">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCategory('all')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border cursor-pointer transition-colors ${
                  category === 'all'
                    ? 'bg-[#DBA543] border-[#DBA543] text-black'
                    : 'border-white/20 text-white/80 hover:border-[#DBA543]'
                }`}
              >
                All ({PRODUCTS.length})
              </button>
              {MENU_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border cursor-pointer transition-colors ${
                    category === c.id
                      ? 'bg-[#DBA543] border-[#DBA543] text-black'
                      : 'border-white/20 text-white/80 hover:border-[#DBA543]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs text-white/60 uppercase tracking-wider">
                Showing {filtered.length} results
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#141312] border border-white/20 px-4 py-2 text-xs uppercase tracking-wider text-white outline-none focus:border-[#DBA543] cursor-pointer"
              >
                <option value="default">Default sorting</option>
                <option value="rating">Sort by average rating</option>
                <option value="price-asc">Sort by price: low to high</option>
                <option value="price-desc">Sort by price: high to low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="group border border-white/15 bg-[#141312] p-6 flex flex-col justify-between transition-colors hover:border-[#DBA543]/60"
              >
                <div>
                  <div className="relative overflow-hidden aspect-square mb-5 border border-white/10 bg-[#1C1B19]">
                    {product.originalPrice && (
                      <span className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-[#DBA543] text-black text-[10px] font-bold uppercase tracking-widest">
                        Sale!
                      </span>
                    )}
                    <Link to={`/product/${product.slug}`} className="block w-full h-full">
                      <img
                        src={product.image}
                        alt={product.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                  </div>

                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] uppercase tracking-widest text-[#DBA543]">
                      {product.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-white/75">
                      <Star className="w-3.5 h-3.5 fill-[#DBA543] text-[#DBA543]" />
                      {product.rating.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-white mb-2">
                    <Link
                      to={`/product/${product.slug}`}
                      className="hover:text-[#DBA543] transition-colors"
                    >
                      {product.title}
                    </Link>
                  </h3>

                  {product.spiceLevel && (
                    <span className="inline-block mb-2 px-2 py-0.5 border border-[#DBA543]/35 text-[#DBA543] text-[10px] font-semibold uppercase tracking-wider">
                      {product.spiceLevel}
                    </span>
                  )}

                  <p className="text-xs text-white/65 leading-relaxed line-clamp-2 mb-4">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    {product.originalPrice && (
                      <span className="text-xs text-white/45 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                    <span className="font-serif text-xl text-[#DBA543]">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addItem(product, 1);
                      setMiniCartOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#DBA543] text-black text-[11px] font-bold uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
