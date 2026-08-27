'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { StoreConfig } from '@/lib/types';

export default function WhatsAppFloatingButton() {
  const [whatsappNumber, setWhatsappNumber] = useState('+923008691923');

  useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.config?.social_links?.whatsapp_number) {
          setWhatsappNumber(data.config.social_links.whatsapp_number);
        }
      })
      .catch(() => {});
  }, []);

  const cleanNum = whatsappNumber.replace(/\D/g, '');
  const url = `https://wa.me/${cleanNum}?text=Hello%20AR%20LUXE%20Mianwali%2C%20I%20have%20an%20inquiry%20regarding%20footwear%20collection.`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-700 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 hover:bg-emerald-800 hover:scale-105 transition-all border-2 border-gold group"
      title="Concierge WhatsApp Chat"
    >
      <MessageCircle className="w-6 h-6 fill-current" />
      <span className="hidden group-hover:inline text-xs font-bold tracking-wide pr-2">
        WhatsApp Concierge
      </span>
    </a>
  );
}
