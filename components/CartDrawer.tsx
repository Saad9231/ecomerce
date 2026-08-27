'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Truck } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, subtotal, totalItems } = useCart();
  const freeThreshold = 15000;
  const progressPercentage = Math.min(100, (subtotal / freeThreshold) * 100);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity" 
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-ivory text-ink shadow-2xl flex flex-col border-l border-gold/40">
          
          {/* Header */}
          <div className="p-6 bg-ink text-ivory flex items-center justify-between border-b border-gold/30">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-gold" />
              <h2 className="text-lg font-bold tracking-wide">Your Shopping Bag ({totalItems})</h2>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-1 text-ivory/70 hover:text-gold transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-maroon/10 p-4 border-b border-gold/20">
            <div className="flex items-center gap-2 text-xs font-semibold text-maroon mb-1.5">
              <Truck className="w-4 h-4 text-gold shrink-0" />
              {subtotal >= freeThreshold ? (
                <span className="text-emerald-800 font-bold">🎉 You have unlocked Free Nationwide Shipping!</span>
              ) : (
                <span>Add PKR {(freeThreshold - subtotal).toLocaleString()} more for FREE shipping</span>
              )}
            </div>
            <div className="w-full bg-gold/20 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gold h-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <ShoppingBag className="w-16 h-16 mx-auto text-gold/40" />
                <p className="text-lg font-bold text-ink">Your bag is empty</p>
                <p className="text-xs text-muted-grey">Explore our handcrafted Mianwali leather footwear catalog.</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="inline-block mt-4 px-6 py-2.5 bg-maroon text-ivory text-xs font-bold uppercase tracking-wider rounded hover:bg-ink transition-colors"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 bg-white rounded-lg border border-gold/20 shadow-sm relative">
                  <div className="w-20 h-20 bg-ivory rounded overflow-hidden relative shrink-0">
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-bold text-ink line-clamp-1">{item.product.name}</h4>
                      <button 
                        onClick={() => removeFromCart(idx)}
                        className="text-muted-grey hover:text-maroon transition-colors p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-muted-grey font-medium">
                      Size: <span className="text-ink font-bold">{item.size}</span> | Color: <span className="text-ink font-bold">{item.color}</span>
                    </p>

                    <div className="flex justify-between items-center pt-2">
                      <div className="flex items-center border border-gold/40 rounded bg-ivory">
                        <button 
                          onClick={() => updateQuantity(idx, -1)}
                          className="px-2 py-0.5 text-xs text-ink hover:bg-gold/20"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(idx, 1)}
                          className="px-2 py-0.5 text-xs text-ink hover:bg-gold/20"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="text-sm font-bold text-maroon">
                        PKR {((item.product.discount_price || item.product.price) * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-6 bg-ink text-ivory border-t border-gold/30 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-ivory/70">Subtotal</span>
                <span className="font-bold text-gold text-lg">PKR {subtotal.toLocaleString()}</span>
              </div>

              <p className="text-[11px] text-ivory/60">
                Shipping & taxes calculated dynamically at checkout.
              </p>

              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full py-3.5 bg-gold text-ink font-bold text-sm uppercase tracking-widest rounded flex items-center justify-center gap-2 hover:bg-maroon hover:text-ivory transition-all shadow-lg"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
