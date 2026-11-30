import React, { useState } from 'react';
import { X, Trash2, ArrowRight, ShieldCheck, Sparkles, Gift, Check } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');
  const [selectedSample, setSelectedSample] = useState('2ml Floral Muse');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const finalTotal = subtotal - discountAmount;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'OREVE10') {
      setDiscountPercent(10);
      setPromoMessage('10% Maison Privée discount applied!');
    } else {
      setPromoMessage('Invalid invitation code. Try "OREVE10"');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#121110]/70 backdrop-blur-sm transition-opacity duration-500"
        onClick={onClose}
      ></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF7F2] shadow-2xl flex flex-col justify-between border-l border-[#C5A059]/30">
          
          {/* Header */}
          <div className="p-6 border-b border-[#EFE9DE] flex items-center justify-between bg-white">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl tracking-wider text-[#121110]">YOUR SHOPPING BAG</span>
                <span className="text-xs bg-[#C5A059] text-[#121110] px-2 py-0.5 rounded-full font-bold">
                  {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059]">Maison Orevé Concierge</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#78716A] hover:text-[#121110] transition-colors"
              aria-label="Close cart"
            >
              <X size={20} />
            </button>
          </div>

          {/* Complimentary Shipping Banner */}
          <div className="bg-[#121110] text-[#E6D5B8] px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] flex items-center justify-between border-b border-[#C5A059]/20">
            <span className="flex items-center gap-1.5">
              <Sparkles size={12} className="text-[#C5A059]" />
              Complimentary White-Glove Courier Included
            </span>
            <span className="text-[#C5A059]">Free</span>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 rounded-full border border-[#C5A059]/40 flex items-center justify-center mx-auto text-[#C5A059]">
                  Ø
                </div>
                <h4 className="font-serif text-xl text-[#121110]">Your bag is empty</h4>
                <p className="text-xs text-[#78716A] max-w-xs mx-auto">
                  Explore our signature fragrance collection and discover your defining scent.
                </p>
                <a
                  href="#collection"
                  onClick={onClose}
                  className="inline-block mt-2 px-6 py-3 bg-[#121110] text-[#FAF7F2] text-[11px] uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#121110] transition-colors"
                >
                  Discover Fragrances
                </a>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {cartItems.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="p-4 bg-white border border-[#EFE9DE] flex gap-4 items-center shadow-sm"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-24 object-cover border border-[#C5A059]/20"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-base text-[#121110] truncate">
                            {product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(product.id)}
                            className="text-[#78716A] hover:text-red-700 transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        
                        <p className="text-[10px] uppercase tracking-wider text-[#C5A059]">
                          {product.subtitle} · 100ml
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          {/* Quantity control */}
                          <div className="flex items-center border border-[#EFE9DE]">
                            <button
                              onClick={() => onUpdateQuantity(product.id, Math.max(1, quantity - 1))}
                              className="w-7 h-7 flex items-center justify-center text-xs hover:bg-[#F4EFE6]"
                            >
                              -
                            </button>
                            <span className="w-7 text-center font-serif text-xs">{quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center text-xs hover:bg-[#F4EFE6]"
                            >
                              +
                            </button>
                          </div>

                          <span className="font-serif text-base font-medium text-[#121110]">
                            ৳{(product.price * quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Free Sample Selector */}
                <div className="p-4 bg-[#F4EFE6] border border-[#C5A059]/30 rounded-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Gift size={15} className="text-[#C5A059]" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#121110] font-semibold">
                      Complimentary 2ml Discovery Vial:
                    </span>
                  </div>
                  <select
                    value={selectedSample}
                    onChange={(e) => setSelectedSample(e.target.value)}
                    className="w-full bg-white border border-[#C5A059]/30 text-xs py-2 px-3 focus:outline-none text-[#121110]"
                  >
                    <option value="2ml Floral Muse">2ml OREVÉ NO. 02 — Floral Muse</option>
                    <option value="2ml Midnight Oud">2ml OREVÉ NO. 03 — Midnight Oud</option>
                    <option value="2ml Amber Woods">2ml OREVÉ NO. 01 — Amber & Woods</option>
                  </select>
                </div>

                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="space-y-1">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Invitation code (e.g. OREVE10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-white border border-[#EFE9DE] px-3 py-2 text-xs uppercase tracking-wider focus:outline-none focus:border-[#C5A059]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#121110] text-[#FAF7F2] text-[10px] uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#121110] transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {promoMessage && (
                    <p className={`text-[10px] ${discountPercent > 0 ? 'text-emerald-700' : 'text-amber-800'}`}>
                      {promoMessage}
                    </p>
                  )}
                </form>
              </>
            )}
          </div>

          {/* Footer & Checkout Total */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-white border-t border-[#EFE9DE] space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-[#78716A]">
                  <span>Subtotal</span>
                  <span className="font-serif text-sm text-[#121110]">৳{subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Maison Invitation (10%)</span>
                    <span>-৳{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#78716A]">
                  <span>Courier Delivery</span>
                  <span className="text-[#C5A059] font-medium uppercase text-[10px]">Complimentary</span>
                </div>
                <div className="pt-2 border-t border-[#EFE9DE] flex justify-between items-baseline">
                  <span className="font-serif text-base text-[#121110]">Estimated Total</span>
                  <span className="font-serif text-2xl font-medium text-[#121110]">
                    ৳{finalTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={onCheckout}
                className="w-full py-4 bg-[#121110] text-[#FAF7F2] text-[11px] uppercase tracking-[0.25em] font-medium hover:bg-[#C5A059] hover:text-[#121110] transition-all flex items-center justify-center gap-2 border border-[#121110] hover:border-[#C5A059]"
              >
                <span>Proceed To Luxury Checkout</span>
                <ArrowRight size={14} />
              </button>

              <div className="flex items-center justify-center gap-4 text-[10px] text-[#78716A] uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={12} className="text-[#C5A059]" />
                  Secure Encrypted Payment
                </span>
                <span>•</span>
                <span>Discreet Packaging</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
