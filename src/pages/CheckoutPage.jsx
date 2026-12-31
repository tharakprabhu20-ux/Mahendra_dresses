import React, { useState } from 'react';
import {
  MessageCircle,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ExternalLink,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  BUSINESS_INFO,
  formatINR,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from '../config/business';
import './CheckoutPage.css';

function generateOrderRef() {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  return `MD-${datePart}-${randomPart}`;
}

export default function CheckoutPage() {
  const {
    cart,
    subtotal,
    deliveryCharge,
    grandTotal,
    clearCart,
    navigateTo,
    showToast,
  } = useStore();

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    whatsapp: '',
    address: '',
    city: '',
    state: 'Andhra Pradesh',
    pinCode: '',
    notes: '',
  });
  const [sameAsMobile, setSameAsMobile] = useState(true);
  const [errors, setErrors] = useState({});
  const [preparedOrder, setPreparedOrder] = useState(null);

  const handleFieldChange = (field, value) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'mobile' && sameAsMobile) {
        updated.whatsapp = value;
      }
      return updated;
    });
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSameToggle = (checked) => {
    setSameAsMobile(checked);
    if (checked) {
      setForm((prev) => ({ ...prev, whatsapp: prev.mobile }));
      setErrors((prev) => ({ ...prev, whatsapp: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^\d{10}$/.test(form.mobile.replace(/\D/g, ''))) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number.';
    }
    const waDigits = (sameAsMobile ? form.mobile : form.whatsapp).replace(/\D/g, '');
    if (!/^\d{10}$/.test(waDigits)) {
      nextErrors.whatsapp = 'Enter a valid 10-digit WhatsApp number.';
    }
    if (!form.address.trim()) nextErrors.address = 'Please enter your full delivery address.';
    if (!form.city.trim()) nextErrors.city = 'Please enter your city or town.';
    if (!form.state.trim()) nextErrors.state = 'Please enter your state.';
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      nextErrors.pinCode = 'Enter a valid 6-digit PIN code.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildOrderMessage = (orderRef) => {
    const waNumber = sameAsMobile ? form.mobile : form.whatsapp;

    const productLines = cart
      .map(
        (item, index) => `Product ${index + 1}:
Name: ${item.name}
Size: ${item.size}
Colour: ${item.color}
Quantity: ${item.quantity}
Price: ${formatINR(item.price * item.quantity)}`
      )
      .join('\n\n');

    return `MAHENDRA DRESSES – NEW ORDER

Order Reference: ${orderRef}

CUSTOMER DETAILS
Name: ${form.name.trim()}
Mobile: ${form.mobile.trim()}
WhatsApp: ${waNumber.trim()}
Address: ${form.address.trim()}
City: ${form.city.trim()}
State: ${form.state.trim()}
PIN Code: ${form.pinCode.trim()}

ORDER DETAILS

${productLines}

Subtotal: ${formatINR(subtotal)}
Delivery Charges: ${deliveryCharge === 0 ? 'FREE' : formatINR(deliveryCharge)}
Grand Total: ${formatINR(grandTotal)}

Additional Notes: ${form.notes.trim() || 'None'}

Please confirm product availability and order details.`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!validate()) {
      showToast('Please check the highlighted checkout fields.');
      return;
    }

    const orderRef = generateOrderRef();
    const message = buildOrderMessage(orderRef);
    const whatsappUrl = buildWhatsAppUrl(message);
    const mailtoUrl = buildMailtoUrl(`New Order ${orderRef} — ${form.name.trim()}`, message);

    setPreparedOrder({ orderRef, message, whatsappUrl, mailtoUrl });
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (cart.length === 0 && !preparedOrder) {
    return (
      <div className="checkout-page surface-linen">
        <div className="container checkout-empty">
          <h1>Your Cart is Empty</h1>
          <p>Add clothing items from our shop before proceeding to WhatsApp checkout.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigateTo('shop', { category: 'All' })}
          >
            Browse Collections
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page surface-linen">
      <div className="container checkout-container">
        <button
          type="button"
          className="back-link"
          onClick={() => navigateTo('shop', { category: 'All' })}
        >
          <ArrowLeft size={16} /> Back to Shop
        </button>

        <div className="checkout-header">
          <span className="section-eyebrow">Direct WhatsApp Ordering</span>
          <h1>Checkout &amp; Order Summary</h1>
          <p>
            Fill in your delivery details below. Your order summary will open directly in
            WhatsApp with {BUSINESS_INFO.name} (+91 {BUSINESS_INFO.phoneDisplay}) for
            availability confirmation.
          </p>
        </div>

        {preparedOrder && (
          <div className="order-ready-banner" role="status">
            <CheckCircle2 size={24} className="ready-icon" />
            <div className="ready-content">
              <h2>
                Your order is ready! Send the WhatsApp message to Mahendra Dresses to complete
                your order.
              </h2>
              <p>
                Order Reference: <strong>{preparedOrder.orderRef}</strong>. Your order is{' '}
                <strong>not confirmed</strong> until you send the message in WhatsApp and our
                shop team confirms product availability. Your cart has been preserved until you
                complete this step.
              </p>
              <div className="ready-actions">
                <a
                  href={preparedOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={17} /> Open WhatsApp Message Again{' '}
                  <ExternalLink size={14} />
                </a>
                <a href={preparedOrder.mailtoUrl} className="btn btn-outline">
                  <Mail size={16} /> Send Order via Email
                </a>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    clearCart();
                    setPreparedOrder(null);
                    showToast('Cart cleared. Thank you!');
                    navigateTo('home');
                  }}
                >
                  Done &amp; Clear Cart
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="checkout-grid">
          {/* Customer Details Form */}
          <form className="checkout-form-card" onSubmit={handleSubmit} noValidate>
            <h2>Customer &amp; Delivery Details</h2>

            <div className="form-grid">
              <div className="form-field full-span">
                <label htmlFor="co-name">Customer Name *</label>
                <input
                  id="co-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="co-mobile">Mobile Number *</label>
                <input
                  id="co-mobile"
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => handleFieldChange('mobile', e.target.value)}
                  placeholder="10-digit mobile number"
                />
                {errors.mobile && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.mobile}
                  </span>
                )}
              </div>

              <div className="form-field">
                <div className="label-with-check">
                  <label htmlFor="co-whatsapp">WhatsApp Number *</label>
                  <label className="inline-check">
                    <input
                      type="checkbox"
                      checked={sameAsMobile}
                      onChange={(e) => handleSameToggle(e.target.checked)}
                    />
                    Same as mobile
                  </label>
                </div>
                <input
                  id="co-whatsapp"
                  type="tel"
                  value={sameAsMobile ? form.mobile : form.whatsapp}
                  disabled={sameAsMobile}
                  onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
                  placeholder="10-digit WhatsApp number"
                />
                {errors.whatsapp && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.whatsapp}
                  </span>
                )}
              </div>

              <div className="form-field full-span">
                <label htmlFor="co-address">Full Delivery Address *</label>
                <textarea
                  id="co-address"
                  rows="3"
                  value={form.address}
                  onChange={(e) => handleFieldChange('address', e.target.value)}
                  placeholder="House/Shop No., Street, Landmark, Area"
                />
                {errors.address && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.address}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="co-city">City / Town *</label>
                <input
                  id="co-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => handleFieldChange('city', e.target.value)}
                  placeholder="e.g., Nandyal"
                />
                {errors.city && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.city}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="co-state">State *</label>
                <input
                  id="co-state"
                  type="text"
                  value={form.state}
                  onChange={(e) => handleFieldChange('state', e.target.value)}
                  placeholder="e.g., Andhra Pradesh"
                />
                {errors.state && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.state}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="co-pin">PIN Code *</label>
                <input
                  id="co-pin"
                  type="text"
                  maxLength={6}
                  value={form.pinCode}
                  onChange={(e) => handleFieldChange('pinCode', e.target.value)}
                  placeholder="6-digit PIN code"
                />
                {errors.pinCode && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.pinCode}
                  </span>
                )}
              </div>

              <div className="form-field full-span">
                <label htmlFor="co-notes">Additional Instructions (Optional)</label>
                <textarea
                  id="co-notes"
                  rows="2"
                  value={form.notes}
                  onChange={(e) => handleFieldChange('notes', e.target.value)}
                  placeholder="Preferred delivery timing, colour preferences, or wholesale notes"
                />
              </div>
            </div>

            <div className="checkout-submit-row">
              <button type="submit" className="btn btn-whatsapp submit-wa-btn">
                <MessageCircle size={18} /> Confirm &amp; Open Order in WhatsApp
              </button>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.name}, I would like to speak with the shop regarding an order.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <Phone size={16} /> Contact Shop
              </a>
            </div>
          </form>

          {/* Order Summary Sidebar */}
          <aside className="order-summary-card">
            <h2>Order Summary</h2>
            <ul className="summary-items">
              {cart.map((item) => (
                <li key={item.key} className="summary-item">
                  <img src={item.image} alt={item.name} />
                  <div className="summary-item-details">
                    <h4>{item.name}</h4>
                    <p>
                      Size: {item.size} · Colour: {item.color}
                    </p>
                    <p>
                      Qty: {item.quantity} × {formatINR(item.price)}
                    </p>
                  </div>
                  <div className="summary-item-total">
                    {formatINR(item.price * item.quantity)}
                  </div>
                </li>
              ))}
            </ul>

            <div className="summary-totals">
              <div className="summary-line">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="summary-line">
                <span>Delivery Charges</span>
                <span>{deliveryCharge === 0 ? 'FREE' : formatINR(deliveryCharge)}</span>
              </div>
              <div className="summary-line total">
                <span>Grand Total</span>
                <span>{formatINR(grandTotal)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
