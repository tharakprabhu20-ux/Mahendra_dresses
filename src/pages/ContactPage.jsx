import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Instagram,
  Youtube,
  Mail,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from '../config/business';
import { useStore } from '../context/StoreContext';
import './ContactPage.css';

export default function ContactPage() {
  const { showToast } = useStore();
  const [enquiry, setEnquiry] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to get in touch with your store.`
  );

  const handleEnquiryWhatsApp = (e) => {
    e.preventDefault();
    if (!enquiry.name.trim() || !enquiry.message.trim()) {
      showToast('Please enter your name and enquiry message.');
      return;
    }
    const text = `MAHENDRA DRESSES – CUSTOMER ENQUIRY\n\nName: ${enquiry.name.trim()}\nPhone: ${enquiry.phone.trim() || 'Not provided'}\nMessage: ${enquiry.message.trim()}`;
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  const handleEnquiryEmail = () => {
    if (!enquiry.name.trim() || !enquiry.message.trim()) {
      showToast('Please enter your name and enquiry message.');
      return;
    }
    const text = `Name: ${enquiry.name.trim()}\nPhone: ${enquiry.phone.trim() || 'Not provided'}\n\nMessage:\n${enquiry.message.trim()}`;
    window.location.href = buildMailtoUrl(
      `Customer Enquiry — ${enquiry.name.trim()}`,
      text
    );
  };

  return (
    <div className="contact-page surface-linen">
      <div className="shop-banner">
        <div className="container">
          <span className="section-eyebrow">Visit or Reach Out</span>
          <h1 className="shop-title">Contact {BUSINESS_INFO.name}</h1>
          <p className="shop-subtitle">
            We welcome retail shoppers and wholesale buyers in Nandyal and across India.
          </p>
        </div>
      </div>

      <div className="container contact-container">
        <div className="contact-grid">
          {/* Business Details Card */}
          <div className="contact-details-card">
            <h2>Store Address &amp; Channels</h2>

            <div className="contact-block">
              <MapPin size={20} className="contact-block-icon" />
              <div>
                <strong>{BUSINESS_INFO.name}</strong>
                <p>
                  {BUSINESS_INFO.address.line1}
                  <br />
                  {BUSINESS_INFO.address.line2}
                  <br />
                  {BUSINESS_INFO.address.cityStatePin}
                </p>
              </div>
            </div>

            <div className="contact-block">
              <Phone size={20} className="contact-block-icon" />
              <div>
                <strong>Phone &amp; WhatsApp</strong>
                <p>
                  <a href={BUSINESS_INFO.telHref}>{BUSINESS_INFO.phoneDisplay}</a>
                </p>
              </div>
            </div>

            <div className="contact-block">
              <Mail size={20} className="contact-block-icon" />
              <div>
                <strong>Official Business Email</strong>
                <p>
                  <a href={BUSINESS_INFO.mailtoHref} className="email-link">
                    {BUSINESS_INFO.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-cta-grid">
              <a href={BUSINESS_INFO.telHref} className="btn btn-primary btn-sm">
                <Phone size={15} /> Call Now
              </a>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={15} /> WhatsApp Now
              </a>
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-terracotta btn-sm"
              >
                <Instagram size={15} /> Instagram
              </a>
              <a
                href={BUSINESS_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                <Youtube size={15} /> YouTube
              </a>
              <a href={BUSINESS_INFO.mailtoHref} className="btn btn-outline btn-sm">
                <Mail size={15} /> Email Us
              </a>
            </div>
          </div>

          {/* Customer Enquiry Form */}
          <form className="contact-form-card" onSubmit={handleEnquiryWhatsApp}>
            <h2>Send a Customer Enquiry</h2>
            <p className="contact-form-sub">
              Send your question directly via WhatsApp or open an email draft to{' '}
              {BUSINESS_INFO.email}.
            </p>

            <div className="contact-fields">
              <div className="form-field">
                <label htmlFor="c-name">Your Name *</label>
                <input
                  id="c-name"
                  type="text"
                  value={enquiry.name}
                  onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-field">
                <label htmlFor="c-phone">Phone / WhatsApp Number</label>
                <input
                  id="c-phone"
                  type="tel"
                  value={enquiry.phone}
                  onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                  placeholder="10-digit number"
                />
              </div>

              <div className="form-field">
                <label htmlFor="c-msg">Enquiry Message *</label>
                <textarea
                  id="c-msg"
                  rows="4"
                  value={enquiry.message}
                  onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                  placeholder="Ask about product availability, sizing, or store hours..."
                />
              </div>
            </div>

            <div className="contact-form-actions">
              <button type="submit" className="btn btn-whatsapp">
                <MessageCircle size={16} /> Send via WhatsApp
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleEnquiryEmail}
              >
                <Mail size={16} /> Send via Email
              </button>
            </div>
          </form>
        </div>

        {/* Verified Google Map Embed */}
        <div className="map-section">
          <div className="map-header">
            <h2>Find Us in Nandyal</h2>
            <a
              href={BUSINESS_INFO.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              Open in Google Maps <ExternalLink size={14} />
            </a>
          </div>
          <div className="map-frame-wrap">
            <iframe
              title="Mahendra Dresses Location Map"
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}
