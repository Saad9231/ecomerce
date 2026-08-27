'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, ShieldCheck, Truck, ArrowLeft, Check, ChevronDown, Sparkles } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [openAccordion, setOpenAccordion] = useState<string>('craftsmanship');
  const { addToCart } = useCart();

  useEffect(() => {
    if (!params.id) return;
    fetch(`/api/products`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const found = data.products.find((p: Product) => p.id === params.id);
          if (found) {
            setProduct(found);
            setSelectedImage(found.images[0] || '');
            if (found.sizes.length > 0) setSelectedSize(found.sizes[0]);
            if (found.colors.length > 0) setSelectedColor(found.colors[0]);
          }
        }
      })
      .catch(() => {});
  }, [params.id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
        <p className="text-lg font-bold text-ink">Loading product details...</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select your shoe size.');
      return;
    }
    addToCart(product, selectedSize, selectedColor || product.colors[0] || 'Standard', quantity);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Back button */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-xs font-bold text-maroon hover:text-gold transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Catalog
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Column: Gallery */}
        <div className="space-y-4">
          <div className="relative w-full h-[450px] bg-white rounded-lg border-2 border-gold/30 overflow-hidden shadow-md">
            <img 
              src={selectedImage} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            {product.discount_price && (
              <span className="absolute top-4 left-4 bg-maroon text-ivory text-xs font-bold px-3 py-1 rounded tracking-wider uppercase">
                Special Value
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 bg-white rounded border-2 overflow-hidden shrink-0 transition-all ${
                    selectedImage === img ? 'border-gold shadow-md' : 'border-gold/20 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details & Actions */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gold uppercase tracking-widest">{product.category}</span>
            <h1 className="text-3xl font-extrabold text-ink">{product.name}</h1>
            <p className="text-xs text-muted-grey">SKU: <span className="font-bold text-ink">{product.sku}</span></p>
          </div>

          {/* Pricing */}
          <div className="flex items-center gap-3">
            {product.discount_price ? (
              <>
                <span className="text-2xl font-extrabold text-maroon">PKR {product.discount_price.toLocaleString()}</span>
                <span className="text-sm text-muted-grey line-through">PKR {product.price.toLocaleString()}</span>
              </>
            ) : (
              <span className="text-2xl font-extrabold text-maroon">PKR {product.price.toLocaleString()}</span>
            )}
            <span className="text-xs text-emerald-800 font-bold bg-emerald-100 px-2.5 py-1 rounded ml-2">
              {product.stock_qty > 0 ? `${product.stock_qty} available in Mianwali stock` : 'Sold Out'}
            </span>
          </div>

          <p className="text-sm text-ink/80 leading-relaxed border-t border-b border-gold/20 py-4">
            {product.description}
          </p>

          {/* Color Selection */}
          {product.colors.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-ink uppercase tracking-wider block">
                Color Option: <span className="text-maroon">{selectedColor}</span>
              </label>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(col => (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`px-4 py-2 text-xs font-bold rounded border transition-all ${
                      selectedColor === col
                        ? 'bg-maroon text-ivory border-maroon shadow'
                        : 'bg-white text-ink border-gold/30 hover:border-gold'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selection */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-ink uppercase tracking-wider">
                Select Pakistani Shoe Size (EU/PK Standard):
              </label>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map(sz => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`w-12 h-12 text-sm font-bold rounded border transition-all ${
                    selectedSize === sz
                      ? 'bg-gold text-ink border-gold shadow-md scale-105'
                      : 'bg-white text-ink border-gold/30 hover:border-gold'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4 pt-4">
            <div className="flex items-center border border-gold/40 rounded bg-white h-12">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 text-ink hover:bg-gold/20 font-bold"
              >
                -
              </button>
              <span className="px-4 font-bold text-sm">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 text-ink hover:bg-gold/20 font-bold"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 h-12 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded flex items-center justify-center gap-2 hover:bg-gold hover:text-ink transition-all shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" /> Add to Shopping Bag
            </button>
          </div>

          {/* Accordion Information */}
          <div className="border-t border-gold/20 pt-6 space-y-3 text-sm">
            
            <div className="border border-gold/20 rounded bg-white overflow-hidden">
              <button
                onClick={() => setOpenAccordion(openAccordion === 'craftsmanship' ? '' : 'craftsmanship')}
                className="w-full p-4 text-left font-bold flex justify-between items-center text-ink"
              >
                <span>Leather & Craftsmanship Details</span>
                <ChevronDown className={`w-4 h-4 text-gold transition-transform ${openAccordion === 'craftsmanship' ? 'rotate-180' : ''}`} />
              </button>
              {openAccordion === 'craftsmanship' && (
                <div className="p-4 bg-ivory/50 text-xs text-muted-grey space-y-2 border-t border-gold/10">
                  <p>• Premium 100% full-grain calfskin leather upper selected for suppleness.</p>
                  <p>• Hand-stitched sole construction in Mianwali with gold-embossed brand mark.</p>
                  <p>• Padded leather insole with arch support for day-long comfort.</p>
                </div>
              )}
            </div>

            <div className="border border-gold/20 rounded bg-white overflow-hidden">
              <button
                onClick={() => setOpenAccordion(openAccordion === 'shipping' ? '' : 'shipping')}
                className="w-full p-4 text-left font-bold flex justify-between items-center text-ink"
              >
                <span>Shipping & Delivery across Pakistan</span>
                <ChevronDown className={`w-4 h-4 text-gold transition-transform ${openAccordion === 'shipping' ? 'rotate-180' : ''}`} />
              </button>
              {openAccordion === 'shipping' && (
                <div className="p-4 bg-ivory/50 text-xs text-muted-grey space-y-2 border-t border-gold/10">
                  <p>• Free shipping across Pakistan on orders above PKR 15,000.</p>
                  <p>• Flat rate shipping of PKR 350 for orders below threshold.</p>
                  <p>• Delivery timeline: 2-3 business days via TCS / Leopard Courier.</p>
                  <p>• Automated PDF order slip generated immediately upon checkout.</p>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
