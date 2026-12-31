import React, { useState } from 'react';
import { MessageCircle, Mail, AlertCircle, Package, Building2 } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from '../config/business';
import { useStore } from '../context/StoreContext';
import './WholesalePage.css';

export default function WholesalePage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({
    customerName: '',
    businessName: '',
    contactNumber: '',
    category: "Women's Wear",
    bulkQuantity: '',
    message: '',
  });
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.customerName.trim()) next.customerName = 'Please enter your name.';
    if (!/^\d{10}$/.test(form.contactNumber.replace(/\D/g, ''))) {
      next.contactNumber = 'Enter a valid 10-digit contact number.';
    }
    if (!form.bulkQuantity.trim()) {
      next.bulkQuantity = 'Please specify your estimated bulk quantity.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildEnquiryText = () => {
    return `MAHENDRA DRESSES – WHOLESALE & BULK ENQUIRY

Customer Name: ${form.customerName.trim()}
Business / Shop Name: ${form.businessName.trim() || 'Not specified'}
Contact Number: ${form.contactNumber.trim()}
Product Category: ${form.category}
Bulk Quantity: ${form.bulkQuantity.trim()}
Enquiry Message: ${form.message.trim() || 'Please share wholesale availability and details.'}`;
  };

  const handleWhatsAppEnquiry = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please complete the required wholesale enquiry fields.');
      return;
    }
    const url = buildWhatsAppUrl(buildEnquiryText());
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening your wholesale enquiry in WhatsApp...');
  };

  const handleEmailEnquiry = () => {
    if (!validate()) {
      showToast('Please complete the required wholesale enquiry fields.');
      return;
    }
    const url = buildMailtoUrl(
      `Wholesale Enquiry (${form.category}) — ${form.customerName.trim()}`,
      buildEnquiryText()
    );
    window.location.href = url;
  };

  return (
    <div className="wholesale-page surface-linen">
      <div className="wholesale-hero surface-wood-warm">
        <div className="container">
          <span className="eyebrow-light">Clothing Wholesale Distributor · Nandyal</span>
          <h1>WHOLESALE &amp; BULK ORDERS</h1>
          <p>
            Connect directly with {BUSINESS_INFO.name} for wholesale clothing availability
            across Men&apos;s, Women&apos;s, and Kids&apos; collections. Submit your requirement
            below to start a direct conversation via WhatsApp or email.
          </p>
        </div>
      </div>

      <div className="container wholesale-container">
        <div className="wholesale-grid">
          <form className="wholesale-form-card" onSubmit={handleWhatsAppEnquiry} noValidate>
            <h2>Wholesale Product Enquiry</h2>

            <div className="w-form-grid">
              <div className="form-field">
                <label htmlFor="w-name">Customer Name *</label>
                <input
                  id="w-name"
                  type="text"
                  value={form.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                  placeholder="Your full name"
                />
                {errors.customerName && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.customerName}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="w-biz">Business / Shop Name (Optional)</label>
                <input
                  id="w-biz"
                  type="text"
                  value={form.businessName}
                  onChange={(e) => updateField('businessName', e.target.value)}
                  placeholder="Your store or boutique name"
                />
              </div>

              <div className="form-field">
                <label htmlFor="w-phone">Contact Number *</label>
                <input
                  id="w-phone"
                  type="tel"
                  value={form.contactNumber}
                  onChange={(e) => updateField('contactNumber', e.target.value)}
                  placeholder="10-digit mobile / WhatsApp number"
                />
                {errors.contactNumber && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.contactNumber}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="w-cat">Product Category *</label>
                <select
                  id="w-cat"
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                  <option value="Mixed / Multiple Categories">
                    Mixed / Multiple Categories
                  </option>
                </select>
              </div>

              <div className="form-field full-span">
                <label htmlFor="w-qty">Bulk Quantity *</label>
                <input
                  id="w-qty"
                  type="text"
                  value={form.bulkQuantity}
                  onChange={(e) => updateField('bulkQuantity', e.target.value)}
                  placeholder="e.g., 50 pieces, 10 sets, assorted sizes"
                />
                {errors.bulkQuantity && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.bulkQuantity}
                  </span>
                )}
              </div>

              <div className="form-field full-span">
                <label htmlFor="w-msg">Enquiry Message</label>
                <textarea
                  id="w-msg"
                  rows="4"
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Share preferred styles, size mix, fabrics, or delivery location..."
                />
              </div>
            </div>

            <div className="w-actions">
              <button type="submit" className="btn btn-whatsapp">
                <MessageCircle size={17} /> ENQUIRE ON WHATSAPP
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleEmailEnquiry}
              >
                <Mail size={17} /> Enquire by Email
              </button>
            </div>
            <p className="w-helper-note">
              Email enquiries open your default email client addressed to{' '}
              <a href={BUSINESS_INFO.mailtoHref}>{BUSINESS_INFO.email}</a>.
            </p>
          </form>

          <aside className="wholesale-side">
            <div className="side-info-card">
              <Package size={24} className="side-icon" />
              <h3>Wholesale Categories Available</h3>
              <p>
                We distribute a wide range of Men&apos;s Wear, Women&apos;s Wear, Kids&apos;
                Wear, Kurtis, Shirts, Trousers, Sweaters, and Traditional Wear. Contact our
                Nandyal distribution desk for current stock and wholesale terms.
              </p>
            </div>

            <div className="side-info-card">
              <Building2 size={24} className="side-icon" />
              <h3>Visit Our Showroom</h3>
              <p>
                <strong>{BUSINESS_INFO.name}</strong>
                <br />
                {BUSINESS_INFO.address.line1}
                <br />
                {BUSINESS_INFO.address.line2}
                <br />
                {BUSINESS_INFO.address.cityStatePin}
              </p>
              <p className="side-contact-line">
                Phone: <a href={BUSINESS_INFO.telHref}>{BUSINESS_INFO.phoneDisplay}</a>
                <br />
                Email: <a href={BUSINESS_INFO.mailtoHref}>{BUSINESS_INFO.email}</a>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
