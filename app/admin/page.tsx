'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ShoppingBag, 
  Package, 
  Sliders, 
  CreditCard, 
  Printer, 
  MessageSquare, 
  Store, 
  History, 
  LogOut, 
  Check, 
  Plus, 
  Trash2, 
  Edit3, 
  RefreshCw, 
  Download, 
  Eye, 
  Share2,
  BarChart3
} from 'lucide-react';
import { Order, Product, StoreConfig, NotificationLog, OrderStatus } from '@/lib/types';
import { generateOrderSlipPDF } from '@/lib/pdfGenerator';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products' | 'checkout' | 'payments' | 'slip' | 'notifications' | 'store' | 'logs'>('overview');
  
  // Data States
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [config, setConfig] = useState<StoreConfig | null>(null);
  const [logs, setLogs] = useState<NotificationLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Selected Order Modal
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // New Product Modal State
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('arluxe_admin_token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resConfig, resOrders, resProducts] = await Promise.all([
        fetch('/api/config?include_logs=true').then(r => r.json()),
        fetch('/api/orders').then(r => r.json()),
        fetch('/api/products').then(r => r.json())
      ]);

      if (resConfig.success) {
        setConfig(resConfig.config);
        setLogs(resConfig.logs || []);
      }
      if (resOrders.success) setOrders(resOrders.orders);
      if (resProducts.success) setProducts(resProducts.products);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveConfig = async (newConfig: StoreConfig) => {
    setSaving(true);
    try {
      const res = await fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newConfig)
      });
      const data = await res.json();
      if (data.success) {
        setConfig(data.config);
        alert('Store Configuration Saved Successfully!');
      }
    } catch (e) {
      alert('Failed to save store config.');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.map(o => o.id === orderId || o.order_id === orderId ? { ...o, status: newStatus } : o));
        if (selectedOrder) setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (e) {
      alert('Failed to update order status');
    }
  };

  const handleSaveProduct = async () => {
    if (!editingProduct || !editingProduct.name || !editingProduct.sku || !editingProduct.price) {
      alert('Please enter Name, SKU, and Price.');
      return;
    }
    const fullProduct: Product = {
      id: editingProduct.id || `prod_${Date.now()}`,
      name: editingProduct.name,
      sku: editingProduct.sku,
      category: editingProduct.category || 'Oxfords',
      sizes: editingProduct.sizes || [40, 41, 42, 43, 44],
      colors: editingProduct.colors || ['Black'],
      price: Number(editingProduct.price),
      discount_price: editingProduct.discount_price ? Number(editingProduct.discount_price) : undefined,
      stock_qty: Number(editingProduct.stock_qty || 10),
      images: editingProduct.images && editingProduct.images.length > 0 ? editingProduct.images : ['https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80'],
      description: editingProduct.description || 'Handcrafted luxury leather footwear.',
      is_active: editingProduct.is_active !== undefined ? editingProduct.is_active : true,
      featured: editingProduct.featured || false
    };

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fullProduct)
      });
      const data = await res.json();
      if (data.success) {
        setEditingProduct(null);
        fetchData();
      }
    } catch (e) {
      alert('Failed to save product');
    }
  };

  const handleResendWhatsApp = async (orderId: string) => {
    try {
      const res = await fetch('/api/notifications/whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: orderId, recipient_type: 'both' })
      });
      const data = await res.json();
      if (data.success) {
        alert('WhatsApp Notification Resent to Customer & Store Owner!');
        fetchData();
      }
    } catch (e) {
      alert('Failed to resend notification');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('arluxe_admin_token');
    localStorage.removeItem('arluxe_admin_user');
    router.push('/admin/login');
  };

  if (loading || !config) {
    return (
      <div className="max-w-7xl mx-auto py-24 text-center text-sm font-bold text-ink">
        Loading AR LUXE Owner Control Center...
      </div>
    );
  }

  // Analytics Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'Pending').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-ink text-ivory p-6 rounded-lg border-b-2 border-gold shadow-md">
        <div>
          <span className="text-xs font-bold text-gold uppercase tracking-widest">AR LUXE Store Owner Suite</span>
          <h1 className="text-2xl font-extrabold">Mianwali Control Center</h1>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={fetchData} 
            className="p-2 text-ivory/70 hover:text-gold transition-colors"
            title="Refresh Data"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-maroon text-ivory text-xs font-bold uppercase tracking-wider rounded hover:bg-gold hover:text-ink transition-all flex items-center gap-1.5"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 border-b border-gold/30 pb-2">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
          { id: 'products', label: `Products (${products.length})`, icon: Package },
          { id: 'checkout', label: 'Checkout Builder', icon: Sliders },
          { id: 'payments', label: 'Payments', icon: CreditCard },
          { id: 'slip', label: 'Slip Designer', icon: Printer },
          { id: 'notifications', label: 'WhatsApp & Messaging', icon: MessageSquare },
          { id: 'store', label: 'Store & Social Info', icon: Store },
          { id: 'logs', label: 'Message Logs', icon: History }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-t text-xs font-bold tracking-wider uppercase shrink-0 flex items-center gap-2 transition-all ${
                isActive ? 'bg-maroon text-ivory border-b-2 border-gold shadow' : 'bg-white text-ink/70 hover:bg-ivory hover:text-ink'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-gold' : 'text-muted-grey'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW ANALYTICS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-lg border border-gold/30 shadow-sm space-y-2">
              <span className="text-xs font-bold text-gold uppercase tracking-wider">Total Sales Revenue</span>
              <p className="text-3xl font-extrabold text-maroon">PKR {totalRevenue.toLocaleString()}</p>
              <p className="text-xs text-muted-grey">{orders.length} total orders processed</p>
            </div>

            <div className="p-6 bg-white rounded-lg border border-gold/30 shadow-sm space-y-2">
              <span className="text-xs font-bold text-gold uppercase tracking-wider">Pending Orders</span>
              <p className="text-3xl font-extrabold text-amber-700">{pendingOrders}</p>
              <p className="text-xs text-muted-grey">Requires fulfillment dispatch</p>
            </div>

            <div className="p-6 bg-white rounded-lg border border-gold/30 shadow-sm space-y-2">
              <span className="text-xs font-bold text-gold uppercase tracking-wider">Active Catalog Products</span>
              <p className="text-3xl font-extrabold text-ink">{products.filter(p => p.is_active).length}</p>
              <p className="text-xs text-muted-grey">Available on storefront</p>
            </div>
          </div>

          {/* Quick Recent Orders */}
          <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-ink border-b border-gold/20 pb-3">Recent Orders Overview</h3>
            <div className="space-y-3">
              {orders.slice(0, 5).map(o => (
                <div key={o.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 bg-ivory/50 rounded border border-gold/20 gap-2">
                  <div>
                    <span className="font-mono font-bold text-maroon text-sm">{o.order_id}</span>
                    <p className="text-xs text-ink">{o.customer.name} ({o.customer.city}) — {o.items.length} items</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-maroon">PKR {o.total.toLocaleString()}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gold text-ink">{o.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-gold/20 pb-4">
            <h2 className="text-xl font-bold text-ink">Order Management & Fulfillment</h2>
            <span className="text-xs text-muted-grey">{orders.length} total orders</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-ink text-ivory uppercase font-bold text-[11px] tracking-wider">
                <tr>
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">City</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Payment</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/20">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-ivory/50">
                    <td className="p-3 font-mono font-bold text-maroon">{order.order_id}</td>
                    <td className="p-3 text-muted-grey">{new Date(order.created_at).toLocaleDateString()}</td>
                    <td className="p-3 font-bold text-ink">{order.customer.name}<br /><span className="text-[10px] font-normal text-muted-grey">{order.customer.phone}</span></td>
                    <td className="p-3">{order.customer.city}</td>
                    <td className="p-3 font-bold text-maroon">PKR {order.total.toLocaleString()}</td>
                    <td className="p-3 font-bold uppercase text-[10px]">{order.payment_method}</td>
                    <td className="p-3">
                      <select 
                        value={order.status}
                        onChange={e => handleUpdateOrderStatus(order.id, e.target.value as OrderStatus)}
                        className="bg-ivory text-ink text-xs p-1 rounded border border-gold/30 font-bold"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button 
                        onClick={() => setSelectedOrder(order)}
                        className="px-2.5 py-1 bg-ink text-ivory text-[10px] font-bold rounded hover:bg-gold hover:text-ink transition-colors"
                      >
                        Detail
                      </button>
                      <button 
                        onClick={() => handleResendWhatsApp(order.order_id)}
                        className="px-2 py-1 bg-emerald-700 text-white text-[10px] font-bold rounded hover:bg-emerald-800 transition-colors"
                        title="Resend WhatsApp Alert"
                      >
                        WhatsApp
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: PRODUCTS MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-gold/20 pb-4">
            <h2 className="text-xl font-bold text-ink">Catalog Products Management</h2>
            <button
              onClick={() => setEditingProduct({ name: '', sku: '', price: 15000, stock_qty: 10, category: 'Oxfords', sizes: [40, 41, 42, 43, 44], colors: ['Black'], is_active: true })}
              className="px-4 py-2 bg-maroon text-ivory text-xs font-bold uppercase tracking-wider rounded flex items-center gap-1 hover:bg-gold hover:text-ink transition-colors"
            >
              <Plus className="w-4 h-4" /> Add New Footwear
            </button>
          </div>

          {/* Edit / Add Product Form Modal */}
          {editingProduct && (
            <div className="p-6 bg-ivory rounded border-2 border-gold space-y-4">
              <h3 className="text-sm font-bold uppercase text-maroon tracking-wider">
                {editingProduct.id ? 'Edit Footwear Details' : 'Create New Footwear Item'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input 
                  type="text" 
                  placeholder="Product Name" 
                  value={editingProduct.name || ''} 
                  onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="p-2.5 bg-white text-ink text-sm rounded border border-gold/30"
                />
                <input 
                  type="text" 
                  placeholder="SKU (e.g. ARLX-OXF-99)" 
                  value={editingProduct.sku || ''} 
                  onChange={e => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                  className="p-2.5 bg-white text-ink text-sm rounded border border-gold/30"
                />
                <select 
                  value={editingProduct.category || 'Oxfords'}
                  onChange={e => setEditingProduct({ ...editingProduct, category: e.target.value as any })}
                  className="p-2.5 bg-white text-ink text-sm rounded border border-gold/30"
                >
                  <option value="Mianwali Heritage">Mianwali Heritage</option>
                  <option value="Peshawari Chappals">Peshawari Chappals</option>
                  <option value="Oxfords">Oxfords</option>
                  <option value="Loafers">Loafers</option>
                  <option value="Luxury Slides">Luxury Slides</option>
                </select>
                <input 
                  type="number" 
                  placeholder="Price (PKR)" 
                  value={editingProduct.price || ''} 
                  onChange={e => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                  className="p-2.5 bg-white text-ink text-sm rounded border border-gold/30"
                />
                <input 
                  type="number" 
                  placeholder="Discount Price (Optional)" 
                  value={editingProduct.discount_price || ''} 
                  onChange={e => setEditingProduct({ ...editingProduct, discount_price: e.target.value ? Number(e.target.value) : undefined })}
                  className="p-2.5 bg-white text-ink text-sm rounded border border-gold/30"
                />
                <input 
                  type="number" 
                  placeholder="Stock Quantity" 
                  value={editingProduct.stock_qty || ''} 
                  onChange={e => setEditingProduct({ ...editingProduct, stock_qty: Number(e.target.value) })}
                  className="p-2.5 bg-white text-ink text-sm rounded border border-gold/30"
                />
              </div>

              <textarea 
                placeholder="Product Description" 
                value={editingProduct.description || ''} 
                onChange={e => setEditingProduct({ ...editingProduct, description: e.target.value })}
                rows={2}
                className="w-full p-2.5 bg-white text-ink text-sm rounded border border-gold/30"
              />

              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => setEditingProduct(null)} className="px-4 py-2 text-xs font-bold text-muted-grey">Cancel</button>
                <button onClick={handleSaveProduct} className="px-6 py-2 bg-maroon text-ivory text-xs font-bold uppercase rounded">Save Footwear</button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(p => (
              <div key={p.id} className="bg-ivory/40 p-4 rounded border border-gold/20 flex flex-col justify-between space-y-3">
                <div className="flex gap-3">
                  <img src={p.images[0]} alt={p.name} className="w-16 h-16 object-cover rounded" />
                  <div>
                    <span className="text-[10px] font-bold text-gold uppercase">{p.category}</span>
                    <h4 className="text-sm font-bold text-ink">{p.name}</h4>
                    <p className="text-xs text-maroon font-extrabold">PKR {(p.discount_price || p.price).toLocaleString()}</p>
                    <p className="text-[11px] text-muted-grey">Stock: {p.stock_qty}</p>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-gold/20">
                  <button 
                    onClick={() => setEditingProduct(p)} 
                    className="px-3 py-1 bg-ink text-ivory text-[10px] font-bold rounded"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: CHECKOUT BUILDER */}
      {activeTab === 'checkout' && (
        <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">Checkout Builder & Dynamic Rules</h2>

          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase text-gold tracking-wider">Togglable Customer Form Fields</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-ivory p-4 rounded border border-gold/20">
              {Object.entries(config.checkout_fields).map(([key, val]) => (
                <label key={key} className="flex items-center justify-between p-3 bg-white rounded border border-gold/20">
                  <span className="text-xs font-bold text-ink capitalize">{key.replace(/_/g, ' ')}</span>
                  <input 
                    type="checkbox" 
                    checked={val} 
                    onChange={e => {
                      const updated = {
                        ...config,
                        checkout_fields: { ...config.checkout_fields, [key]: e.target.checked }
                      };
                      handleSaveConfig(updated);
                    }}
                    className="accent-maroon w-4 h-4"
                  />
                </label>
              ))}
            </div>

            <h3 className="text-sm font-bold uppercase text-gold tracking-wider pt-4">Shipping Rules Configuration</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-ivory p-4 rounded border border-gold/20">
              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Flat Shipping Rate (PKR)</label>
                <input 
                  type="number" 
                  value={config.shipping.flat_rate}
                  onChange={e => {
                    const updated = {
                      ...config,
                      shipping: { ...config.shipping, flat_rate: Number(e.target.value) }
                    };
                    setConfig(updated);
                  }}
                  className="w-full p-2.5 bg-white text-ink text-sm rounded border border-gold/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Free Shipping Threshold (PKR)</label>
                <input 
                  type="number" 
                  value={config.shipping.free_shipping_threshold}
                  onChange={e => {
                    const updated = {
                      ...config,
                      shipping: { ...config.shipping, free_shipping_threshold: Number(e.target.value) }
                    };
                    setConfig(updated);
                  }}
                  className="w-full p-2.5 bg-white text-ink text-sm rounded border border-gold/30"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button 
                onClick={() => handleSaveConfig(config)} 
                disabled={saving}
                className="px-6 py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded shadow"
              >
                {saving ? 'Saving...' : 'Save Checkout Rules'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: PAYMENTS SETTINGS */}
      {activeTab === 'payments' && (
        <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">Payment Methods Configuration</h2>

          <div className="space-y-6">
            {config.payment_methods.map((pm, idx) => (
              <div key={pm.id} className="p-5 bg-ivory rounded border border-gold/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-maroon uppercase">{pm.name}</span>
                  <label className="flex items-center gap-2 text-xs font-bold text-ink">
                    <span>Enabled</span>
                    <input 
                      type="checkbox" 
                      checked={pm.enabled} 
                      onChange={e => {
                        const copy = [...config.payment_methods];
                        copy[idx].enabled = e.target.checked;
                        setConfig({ ...config, payment_methods: copy });
                      }}
                      className="accent-maroon w-4 h-4"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input 
                    type="text" 
                    placeholder="Instructions"
                    value={pm.instructions}
                    onChange={e => {
                      const copy = [...config.payment_methods];
                      copy[idx].instructions = e.target.value;
                      setConfig({ ...config, payment_methods: copy });
                    }}
                    className="p-2.5 bg-white text-ink text-xs rounded border border-gold/30"
                  />
                  <input 
                    type="text" 
                    placeholder="Account Number / Phone"
                    value={pm.account_number || ''}
                    onChange={e => {
                      const copy = [...config.payment_methods];
                      copy[idx].account_number = e.target.value;
                      setConfig({ ...config, payment_methods: copy });
                    }}
                    className="p-2.5 bg-white text-ink text-xs rounded border border-gold/30"
                  />
                </div>
              </div>
            ))}

            <div className="flex justify-end">
              <button 
                onClick={() => handleSaveConfig(config)} 
                disabled={saving}
                className="px-6 py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded shadow"
              >
                {saving ? 'Saving...' : 'Save Payment Settings'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: SLIP DESIGNER */}
      {activeTab === 'slip' && (
        <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">PDF Order Slip Designer</h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Brand Header Title</label>
                <input 
                  type="text" 
                  value={config.slip_designer.brand_header_text}
                  onChange={e => setConfig({ ...config, slip_designer: { ...config.slip_designer, brand_header_text: e.target.value } })}
                  className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Footer Thank You Message</label>
                <input 
                  type="text" 
                  value={config.slip_designer.footer_thank_you_note}
                  onChange={e => setConfig({ ...config, slip_designer: { ...config.slip_designer, footer_thank_you_note: e.target.value } })}
                  className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button 
                onClick={() => handleSaveConfig(config)} 
                disabled={saving}
                className="px-6 py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded shadow"
              >
                {saving ? 'Saving...' : 'Save Slip Design'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: NOTIFICATION SETTINGS */}
      {activeTab === 'notifications' && (
        <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">WhatsApp Notification Templates</h2>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gold uppercase tracking-wider">Customer Confirmation WhatsApp Template</label>
              <textarea 
                value={config.notifications.customer_message_template}
                onChange={e => setConfig({ ...config, notifications: { ...config.notifications, customer_message_template: e.target.value } })}
                rows={5}
                className="w-full p-3 bg-ivory text-ink text-xs font-mono rounded border border-gold/30"
              />
              <p className="text-[11px] text-muted-grey">Available Placeholders: &#123;&#123;order_id&#125;&#125;, &#123;&#123;customer_name&#125;&#125;, &#123;&#123;phone&#125;&#125;, &#123;&#123;total&#125;&#125;, &#123;&#123;payment_method&#125;&#125;, &#123;&#123;slip_url&#125;&#125;</p>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gold uppercase tracking-wider">Store Owner Alert WhatsApp Template</label>
              <textarea 
                value={config.notifications.owner_message_template}
                onChange={e => setConfig({ ...config, notifications: { ...config.notifications, owner_message_template: e.target.value } })}
                rows={5}
                className="w-full p-3 bg-ivory text-ink text-xs font-mono rounded border border-gold/30"
              />
            </div>

            <div className="flex justify-end">
              <button 
                onClick={() => handleSaveConfig(config)} 
                disabled={saving}
                className="px-6 py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded shadow"
              >
                {saving ? 'Saving...' : 'Save Notification Templates'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: STORE & SOCIAL INFO */}
      {activeTab === 'store' && (
        <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">Store Info & Social Profiles</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-ink">Brand Name</label>
              <input 
                type="text" 
                value={config.store_info.brand_name}
                onChange={e => setConfig({ ...config, store_info: { ...config.store_info, brand_name: e.target.value } })}
                className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-ink">Flagship Address (Mianwali)</label>
              <input 
                type="text" 
                value={config.store_info.address}
                onChange={e => setConfig({ ...config, store_info: { ...config.store_info, address: e.target.value } })}
                className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-ink">Facebook Page URL</label>
              <input 
                type="text" 
                value={config.social_links.facebook_url}
                onChange={e => setConfig({ ...config, social_links: { ...config.social_links, facebook_url: e.target.value } })}
                className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-ink">TikTok Handle</label>
              <input 
                type="text" 
                value={config.social_links.tiktok_handle}
                onChange={e => setConfig({ ...config, social_links: { ...config.social_links, tiktok_handle: e.target.value } })}
                className="w-full p-2.5 bg-ivory text-ink text-sm rounded border border-gold/30"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button 
              onClick={() => handleSaveConfig(config)} 
              disabled={saving}
              className="px-6 py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded shadow"
            >
              {saving ? 'Saving...' : 'Save Store Details'}
            </button>
          </div>
        </div>
      )}

      {/* TAB 9: MESSAGE LOGS */}
      {activeTab === 'logs' && (
        <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-ink border-b border-gold/20 pb-3">Notification Dispatch Audit Logs</h2>
          <div className="space-y-3">
            {logs.map(log => (
              <div key={log.id} className="p-4 bg-ivory rounded border border-gold/20 space-y-1 text-xs font-mono">
                <div className="flex justify-between items-center text-maroon font-bold">
                  <span>[{log.recipient.toUpperCase()}] {log.order_id}</span>
                  <span>{new Date(log.sent_at).toLocaleString()}</span>
                </div>
                <p className="text-ink whitespace-pre-wrap">{log.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ORDER DETAIL MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-ink/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border-2 border-gold max-w-2xl w-full p-6 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-gold/30 pb-4">
              <div>
                <span className="text-xs font-bold text-gold uppercase">Order Detail Modal</span>
                <h3 className="text-xl font-extrabold text-maroon font-mono">{selectedOrder.order_id}</h3>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-ink font-bold text-lg">✕</button>
            </div>

            <div className="space-y-2 text-xs">
              <p>Customer: <span className="font-bold">{selectedOrder.customer.name}</span></p>
              <p>Phone: <span className="font-bold">{selectedOrder.customer.phone}</span></p>
              <p>Address: <span className="font-bold">{selectedOrder.customer.address}, {selectedOrder.customer.city}</span></p>
              <p>Total: <span className="font-bold text-maroon">PKR {selectedOrder.total.toLocaleString()}</span></p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-gold">Purchased Items</h4>
              {selectedOrder.items.map((i, idx) => (
                <div key={idx} className="flex justify-between text-xs p-2 bg-ivory rounded">
                  <span>{i.product.name} (Size {i.size}, {i.color}) x{i.quantity}</span>
                  <span className="font-bold">PKR {((i.product.discount_price || i.product.price) * i.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gold/20">
              <button 
                onClick={() => {
                  const pdf = generateOrderSlipPDF(selectedOrder, config);
                  pdf.save(`AR_LUXE_Order_Slip_${selectedOrder.order_id}.pdf`);
                }}
                className="px-4 py-2 bg-gold text-ink font-bold text-xs uppercase rounded"
              >
                Download PDF Slip
              </button>
              <button onClick={() => setSelectedOrder(null)} className="px-4 py-2 bg-ink text-ivory font-bold text-xs uppercase rounded">Close</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
