'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { StoreConfig, PaymentMethodId, Order } from '@/lib/types';
import { generateOrderSlipPDF } from '@/lib/pdfGenerator';
import { ShieldCheck, Truck, CheckCircle2, Download, MessageCircle, ArrowLeft, ArrowRight, CreditCard } from 'lucide-react';

const PAKISTAN_CITIES = [
  'Mianwali',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Karachi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sargodha',
  'Gujranwala',
  'Sialkot',
  'Bahawalpur',
  'Other City'
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, clearCart } = useCart();
  const [config, setConfig] = useState<StoreConfig | null>(null);
  
  // Checkout Form State
  const [step, setStep] = useState<number>(1);
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    whatsapp_number: '',
    email: '',
    address: '',
    address_line_2: '',
    city: 'Mianwali',
    notes: ''
  });
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethodId>('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setConfig(data.config);
          // Set first enabled payment method
          const enabledPayment = data.config.payment_methods.find((p: any) => p.enabled);
          if (enabledPayment) setSelectedPayment(enabledPayment.id);
        }
      })
      .catch(() => {});
  }, []);

  if (!config) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center text-sm font-bold text-ink">
        Loading AR LUXE Checkout Engine...
      </div>
    );
  }

  // Calculate Dynamic Shipping Fee based on Admin Config rules
  const shippingFee = () => {
    if (subtotal >= config.shipping.free_shipping_threshold) return 0;
    if (config.shipping.city_rates[customer.city] !== undefined) {
      return config.shipping.city_rates[customer.city];
    }
    return config.shipping.flat_rate;
  };

  const taxAmount = (subtotal * config.store_info.tax_percentage) / 100;
  const grandTotal = subtotal + shippingFee() + taxAmount;

  const handlePlaceOrder = async () => {
    if (!customer.name || !customer.phone || !customer.address) {
      alert('Please fill in required customer details.');
      setStep(2);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          items: cart,
          subtotal,
          shipping_fee: shippingFee(),
          tax: taxAmount,
          discount: 0,
          total: grandTotal,
          payment_method: selectedPayment,
          notes: customer.notes
        })
      });
      const data = await res.json();
      if (data.success) {
        setPlacedOrder(data.order);
        clearCart();
        setStep(6); // Step 6: Confirmation Screen
      } else {
        alert(data.error || 'Failed to place order.');
      }
    } catch (e: any) {
      alert('An error occurred while creating order.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const downloadPDFSlip = () => {
    if (!placedOrder || !config) return;
    const pdf = generateOrderSlipPDF(placedOrder, config);
    pdf.save(`AR_LUXE_Order_Slip_${placedOrder.order_id}.pdf`);
  };

  // Step 6: Confirmation Screen Render
  if (step === 6 && placedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8 text-center">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-gold uppercase tracking-widest">Order Confirmed</span>
          <h1 className="text-3xl font-extrabold text-ink">Thank You for Your Order</h1>
          <p className="text-sm text-muted-grey">Your AR LUXE footwear order has been received and is being prepared in Mianwali.</p>
        </div>

        {/* Unique Order ID Card */}
        <div className="p-6 bg-white rounded-lg border-2 border-gold shadow-md text-center space-y-3">
          <p className="text-xs font-bold text-muted-grey uppercase tracking-wider">Your Official Order ID</p>
          <p className="text-4xl font-extrabold text-maroon tracking-widest">{placedOrder.order_id}</p>
          <p className="text-xs text-ink/70">
            Payment Method: <span className="font-bold text-ink">{placedOrder.payment_method.toUpperCase()}</span> | Total: <span className="font-bold text-maroon">PKR {placedOrder.total.toLocaleString()}</span>
          </p>
        </div>

        {/* Actions: Download Slip & WhatsApp Notice */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={downloadPDFSlip}
            className="p-4 bg-maroon text-ivory font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2 hover:bg-gold hover:text-ink transition-all shadow"
          >
            <Download className="w-4 h-4" /> Download Official PDF Slip
          </button>

          <Link
            href={`/order-tracking?order_id=${placedOrder.order_id}`}
            className="p-4 bg-ink text-ivory font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2 hover:bg-gold hover:text-ink transition-all shadow"
          >
            Track Real-time Status
          </Link>
        </div>

        {/* WhatsApp Notification Alert */}
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded text-left space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
            <MessageCircle className="w-4 h-4 text-emerald-700" />
            <span>Automated WhatsApp Notification Triggered</span>
          </div>
          <p className="text-xs text-emerald-800">
            An order confirmation with Order ID <span className="font-bold">{placedOrder.order_id}</span> and your PDF slip link has been dispatched to WhatsApp number <span className="font-bold">{placedOrder.customer.phone}</span> and store owner concierge.
          </p>
        </div>
      </div>
    );
  }

  // Cart Empty Redirect Guard
  if (cart.length === 0 && step !== 6) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-ink">Your Shopping Bag is Empty</h2>
        <p className="text-xs text-muted-grey">Please add footwear items to your cart before proceeding to checkout.</p>
        <Link href="/shop" className="inline-block px-6 py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-wider rounded">
          Return to Shop
        </Link>
      </div>
    );
  }

  const fields = config.checkout_fields;
  const paymentMethods = config.payment_methods.filter(p => p.enabled);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Checkout Progress Stepper */}
      <div className="flex justify-between items-center max-w-2xl mx-auto border-b border-gold/30 pb-4">
        {[
          { num: 1, label: 'Cart Review' },
          { num: 2, label: 'Customer Info' },
          { num: 3, label: 'Shipping Rules' },
          { num: 4, label: 'Payment Method' },
          { num: 5, label: 'Final Review' }
        ].map(s => (
          <button
            key={s.num}
            onClick={() => setStep(s.num)}
            className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${
              step === s.num ? 'text-maroon border-b-2 border-maroon pb-1' : 'text-muted-grey hover:text-ink'
            }`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
              step === s.num ? 'bg-maroon text-ivory' : 'bg-gold/20 text-ink'
            }`}>
              {s.num}
            </span>
            <span className="hidden sm:inline">{s.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Main Step Container (Left 2 cols) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* STEP 1: CART REVIEW */}
          {step === 1 && (
            <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">Step 1: Review Shopping Bag Items</h2>
              <div className="space-y-4">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 bg-ivory/50 rounded border border-gold/20 items-center justify-between">
                    <div className="flex gap-4 items-center">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-16 object-cover rounded" />
                      <div>
                        <h4 className="text-sm font-bold text-ink">{item.product.name}</h4>
                        <p className="text-xs text-muted-grey">Size: {item.size} | Color: {item.color} | Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-maroon">
                      PKR {((item.product.discount_price || item.product.price) * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-8 py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded flex items-center gap-2 hover:bg-gold hover:text-ink transition-all"
                >
                  Continue to Customer Details <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: CUSTOMER DETAILS (CONFIGURABLE FIELDS) */}
          {step === 2 && (
            <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">Step 2: Customer Shipping Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {fields.name_required && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-ink">Full Name *</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Muhammad Ali"
                      value={customer.name}
                      onChange={e => setCustomer({ ...customer, name: e.target.value })}
                      className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none"
                    />
                  </div>
                )}

                {fields.phone_required && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-ink">Phone / WhatsApp Number *</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 03001234567"
                      value={customer.phone}
                      onChange={e => setCustomer({ ...customer, phone: e.target.value, whatsapp_number: e.target.value })}
                      className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none"
                    />
                  </div>
                )}

                {fields.email_enabled && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-ink">Email Address {fields.email_required ? '*' : '(Optional)'}</label>
                    <input 
                      type="email" 
                      placeholder="customer@example.com"
                      value={customer.email}
                      onChange={e => setCustomer({ ...customer, email: e.target.value })}
                      className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none"
                    />
                  </div>
                )}

                {fields.city_dropdown_enabled && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-ink">City *</label>
                    <select 
                      value={customer.city}
                      onChange={e => setCustomer({ ...customer, city: e.target.value })}
                      className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none font-medium"
                    >
                      {PAKISTAN_CITIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-ink">Complete Street Address *</label>
                  <input 
                    type="text" 
                    placeholder="House / Building No, Street Name, Area"
                    value={customer.address}
                    onChange={e => setCustomer({ ...customer, address: e.target.value })}
                    className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none"
                  />
                </div>

                {fields.address_line_2_enabled && (
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-bold text-ink">Address Line 2 (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="Landmark, Suite, Apartment"
                      value={customer.address_line_2}
                      onChange={e => setCustomer({ ...customer, address_line_2: e.target.value })}
                      className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none"
                    />
                  </div>
                )}

                {fields.notes_enabled && (
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-bold text-ink">Special Order Instructions (Optional)</label>
                    <textarea 
                      placeholder="e.g., Deliver after 3 PM or call before arrival"
                      value={customer.notes}
                      onChange={e => setCustomer({ ...customer, notes: e.target.value })}
                      rows={2}
                      className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none"
                    />
                  </div>
                )}

              </div>

              <div className="pt-4 flex justify-between">
                <button onClick={() => setStep(1)} className="px-6 py-2.5 text-xs font-bold text-muted-grey hover:text-ink">
                  Back
                </button>
                <button
                  onClick={() => {
                    if (!customer.name || !customer.phone || !customer.address) {
                      alert('Please complete all required fields (*)');
                      return;
                    }
                    setStep(3);
                  }}
                  className="px-8 py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded flex items-center gap-2 hover:bg-gold hover:text-ink transition-all"
                >
                  Continue to Shipping <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SHIPPING RULES */}
          {step === 3 && (
            <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">Step 3: Shipping Method & Calculation</h2>
              
              <div className="p-4 bg-ivory rounded border border-gold/30 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-ink">Destination City:</span>
                  <span className="text-sm font-bold text-maroon">{customer.city}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-ink">Shipping Fee:</span>
                  <span className="text-sm font-bold text-maroon">
                    {shippingFee() === 0 ? 'FREE (Threshold Reached)' : `PKR ${shippingFee()}`}
                  </span>
                </div>

                <p className="text-xs text-muted-grey border-t border-gold/20 pt-2">
                  Delivered securely via Leopard / TCS courier from AR LUXE Mianwali flagship store.
                </p>
              </div>

              <div className="pt-4 flex justify-between">
                <button onClick={() => setStep(2)} className="px-6 py-2.5 text-xs font-bold text-muted-grey hover:text-ink">
                  Back
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="px-8 py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded flex items-center gap-2 hover:bg-gold hover:text-ink transition-all"
                >
                  Continue to Payment <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: PAYMENT METHOD */}
          {step === 4 && (
            <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">Step 4: Select Payment Method</h2>
              
              <div className="space-y-4">
                {paymentMethods.map(pm => (
                  <label
                    key={pm.id}
                    className={`block p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedPayment === pm.id ? 'border-maroon bg-maroon/5 shadow-sm' : 'border-gold/30 bg-white hover:border-gold'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input 
                        type="radio" 
                        name="payment_method" 
                        value={pm.id}
                        checked={selectedPayment === pm.id}
                        onChange={() => setSelectedPayment(pm.id)}
                        className="accent-maroon w-4 h-4"
                      />
                      <div>
                        <span className="text-sm font-bold text-ink">{pm.name}</span>
                        <p className="text-xs text-muted-grey">{pm.instructions}</p>
                      </div>
                    </div>

                    {selectedPayment === pm.id && (pm.account_number || pm.iban) && (
                      <div className="mt-3 p-3 bg-white border border-gold/30 rounded text-xs space-y-1">
                        {pm.account_title && <p>Account Title: <span className="font-bold">{pm.account_title}</span></p>}
                        {pm.account_number && <p>Account / Phone: <span className="font-bold text-maroon">{pm.account_number}</span></p>}
                        {pm.iban && <p>IBAN: <span className="font-bold">{pm.iban}</span></p>}
                      </div>
                    )}
                  </label>
                ))}
              </div>

              <div className="pt-4 flex justify-between">
                <button onClick={() => setStep(3)} className="px-6 py-2.5 text-xs font-bold text-muted-grey hover:text-ink">
                  Back
                </button>
                <button
                  onClick={() => setStep(5)}
                  className="px-8 py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded flex items-center gap-2 hover:bg-gold hover:text-ink transition-all"
                >
                  Review Order Summary <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: FINAL REVIEW & PLACE ORDER */}
          {step === 5 && (
            <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">Step 5: Final Review & Confirmation</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 bg-ivory rounded border border-gold/20">
                <div>
                  <p className="text-xs font-bold text-gold uppercase">Customer Info</p>
                  <p className="text-sm font-bold text-ink">{customer.name}</p>
                  <p className="text-xs text-muted-grey">{customer.phone}</p>
                  <p className="text-xs text-muted-grey">{customer.address}, {customer.city}</p>
                </div>

                <div>
                  <p className="text-xs font-bold text-gold uppercase">Payment Method</p>
                  <p className="text-sm font-bold text-maroon">{selectedPayment.toUpperCase()}</p>
                  <p className="text-xs text-muted-grey">Instant WhatsApp slip & confirmation notification</p>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                className="w-full py-4 bg-maroon text-ivory font-extrabold text-sm uppercase tracking-widest rounded shadow-xl hover:bg-gold hover:text-ink transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Generating Order ID & PDF Slip...' : 'Confirm & Place Order Now'}
              </button>
            </div>
          )}

        </div>

        {/* Order Summary Sidebar (Right 1 col) */}
        <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6 h-fit">
          <h3 className="text-lg font-bold text-ink border-b border-gold/20 pb-3">Order Total Summary</h3>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-grey">Subtotal ({cart.reduce((a, b) => a + b.quantity, 0)} items)</span>
              <span className="font-bold text-ink">PKR {subtotal.toLocaleString()}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-grey">Shipping Fee</span>
              <span className="font-bold text-ink">
                {shippingFee() === 0 ? 'FREE' : `PKR ${shippingFee()}`}
              </span>
            </div>

            {taxAmount > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-grey">Tax ({config.store_info.tax_percentage}%)</span>
                <span className="font-bold text-ink">PKR {taxAmount.toLocaleString()}</span>
              </div>
            )}

            <div className="border-t border-gold/30 pt-3 flex justify-between text-base font-extrabold">
              <span>Grand Total</span>
              <span className="text-maroon">PKR {grandTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
