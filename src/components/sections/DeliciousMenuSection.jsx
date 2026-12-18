import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { MENU_CATEGORIES, PRODUCTS, SITE_INFO } from '../../data/siteData';
import { useCart } from '../../context/CartContext';
import { GoldStar, SectionHeading } from '../GoldStar';
import ElegantButton from '../ElegantButton';

function MenuDishRow({ item, ecommerce }) {
  const { addItem, setMiniCartOpen } = useCart();

  const handleAdd = () => {
    addItem(item, 1);
    setMiniCartOpen(true);
  };

  return (
    <div className="group flex items-start gap-4 sm:gap-5 py-4 border-b border-white/10 last:border-b-0">
      <Link
        to={`/product/${item.slug}`}
        className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full bg-[#141312] border border-[#DBA543]/35 overflow-hidden group-hover:border-[#DBA543] transition-colors"
      >
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1.5">
          <Link
            to={`/product/${item.slug}`}
            className="min-w-0 max-w-full break-words font-serif text-lg sm:text-[22px] font-light leading-tight text-white hover:text-[#DBA543] transition-colors sm:shrink-0"
          >
            {item.title}
          </Link>

          {item.isNew && (
            <span className="px-2 py-0.5 bg-[#DBA543] text-black text-[10px] font-bold uppercase tracking-wider shrink-0">
              New
            </span>
          )}

          <span className="hidden sm:block flex-1 border-b border-dotted border-white/25 min-w-[20px]" />

          <div className="ml-auto flex items-baseline gap-2 shrink-0 sm:ml-0">
            {ecommerce && item.originalPrice && (
              <span className="text-xs text-white/45 line-through">
                ${item.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="font-serif text-xl text-[#DBA543]">
              ${item.price.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-1.5 mb-2">
          {item.origin && (
            <span className="text-[10px] uppercase tracking-wider text-white/55">
              {item.origin}
            </span>
          )}
          {item.spiceLevel && (
            <span className="px-2 py-0.5 border border-[#DBA543]/40 text-[#DBA543] text-[10px] font-semibold uppercase tracking-wider">
              {item.spiceLevel}
            </span>
          )}
          {item.dietary?.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-white/5 border border-white/10 text-white/70 text-[10px] uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div className="space-y-1">
            <p className="text-sm text-white/75 leading-relaxed">
              {item.description}
            </p>
            {item.pairing && (
              <p className="text-xs italic text-[#DBA543]/85">
                {item.pairing}
              </p>
            )}
          </div>

          {ecommerce && (
            <button
              type="button"
              onClick={handleAdd}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#DBA543]/60 text-[#DBA543] text-[11px] font-bold uppercase tracking-wider hover:bg-[#DBA543] hover:text-black transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DeliciousMenuSection({
  layout = 'tabs', // 'tabs' | 'tabs-2' | 'list' | 'list-2'
  ecommerce = false,
  showViewAll = true,
}) {
  const [activeTab, setActiveTab] = useState('starter');

  const activeCategory = MENU_CATEGORIES.find((c) => c.id === activeTab) || MENU_CATEGORIES[0];
  const activeItems = PRODUCTS.filter((p) => p.category === activeTab);
  const isListMode = layout === 'list' || layout === 'list-2';
  const isTwoColGrid = layout === 'tabs-2' || layout === 'list-2';

  return (
    <section className="py-20 md:py-28 bg-[#141312]/60 border-y border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <SectionHeading
          eyebrow="Special Fine Dine"
          title="Delicious Menu"
          className="mb-12"
        />

        {/* Category Tabs Bar (for tabs / tabs-2 modes) */}
        {!isListMode && (
          <>
            <div className="flex flex-wrap items-center justify-center gap-y-4 gap-x-6 md:gap-x-10 pb-8 mb-6 border-b border-white/10">
              {MENU_CATEGORIES.map((cat, idx) => {
                const isSelected = cat.id === activeTab;
                return (
                  <div key={cat.id} className="flex items-center gap-6 md:gap-10">
                    <button
                      type="button"
                      onClick={() => setActiveTab(cat.id)}
                      className={`relative pb-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                        isSelected ? 'text-[#DBA543]' : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {cat.label}
                      <span
                        className={`absolute left-0 bottom-0 w-full h-[2px] bg-[#DBA543] transition-transform duration-300 ${
                          isSelected ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>
                    {idx < MENU_CATEGORIES.length - 1 && (
                      <GoldStar className="w-2.5 h-2.5 opacity-80 hidden sm:block" />
                    )}
                  </div>
                );
              })}
            </div>
            {activeCategory.categoryNote && (
              <p className="text-center text-sm text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
                {activeCategory.categoryNote}
              </p>
            )}
          </>
        )}

        {/* Content Rendering */}
        {!isListMode ? (
          isTwoColGrid ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-4">
              {activeItems.map((item) => (
                <MenuDishRow key={item.id} item={item} ecommerce={ecommerce} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 hidden lg:block">
                <div className="arched-frame bg-[#1C1B19]">
                  <img
                    src={activeCategory.featureImage}
                    alt={activeCategory.label}
                    className="w-full h-[520px] object-cover transition-all duration-500"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 space-y-2">
                {activeItems.map((item) => (
                  <MenuDishRow key={item.id} item={item} ecommerce={ecommerce} />
                ))}
              </div>
            </div>
          )
        ) : (
          /* List / List-2 mode: render all 4 categories stacked */
          <div className="space-y-20">
            <div className="flex flex-wrap items-center justify-center gap-3 pb-4 border-b border-white/10">
              {MENU_CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="px-5 py-2 border border-white/20 text-xs font-bold uppercase tracking-[0.18em] text-white/85 hover:border-[#DBA543] hover:text-[#DBA543] transition-colors"
                >
                  {cat.label}
                </a>
              ))}
            </div>
            {MENU_CATEGORIES.map((cat, idx) => {
              const catItems = PRODUCTS.filter((p) => p.category === cat.id);
              const reverse = idx % 2 === 1;
              return (
                <div key={cat.id} id={cat.id} className="scroll-mt-28">
                  <div className="mb-8">
                    <div className="flex items-center gap-4 mb-2">
                      <GoldStar className="w-3.5 h-3.5" />
                      <h3 className="font-serif text-3xl text-white">{cat.label}</h3>
                      <span className="flex-1 h-[1px] bg-white/15" />
                    </div>
                    {cat.categoryNote && (
                      <p className="text-sm text-white/65 max-w-2xl">
                        {cat.categoryNote}
                      </p>
                    )}
                  </div>

                  {isTwoColGrid ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-4">
                      {catItems.map((item) => (
                        <MenuDishRow key={item.id} item={item} ecommerce={ecommerce} />
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                      <div
                        className={`lg:col-span-5 ${
                          reverse ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <div className="arched-frame bg-[#1C1B19]">
                          <img
                            src={cat.featureImage}
                            alt={cat.label}
                            className="w-full h-[440px] object-cover"
                          />
                        </div>
                      </div>
                      <div
                        className={`lg:col-span-7 ${
                          reverse ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        {catItems.map((item) => (
                          <MenuDishRow key={item.id} item={item} ecommerce={ecommerce} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Footer Note + View All Menu Button */}
        <div className="mt-14 pt-8 border-t border-white/10 text-center space-y-6">
          <p className="text-sm sm:text-base text-white/80 tracking-wide">
            {SITE_INFO.happyHourNote.split('7:00 pm to 9:00 pm')[0]}
            <span className="text-[#DBA543] font-semibold">7:00 pm to 9:00 pm</span>
          </p>

          {showViewAll && (
            <div>
              <ElegantButton to={ecommerce ? '/shop' : '/menu'}>
                {ecommerce ? 'Visit Our Store' : 'View All Menu'}
              </ElegantButton>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
