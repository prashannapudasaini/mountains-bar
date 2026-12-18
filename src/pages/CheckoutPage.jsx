import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { useCart } from '../context/CartContext';
import ElegantButton from '../components/ElegantButton';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [payment, setPayment] = useState('card');
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Paris',
    notes: '',
  });

  const handleOrder = (e) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
  };

  return (
    <>
      <PageBanner
        title="Checkout"
        image="/assets/dishes/indian-feast-banner.jpg"
        breadcrumbs={[
          { label: 'Cart', to: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <section className="py-20 bg-[#1C1B19]">
        <div className="max-w-[1140px] mx-auto px-5 md:px-10">
          {placed ? (
            <div className="max-w-xl mx-auto text-center pattern-bg border border-[#DBA543]/40 p-10 space-y-5">
              <CheckCircle2 className="w-16 h-16 text-[#DBA543] mx-auto" />
              <h3 className="font-serif text-3xl text-white">
                Thank You for Your Order
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Your culinary order for{' '}
                <span className="text-white font-semibold">
                  {form.firstName} {form.lastName}
                </span>{' '}
                has been received by our kitchen and will be prepared shortly.
              </p>
              <ElegantButton to="/shop">Continue Exploring</ElegantButton>
            </div>
          ) : (
            <form
              onSubmit={handleOrder}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              {/* Billing Form */}
              <div className="lg:col-span-7 p-7 sm:p-9 bg-[#141312] border border-white/15 space-y-5">
                <h3 className="font-serif text-3xl text-white mb-2">
                  Billing &amp; Delivery Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="First Name *"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="elegant-input"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Last Name *"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="elegant-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="elegant-input"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone *"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="elegant-input"
                  />
                </div>

                <input
                  type="text"
                  required
                  placeholder="Street Address *"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="elegant-input"
                />

                <input
                  type="text"
                  required
                  placeholder="City *"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="elegant-input"
                />

                <textarea
                  rows={3}
                  placeholder="Order notes (e.g. gate code or dietary notes)"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="elegant-input resize-none"
                />
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-5 pattern-bg border border-[#DBA543]/40 p-7 sm:p-9 space-y-6">
                <h3 className="font-serif text-2xl text-white border-b border-white/15 pb-3">
                  Your Order
                </h3>

                {items.length === 0 ? (
                  <p className="text-sm text-white/70">No items in cart yet.</p>
                ) : (
                  <div className="space-y-3 border-b border-white/15 pb-4">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between text-sm text-white/85"
                      >
                        <span>
                          {item.title} × {item.quantity}
                        </span>
                        <span className="text-[#DBA543]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex justify-between font-serif text-2xl text-white">
                  <span>Total</span>
                  <span className="text-[#DBA543]">${subtotal.toFixed(2)}</span>
                </div>

                <div className="space-y-3 pt-2 border-t border-white/15 text-sm">
                  {[
                    ['card', 'Credit / Debit Card'],
                    ['cash', 'Cash on Delivery'],
                    ['transfer', 'Direct Bank Transfer'],
                  ].map(([val, label]) => (
                    <label
                      key={val}
                      className="flex items-center gap-3 cursor-pointer text-white/85"
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={payment === val}
                        onChange={() => setPayment(val)}
                        className="accent-[#DBA543]"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>

                <ElegantButton
                  type="submit"
                  disabled={items.length === 0}
                  className="w-full"
                >
                  Place Order
                </ElegantButton>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
