export type ProductCategory = 'Oxfords' | 'Peshawari Chappals' | 'Loafers' | 'Mianwali Heritage' | 'Luxury Slides' | 'Boots';

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  sizes: number[];
  colors: string[];
  price: number;
  discount_price?: number;
  stock_qty: number;
  images: string[];
  description: string;
  is_active: boolean;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  size: number;
  color: string;
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  whatsapp_number: string;
  email?: string;
  address: string;
  address_line_2?: string;
  city: string;
  notes?: string;
}

export type PaymentMethodId = 'cod' | 'bank_transfer' | 'jazzcash' | 'easypaisa';

export interface PaymentMethodConfig {
  id: PaymentMethodId;
  name: string;
  enabled: boolean;
  instructions: string;
  account_title?: string;
  account_number?: string;
  iban?: string;
}

export interface ShippingRule {
  flat_rate: number;
  free_shipping_threshold: number;
  city_rates: Record<string, number>;
}

export interface CheckoutFieldsConfig {
  name_required: boolean;
  phone_required: boolean;
  whatsapp_required: boolean;
  email_enabled: boolean;
  email_required: boolean;
  address_line_2_enabled: boolean;
  city_dropdown_enabled: boolean;
  notes_enabled: boolean;
}

export interface OrderIdConfig {
  prefix: string;
  include_date_code: boolean; // e.g. 2607 for YYMM
  sequence_padding: number; // e.g. 4 for 0042
  current_sequence: number;
  last_reset_date: string; // ISO date string
}

export interface SlipDesignerConfig {
  logo_url: string;
  brand_header_text: string;
  primary_color: string; // e.g. #6E1423
  accent_color: string; // e.g. #B8925A
  show_sku: boolean;
  show_size_color: boolean;
  show_discount_row: boolean;
  footer_thank_you_note: string;
  footer_contact_info: string;
}

export interface NotificationSettingsConfig {
  whatsapp_enabled: boolean;
  customer_message_template: string;
  owner_message_template: string;
  owner_whatsapp_number: string;
  email_copy_fallback: boolean;
  low_stock_threshold: number;
}

export interface StoreInfoConfig {
  brand_name: string;
  tagline: string;
  address: string;
  city: string;
  contact_phone: string;
  contact_email: string;
  currency: string;
  tax_percentage: number;
}

export interface SocialLinksConfig {
  facebook_url: string;
  twitter_x_url: string;
  whatsapp_number: string;
  tiktok_handle: string;
}

export interface StoreConfig {
  store_info: StoreInfoConfig;
  social_links: SocialLinksConfig;
  checkout_fields: CheckoutFieldsConfig;
  shipping: ShippingRule;
  payment_methods: PaymentMethodConfig[];
  order_id_config: OrderIdConfig;
  slip_designer: SlipDesignerConfig;
  notifications: NotificationSettingsConfig;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  order_id: string; // e.g., ARLX-2607-0042
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
  shipping_fee: number;
  tax: number;
  discount: number;
  total: number;
  payment_method: PaymentMethodId;
  status: OrderStatus;
  notes?: string;
  created_at: string;
}

export interface NotificationLog {
  id: string;
  order_id: string;
  channel: 'whatsapp' | 'email';
  recipient: 'customer' | 'owner';
  recipient_target: string;
  message: string;
  status: 'sent' | 'failed';
  sent_at: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'staff';
}
