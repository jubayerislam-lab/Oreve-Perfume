import React, { useState } from 'react';
import { X, Check, ShieldCheck, Truck, Sparkles, Gift, Lock } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function OrderModal({ product, isOpen, onClose, onOrderSuccess }) {
  const [selectedProduct, setSelectedProduct] = useState(product || PRODUCTS[0]);
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Dhaka',
    paymentMethod: 'Cash on Delivery',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Keep selected product in sync when prop changes
  React.useEffect(() => {
    if (product) {
      setSelectedProduct(product);
      setQuantity(1);
      setOrderConfirmed(false);
    }
  }, [product]);

  if (!isOpen || !selectedProduct) return null;

  const totalPrice = selectedProduct.price * quantity;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedId = 'ORV-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedId);
      setIsSubmitting(false);
      setOrderConfirmed(true);
      if (onOrderSuccess) {
        onOrderSuccess(generatedId);
      }
    }, 800);
  };

  const handleClose = () => {
    setOrderConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Dark Ambient Backdrop */}
      <div
        className="fixed inset-0 bg-[#121110]/80 backdrop-blur-md transition-opacity duration-300"
        onClick={handleClose}
      ></div>

      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        <div className="relative bg-[#FAF7F2] max-w-2xl w-full border border-[#C5A059]/40 shadow-2xl p-6 sm:p-10 z-10 overflow-hidden">
          
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2.5 text-[#78716A] hover:text-[#121110] transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {orderConfirmed ? (
            /* Order Success View */
            <div className="text-center py-8 space-y-6 animate-fade-in-slow">
              <div className="w-16 h-16 rounded-full bg-[#121110] text-[#C5A059] border-2 border-[#C5A059] flex items-center justify-center mx-auto text-2xl font-bold">
                ✓
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-medium block mb-1">
                  Maison Orevé Paris · Order Confirmed
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#121110] font-light">
                  Thank You For Your Order
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-[#78716A] mt-2">
                  Order Reference: <span className="font-mono font-bold text-[#121110]">{orderId}</span>
                </p>
              </div>

              {/* Order Summary Box */}
              <div className="p-6 bg-[#F4EFE6] border border-[#C5A059]/30 text-left space-y-3 max-w-lg mx-auto text-xs">
                <div className="flex items-center gap-4 pb-4 border-b border-[#EFE9DE]">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-16 h-20 object-cover border border-[#C5A059]/30"
                  />
                  <div>
                    <h4 className="font-serif text-base text-[#121110]">{selectedProduct.name}</h4>
                    <span className="text-[10px] uppercase tracking-wider text-[#C5A059]">
                      {selectedProduct.subtitle} · 100ml
                    </span>
                    <span className="block text-xs text-[#78716A] mt-1">
                      Quantity: {quantity} × {selectedProduct.formattedPrice}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#78716A]">Customer:</span>
                  <span className="font-serif text-sm text-[#121110]">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#78716A]">Phone:</span>
                  <span className="text-[#121110] font-mono">{formData.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#78716A]">Delivery Address:</span>
                  <span className="text-[#121110] text-right max-w-xs">{formData.address}, {formData.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#78716A]">Payment Method:</span>
                  <span className="text-[#121110] font-medium">{formData.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#78716A]">Express Delivery:</span>
                  <span className="text-[#C5A059] font-medium uppercase text-[10px]">Free / Complimentary</span>
                </div>
                <div className="pt-3 border-t border-[#EFE9DE] flex justify-between items-baseline">
                  <span className="font-serif text-base text-[#121110]">Total Payable:</span>
                  <span className="font-serif text-2xl font-bold text-[#121110]">৳{totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <p className="text-xs text-[#78716A] max-w-md mx-auto leading-relaxed">
                Our concierge will call you on <span className="font-mono font-medium text-[#121110]">{formData.phone}</span> to verify your delivery before dispatch.
              </p>

              <button
                onClick={handleClose}
                className="px-8 py-3.5 bg-[#121110] text-[#FAF7F2] text-[11px] uppercase tracking-[0.25em] font-medium hover:bg-[#C5A059] hover:text-[#121110] transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            /* Order Form View */
            <div>
              <div className="mb-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-medium block">
                  Direct Order & Delivery
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#121110] font-light">
                  Order Your Signature Flacon
                </h3>
              </div>

              {/* Selected Product Banner with Switcher */}
              <div className="p-4 bg-[#F4EFE6] border border-[#C5A059]/30 mb-6 flex flex-col sm:flex-row items-center gap-4">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-20 h-24 object-cover border border-[#C5A059]/30 shrink-0"
                />

                <div className="flex-1 w-full text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div>
                      <h4 className="font-serif text-xl text-[#121110]">{selectedProduct.name}</h4>
                      <span className="text-[10px] uppercase tracking-wider text-[#C5A059]">
                        {selectedProduct.subtitle} · {selectedProduct.type} · 100ml
                      </span>
                    </div>
                    <span className="font-serif text-2xl font-medium text-[#121110]">
                      {selectedProduct.formattedPrice}
                    </span>
                  </div>

                  {/* Switcher & Quantity row */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EFE9DE]">
                    {/* Switcher */}
                    <div className="flex gap-1.5">
                      {PRODUCTS.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedProduct(p)}
                          className={`px-2.5 py-1 text-[9.5px] uppercase tracking-wider transition-all ${
                            selectedProduct.id === p.id
                              ? 'bg-[#121110] text-[#FAF7F2] border border-[#121110]'
                              : 'bg-white text-[#78716A] border border-[#EFE9DE] hover:border-[#C5A059]'
                          }`}
                        >
                          {p.name.replace('OREVÉ ', '')}
                        </button>
                      ))}
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center border border-[#121110]/20 bg-white">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-7 h-7 flex items-center justify-center text-xs hover:bg-[#EFE9DE]"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-serif text-xs font-medium">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-xs hover:bg-[#EFE9DE]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1 font-medium">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tanvir Ahmed"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3.5 py-2.5 text-xs text-[#121110] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1 font-medium">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 017XXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3.5 py-2.5 text-xs text-[#121110] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1 font-medium">
                      City / Region *
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3 py-2.5 text-xs text-[#121110] focus:outline-none"
                    >
                      <option value="Dhaka">Dhaka (Inside City)</option>
                      <option value="Chittagong">Chittagong</option>
                      <option value="Sylhet">Sylhet</option>
                      <option value="Rajshahi">Rajshahi</option>
                      <option value="Khulna">Khulna</option>
                      <option value="Barisal">Barisal</option>
                      <option value="Rangpur">Rangpur</option>
                      <option value="All Bangladesh">Other / All Bangladesh</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1 font-medium">
                      Payment Method
                    </label>
                    <div className="w-full bg-[#FAF7F2] border border-[#C5A059]/40 px-3.5 py-2 text-xs flex items-center justify-between text-[#121110]">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Lock size={12} className="text-[#C5A059]" />
                        Cash on Delivery
                      </span>
                      <span className="text-[10px] text-emerald-800 font-bold uppercase">Verified</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1 font-medium">
                    Full Delivery Address *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="House, Road, Area, Thana..."
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3.5 py-2.5 text-xs text-[#121110] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1 font-medium">
                    Special Gift Wrap / Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Please wrap in gold ribbon with a personal card"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3.5 py-2.5 text-xs text-[#121110] focus:outline-none"
                  />
                </div>

                {/* Pricing Breakdown & Delivery Assurance */}
                <div className="p-3.5 bg-white border border-[#EFE9DE] space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#78716A]">
                    <span>Item Price ({quantity} × {selectedProduct.formattedPrice}):</span>
                    <span>৳{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#78716A]">
                    <span>Express Courier Delivery:</span>
                    <span className="text-emerald-700 font-semibold uppercase text-[10px]">Free / ৳0</span>
                  </div>
                  <div className="pt-2 border-t border-[#EFE9DE] flex justify-between items-baseline font-medium">
                    <span className="text-sm text-[#121110]">Total Payable (Cash on Delivery):</span>
                    <span className="font-serif text-2xl font-bold text-[#121110]">৳{totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#121110] text-[#FAF7F2] text-[11px] sm:text-[12px] uppercase tracking-[0.25em] font-medium hover:bg-[#C5A059] hover:text-[#121110] transition-all flex items-center justify-center gap-2 border border-[#121110] hover:border-[#C5A059] shadow-lg disabled:opacity-50"
                >
                  <ShieldCheck size={16} />
                  <span>{isSubmitting ? 'Confirming Order...' : `Confirm Order Now · ৳${totalPrice.toLocaleString()}`}</span>
                </button>

                <div className="flex items-center justify-center gap-4 text-[10px] text-[#78716A] uppercase tracking-wider pt-1">
                  <span className="flex items-center gap-1">
                    <Truck size={12} className="text-[#C5A059]" />
                    Fast Nationwide Delivery
                  </span>
                  <span>•</span>
                  <span>Pay When Received</span>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
