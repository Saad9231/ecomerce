import { NextRequest, NextResponse } from 'next/server';
import { getStoreConfig, getOrderById, logNotification } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const { order_id, recipient_type } = await req.json(); // recipient_type: 'customer' | 'owner' | 'both'
    const order = getOrderById(order_id);
    const config = getStoreConfig();

    if (!order) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }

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

    const results = [];

    if (recipient_type === 'customer' || recipient_type === 'both') {
      const msg = replacePlaceholders(config.notifications.customer_message_template);
      const log = logNotification({
        order_id: order.order_id,
        channel: 'whatsapp',
        recipient: 'customer',
        recipient_target: order.customer.whatsapp_number || order.customer.phone,
        message: msg,
        status: 'sent'
      });
      results.push(log);
    }

    if (recipient_type === 'owner' || recipient_type === 'both') {
      const msg = replacePlaceholders(config.notifications.owner_message_template);
      const log = logNotification({
        order_id: order.order_id,
        channel: 'whatsapp',
        recipient: 'owner',
        recipient_target: config.notifications.owner_whatsapp_number,
        message: msg,
        status: 'sent'
      });
      results.push(log);
    }

    return NextResponse.json({ success: true, logs: results });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
