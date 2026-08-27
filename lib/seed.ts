import { Product, StoreConfig } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Mianwali Royal Heritage Peshawari',
    sku: 'ARLX-PSH-01',
    category: 'Mianwali Heritage',
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: ['Deep Mahogany', 'Obsidian Black', 'Tan Walnut'],
    price: 14500,
    discount_price: 12900,
    stock_qty: 24,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Hand-stitched in Mianwali by master craftsmen using full-grain Pakistani calfskin leather, reinforced tire-rubber sole, and gold-embossed velvet lining.',
    is_active: true,
    featured: true
  },
  {
    id: 'prod-2',
    name: 'Imperiale Wholecut Oxford',
    sku: 'ARLX-OXF-02',
    category: 'Oxfords',
    sizes: [40, 41, 42, 43, 44],
    colors: ['Deep Maroon', 'Midnight Black'],
    price: 22500,
    discount_price: 19800,
    stock_qty: 12,
    images: [
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Single-piece hand-burnished Italian leather wholecut Oxford with Goodyear welted leather soles and hand-waxed finish for formal elegance.',
    is_active: true,
    featured: true
  },
  {
    id: 'prod-3',
    name: 'Sartorial Horsebit Loafer',
    sku: 'ARLX-LOA-03',
    category: 'Loafers',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: ['Antique Gold Tan', 'Charcoal Black', 'Espresso Brown'],
    price: 18500,
    discount_price: 16500,
    stock_qty: 18,
    images: [
      'https://images.unsplash.com/photo-1560343776-97c7d202ff0e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Supple calf suede and smooth nappa leather horsebit loafer featuring brushed antique gold hardware and padded leather arch support.',
    is_active: true,
    featured: true
  },
  {
    id: 'prod-4',
    name: 'Luxe Velvet Monogram Slide',
    sku: 'ARLX-SLD-04',
    category: 'Luxury Slides',
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: ['Royal Maroon', 'Charcoal Gold'],
    price: 9500,
    discount_price: 8200,
    stock_qty: 30,
    images: [
      'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Plush velvet upper with gold-embroidered AR LUXE crest, contoured cork-and-leather footbed for unmatched lounge luxury.',
    is_active: true,
    featured: false
  },
  {
    id: 'prod-5',
    name: 'Khaas Handcrafted Chappal',
    sku: 'ARLX-PSH-05',
    category: 'Peshawari Chappals',
    sizes: [40, 41, 42, 43, 44],
    colors: ['Rustic Tan', 'Deep Ebony'],
    price: 16000,
    stock_qty: 15,
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Traditional double-soled Mianwali artisan Peshawari with double-stitched leather upper and subtle gold accent buckle.',
    is_active: true,
    featured: true
  },
  {
    id: 'prod-6',
    name: 'Milano Double Monk Strap',
    sku: 'ARLX-MNK-06',
    category: 'Oxfords',
    sizes: [40, 41, 42, 43],
    colors: ['Bordeaux Maroon', 'Deep Black'],
    price: 24000,
    discount_price: 21500,
    stock_qty: 8,
    images: [
      'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Classic double buckle monk strap crafted from hand-selected calfskin with burnished toe and soft breathable leather lining.',
    is_active: true,
    featured: false
  }
];

export const INITIAL_STORE_CONFIG: StoreConfig = {
  store_info: {
    brand_name: 'AR LUXE',
    tagline: 'Mature & Upscale Footwear — Flagship Mianwali',
    address: 'Main Boulevard, Near Chowk Yadgar, Mianwali, Punjab, Pakistan',
    city: 'Mianwali',
    contact_phone: '+92 300 8691923',
    contact_email: 'concierge@arluxe.pk',
    currency: 'PKR',
    tax_percentage: 0
  },
  social_links: {
    facebook_url: 'https://facebook.com/arluxefootwear',
    twitter_x_url: 'https://x.com/arluxepk',
    whatsapp_number: '+923008691923',
    tiktok_handle: '@arluxefootwear'
  },
  checkout_fields: {
    name_required: true,
    phone_required: true,
    whatsapp_required: true,
    email_enabled: true,
    email_required: false,
    address_line_2_enabled: true,
    city_dropdown_enabled: true,
    notes_enabled: true
  },
  shipping: {
    flat_rate: 350,
    free_shipping_threshold: 15000,
    city_rates: {
      'Mianwali': 0,
      'Lahore': 350,
      'Islamabad': 350,
      'Rawalpindi': 350,
      'Karachi': 450,
      'Faisalabad': 350,
      'Multan': 350,
      'Peshawar': 400,
      'Quetta': 500,
      'Sargodha': 300
    }
  },
  payment_methods: [
    {
      id: 'cod',
      name: 'Cash on Delivery (COD)',
      enabled: true,
      instructions: 'Pay in cash when your AR LUXE footwear parcel is delivered to your doorstep.'
    },
    {
      id: 'bank_transfer',
      name: 'Direct Bank Transfer',
      enabled: true,
      instructions: 'Transfer the order amount directly to our Bank account. Please quote your Order ID in transaction note.',
      account_title: 'AR LUXE Footwear Mianwali',
      account_number: '01234567891234',
      iban: 'PK36MEZN0001234567891234'
    },
    {
      id: 'jazzcash',
      name: 'JazzCash',
      enabled: true,
      instructions: 'Send money to our official JazzCash merchant account.',
      account_title: 'AR LUXE Mianwali',
      account_number: '03008691923'
    },
    {
      id: 'easypaisa',
      name: 'Easypaisa',
      enabled: true,
      instructions: 'Send money to our official Easypaisa account.',
      account_title: 'AR LUXE Mianwali',
      account_number: '03008691923'
    }
  ],
  order_id_config: {
    prefix: 'ARLX',
    include_date_code: true,
    sequence_padding: 4,
    current_sequence: 1,
    last_reset_date: new Date().toISOString()
  },
  slip_designer: {
    logo_url: '/logo.png',
    brand_header_text: 'AR LUXE — FINE FOOTWEAR MIANWALI',
    primary_color: '#6E1423',
    accent_color: '#B8925A',
    show_sku: true,
    show_size_color: true,
    show_discount_row: true,
    footer_thank_you_note: 'Thank you for choosing AR LUXE. Handcrafted with passion in Mianwali.',
    footer_contact_info: 'Customer Support: +92 300 8691923 | concierge@arluxe.pk'
  },
  notifications: {
    whatsapp_enabled: true,
    customer_message_template: 'Dear {{customer_name}},\n\nYour AR LUXE order *{{order_id}}* has been successfully placed!\n\n*Total Amount:* PKR {{total}}\n*Payment Method:* {{payment_method}}\n\nView or download your official invoice slip here:\n{{slip_url}}\n\nThank you for choosing AR LUXE Mianwali.',
    owner_message_template: '🚨 *NEW ORDER ALERT — AR LUXE*\n\n*Order ID:* {{order_id}}\n*Customer:* {{customer_name}} ({{phone}})\n*City:* {{city}}\n*Items:* {{item_summary}}\n*Total:* PKR {{total}}\n*Payment:* {{payment_method}}\n\nPlease process this order immediately from admin dashboard.',
    owner_whatsapp_number: '+923008691923',
    email_copy_fallback: true,
    low_stock_threshold: 3
  }
};
