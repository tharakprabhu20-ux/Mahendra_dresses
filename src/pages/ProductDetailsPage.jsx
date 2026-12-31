import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ShoppingBag,
  Zap,
  Heart,
  MessageCircle,
  Mail,
  CheckCircle2,
  Minus,
  Plus,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import {
  BUSINESS_INFO,
  formatINR,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from '../config/business';
import ProductCard from '../components/ProductCard';
import './ProductDetailsPage.css';

export default function ProductDetailsPage() {
  const {
    selectedProductId,
    addToCart,
    wishlist,
    toggleWishlist,
    navigateTo,
  } = useStore();

  const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedSize(product.sizes[0]);
    setSelectedColor(product.colors[0]?.name || '');
    setQuantity(1);
  }, [product.id]);

  const isWishlisted = wishlist.includes(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.parentCategory === product.parentCategory)
  ).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    navigateTo('checkout');
  };

  const productEnquiryMsg = `Hello ${BUSINESS_INFO.name}, I would like to enquire about:\nProduct: ${product.name}\nSize: ${selectedSize}\nColour: ${selectedColor}\nQuantity: ${quantity}`;
  const whatsappUrl = buildWhatsAppUrl(productEnquiryMsg);
  const mailtoUrl = buildMailtoUrl(
    `Product Enquiry: ${product.name}`,
    productEnquiryMsg
  );

  return (
    <div className="product-details-page surface-linen">
      <div className="container pdp-container">
        <button
          type="button"
          className="back-link"
          onClick={() => navigateTo('shop', { category: 'All' })}
        >
          <ArrowLeft size={16} /> Back to Shop
        </button>

        <div className="pdp-grid">
          {/* Image Gallery */}
          <div className="pdp-gallery">
            <div className="pdp-main-img-wrap">
              <img
                src={product.images[activeImageIdx] || product.images[0]}
                alt={product.name}
                className="pdp-main-img"
              />
              {product.isDemo && <span className="pdp-demo-tag">Demo Item</span>}
            </div>

            {product.images.length > 1 && (
              <div className="pdp-thumbs">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    className={`pdp-thumb-btn ${activeImageIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="pdp-info">
            <div className="pdp-kicker">
              <span>{product.parentCategory}</span>
              <span>·</span>
              <span>{product.category}</span>
            </div>

            <h1 className="pdp-title">{product.name}</h1>

            <div className="pdp-price-row">
              <span className="pdp-price">{formatINR(product.price)}</span>
              <span className="pdp-stock">
                <CheckCircle2 size={15} /> {product.stockLabel}
              </span>
            </div>

            <p className="pdp-description">{product.description}</p>

            <div className="pdp-specs">
              <div>
                <strong>Fabric:</strong> {product.fabric}
              </div>
              <div>
                <strong>Care:</strong> {product.care}
              </div>
            </div>

            {/* Size Selector */}
            <div className="pdp-selector-group">
              <label className="selector-label">
                Select Size: <strong>{selectedSize}</strong>
              </label>
              <div className="pdp-size-grid">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`pdp-size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Colour Selector */}
            <div className="pdp-selector-group">
              <label className="selector-label">
                Select Colour: <strong>{selectedColor}</strong>
              </label>
              <div className="pdp-color-grid">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`pdp-color-btn ${
                      selectedColor === color.name ? 'active' : ''
                    }`}
                    onClick={() => setSelectedColor(color.name)}
                  >
                    <span
                      className="pdp-color-swatch"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="pdp-selector-group">
              <label className="selector-label">Quantity</label>
              <div className="qty-stepper">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus size={16} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="pdp-cta-row">
              <button
                type="button"
                className="btn btn-primary"
                disabled={!product.inStock}
                onClick={() => addToCart(product, selectedSize, selectedColor, quantity)}
              >
                <ShoppingBag size={17} /> Add to Cart
              </button>

              <button
                type="button"
                className="btn btn-terracotta"
                disabled={!product.inStock}
                onClick={handleBuyNow}
              >
                <Zap size={17} /> Buy Now
              </button>

              <button
                type="button"
                className={`btn btn-outline wishlist-inline-btn ${
                  isWishlisted ? 'active' : ''
                }`}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
              >
                <Heart size={17} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Direct Enquiry Options */}
            <div className="pdp-enquiry-box">
              <p>Need wholesale quantities or have a question about this item?</p>
              <div className="pdp-enquiry-links">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={15} /> Enquire on WhatsApp
                </a>
                <a href={mailtoUrl} className="btn btn-outline btn-sm">
                  <Mail size={15} /> Email Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="related-section">
            <h2 className="related-title">Related Collections</h2>
            <div className="related-grid">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
