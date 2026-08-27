'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Mail, ShieldCheck } from 'lucide-react';
import { StoreConfig } from '@/lib/types';

export default function Footer() {
  const [config, setConfig] = useState<StoreConfig | null>(null);

  useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then(data => {
        if (data.success) setConfig(data.config);
      })
      .catch(() => {});
  }, []);

  const social = config?.social_links || {
    facebook_url: 'https://facebook.com',
    twitter_x_url: 'https://x.com',
    whatsapp_number: '+923008691923',
    tiktok_handle: '@arluxefootwear'
  };

  const storeInfo = config?.store_info || {
    brand_name: 'AR LUXE',
    tagline: 'Mature & Upscale Footwear — Flagship Mianwali',
    address: 'Main Boulevard, Near Chowk Yadgar, Mianwali, Punjab, Pakistan',
    contact_phone: '+92 300 8691923',
    contact_email: 'concierge@arluxe.pk'
  };

  return (
    <footer className="bg-ink text-ivory border-t border-gold/30 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold tracking-widest text-ivory">
              AR <span className="text-gold">LUXE</span>
            </h3>
            <p className="text-xs tracking-widest text-gold uppercase font-semibold">
              Mianwali • Pakistan
            </p>
            <p className="text-sm text-ivory/70 leading-relaxed">
              Crafting mature, understated, and upscale footwear for discerning gentlemen across Pakistan and beyond. Handcrafted heritage Peshawari chappals and Italian leather Oxfords.
            </p>
          </div>

          {/* Customer Concierge */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold">Concierge & Contact</h4>
            <ul className="space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span>{storeInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{storeInfo.contact_phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>{storeInfo.contact_email}</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold">Store Navigation</h4>
            <ul className="space-y-2 text-sm text-ivory/80">
              <li><Link href="/shop" className="hover:text-gold transition-colors">Shop Full Collection</Link></li>
              <li><Link href="/shop?category=Mianwali+Heritage" className="hover:text-gold transition-colors">Mianwali Heritage Chappals</Link></li>
              <li><Link href="/shop?category=Oxfords" className="hover:text-gold transition-colors">Formal Wholecut Oxfords</Link></li>
              <li><Link href="/shop?category=Loafers" className="hover:text-gold transition-colors">Sartorial Loafers</Link></li>
              <li><Link href="/order-tracking" className="hover:text-gold transition-colors">Track Order & PDF Invoice</Link></li>
              <li><Link href="/admin" className="hover:text-gold transition-colors">Store Owner Dashboard</Link></li>
            </ul>
          </div>

          {/* Social Presence in Mature Theme */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold">Official Social Profiles</h4>
            <p className="text-xs text-ivory/70">
              Follow our official handles for bespoke footwear drops and craftsmanship insights.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a 
                href={social.facebook_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-all"
                title="Facebook Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.891h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                </svg>
              </a>

              <a 
                href={social.twitter_x_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-all"
                title="Twitter / X Profile"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              <a 
                href={`https://wa.me/${social.whatsapp_number.replace(/\D/g, '')}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-all"
                title="WhatsApp Business Concierge"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

              <a 
                href={`https://tiktok.com/${social.tiktok_handle}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-all font-bold text-xs"
                title="TikTok Official"
              >
                TikTok
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gold/20 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/60 gap-4">
          <p>© {new Date().getFullYear()} AR LUXE Footwear. All rights reserved. Mianwali, Pakistan.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-gold" /> Authenticity Guaranteed</span>
            <span>PKR Currency Standard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
