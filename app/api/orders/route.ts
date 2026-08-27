import { NextRequest, NextResponse } from 'next/server';
import { createOrder, getOrders, getStoreConfig, logNotification } from '@/lib/db';

export async function GET() {
  const orders = getOrders();
  return NextResponse.json({ success: true, orders });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customer, items, subtotal, shipping_fee, tax, discount, total, payment_method, notes } = body;

    if (!customer || !customer.name || !customer.phone || !items || items.length === 0) {
      return NextResponse.json({ success: false, error: 'Customer details and cart items are required' }, { status: 400 });
    }

    const order = createOrder({
      customer,
      items,
      subtotal,
      shipping_fee,
      tax: tax || 0,
      discount: discount || 0,
      total,
      payment_method,
      status: 'Pending',
      notes
    });

    // Auto-trigger WhatsApp notifications for customer + owner
    const config = getStoreConfig();
    const itemSummary = order.items.map(i => `${i.quantity}x ${i.product.name} (Size ${i.size})`).join(', ');
    const slipUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/order-tracking?order_id=${order.order_id}`;

    const replacePlaceholders = (template: string) => {
      return template
        .replace(/{{order_id}}/g, order.order_id)
        .replace(/{{customer_name}}/g, order.customer.name)
        .replace(/{{phone}}/g, order.customer.phone)
        .replace(/{{city}}/g, order.customer.city)
        .replace(/{{total}}/g, order.total.toLocaleString())
        .replace(/{{payment_method}}/g, order.payment_method.toUpperCase())
        .replace(/{{item_summary}}/g, itemSummary)
        .replace(/{{slip_url}}/g, slipUrl);
    };

    if (config.notifications.whatsapp_enabled) {
      logNotification({
        order_id: order.order_id,
        channel: 'whatsapp',
        recipient: 'customer',
        recipient_target: order.customer.whatsapp_number || order.customer.phone,
        message: replacePlaceholders(config.notifications.customer_message_template),
        status: 'sent'
      });

      logNotification({
        order_id: order.order_id,
        channel: 'whatsapp',
        recipient: 'owner',
        recipient_target: config.notifications.owner_whatsapp_number,
        message: replacePlaceholders(config.notifications.owner_message_template),
        status: 'sent'
      });
    }

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
