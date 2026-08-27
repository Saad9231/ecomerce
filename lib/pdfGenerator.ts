import { jsPDF } from 'jspdf';
import { Order, StoreConfig } from './types';

export function generateOrderSlipPDF(order: Order, config: StoreConfig): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const { primary_color, accent_color, brand_header_text, footer_thank_you_note, footer_contact_info } = config.slip_designer;
  const storeInfo = config.store_info;

  // Header background bar (Deep Maroon)
  doc.setFillColor(110, 20, 35); // #6E1423
  doc.rect(0, 0, 210, 35, 'F');

  // Brand Name & Tagline
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(storeInfo.brand_name.toUpperCase(), 14, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(brand_header_text, 14, 25);

  // Invoice / Slip Badge (Antique Gold)
  doc.setFillColor(184, 146, 90); // #B8925A
  doc.rect(140, 8, 56, 18, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('OFFICIAL ORDER SLIP', 143, 16);
  doc.setFontSize(8);
  doc.text(order.order_id, 143, 22);

  // Meta Info: Date & Order ID
  let y = 45;
  doc.setTextColor(28, 28, 30); // Charcoal Black
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('ORDER DETAILS', 14, y);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Order ID: ${order.order_id}`, 14, y + 6);
  doc.text(`Date & Time: ${new Date(order.created_at).toLocaleString()}`, 14, y + 11);
  doc.text(`Payment Method: ${order.payment_method.toUpperCase()}`, 14, y + 16);

  // Customer Details Column
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('CUSTOMER DETAILS', 110, y);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Name: ${order.customer.name}`, 110, y + 6);
  doc.text(`Phone / WhatsApp: ${order.customer.phone}`, 110, y + 11);
  doc.text(`City: ${order.customer.city}`, 110, y + 16);
  doc.text(`Address: ${order.customer.address}`, 110, y + 21);
  if (order.customer.email) {
    doc.text(`Email: ${order.customer.email}`, 110, y + 26);
  }

  y += 35;

  // Gold Divider
  doc.setDrawColor(184, 146, 90);
  doc.setLineWidth(0.5);
  doc.line(14, y, 196, y);

  y += 10;

  // Items Table Header
  doc.setFillColor(244, 239, 232); // Warm Ivory
  doc.rect(14, y, 182, 8, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(28, 28, 30);
  doc.text('ITEM DESCRIPTION', 18, y + 5.5);
  doc.text('SIZE / COLOR', 100, y + 5.5);
  doc.text('QTY', 140, y + 5.5);
  doc.text('PRICE', 160, y + 5.5);
  doc.text('TOTAL', 180, y + 5.5);

  y += 12;

  // Items Rows
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);

  order.items.forEach(item => {
    doc.text(item.product.name, 18, y);
    doc.text(`Size ${item.size} | ${item.color}`, 100, y);
    doc.text(String(item.quantity), 142, y);
    doc.text(`PKR ${(item.product.discount_price || item.product.price).toLocaleString()}`, 160, y);
    const lineTotal = (item.product.discount_price || item.product.price) * item.quantity;
    doc.text(`PKR ${lineTotal.toLocaleString()}`, 180, y);
    y += 8;
  });

  y += 5;
  doc.setDrawColor(200, 200, 200);
  doc.line(14, y, 196, y);

  y += 8;

  // Summary Totals Right Aligned
  doc.setFont('helvetica', 'normal');
  doc.text(`Subtotal:`, 140, y);
  doc.text(`PKR ${order.subtotal.toLocaleString()}`, 180, y);

  y += 6;
  doc.text(`Shipping Fee:`, 140, y);
  doc.text(order.shipping_fee === 0 ? 'FREE' : `PKR ${order.shipping_fee.toLocaleString()}`, 180, y);

  if (order.tax > 0) {
    y += 6;
    doc.text(`Tax:`, 140, y);
    doc.text(`PKR ${order.tax.toLocaleString()}`, 180, y);
  }

  if (order.discount > 0) {
    y += 6;
    doc.text(`Discount:`, 140, y);
    doc.text(`- PKR ${order.discount.toLocaleString()}`, 180, y);
  }

  y += 8;
  doc.setFillColor(110, 20, 35);
  doc.rect(135, y - 5, 61, 10, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(`GRAND TOTAL:`, 138, y + 1.5);
  doc.text(`PKR ${order.total.toLocaleString()}`, 172, y + 1.5);

  // Footer Note
  y = 265;
  doc.setDrawColor(184, 146, 90);
  doc.line(14, y, 196, y);

  doc.setTextColor(110, 110, 110);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.text(footer_thank_you_note, 105, y + 6, { align: 'center' });
  doc.text(`${storeInfo.address} | ${footer_contact_info}`, 105, y + 11, { align: 'center' });

  return doc;
}
