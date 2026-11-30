import React, { useState } from 'react';
import { X, Check, ShieldCheck, CreditCard, Sparkles, Truck, Lock } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose, cartItems, onCompleteOrder }) {
  const [formData, setFormData] = useState({
    name: 'Eleanor Vance',
    email: 'eleanor.vance@luxury.com',
    phone: '+880 1712 345678',
    address: 'Gulshan 2, Road 71, House 14',
    city: 'Dhaka',
    notes: 'Please gift-wrap with gold ribbon and personal greeting card.'
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const total = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const generatedId = 'ORV-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedId);
    setOrderPlaced(true);
    setTimeout(() => {
      onCompleteOrder();
    }, 4500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-[#121110]/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      ></div>

      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        <div className="relative bg-[#FAF7F2] max-w-2xl w-full border border-[#C5A059]/40 shadow-2xl p-6 sm:p-10 z-10">
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-[#78716A] hover:text-[#121110] transition-colors"
          >
            <X size={20} />
          </button>

          {orderPlaced ? (
            <div className="text-center py-10 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#121110] text-[#C5A059] border border-[#C5A059] flex items-center justify-center mx-auto text-2xl">
                ✓
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-medium block mb-1">
                  Maison Orevé Paris
                </span>
                <h3 className="font-serif text-3xl text-[#121110] font-light">
                  Order Successfully Reserved
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-[#78716A] mt-2">
                  Order Reference: <span className="font-mono font-bold text-[#121110]">{orderId}</span>
                </p>
              </div>

              <div className="p-6 bg-[#F4EFE6] border border-[#C5A059]/30 text-left space-y-3 max-w-md mx-auto text-xs">
                <div className="flex justify-between">
                  <span className="text-[#78716A]">Recipient:</span>
                  <span className="font-serif text-sm text-[#121110]">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#78716A]">Delivery Destination:</span>
                  <span className="text-[#121110]">{formData.city}, Bangladesh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#78716A]">Total Amount:</span>
                  <span className="font-serif text-sm font-semibold text-[#121110]">৳{total.toLocaleString()}</span>
                </div>
                <div className="pt-2 border-t border-[#EFE9DE] text-[11px] text-[#C5A059] font-serif italic text-center">
                  Your artisanal flacons are being hand-packaged in our Paris atelier vault.
                </div>
              </div>

              <p className="text-xs text-[#78716A]">
                A confirmation dossier has been dispatched to {formData.email}.
              </p>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-medium block">
                  Private Reserve Checkout
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#121110] font-light">
                  Bespoke Delivery Details
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3 py-2 text-xs text-[#121110] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3 py-2 text-xs text-[#121110] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1">
                      Direct Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3 py-2 text-xs text-[#121110] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3 py-2 text-xs text-[#121110] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3 py-2 text-xs text-[#121110] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#78716A] mb-1">
                    Gift Ribbon / Concierge Note (Complimentary)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-white border border-[#EFE9DE] focus:border-[#C5A059] px-3 py-2 text-xs text-[#121110] focus:outline-none"
                  />
                </div>

                {/* Payment Method Option */}
                <div className="p-3 bg-[#F4EFE6] border border-[#C5A059]/30 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Lock size={14} className="text-[#C5A059]" />
                    <span>Cash on Delivery / Concierge Bank Transfer</span>
                  </div>
                  <span className="font-serif font-semibold text-[#121110]">৳{total.toLocaleString()}</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#121110] text-[#FAF7F2] text-[11px] uppercase tracking-[0.25em] font-medium hover:bg-[#C5A059] hover:text-[#121110] transition-colors flex items-center justify-center gap-2 border border-[#C5A059]/40"
                >
                  <ShieldCheck size={16} />
                  <span>Confirm Luxury Reservation · ৳{total.toLocaleString()}</span>
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
