'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Order, StoreConfig } from '@/lib/types';
import { generateOrderSlipPDF } from '@/lib/pdfGenerator';
import { Search, Download, PackageCheck, Clock, Truck, CheckCircle2 } from 'lucide-react';

function OrderTrackingContent() {
  const searchParams = useSearchParams();
  const initialOrderId = searchParams.get('order_id') || '';

  const [query, setQuery] = useState(initialOrderId);
  const [order, setOrder] = useState<Order | null>(null);
  const [config, setConfig] = useState<StoreConfig | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then(data => {
        if (data.success) setConfig(data.config);
      });
  }, []);

  const handleSearch = async (orderIdToSearch?: string) => {
    const searchTarget = orderIdToSearch || query;
    if (!searchTarget.trim()) return;

    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(searchTarget.trim())}`);
      const data = await res.json();
      if (data.success) {
        setOrder(data.order);
      } else {
        setOrder(null);
        setError('Order not found. Please verify your Order ID (e.g. ARLX-2607-0001).');
      }
    } catch (e) {
      setError('An error occurred while fetching order details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrderId) {
      handleSearch(initialOrderId);
    }
  }, [initialOrderId]);

  const handleDownloadPDF = () => {
    if (!order || !config) return;
    const pdf = generateOrderSlipPDF(order, config);
    pdf.save(`AR_LUXE_Order_Slip_${order.order_id}.pdf`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      
      {/* Title */}
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="text-xs font-bold text-gold uppercase tracking-widest">AR LUXE Order Concierge</span>
        <h1 className="text-3xl font-extrabold text-ink">Track Order & PDF Invoice Slip</h1>
        <p className="text-xs text-muted-grey">
          Enter your Order ID (e.g. ARLX-2607-0001) to check real-time status and download your official invoice slip.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="bg-white p-4 rounded-lg border border-gold/30 shadow-sm flex gap-3 max-w-xl mx-auto">
        <input 
          type="text" 
          placeholder="Enter Order ID (e.g., ARLX-2607-0001)"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          className="flex-1 px-4 py-3 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none font-mono"
        />
        <button
          onClick={() => handleSearch()}
          disabled={loading}
          className="px-6 py-3 bg-maroon text-ivory text-xs font-bold uppercase tracking-wider rounded hover:bg-gold hover:text-ink transition-all flex items-center gap-2"
        >
          <Search className="w-4 h-4" /> {loading ? 'Searching...' : 'Track'}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-amber-50 border border-amber-300 text-amber-900 rounded text-center text-xs font-bold">
          {error}
        </div>
      )}

      {/* Order Status Display */}
      {order && (
        <div className="bg-white p-8 rounded-lg border border-gold/30 shadow-md space-y-8">
          
          {/* Header Card */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gold/20 pb-6">
            <div>
              <span className="text-xs font-bold text-gold uppercase tracking-wider">Official Order ID</span>
              <h2 className="text-2xl font-extrabold text-maroon tracking-wider font-mono">{order.order_id}</h2>
              <p className="text-xs text-muted-grey">Placed on: {new Date(order.created_at).toLocaleString()}</p>
            </div>

            <button
              onClick={handleDownloadPDF}
              className="px-6 py-3 bg-gold text-ink font-bold text-xs uppercase tracking-widest rounded hover:bg-maroon hover:text-ivory transition-all flex items-center gap-2 shadow"
            >
              <Download className="w-4 h-4" /> Download PDF Slip
            </button>
          </div>

          {/* Status Timeline */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase text-ink tracking-wider">Fulfillment Status</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                { status: 'Pending', label: 'Order Received', icon: Clock },
                { status: 'Processing', label: 'In Production Mianwali', icon: PackageCheck },
                { status: 'Shipped', label: 'Out for Delivery', icon: Truck },
                { status: 'Delivered', label: 'Delivered', icon: CheckCircle2 }
              ].map((s) => {
                const Icon = s.icon;
                const isCurrent = order.status.toLowerCase() === s.status.toLowerCase();
                return (
                  <div 
                    key={s.status} 
                    className={`p-4 rounded border flex flex-col items-center space-y-2 transition-all ${
                      isCurrent ? 'bg-maroon text-ivory border-maroon shadow-md' : 'bg-ivory/50 text-ink/60 border-gold/20'
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${isCurrent ? 'text-gold' : 'text-muted-grey'}`} />
                    <span className="text-xs font-bold">{s.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Items Summary Table */}
          <div className="space-y-4 pt-4 border-t border-gold/20">
            <h3 className="text-xs font-bold uppercase text-ink tracking-wider">Order Items</h3>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-ivory/40 rounded border border-gold/10">
                  <div>
                    <p className="text-sm font-bold text-ink">{item.product.name}</p>
                    <p className="text-xs text-muted-grey">Size: {item.size} | Color: {item.color} | Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-bold text-maroon">
                    PKR {((item.product.discount_price || item.product.price) * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Totals */}
          <div className="bg-ivory p-4 rounded border border-gold/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-medium">
            <div>
              <p>Customer: <span className="font-bold text-ink">{order.customer.name}</span></p>
              <p>Phone: <span className="font-bold text-ink">{order.customer.phone}</span></p>
              <p>Address: <span className="font-bold text-ink">{order.customer.address}, {order.customer.city}</span></p>
            </div>
            <div className="text-right space-y-1">
              <p>Payment Method: <span className="font-bold text-maroon">{order.payment_method.toUpperCase()}</span></p>
              <p className="text-base font-extrabold text-maroon">Grand Total: PKR {order.total.toLocaleString()}</p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto py-20 text-center text-sm font-bold text-ink">Loading Order Tracking...</div>}>
      <OrderTrackingContent />
    </Suspense>
  );
}
