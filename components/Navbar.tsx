'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, Menu, X, Shield, Phone } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { StoreConfig } from '@/lib/types';

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [config, setConfig] = useState<StoreConfig | null>(null);

  useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then(data => {
        if (data.success) setConfig(data.config);
      })
      .catch(() => {});
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-ink text-ivory border-b border-gold/30 shadow-md">
      {/* Top Banner */}
      <div className="bg-maroon text-ivory text-xs py-1.5 px-4 text-center tracking-wider font-medium flex justify-between items-center max-w-7xl mx-auto">
        <span className="hidden sm:inline">Complimentary Express Delivery Across Pakistan on Orders Above PKR 15,000</span>
        <span className="sm:hidden mx-auto">AR LUXE — Mianwali Luxury Footwear</span>
        <div className="hidden sm:flex items-center gap-4 text-gold">
          <Link href="/order-tracking" className="hover:text-ivory transition-colors">Track Order</Link>
          <span>|</span>
          <Link href="/admin" className="hover:text-ivory transition-colors flex items-center gap-1">
            <Shield className="w-3 h-3" /> Admin
          </Link>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Mobile menu trigger */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-ivory hover:text-gold transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo */}
        <Link href="/" className="flex flex-col items-center group">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-widest text-ivory group-hover:text-gold transition-colors">
            AR <span className="text-gold">LUXE</span>
          </span>
          <span className="text-[10px] tracking-[0.25em] text-gold uppercase font-light -mt-1">
            Mianwali • Pakistan
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center space-x-8 font-semibold text-sm tracking-wide">
          <Link href="/" className="hover:text-gold transition-colors py-2 border-b-2 border-transparent hover:border-gold">
            Home
          </Link>
          <Link href="/shop" className="hover:text-gold transition-colors py-2 border-b-2 border-transparent hover:border-gold">
            Shop Collection
          </Link>
          <Link href="/shop?category=Mianwali+Heritage" className="hover:text-gold transition-colors py-2 border-b-2 border-transparent hover:border-gold">
            Heritage Chappals
          </Link>
          <Link href="/shop?category=Oxfords" className="hover:text-gold transition-colors py-2 border-b-2 border-transparent hover:border-gold">
            Formal Oxfords
          </Link>
          <Link href="/order-tracking" className="hover:text-gold transition-colors py-2 border-b-2 border-transparent hover:border-gold">
            Order Tracking
          </Link>
        </nav>

        {/* Action Icons */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          <Link href="/shop" className="p-2 text-ivory hover:text-gold transition-colors" title="Search Catalog">
            <Search className="w-5 h-5" />
          </Link>

          <button 
            onClick={() => setIsCartOpen(true)} 
            className="p-2 text-ivory hover:text-gold transition-colors relative flex items-center gap-2"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-ink font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-ink shadow">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-ink/95 border-t border-gold/20 px-6 py-6 space-y-4 text-ivory font-medium">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-gold">
            Home
          </Link>
          <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-gold">
            Shop All Footwear
          </Link>
          <Link href="/shop?category=Mianwali+Heritage" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-gold">
            Mianwali Heritage Chappals
          </Link>
          <Link href="/shop?category=Oxfords" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-gold">
            Italian Leather Oxfords
          </Link>
          <Link href="/order-tracking" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-gold">
            Track Order Status
          </Link>
          <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-gold font-bold">
            Admin / Owner Login
          </Link>
        </div>
      )}
    </header>
  );
}
