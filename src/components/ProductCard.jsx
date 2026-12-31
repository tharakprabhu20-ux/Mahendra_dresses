import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../config/business';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist, navigateTo } = useStore();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');

  const isWishlisted = wishlist.includes(product.id);

  return (
    <article className="product-card">
      <div className="product-media">
        <button
          type="button"
          className="product-img-btn"
          onClick={() => navigateTo('product', { productId: product.id })}
          aria-label={`View details for ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="product-img"
          />
        </button>

        <div className="product-badges">
          {product.isNewArrival && <span className="badge badge-new">New</span>}
          {product.isDemo && <span className="badge badge-demo">Demo</span>}
        </div>

        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart size={17} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta-row">
          <span className="product-category">{product.category}</span>
          <span className={`stock-pill ${product.inStock ? 'in-stock' : 'out-stock'}`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <h3 className="product-title">
          <button
            type="button"
            className="product-title-link"
            onClick={() => navigateTo('product', { productId: product.id })}
          >
            {product.name}
          </button>
        </h3>

        <div className="product-price">{formatINR(product.price)}</div>

        <div className="product-options-compact">
          <div className="size-pills" aria-label="Available sizes">
            {product.sizes.slice(0, 4).map((size) => (
              <button
                key={size}
                type="button"
                className={`size-pill ${selectedSize === size ? 'selected' : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="color-dots" aria-label="Available colours">
            {product.colors.map((color) => (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={`Select colour ${color.name}`}
                className={`color-dot ${selectedColor === color.name ? 'selected' : ''}`}
                style={{ backgroundColor: color.hex }}
                onClick={() => setSelectedColor(color.name)}
              />
            ))}
          </div>
        </div>

        <div className="product-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm add-cart-btn"
            disabled={!product.inStock}
            onClick={() => addToCart(product, selectedSize, selectedColor, 1)}
          >
            <ShoppingBag size={15} /> Add to Cart
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm view-btn"
            onClick={() => navigateTo('product', { productId: product.id })}
          >
            <Eye size={15} /> Details
          </button>
        </div>
      </div>
    </article>
  );
}
