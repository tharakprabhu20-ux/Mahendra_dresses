import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DELIVERY_CONFIG, formatINR } from '../config/business';
import './CartDrawer.css';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    subtotal,
    deliveryCharge,
    grandTotal,
    navigateTo,
  } = useStore();

  if (!isCartOpen) return null;

  return (
    <div className="cart-backdrop" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />

      <aside className="cart-drawer">
        <div className="cart-header">
          <div className="cart-title-row">
            <ShoppingBag size={20} />
            <h2>Your Shopping Cart</h2>
          </div>
          <button
            type="button"
            className="cart-close-btn"
            aria-label="Close cart"
            onClick={() => setIsCartOpen(false)}
          >
            <X size={22} />
          </button>
        </div>

        <div className="cart-items-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={42} strokeWidth={1.3} />
              <h3>Your cart is empty</h3>
              <p>Explore our collections and add items to place an order on WhatsApp.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigateTo('shop', { category: 'All' })}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="cart-list">
              {cart.map((item) => (
                <li key={item.key} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <div className="cart-item-meta">
                      Size: <strong>{item.size}</strong> · Colour: <strong>{item.color}</strong>
                    </div>
                    <div className="cart-item-price">
                      {formatINR(item.price)} × {item.quantity} ={' '}
                      <strong>{formatINR(item.price * item.quantity)}</strong>
                    </div>
                    <div className="cart-item-controls">
                      <div className="cart-qty-box">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateCartQuantity(item.key, -1)}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateCartQuantity(item.key, 1)}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeFromCart(item.key)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary-rows">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Charges</span>
                <span>{deliveryCharge === 0 ? 'FREE' : formatINR(deliveryCharge)}</span>
              </div>
              <div className="summary-row grand-total">
                <span>Grand Total</span>
                <span>{formatINR(grandTotal)}</span>
              </div>
              <p className="delivery-note">{DELIVERY_CONFIG.note}</p>
            </div>

            <div className="cart-footer-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigateTo('checkout')}
              >
                Proceed to Checkout <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
