import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BRAND } from '../data/brand';
import { HexButton, VegBadge } from './DesiPrimitives';

export const CartDrawer: React.FC = () => {
  const {
    items,
    totalItems,
    totalPrice,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<string>(BRAND.ordering.paymentMethods[0]);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const lines = [
      `🔥 *NEW ORDER — ${BRAND.name}* 🔥`,
      `Customer: ${customerName}`,
      `Phone: ${phone}`,
      `Address: ${address}`,
      `Payment: ${paymentMethod}`,
      note ? `Kitchen Note: ${note}` : '',
      '',
      '*Order Items:*',
      ...items.map(
        (item, i) =>
          `${i + 1}. ${item.name} (${item.portionLabel}${
            item.styleLabel ? `, ${item.styleLabel}` : ''
          }) x ${item.quantity} = ₹${item.unitPrice * item.quantity}`
      ),
      '',
      `Packaging: ${BRAND.ordering.packagingFeeLabel}`,
      `*Total Bill: ₹${totalPrice}*`,
    ].filter(Boolean);

    const url = `${BRAND.contact.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setOrderSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCart}
          className="fixed inset-0 z-50 bg-[#191512]/70 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FFF4DF] text-[#191512] h-full border-l-2 border-[#191512] flex flex-col shadow-[-8px_0_0_#191512]"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#D92720] text-[#FFF4DF] border-b-2 border-[#191512] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#FFC928]" />
                <div>
                  <h3 className="font-display font-extrabold text-lg uppercase leading-none">
                    Your Bawaal Bag ({totalItems})
                  </h3>
                  <span className="font-hindi text-xs text-[#FFC928]">
                    बस एक बाइट और!
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="w-9 h-9 rounded-xl bg-[#FFC928] text-[#191512] border-2 border-[#191512] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {items.length === 0 ? (
                <div className="text-center py-14 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#FFC928] border-2 border-[#191512] flex items-center justify-center shadow-[4px_4px_0_#191512]">
                    <ShoppingBag className="w-7 h-7 text-[#191512]" />
                  </div>
                  <h4 className="font-display font-extrabold text-xl uppercase">
                    Bag Khaali Hai Yaar!
                  </h4>
                  <p className="font-body text-sm text-[#191512]/75 max-w-xs mx-auto">
                    Bhookh lagi? Rolls, Momos, Chinese ya Noodles add karo aur bawaal shuru karo!
                  </p>
                  <HexButton
                    variant="yellow"
                    size="sm"
                    onClick={() => {
                      closeCart();
                      window.history.pushState({}, '', '/menu');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    }}
                  >
                    Explore Menu
                  </HexButton>
                </div>
              ) : (
                <>
                  {orderSubmitted && (
                    <div className="p-4 rounded-2xl bg-[#164B35] text-[#FFF4DF] border-2 border-[#191512] flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FFC928] shrink-0 mt-0.5" />
                      <div className="text-xs space-y-1">
                        <div className="font-display font-extrabold uppercase text-sm text-[#FFC928]">
                          WhatsApp Order Ready!
                        </div>
                        <p>
                          WhatsApp chat opened with your complete order summary. Want to start a fresh bag?
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            clearCart();
                            setOrderSubmitted(false);
                          }}
                          className="underline font-bold text-[#FFC928] cursor-pointer"
                        >
                          Clear Bag
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Cart Items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.key}
                        className="p-3 rounded-2xl bg-[#FFF9EE] border-2 border-[#191512] shadow-[3px_3px_0_#191512] flex gap-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover border border-[#191512] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <VegBadge isVeg={item.isVeg} size="sm" />
                              <h4 className="font-display font-extrabold text-sm uppercase truncate">
                                {item.name}
                              </h4>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#D92720] hover:text-[#191512] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="text-[11px] font-medium text-[#164B35] mt-0.5">
                            {item.portionLabel}
                            {item.styleLabel ? ` • ${item.styleLabel}` : ''}
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            <div className="inline-flex items-center gap-2 bg-[#FFF4DF] border border-[#191512] rounded-lg px-2 py-0.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, -1)}
                                className="p-0.5 cursor-pointer"
                                aria-label="Decrease"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="font-display font-extrabold text-xs w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, 1)}
                                className="p-0.5 cursor-pointer"
                                aria-label="Increase"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="font-display font-extrabold text-sm">
                              ₹{item.unitPrice * item.quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bill Summary */}
                  <div className="p-4 rounded-2xl bg-[#FFC928]/40 border-2 border-[#191512] space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span>Kitchen Packaging</span>
                      <span className="font-extrabold text-[#164B35]">
                        {BRAND.ordering.packagingFeeLabel}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-display font-extrabold uppercase pt-2 border-t border-[#191512]/20">
                      <span>Total Bill</span>
                      <span className="text-[#D92720]">₹{totalPrice}</span>
                    </div>
                    <p className="text-[11px] text-[#191512]/75 leading-snug">
                      {BRAND.ordering.deliveryNote}
                    </p>
                  </div>

                  {/* WhatsApp Checkout Form */}
                  <form onSubmit={handleCheckout} className="space-y-3 pt-2">
                    <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-[#164B35]">
                      Delivery Details (Lucknow)
                    </h4>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF9EE] border-2 border-[#191512] text-sm focus:outline-none focus:ring-2 focus:ring-[#D92720]"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number (WhatsApp) *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF9EE] border-2 border-[#191512] text-sm focus:outline-none focus:ring-2 focus:ring-[#D92720]"
                    />
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Delivery Address in Lucknow *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF9EE] border-2 border-[#191512] text-sm focus:outline-none focus:ring-2 focus:ring-[#D92720]"
                    />
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Kitchen Note (Optional, e.g. Extra spicy chutney)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF9EE] border-2 border-[#191512] text-sm focus:outline-none focus:ring-2 focus:ring-[#D92720]"
                    />

                    <div className="grid grid-cols-2 gap-2">
                      {BRAND.ordering.paymentMethods.map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`py-2 px-2.5 rounded-xl border-2 border-[#191512] font-display font-bold text-[11px] uppercase cursor-pointer ${
                            paymentMethod === method
                              ? 'bg-[#191512] text-[#FFC928]'
                              : 'bg-[#FFF9EE] text-[#191512]'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>

                    <HexButton type="submit" variant="green" size="md" className="w-full">
                      <MessageCircle className="w-4 h-4 text-[#FFC928]" />
                      Order Via WhatsApp • ₹{totalPrice}
                    </HexButton>
                  </form>
                </>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
