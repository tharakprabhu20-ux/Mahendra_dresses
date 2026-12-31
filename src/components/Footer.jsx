import React from 'react';
import { Phone, Mail, MessageCircle, Instagram, Youtube, MapPin } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';
import { useStore } from '../context/StoreContext';
import './Footer.css';

const FOOTER_CATEGORIES = [
  "Men's Wear",
  "Women's Wear",
  "Kids' Wear",
  'Kurtis',
  'Shirts',
  'Trousers',
  'Sweaters',
  'Traditional Wear',
  'New Arrivals',
];

export default function Footer() {
  const { navigateTo } = useStore();

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to connect with your team.`
  );

  return (
    <footer className="site-footer surface-wood-warm">
      <div className="heritage-divider" />
      <div className="container footer-grid">
        {/* Brand & About */}
        <div className="footer-col">
          <div className="footer-brand">
            <span className="footer-monogram">MD</span>
            <div>
              <h3>{BUSINESS_INFO.name}</h3>
              <span className="footer-tagline">{BUSINESS_INFO.tagline}</span>
            </div>
          </div>
          <p className="footer-about">
            {BUSINESS_INFO.type} in Nandyal, Andhra Pradesh. Offering quality clothing
            collections across Men&apos;s, Women&apos;s, and Kids&apos; wear with direct
            WhatsApp ordering and bulk purchase enquiries.
          </p>
          <div className="footer-socials">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
            <a
              href={BUSINESS_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href={BUSINESS_INFO.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              title="YouTube"
            >
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Shopping Categories */}
        <div className="footer-col">
          <h4>Shopping Categories</h4>
          <ul className="footer-links">
            {FOOTER_CATEGORIES.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => navigateTo('shop', { category: cat })}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links & Policies */}
        <div className="footer-col">
          <h4>Information &amp; Policies</h4>
          <ul className="footer-links">
            <li>
              <button type="button" onClick={() => navigateTo('about')}>
                About Us
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigateTo('wholesale')}>
                Wholesale &amp; Bulk Orders
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigateTo('contact')}>
                Contact Us
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigateTo('privacy')}>
                Privacy Policy
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigateTo('shipping')}>
                Shipping Policy
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigateTo('returns')}>
                Return Policy
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigateTo('terms')}>
                Terms &amp; Conditions
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigateTo('admin')}>
                Admin Portal
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-col">
          <h4>Contact Information</h4>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={16} />
              <span>{BUSINESS_INFO.address.full}</span>
            </li>
            <li>
              <Phone size={16} />
              <a href={BUSINESS_INFO.telHref}>{BUSINESS_INFO.phoneDisplay}</a>
            </li>
            <li>
              <Mail size={16} />
              <a href={BUSINESS_INFO.mailtoHref} className="footer-email">
                {BUSINESS_INFO.email}
              </a>
            </li>
            <li>
              <MessageCircle size={16} />
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp: +91 {BUSINESS_INFO.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Instagram: {BUSINESS_INFO.instagramProfileName}</p>
        </div>
      </div>
    </footer>
  );
}
