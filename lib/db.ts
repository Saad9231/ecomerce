import fs from 'fs';
import path from 'path';
import { Product, StoreConfig, Order, NotificationLog, OrderStatus } from './types';
import { INITIAL_PRODUCTS, INITIAL_STORE_CONFIG } from './seed';

const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const NOTIFICATIONS_FILE = path.join(DATA_DIR, 'notifications.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  ensureDataDir();
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2), 'utf8');
      return fallback;
    }
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content) as T;
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return fallback;
  }
}

function writeJsonFile<T>(filePath: string, data: T): void {
  ensureDataDir();
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
  }
}

// Products API
export function getProducts(): Product[] {
  return readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);
}

export function getProductById(id: string): Product | undefined {
  const products = getProducts();
  return products.find(p => p.id === id);
}

export function saveProduct(product: Product): Product {
  const products = getProducts();
  const index = products.findIndex(p => p.id === product.id);
  if (index >= 0) {
    products[index] = product;
  } else {
    products.push(product);
  }
  writeJsonFile(PRODUCTS_FILE, products);
  return product;
}

export function deleteProduct(id: string): boolean {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);
  writeJsonFile(PRODUCTS_FILE, filtered);
  return filtered.length < products.length;
}

// Store Config API
export function getStoreConfig(): StoreConfig {
  return readJsonFile<StoreConfig>(CONFIG_FILE, INITIAL_STORE_CONFIG);
}

export function updateStoreConfig(updatedConfig: Partial<StoreConfig>): StoreConfig {
  const current = getStoreConfig();
  const merged: StoreConfig = {
    ...current,
    ...updatedConfig
  };
  writeJsonFile(CONFIG_FILE, merged);
  return merged;
}

// Order ID Generator (ARLX-YYMM-XXXX)
export function generateNextOrderId(): string {
  const config = getStoreConfig();
  const { prefix, include_date_code, sequence_padding, current_sequence } = config.order_id_config;
  
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  
  const dateCode = include_date_code ? `${yy}${mm}` : '';
  const seqStr = String(current_sequence).padStart(sequence_padding, '0');
  
  const orderId = dateCode ? `${prefix}-${dateCode}-${seqStr}` : `${prefix}-${seqStr}`;
  
  // Increment sequence in config
  config.order_id_config.current_sequence += 1;
  writeJsonFile(CONFIG_FILE, config);
  
  return orderId;
}

// Orders API
export function getOrders(): Order[] {
  return readJsonFile<Order[]>(ORDERS_FILE, []);
}

export function getOrderById(orderIdOrId: string): Order | undefined {
  const orders = getOrders();
  return orders.find(o => o.order_id === orderIdOrId || o.id === orderIdOrId);
}

export function createOrder(orderData: Omit<Order, 'id' | 'order_id' | 'created_at'>): Order {
  const orders = getOrders();
  const order_id = generateNextOrderId();
  const newOrder: Order = {
    ...orderData,
    id: `ord_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    order_id,
    created_at: new Date().toISOString()
  };
  
  orders.unshift(newOrder);
  writeJsonFile(ORDERS_FILE, orders);
  
  // Reduce product stock quantities
  const products = getProducts();
  newOrder.items.forEach(item => {
    const prod = products.find(p => p.id === item.product.id);
    if (prod) {
      prod.stock_qty = Math.max(0, prod.stock_qty - item.quantity);
    }
  });
  writeJsonFile(PRODUCTS_FILE, products);
  
  return newOrder;
}

export function updateOrderStatus(id: string, status: OrderStatus): Order | undefined {
  const orders = getOrders();
  const order = orders.find(o => o.id === id || o.order_id === id);
  if (order) {
    order.status = status;
    writeJsonFile(ORDERS_FILE, orders);
  }
  return order;
}

// Notification Logs API
export function getNotificationLogs(): NotificationLog[] {
  return readJsonFile<NotificationLog[]>(NOTIFICATIONS_FILE, []);
}

export function logNotification(log: Omit<NotificationLog, 'id' | 'sent_at'>): NotificationLog {
  const logs = getNotificationLogs();
  const newLog: NotificationLog = {
    ...log,
    id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    sent_at: new Date().toISOString()
  };
  logs.unshift(newLog);
  writeJsonFile(NOTIFICATIONS_FILE, logs);
  return newLog;
}
