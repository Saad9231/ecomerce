'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, SlidersHorizontal, Check } from 'lucide-react';
import { Product, ProductCategory } from '@/lib/types';
import { useCart } from '@/context/CartContext';

const CATEGORIES: (ProductCategory | 'All')[] = [
  'All',
  'Mianwali Heritage',
  'Peshawari Chappals',
  'Oxfords',
  'Loafers',
  'Luxury Slides'
];

const SIZES = [39, 40, 41, 42, 43, 44, 45];

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (data.success) setProducts(data.products);
      })
      .catch(() => {});
  }, []);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        if (selectedCategory !== 'All' && p.category.toLowerCase() !== selectedCategory.toLowerCase()) {
          return false;
        }
        if (selectedSize && !p.sizes.includes(selectedSize)) {
          return false;
        }
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchSku = p.sku.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          if (!matchName && !matchSku && !matchDesc) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return (a.discount_price || a.price) - (b.discount_price || b.price);
        if (sortBy === 'price-desc') return (b.discount_price || b.price) - (a.discount_price || a.price);
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, selectedCategory, selectedSize, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header Title */}
      <div className="text-center space-y-3 max-w-2xl mx-auto border-b border-gold/30 pb-8">
        <span className="text-xs font-bold text-gold uppercase tracking-widest">AR LUXE Catalog</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink">Fine Footwear Collection</h1>
        <p className="text-sm text-muted-grey">
          Explore handcrafted Peshawari chappals, Italian leather Oxfords, and plush lounge slides.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center bg-white p-4 rounded-lg border border-gold/30 shadow-sm">
        
        {/* Search */}
        <div className="relative md:col-span-2">
          <Search className="w-5 h-5 text-gold absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search footwear by name, style, SKU..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none focus:border-maroon"
          />
        </div>

        {/* Size Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-ink shrink-0">Size (PK):</span>
          <select 
            value={selectedSize || ''}
            onChange={e => setSelectedSize(e.target.value ? Number(e.target.value) : null)}
            className="w-full bg-ivory text-ink text-sm p-2.5 rounded border border-gold/30 focus:outline-none"
          >
            <option value="">All Sizes</option>
            {SIZES.map(sz => (
              <option key={sz} value={sz}>Size {sz}</option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-ink shrink-0">Sort:</span>
          <select 
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="w-full bg-ivory text-ink text-sm p-2.5 rounded border border-gold/30 focus:outline-none"
          >
            <option value="featured">Featured First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

      </div>

      {/* Main Catalog View */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Category Sidebar Filter */}
        <div className="bg-white p-6 rounded-lg border border-gold/30 shadow-sm space-y-6 h-fit">
          <div className="flex items-center gap-2 text-ink font-bold border-b border-gold/20 pb-3">
            <SlidersHorizontal className="w-4 h-4 text-gold" />
            <span>Categories</span>
          </div>

          <div className="space-y-1">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`w-full text-left px-3 py-2 text-sm font-medium rounded transition-colors flex items-center justify-between ${
                  selectedCategory.toLowerCase() === cat.toLowerCase()
                    ? 'bg-maroon text-ivory font-bold'
                    : 'text-ink hover:bg-ivory'
                }`}
              >
                <span>{cat}</span>
                {selectedCategory.toLowerCase() === cat.toLowerCase() && (
                  <Check className="w-4 h-4 text-gold" />
                )}
              </button>
            ))}
          </div>

          <div className="border-t border-gold/20 pt-4 space-y-3">
            <span className="text-xs font-bold text-gold uppercase tracking-wider block">Shoe Size Filter</span>
            <div className="flex flex-wrap gap-2">
              {SIZES.map(sz => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(selectedSize === sz ? null : sz)}
                  className={`w-9 h-9 text-xs font-bold rounded border transition-all ${
                    selectedSize === sz
                      ? 'bg-gold text-ink border-gold'
                      : 'bg-ivory text-ink border-gold/30 hover:border-gold'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex justify-between items-center text-xs text-muted-grey font-medium">
            <span>Showing {filteredProducts.length} footwear products</span>
            {(selectedCategory !== 'All' || selectedSize || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedSize(null);
                  setSearchQuery('');
                }}
                className="text-maroon font-bold hover:underline"
              >
                Reset All Filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded border border-gold/20 space-y-3">
              <p className="text-lg font-bold text-ink">No matching footwear found</p>
              <p className="text-xs text-muted-grey">Try adjusting your category, size, or search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white rounded-lg border border-gold/20 shadow-sm overflow-hidden flex flex-col group hover:shadow-lg transition-all">
                  
                  {/* Image */}
                  <div className="relative h-64 bg-ivory overflow-hidden">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.discount_price && (
                      <span className="absolute top-2 left-2 bg-maroon text-ivory text-[10px] font-bold px-2 py-0.5 rounded">
                        SALE
                      </span>
                    )}
                    <span className="absolute top-2 right-2 bg-ink/80 text-gold text-[10px] font-bold px-2 py-0.5 rounded">
                      SKU: {product.sku}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-gold uppercase tracking-wider">{product.category}</span>
                      <h3 className="text-base font-bold text-ink line-clamp-1 group-hover:text-maroon transition-colors">{product.name}</h3>
                      <p className="text-xs text-muted-grey line-clamp-2">{product.description}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-t border-gold/20 pt-3">
                        <div>
                          {product.discount_price ? (
                            <div className="flex items-center gap-1.5">
                              <span className="text-base font-extrabold text-maroon">PKR {product.discount_price.toLocaleString()}</span>
                              <span className="text-xs text-muted-grey line-through">PKR {product.price.toLocaleString()}</span>
                            </div>
                          ) : (
                            <span className="text-base font-extrabold text-maroon">PKR {product.price.toLocaleString()}</span>
                          )}
                        </div>

                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${product.stock_qty > 5 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {product.stock_qty > 0 ? `${product.stock_qty} in stock` : 'Out of Stock'}
                        </span>
                      </div>

                      <Link 
                        href={`/product/${product.id}`}
                        className="w-full py-2.5 bg-ink text-ivory text-xs font-bold uppercase tracking-wider rounded text-center block hover:bg-gold hover:text-ink transition-colors"
                      >
                        Select Size & Order
                      </Link>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
