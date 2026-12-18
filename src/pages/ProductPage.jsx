import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Minus, Plus, Star } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { PRODUCTS } from '../data/siteData';
import { useCart } from '../context/CartContext';
import ElegantButton from '../components/ElegantButton';

export default function ProductPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[5];
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('description');
  const { addItem, setMiniCartOpen } = useCart();

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <>
      <PageBanner
        title={product.title}
        subtitle={product.categoryLabel}
        image="/assets/dishes/indian-feast-banner.jpg"
        breadcrumbs={[
          { label: 'Menu', to: '/menu' },
          { label: product.title },
        ]}
      />

      <section className="py-20 bg-[#1C1B19]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            {/* Dish Visual */}
            <div className="lg:col-span-5 relative border border-[#DBA543]/30 bg-[#141312] aspect-square overflow-hidden">
              {product.originalPrice && (
                <span className="absolute top-5 left-5 z-10 px-3 py-1 bg-[#DBA543] text-black text-xs font-bold uppercase tracking-widest">
                  Sale!
                </span>
              )}
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs uppercase tracking-[0.2em] text-[#DBA543] font-bold">
                  {product.categoryLabel}
                </span>
                {product.origin && (
                  <span className="text-xs uppercase tracking-wider text-white/60">
                    • {product.origin}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs text-white/75">
                  <Star className="w-4 h-4 fill-[#DBA543] text-[#DBA543]" />
                  {product.rating.toFixed(1)} (Verified Diner Rating)
                </span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl text-white">
                {product.title}
              </h2>

              <div className="flex flex-wrap items-center gap-2">
                {product.spiceLevel && (
                  <span className="px-3 py-1 border border-[#DBA543]/50 text-[#DBA543] text-[11px] font-bold uppercase tracking-wider">
                    {product.spiceLevel}
                  </span>
                )}
                {product.dietary?.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-[#141312] border border-white/15 text-white/80 text-[11px] uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-baseline gap-3">
                {product.originalPrice && (
                  <span className="text-xl text-white/45 line-through font-serif">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
                <span className="font-serif text-4xl text-[#DBA543]">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              <p className="text-white/80 leading-relaxed">{product.description}</p>

              {product.pairing && (
                <div className="p-4 bg-[#141312] border-l-2 border-[#DBA543] text-sm">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-1">
                    Recommended Pairing
                  </span>
                  <span className="text-white/85">{product.pairing}</span>
                </div>
              )}

              {/* Quantity & Add to Cart */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="flex items-center border border-white/25 bg-[#141312] h-[50px]">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-11 h-full flex items-center justify-center text-white hover:text-[#DBA543] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-semibold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-11 h-full flex items-center justify-center text-white hover:text-[#DBA543] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <ElegantButton
                  onClick={() => {
                    addItem(product, qty);
                    setMiniCartOpen(true);
                  }}
                >
                  Add to Cart
                </ElegantButton>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-white/15 pt-10 mb-16">
            <div className="flex gap-8 border-b border-white/15 pb-3 mb-6">
              {[
                ['description', 'Description'],
                ['reviews', 'Reviews (1)'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`text-xs font-bold uppercase tracking-[0.2em] cursor-pointer ${
                    tab === id ? 'text-[#DBA543]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {tab === 'description' ? (
              <div className="space-y-4 max-w-3xl text-sm sm:text-base text-white/75 leading-relaxed">
                {product.longDescription ? (
                  product.longDescription.map((para, idx) => <p key={idx}>{para}</p>)
                ) : (
                  <p>
                    Prepared fresh to order in the Mountain kitchen using seasonal
                    organic ingredients. {product.description}
                  </p>
                )}
                <p className="text-xs text-white/60 pt-2 border-t border-white/10">
                  Prepared fresh to order in our Grand Quarter kitchen. Spice
                  levels can be tailored upon checkout or table request. Packed in
                  insulated fine-dining vessels to preserve temperature and aroma.
                </p>
              </div>
            ) : (
              <div className="p-6 bg-[#141312] border border-white/15 max-w-2xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-serif text-lg text-[#DBA543]">
                    Viktoria Freeman
                  </span>
                  <span className="text-xs text-white/50">5.0 / 5.0</span>
                </div>
                <p className="text-sm text-white/80">
                  Arrived beautifully presented and bursting with balanced flavor.
                </p>
              </div>
            )}
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div>
              <h3 className="font-serif text-3xl text-white mb-8">
                Related Dishes
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.slug}`}
                    className="group border border-white/15 bg-[#141312] p-5 text-center hover:border-[#DBA543]/60 transition-colors"
                  >
                    <div className="aspect-square overflow-hidden mb-4 border border-white/10">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h4 className="font-serif text-xl text-white mb-1">
                      {item.title}
                    </h4>
                    <span className="font-serif text-lg text-[#DBA543]">
                      ${item.price.toFixed(2)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
