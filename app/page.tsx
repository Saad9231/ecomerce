'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Truck, Sparkles, Award, Star, Clock } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('/api/products?featured=true')
      .then(res => res.json())
      .then(data => {
        if (data.success) setProducts(data.products);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Banner Section */}
      <section className="relative bg-ink text-ivory overflow-hidden border-b border-gold/40">
        <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1800&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/20 border border-gold/40 rounded text-gold text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> Flagship Mianwali Leather Atelier
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Sophisticated Style. <br />
              <span className="text-gold">Timeless Heritage.</span>
            </h1>

            <p className="text-ivory/80 text-base sm:text-lg max-w-xl font-light leading-relaxed">
              Discover AR LUXE — Mianwali&apos;s premier footwear house. Handcrafted Peshawari chappals and wholecut Italian calfskin Oxfords designed for modern elegance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                href="/shop"
                className="px-8 py-4 bg-maroon text-ivory font-bold text-sm uppercase tracking-widest rounded shadow-xl hover:bg-gold hover:text-ink transition-all text-center flex items-center justify-center gap-2"
              >
                Shop Footwear Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                href="/shop?category=Mianwali+Heritage"
                className="px-8 py-4 bg-transparent border border-gold text-gold font-bold text-sm uppercase tracking-widest rounded hover:bg-gold/10 transition-all text-center"
              >
                Explore Heritage Edition
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full h-[450px] rounded-lg overflow-hidden border-2 border-gold/40 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80" 
                alt="AR LUXE Peshawari Chappal" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-ink/90 backdrop-blur border border-gold/30 rounded text-ivory">
                <p className="text-xs font-bold text-gold uppercase tracking-wider">Masterpiece Feature</p>
                <p className="text-sm font-bold">Mianwali Royal Heritage Peshawari</p>
                <p className="text-xs text-ivory/70">Double-stitched full grain calfskin with brass buckle</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Value Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="p-6 bg-white rounded border border-gold/30 shadow-sm text-center space-y-3">
            <Award className="w-8 h-8 text-gold mx-auto" />
            <h3 className="text-base font-bold text-ink">Master Craftsmanship</h3>
            <p className="text-xs text-muted-grey">Hand-stitched in Mianwali by veteran leather artisans.</p>
          </div>
          <div className="p-6 bg-white rounded border border-gold/30 shadow-sm text-center space-y-3">
            <ShieldCheck className="w-8 h-8 text-gold mx-auto" />
            <h3 className="text-base font-bold text-ink">100% Genuine Leather</h3>
            <p className="text-xs text-muted-grey">Full-grain calfskin and premium suede leather upper.</p>
          </div>
          <div className="p-6 bg-white rounded border border-gold/30 shadow-sm text-center space-y-3">
            <Truck className="w-8 h-8 text-gold mx-auto" />
            <h3 className="text-base font-bold text-ink">Express Delivery</h3>
            <p className="text-xs text-muted-grey">Fast delivery across Pakistan with real-time order slips.</p>
          </div>
          <div className="p-6 bg-white rounded border border-gold/30 shadow-sm text-center space-y-3">
            <Clock className="w-8 h-8 text-gold mx-auto" />
            <h3 className="text-base font-bold text-ink">Instant WhatsApp Support</h3>
            <p className="text-xs text-muted-grey">Live WhatsApp confirmation & concierge updates.</p>
          </div>
        </div>
      </section>

      {/* Featured Collection Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gold/30 pb-4">
          <div>
            <span className="text-xs font-bold text-gold uppercase tracking-widest">Selected Footwear</span>
            <h2 className="text-3xl font-extrabold text-ink">Featured Collections</h2>
          </div>
          <Link href="/shop" className="text-sm font-bold text-maroon hover:text-gold flex items-center gap-1">
            View Full Store Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-lg border border-gold/20 shadow-md overflow-hidden group hover:shadow-xl transition-all">
              <div className="relative h-72 bg-ivory overflow-hidden">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.discount_price && (
                  <span className="absolute top-3 left-3 bg-maroon text-ivory text-[10px] font-bold px-2.5 py-1 rounded tracking-wider uppercase">
                    Special Value
                  </span>
                )}
                <span className="absolute top-3 right-3 bg-ink/80 text-gold text-[10px] font-bold px-2 py-1 rounded">
                  {product.category}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <h3 className="text-lg font-bold text-ink group-hover:text-maroon transition-colors line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-xs text-muted-grey line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-gold/20">
                  <div>
                    {product.discount_price ? (
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-extrabold text-maroon">PKR {product.discount_price.toLocaleString()}</span>
                        <span className="text-xs text-muted-grey line-through">PKR {product.price.toLocaleString()}</span>
                      </div>
                    ) : (
                      <span className="text-lg font-extrabold text-maroon">PKR {product.price.toLocaleString()}</span>
                    )}
                  </div>

                  <Link 
                    href={`/product/${product.id}`}
                    className="px-4 py-2 bg-ink text-ivory text-xs font-bold rounded hover:bg-gold hover:text-ink transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mianwali Heritage Highlight */}
      <section className="bg-ink text-ivory py-20 border-y border-gold/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold text-gold uppercase tracking-widest">Heritage & Provenance</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ivory leading-tight">
              Rooted in Mianwali Artistry
            </h2>
            <p className="text-ivory/80 text-sm sm:text-base leading-relaxed">
              Mianwali is famed for its rich tradition of leathercraft. Every pair of AR LUXE Peshawari chappals and formal loafers is built by local artisans using legacy hand-stitching techniques passed down through generations.
            </p>
            <div className="pt-2">
              <Link 
                href="/shop?category=Mianwali+Heritage"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-ink font-bold text-xs uppercase tracking-widest rounded hover:bg-maroon hover:text-ivory transition-all"
              >
                Discover Mianwali Chappals <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden border border-gold/40 shadow-2xl h-80 sm:h-96">
            <img 
              src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=80" 
              alt="Mianwali Craftsman Leather" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
