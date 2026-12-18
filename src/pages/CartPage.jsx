import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { useCart } from '../context/CartContext';
import ElegantButton from '../components/ElegantButton';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const [coupon, setCoupon] = useState('');
  const [discountPct, setDiscountPct] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const applyCoupon = (e) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'MOUNTAIN25') {
      setDiscountPct(0.25);
      setCouponMsg('25% newsletter discount applied!');
    } else {
      setDiscountPct(0);
      setCouponMsg('Invalid coupon. Try MOUNTAIN25.');
    }
  };

  const discount = subtotal * discountPct;
  const total = Math.max(0, subtotal - discount);

  return (
    <>
      <PageBanner
        title="Cart"
        image="/assets/dishes/indian-feast-banner.jpg"
        breadcrumbs={[{ label: 'Cart' }]}
      />

      <section className="py-20 bg-[#1C1B19]">
        <div className="max-w-[1140px] mx-auto px-5 md:px-10">
          {items.length === 0 ? (
            <div className="text-center py-16 pattern-bg border border-white/15 space-y-6">
              <h3 className="font-serif text-3xl text-white">
                Your cart is currently empty.
              </h3>
              <p className="text-sm text-white/70">
                Explore our fine dining menu &amp; artisanal dishes in the store.
              </p>
              <ElegantButton to="/shop">Return to Shop</ElegantButton>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Items Table */}
              <div className="overflow-x-auto border border-white/15 bg-[#141312]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/15 text-xs uppercase tracking-[0.2em] text-[#DBA543]">
                      <th className="p-5">Dish</th>
                      <th className="p-5">Price</th>
                      <th className="p-5">Quantity</th>
                      <th className="p-5">Subtotal</th>
                      <th className="p-5 text-right">Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id} className="border-b border-white/10 last:border-b-0">
                        <td className="p-5">
                          <Link
                            to={`/product/${item.slug}`}
                            className="flex items-center gap-4 group"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-16 h-16 object-cover bg-[#1C1B19] rounded-full border border-[#DBA543]/30 shrink-0"
                            />
                            <span className="font-serif text-xl text-white group-hover:text-[#DBA543]">
                              {item.title}
                            </span>
                          </Link>
                        </td>
                        <td className="p-5 text-white/85">${item.price.toFixed(2)}</td>
                        <td className="p-5">
                          <div className="inline-flex items-center border border-white/20 bg-[#1C1B19]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-2.5 hover:text-[#DBA543] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-10 text-center text-sm">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-2.5 hover:text-[#DBA543] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                        <td className="p-5 font-serif text-xl text-[#DBA543]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </td>
                        <td className="p-5 text-right">
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-white/50 hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Coupon & Totals */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <form
                  onSubmit={applyCoupon}
                  className="lg:col-span-6 p-6 bg-[#141312] border border-white/15 space-y-3"
                >
                  <label className="block text-xs uppercase tracking-[0.2em] text-[#DBA543] font-bold">
                    Coupon Code (Try: MOUNTAIN25)
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Coupon code"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      className="elegant-input"
                    />
                    <ElegantButton type="submit" variant="outline" className="shrink-0">
                      Apply
                    </ElegantButton>
                  </div>
                  {couponMsg && (
                    <p className="text-xs text-[#DBA543]">{couponMsg}</p>
                  )}
                </form>

                <div className="lg:col-span-6 pattern-bg border border-[#DBA543]/40 p-7 space-y-4">
                  <h3 className="font-serif text-2xl text-white border-b border-white/15 pb-3">
                    Cart Totals
                  </h3>
                  <div className="flex justify-between text-sm text-white/80">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-[#DBA543]">
                      <span>Discount (25%)</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-serif text-2xl text-white pt-3 border-t border-white/15">
                    <span>Total</span>
                    <span className="text-[#DBA543]">${total.toFixed(2)}</span>
                  </div>
                  <div className="pt-2">
                    <ElegantButton to="/checkout" className="w-full">
                      Proceed to Checkout
                    </ElegantButton>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
