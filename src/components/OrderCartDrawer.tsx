import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  Flame,
  Minus,
  Plus,
  Printer,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  CartItem,
  formatCad,
  FulfillmentMethod,
  LONDON_DELIVERY_FEE,
  MENU_ITEMS,
  ONTARIO_HST_RATE,
  OrderReceipt,
  SPICE_LEVELS,
  SpiceLevel,
} from '../data/menuData';
import { ResilientImage } from './ResilientImage';

interface OrderCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  fulfillmentMethod: FulfillmentMethod;
  onFulfillmentChange: (method: FulfillmentMethod) => void;
  spiceLevel: SpiceLevel;
  onSpiceLevelChange: (level: SpiceLevel) => void;
  kitchenNotes: string;
  onKitchenNotesChange: (notes: string) => void;
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

export function OrderCartDrawer({
  isOpen,
  onClose,
  cartItems,
  fulfillmentMethod,
  onFulfillmentChange,
  spiceLevel,
  onSpiceLevelChange,
  kitchenNotes,
  onKitchenNotesChange,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}: OrderCartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const detailedItems = useMemo(() => {
    return cartItems
      .map((entry) => {
        const dish = MENU_ITEMS.find((item) => item.id === entry.dishId);
        if (!dish) return null;
        return {
          ...dish,
          quantity: entry.quantity,
          lineTotal: dish.priceCad * entry.quantity,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [cartItems]);

  const subtotal = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [detailedItems]
  );

  const hasAdvanceNoticeItems = useMemo(
    () => detailedItems.some((item) => item.requiresAdvanceNotice),
    [detailedItems]
  );

  const deliveryFee =
    fulfillmentMethod === 'delivery' && detailedItems.length > 0 ? LONDON_DELIVERY_FEE : 0;
  const taxableAmount = subtotal + deliveryFee;
  const hst = taxableAmount * ONTARIO_HST_RATE;
  const total = taxableAmount + hst;

  const handlePlaceOrder = (event: FormEvent) => {
    event.preventDefault();
    if (detailedItems.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your full name and phone number to place your order.');
      return;
    }

    if (fulfillmentMethod === 'delivery' && !deliveryAddress.trim()) {
      setFormError('Please provide your London, ON street address for local delivery.');
      return;
    }

    setFormError(null);
    const orderNum = `BBB-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowFormatted = new Intl.DateTimeFormat('en-CA', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date());

    setReceipt({
      orderNumber: orderNum,
      placedAt: nowFormatted,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim() || undefined,
      fulfillmentMethod,
      deliveryAddress: fulfillmentMethod === 'delivery' ? deliveryAddress.trim() : undefined,
      spiceLevel,
      kitchenNotes: kitchenNotes.trim() || undefined,
      items: detailedItems.map((item) => ({
        dishId: item.id,
        name: item.name,
        servingSize: item.servingSize,
        unitPrice: item.priceCad,
        quantity: item.quantity,
        lineTotal: item.lineTotal,
      })),
      subtotal,
      deliveryFee,
      hst,
      total,
      hasAdvanceNoticeItems,
    });

    onClearCart();
  };

  const handleStartNewOrder = () => {
    setReceipt(null);
    setFormError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order Cart"
    >
      {/* Dark Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0B192C]/70 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-Over Panel */}
      <div className="relative z-10 w-full max-w-lg bg-[#FAF8F5] text-[#0B192C] h-full shadow-2xl flex flex-col border-l border-[#C5A059]/30">
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-[#0B192C] text-[#FAF8F5] flex items-center justify-between border-b border-[#C5A059]/25 shrink-0">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#C5A059]" strokeWidth={1.75} />
            <div>
              <h2 className="font-serif text-xl font-semibold leading-tight">
                {receipt ? 'Order Receipt' : 'Your Order'}
              </h2>
              <p className="text-xs text-[#CBD5E1]">The Bluebay Bistro · London, ON</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-[#FAF8F5]/80 hover:text-[#C5A059] hover:bg-[#12243D] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {receipt ? (
            <div id="order-receipt-printable" className="space-y-6">
              <div className="p-5 bg-white border border-[#C5A059]/45 rounded-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#9A7835] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#9A7835]">
                      Order Confirmed · {receipt.orderNumber}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#0B192C] mt-0.5">
                      Thank You, {receipt.customerName}
                    </h3>
                    <p className="text-xs text-[#4A5568] mt-1 tabular-nums">{receipt.placedAt}</p>
                  </div>
                </div>

                {receipt.hasAdvanceNoticeItems && (
                  <div className="mt-4 p-3 bg-[#FAF8F5] border border-[#C5A059]/35 rounded-sm text-xs text-[#2D3748] flex items-start gap-2.5">
                    <CalendarClock className="w-4 h-4 text-[#9A7835] shrink-0 mt-0.5" />
                    <span>
                      Your order includes Large Trays or Party Bowls. Our kitchen team will confirm
                      your scheduled 24-hour preparation window by phone.
                    </span>
                  </div>
                )}
              </div>

              {/* Fulfillment & Spice Summary */}
              <div className="p-5 bg-white border border-[#0B192C]/10 rounded-sm text-sm space-y-2.5">
                <div className="flex justify-between gap-4">
                  <span className="text-[#4A5568]">Fulfillment</span>
                  <span className="font-semibold text-[#0B192C] text-right">
                    {receipt.fulfillmentMethod === 'pickup'
                      ? 'Pickup · 1572 Dylan Street, London, ON'
                      : 'Local Delivery (London, ON)'}
                  </span>
                </div>
                {receipt.deliveryAddress && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#4A5568]">Delivery Address</span>
                    <span className="font-medium text-[#0B192C] text-right">
                      {receipt.deliveryAddress}
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <span className="text-[#4A5568]">Contact Phone</span>
                  <span className="font-medium text-[#0B192C] tabular-nums">
                    {receipt.customerPhone}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#4A5568]">Spice Level</span>
                  <span className="font-semibold text-[#9A7835]">{receipt.spiceLevel}</span>
                </div>
                {receipt.kitchenNotes && (
                  <div className="pt-2 border-t border-[#0B192C]/8">
                    <span className="text-xs text-[#4A5568] block">Kitchen Notes</span>
                    <p className="text-xs text-[#2D3748] mt-0.5">{receipt.kitchenNotes}</p>
                  </div>
                )}
              </div>

              {/* Itemized Receipt Breakdown */}
              <div className="p-5 bg-white border border-[#0B192C]/10 rounded-sm">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#4A5568] pb-3 border-b border-[#0B192C]/10">
                  Order Summary
                </p>
                <ul className="divide-y divide-[#0B192C]/8">
                  {receipt.items.map((line) => (
                    <li
                      key={line.dishId}
                      className="py-3 flex items-baseline justify-between gap-4 text-sm"
                    >
                      <div>
                        <span className="font-semibold text-[#0B192C]">
                          {line.quantity}&times; {line.name}
                        </span>
                        <span className="block text-xs text-[#4A5568]">
                          {line.servingSize} · {formatCad(line.unitPrice)} each
                        </span>
                      </div>
                      <span className="font-semibold text-[#0B192C] tabular-nums shrink-0">
                        {formatCad(line.lineTotal)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-4 border-t border-[#0B192C]/12 space-y-2 text-sm">
                  <div className="flex justify-between text-[#2D3748]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatCad(receipt.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#2D3748]">
                    <span>
                      {receipt.fulfillmentMethod === 'delivery'
                        ? 'Local Delivery (London, ON)'
                        : 'Pickup in London, ON'}
                    </span>
                    <span className="tabular-nums">
                      {receipt.deliveryFee > 0 ? formatCad(receipt.deliveryFee) : 'Free'}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#2D3748]">
                    <span>Ontario HST (13%)</span>
                    <span className="tabular-nums">{formatCad(receipt.hst)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#0B192C] pt-2.5 border-t border-[#0B192C]/12">
                    <span>Total (CAD)</span>
                    <span className="tabular-nums">{formatCad(receipt.total)}</span>
                  </div>
                </div>
              </div>

              {/* Receipt Actions */}
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold border border-[#0B192C]/25 text-[#0B192C] bg-white rounded-sm hover:border-[#0B192C] transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={handleStartNewOrder}
                  className="flex-1 inline-flex items-center justify-center px-4 py-3 text-sm font-semibold bg-[#0B192C] text-[#FAF8F5] rounded-sm hover:bg-[#12243D] transition-colors cursor-pointer"
                >
                  Start New Order
                </button>
              </div>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-14 h-14 rounded-sm bg-[#EFEAE1] border border-[#0B192C]/10 flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#9A7835]" strokeWidth={1.75} />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#0B192C]">
                Your Order Is Empty
              </h3>
              <p className="mt-2 text-sm text-[#4A5568] max-w-xs leading-relaxed">
                Add freshly baked meatpies, individual Nigerian plates, or catering party trays from
                our menu to get started.
              </p>
              <button
                type="button"
                onClick={onBrowseMenu}
                className="mt-6 px-6 py-3 text-sm font-semibold bg-[#C5A059] text-[#0B192C] rounded-sm hover:bg-[#D5B26E] transition-colors cursor-pointer"
              >
                Explore Menu &amp; Trays
              </button>
            </div>
          ) : (
            <form id="order-checkout-form" onSubmit={handlePlaceOrder} className="space-y-6">
              {/* 24-Hour Notice Banner for Trays */}
              {hasAdvanceNoticeItems && (
                <div className="p-4 bg-[#0B192C] text-[#FAF8F5] rounded-sm border border-[#C5A059]/35 flex items-start gap-3 text-xs leading-relaxed">
                  <CalendarClock className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#C5A059]">
                      Catering Tray 24-Hour Advance Notice
                    </p>
                    <p className="mt-0.5 text-[#CBD5E1]">
                      Party Bowls and Large Trays are cooked fresh to order and require at least 24
                      hours notice prior to pickup or local delivery.
                    </p>
                  </div>
                </div>
              )}

              {/* Cart Items List */}
              <ul className="divide-y divide-[#0B192C]/10 bg-white border border-[#0B192C]/10 rounded-sm px-4">
                {detailedItems.map((item) => (
                  <li key={item.id} className="py-4 flex gap-3.5 items-start">
                    <div className="w-16 h-16 rounded-sm overflow-hidden bg-[#12243D] shrink-0">
                      <ResilientImage
                        src={item.imagePath}
                        alt={item.imageAlt}
                        fallbackLabel={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-base font-semibold text-[#0B192C] leading-snug">
                          {item.name}
                        </h3>
                        <span className="text-sm font-semibold text-[#0B192C] tabular-nums shrink-0">
                          {formatCad(item.lineTotal)}
                        </span>
                      </div>
                      <p className="text-xs text-[#4A5568] mt-0.5">
                        {item.servingSize} · {formatCad(item.priceCad)}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#0B192C]/18 rounded-sm bg-[#FAF8F5]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#0B192C] hover:bg-[#EFEAE1] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold text-[#0B192C] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#0B192C] hover:bg-[#EFEAE1] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name} from order`}
                          className="inline-flex items-center gap-1 text-xs text-[#64748B] hover:text-[#991B1B] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Fulfillment Toggle */}
              <fieldset>
                <legend className="text-xs font-semibold text-[#0B192C] mb-2">
                  Fulfillment Option
                </legend>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onFulfillmentChange('pickup')}
                    className={`p-3 rounded-sm border text-left transition-all cursor-pointer ${
                      fulfillmentMethod === 'pickup'
                        ? 'bg-[#0B192C] text-[#FAF8F5] border-[#0B192C]'
                        : 'bg-white text-[#2D3748] border-[#0B192C]/15 hover:border-[#C5A059]'
                    }`}
                  >
                    <span className="block text-xs font-semibold">Pickup in London, ON</span>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        fulfillmentMethod === 'pickup' ? 'text-[#C5A059]' : 'text-[#4A5568]'
                      }`}
                    >
                      Free
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onFulfillmentChange('delivery')}
                    className={`p-3 rounded-sm border text-left transition-all cursor-pointer ${
                      fulfillmentMethod === 'delivery'
                        ? 'bg-[#0B192C] text-[#FAF8F5] border-[#0B192C]'
                        : 'bg-white text-[#2D3748] border-[#0B192C]/15 hover:border-[#C5A059]'
                    }`}
                  >
                    <span className="block text-xs font-semibold">Local Delivery</span>
                    <span
                      className={`block text-[11px] mt-0.5 tabular-nums ${
                        fulfillmentMethod === 'delivery' ? 'text-[#C5A059]' : 'text-[#4A5568]'
                      }`}
                    >
                      {formatCad(LONDON_DELIVERY_FEE)} flat London fee
                    </span>
                  </button>
                </div>
              </fieldset>

              {/* Spice Level Preference */}
              <fieldset>
                <legend className="flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] mb-2">
                  <Flame className="w-3.5 h-3.5 text-[#9A7835]" />
                  <span>Spice Level Preference</span>
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {SPICE_LEVELS.map(({ level }) => {
                    const active = spiceLevel === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => onSpiceLevelChange(level)}
                        className={`px-2.5 py-2 text-xs font-semibold rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#C5A059] text-[#0B192C] border-[#C5A059]'
                            : 'bg-white text-[#2D3748] border-[#0B192C]/15 hover:border-[#C5A059]'
                        }`}
                      >
                        {level}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Kitchen / Spice Notes */}
              <div>
                <label
                  htmlFor="cart-kitchen-notes"
                  className="block text-xs font-semibold text-[#0B192C] mb-1.5"
                >
                  Kitchen &amp; Spice Notes (Optional)
                </label>
                <input
                  id="cart-kitchen-notes"
                  type="text"
                  value={kitchenNotes}
                  onChange={(e) => onKitchenNotesChange(e.target.value)}
                  placeholder="E.g., extra pepper sauce on the side, no onions..."
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#0B192C]/18 rounded-sm text-[#0B192C] placeholder:text-[#64748B] focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              {/* Customer Contact Details */}
              <div className="space-y-3 pt-3 border-t border-[#0B192C]/12">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#4A5568]">
                  Customer Details
                </p>

                {formError && (
                  <div
                    role="alert"
                    className="p-3 text-xs text-[#7F1D1D] bg-[#FEF2F2] border border-[#FECACA] rounded-sm"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="cart-name"
                      className="block text-xs font-semibold text-[#0B192C] mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="cart-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#0B192C]/18 rounded-sm text-[#0B192C] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cart-phone"
                      className="block text-xs font-semibold text-[#0B192C] mb-1"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="cart-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="519-555-0142"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#0B192C]/18 rounded-sm text-[#0B192C] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cart-email"
                    className="block text-xs font-semibold text-[#0B192C] mb-1"
                  >
                    Email for Receipt (Optional)
                  </label>
                  <input
                    id="cart-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#0B192C]/18 rounded-sm text-[#0B192C] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                {fulfillmentMethod === 'delivery' && (
                  <div>
                    <label
                      htmlFor="cart-address"
                      className="block text-xs font-semibold text-[#0B192C] mb-1"
                    >
                      London, ON Delivery Address *
                    </label>
                    <input
                      id="cart-address"
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Street address, unit & postal code in London, ON"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#0B192C]/18 rounded-sm text-[#0B192C] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Sticky Live Totals & Submit Footer */}
        {!receipt && detailedItems.length > 0 && (
          <div className="px-6 py-5 bg-white border-t border-[#0B192C]/12 shrink-0 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#2D3748]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">{formatCad(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#2D3748]">
                <span>
                  {fulfillmentMethod === 'delivery'
                    ? 'Local Delivery (London, ON)'
                    : 'Pickup in London, ON'}
                </span>
                <span className="tabular-nums font-medium">
                  {deliveryFee > 0 ? formatCad(deliveryFee) : 'Free'}
                </span>
              </div>
              <div className="flex justify-between text-[#2D3748]">
                <span>Ontario HST (13%)</span>
                <span className="tabular-nums font-medium">{formatCad(hst)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#0B192C] pt-2 border-t border-[#0B192C]/10">
                <span>Estimated Total (CAD)</span>
                <span className="tabular-nums">{formatCad(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="order-checkout-form"
              className="w-full py-3.5 px-6 text-sm font-semibold tracking-wide bg-[#C5A059] text-[#0B192C] rounded-sm hover:bg-[#D5B26E] active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C]"
            >
              Place Order · {formatCad(total)} CAD
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
