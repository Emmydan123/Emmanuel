import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  type Product,
  type ProductVariant,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearBag: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';
type PaymentMethod = 'card' | 'cod';

interface CheckoutFormState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: PaymentMethod;
}

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  email: string;
  addressSummary: string;
  paymentMethod: PaymentMethod;
  total: number;
  items: CartItem[];
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [form, setForm] = useState<CheckoutFormState>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'card',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormState, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingFee =
    items.length === 0 ? 0 : qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const amountRemainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100),
  );

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof CheckoutFormState, string>> = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (form.phone.trim().length < 7) {
      nextErrors.phone = 'Enter a contact phone number.';
    }
    if (form.address.trim().length < 4) {
      nextErrors.address = 'Enter a street delivery address.';
    }
    if (form.city.trim().length < 2) {
      nextErrors.city = 'Enter your city.';
    }
    if (form.postalCode.trim().length < 3) {
      nextErrors.postalCode = 'Enter a valid postal code.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const orderNum = `KF-${Math.floor(1040 + Math.random() * 8900)}`;
    setConfirmedOrder({
      orderNumber: orderNum,
      customerName: form.fullName.trim(),
      email: form.email.trim(),
      addressSummary: `${form.address.trim()}, ${form.city.trim()} ${form.postalCode.trim()}`,
      paymentMethod: form.paymentMethod,
      total,
      items: [...items],
    });
    onClearBag();
    setStep('confirmed');
  };

  const handleContinueShopping = () => {
    setConfirmedOrder(null);
    setStep('bag');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and checkout"
      className="fixed inset-0 z-50 flex justify-end bg-[#141413]/45 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#F7F7F5] border-l border-[#DCDCD5] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-white border-b border-[#E2E2DC] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to shopping bag"
                className="p-1.5 -ml-1.5 text-[#5C5C58] hover:text-[#141413] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
              </button>
            )}
            <h2 className="font-serif text-xl font-medium text-[#141413]">
              {step === 'bag' && 'Shopping Bag'}
              {step === 'checkout' && 'Delivery & Payment'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 flex items-center justify-center text-[#5C5C58] hover:text-[#141413] hover:bg-[#EFEFEA] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-6">
              <div className="p-5 bg-white border border-[#DCDCD5]">
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#1E3A5F] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#1E3A5F] font-semibold mb-1 tabular-nums">
                      Order #{confirmedOrder.orderNumber} Confirmed — Preparing Shipment
                    </p>
                    <p className="text-sm text-[#4A4A46]">
                      Receipt dispatched to <span className="font-medium text-[#141413]">{confirmedOrder.email}</span>.
                    </p>
                  </div>
                </div>

                <dl className="pt-4 mt-4 border-t border-[#EFEFEA] space-y-2 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5C58]">Recipient</dt>
                    <dd className="font-medium text-[#141413] text-right">
                      {confirmedOrder.customerName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5C58]">Destination</dt>
                    <dd className="font-medium text-[#141413] text-right">
                      {confirmedOrder.addressSummary}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5C58]">Payment Terms</dt>
                    <dd className="font-medium text-[#141413] text-right">
                      {confirmedOrder.paymentMethod === 'cod'
                        ? 'Cash on Delivery (Pay upon arrival)'
                        : 'Card Authorization Confirmed'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-white border border-[#DCDCD5] p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C5C58] mb-4">
                  Itemized Summary
                </h3>
                <ul className="divide-y divide-[#EFEFEA]">
                  {confirmedOrder.items.map((item) => (
                    <li
                      key={`${item.product.id}-${item.variant.id}`}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-medium text-[#141413]">{item.product.name}</p>
                        <p className="text-xs text-[#5C5C58]">
                          {item.variant.name} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-medium text-[#141413] tabular-nums shrink-0">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 mt-4 border-t border-[#DCDCD5] flex items-center justify-between text-sm font-semibold text-[#141413]">
                  <span>Total</span>
                  <span className="tabular-nums">${confirmedOrder.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-serif text-2xl text-[#141413] mb-2">
                Your bag is empty
              </p>
              <p className="text-sm text-[#5C5C58] max-w-[28ch] mb-6">
                Explore our Autumn 2026 architectural lighting, seating, and stoneware objects.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-sm font-medium bg-[#141413] text-[#F7F7F5] hover:bg-[#1E3A5F] transition-colors cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-6">
              {/* Free Delivery Threshold Indicator */}
              <div className="p-4 bg-white border border-[#E2E2DC]">
                <p className="text-xs text-[#141413] mb-2 tabular-nums">
                  {qualifiesForFreeShipping
                    ? 'Your order qualifies for complimentary white-glove delivery.'
                    : `Add $${amountRemainingForFreeShipping.toLocaleString()} more for complimentary delivery.`}
                </p>
                <div className="w-full h-1.5 bg-[#EFEFEA] overflow-hidden">
                  <div
                    className="h-full bg-[#1E3A5F] transition-all duration-300"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Itemized List */}
              <ul className="divide-y divide-[#E2E2DC] bg-white border border-[#E2E2DC] px-4">
                {items.map((item) => (
                  <li
                    key={`${item.product.id}-${item.variant.id}`}
                    className="py-4 flex gap-4"
                  >
                    <div className="w-20 h-16 bg-[#EFEFEA] border border-[#E2E2DC] shrink-0 overflow-hidden">
                      <ResilientImage
                        src={item.product.image}
                        alt={item.product.alt}
                        fallbackLabel={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-[#141413] truncate">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-[#5C5C58] truncate">
                            {item.variant.name}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.variant.id)}
                          aria-label={`Remove ${item.product.name}`}
                          className="p-1 text-[#8A8A84] hover:text-[#141413] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-3">
                        <div className="inline-flex items-center border border-[#DCDCD5] bg-[#F7F7F5]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.variant.id, -1)
                            }
                            aria-label="Decrease item quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#141413] hover:bg-[#E2E2DC] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" strokeWidth={1.75} />
                          </button>
                          <span className="w-7 text-center text-xs font-medium text-[#141413] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.variant.id, 1)
                            }
                            aria-label="Increase item quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#141413] hover:bg-[#E2E2DC] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" strokeWidth={1.75} />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#141413] tabular-nums">
                          ${(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={validateAndSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="co-name" className="block text-xs font-medium text-[#141413] mb-1">
                  Full Name
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Clara Lindqvist"
                  className="w-full h-10 px-3 text-sm bg-white border border-[#DCDCD5] text-[#141413] focus:outline-none focus:border-[#1E3A5F]"
                />
                {errors.fullName && (
                  <p className="text-xs text-[#991B1B] mt-1">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="co-email" className="block text-xs font-medium text-[#141413] mb-1">
                    Email
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="clara@studio.dk"
                    className="w-full h-10 px-3 text-sm bg-white border border-[#DCDCD5] text-[#141413] focus:outline-none focus:border-[#1E3A5F]"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#991B1B] mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="co-phone" className="block text-xs font-medium text-[#141413] mb-1">
                    Phone
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+45 31 44 19 20"
                    className="w-full h-10 px-3 text-sm bg-white border border-[#DCDCD5] text-[#141413] focus:outline-none focus:border-[#1E3A5F]"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#991B1B] mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="co-address" className="block text-xs font-medium text-[#141413] mb-1">
                  Street Address
                </label>
                <input
                  id="co-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Bredgade 45, 2. th"
                  className="w-full h-10 px-3 text-sm bg-white border border-[#DCDCD5] text-[#141413] focus:outline-none focus:border-[#1E3A5F]"
                />
                {errors.address && (
                  <p className="text-xs text-[#991B1B] mt-1">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="co-city" className="block text-xs font-medium text-[#141413] mb-1">
                    City
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Copenhagen"
                    className="w-full h-10 px-3 text-sm bg-white border border-[#DCDCD5] text-[#141413] focus:outline-none focus:border-[#1E3A5F]"
                  />
                  {errors.city && (
                    <p className="text-xs text-[#991B1B] mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="co-postal" className="block text-xs font-medium text-[#141413] mb-1">
                    Postal Code
                  </label>
                  <input
                    id="co-postal"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    placeholder="1260"
                    className="w-full h-10 px-3 text-sm bg-white border border-[#DCDCD5] text-[#141413] focus:outline-none focus:border-[#1E3A5F]"
                  />
                  {errors.postalCode && (
                    <p className="text-xs text-[#991B1B] mt-1">{errors.postalCode}</p>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <span className="block text-xs font-medium text-[#141413] mb-2">
                  Payment Terms
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, paymentMethod: 'card' })}
                    className={`py-2.5 px-3 text-xs font-medium border text-left transition-colors cursor-pointer ${
                      form.paymentMethod === 'card'
                        ? 'border-[#141413] bg-white text-[#141413]'
                        : 'border-[#DCDCD5] bg-[#EFEFEA] text-[#5C5C58]'
                    }`}
                  >
                    Card / Invoice
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, paymentMethod: 'cod' })}
                    className={`py-2.5 px-3 text-xs font-medium border text-left transition-colors cursor-pointer ${
                      form.paymentMethod === 'cod'
                        ? 'border-[#141413] bg-white text-[#141413]'
                        : 'border-[#DCDCD5] bg-[#EFEFEA] text-[#5C5C58]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>

                {form.paymentMethod === 'cod' && (
                  <p className="mt-2.5 p-3 text-xs text-[#4A4A46] bg-white border border-[#DCDCD5] leading-relaxed tabular-nums">
                    Total payable on courier arrival: <span className="font-semibold text-[#141413]">${total.toLocaleString()}</span>.
                    Courier calls 30 minutes prior to white-glove handoff.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer Totals & Action */}
        {(items.length > 0 || step === 'confirmed') && (
          <div className="px-6 py-5 bg-white border-t border-[#E2E2DC] space-y-4">
            {step === 'confirmed' ? (
              <button
                type="button"
                onClick={handleContinueShopping}
                className="w-full py-3 px-6 text-sm font-medium bg-[#141413] text-[#F7F7F5] hover:bg-[#1E3A5F] transition-colors cursor-pointer"
              >
                Return to Storefront
              </button>
            ) : (
              <>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5C5C58]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#5C5C58]">
                    <span>Insured Delivery</span>
                    <span className="tabular-nums">
                      {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#EFEFEA] font-semibold text-[#141413]">
                    <span>Total</span>
                    <span className="tabular-nums">${total.toLocaleString()}</span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full py-3 px-6 text-sm font-medium bg-[#141413] text-[#F7F7F5] hover:bg-[#1E3A5F] transition-colors cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="w-full py-3 px-6 text-sm font-medium bg-[#141413] text-[#F7F7F5] hover:bg-[#1E3A5F] transition-colors cursor-pointer tabular-nums"
                  >
                    Confirm Order — ${total.toLocaleString()}
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
