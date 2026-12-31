import React, { useMemo, useState, useEffect } from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import './ShopPage.css';

const PAGE_SIZE = 8;

export default function ShopPage() {
  const { products, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery } = useStore();
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory, searchQuery, priceRange, sortBy]);

  const filterChips = ['All', ...CATEGORIES.map((c) => c.name)];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let list = products.filter((product) => {
      // Category matching
      if (selectedCategory && selectedCategory !== 'All') {
        if (selectedCategory === 'New Arrivals') {
          if (!product.isNewArrival) return false;
        } else if (
          product.category !== selectedCategory &&
          product.parentCategory !== selectedCategory
        ) {
          return false;
        }
      }

      // Search query
      if (query) {
        const haystack = `${product.name} ${product.category} ${product.parentCategory} ${product.description} ${product.fabric}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      // Price filter
      if (priceRange === 'under-800' && product.price >= 800) return false;
      if (priceRange === '800-1200' && (product.price < 800 || product.price > 1200)) return false;
      if (priceRange === 'above-1200' && product.price <= 1200) return false;

      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }

    return list;
  }, [products, selectedCategory, searchQuery, priceRange, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setPriceRange('all');
    setSortBy('newest');
  };

  return (
    <div className="shop-page surface-linen">
      <div className="shop-banner">
        <div className="container">
          <span className="section-eyebrow">Mahendra Dresses Catalogue</span>
          <h1 className="shop-title">
            {selectedCategory === 'All' ? 'All Clothing Collections' : selectedCategory}
          </h1>
          <p className="shop-subtitle">
            Demo product catalogue showcasing our wholesale &amp; retail clothing categories. Select
            any item to view sizes, colours, and order via WhatsApp.
          </p>
        </div>
      </div>

      <div className="container shop-container">
        {/* Category Chips */}
        <div className="category-chips" role="tablist" aria-label="Filter by category">
          {filterChips.map((chip) => (
            <button
              key={chip}
              type="button"
              role="tab"
              aria-selected={selectedCategory === chip}
              className={`chip-btn ${selectedCategory === chip ? 'active' : ''}`}
              onClick={() => setSelectedCategory(chip)}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Search, Price Filter & Sort Toolbar */}
        <div className="shop-toolbar">
          <div className="shop-search-box">
            <Search size={17} className="shop-search-icon" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product name, fabric, or category..."
              aria-label="Search products"
            />
          </div>

          <div className="shop-controls">
            <label className="control-field">
              <SlidersHorizontal size={15} />
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                aria-label="Filter by price"
              >
                <option value="all">All Prices</option>
                <option value="under-800">Under ₹800</option>
                <option value="800-1200">₹800 – ₹1,200</option>
                <option value="above-1200">Above ₹1,200</option>
              </select>
            </label>

            <label className="control-field">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>

        {/* Results Info */}
        <div className="shop-results-bar">
          <span>
            Showing <strong>{visibleProducts.length}</strong> of{' '}
            <strong>{filteredProducts.length}</strong> items
          </span>
          {(selectedCategory !== 'All' || searchQuery || priceRange !== 'all') && (
            <button type="button" className="reset-link" onClick={resetFilters}>
              <RotateCcw size={14} /> Reset Filters
            </button>
          )}
        </div>

        {/* Products Grid */}
        {visibleProducts.length === 0 ? (
          <div className="empty-shop-state">
            <h3>No matching clothing items found</h3>
            <p>Try clearing your search or selecting a different category or price filter.</p>
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              Show All Products
            </button>
          </div>
        ) : (
          <>
            <div className="shop-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {visibleCount < filteredProducts.length && (
              <div className="load-more-wrap">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                >
                  Load More Products ({filteredProducts.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
