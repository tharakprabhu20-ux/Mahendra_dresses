import React from 'react';
import {
  ArrowRight,
  PackageCheck,
  Store,
  MessageCircle,
  Phone,
  Instagram,
  Mail,
} from 'lucide-react';
import Hero from '../components/Hero';
import CategoriesSection from '../components/CategoriesSection';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';
import './HomePage.css';

export default function HomePage() {
  const { navigateTo } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about your clothing collections.`
  );

  return (
    <div className="home-page">
      <Hero />
      <div className="heritage-divider" />

      {/* Promotional Section */}
      <section className="promo-section">
        <div className="container promo-grid">
          <div className="promo-text">
            <span className="section-eyebrow">Wholesale &amp; Retail Excellence</span>
            <h2 className="promo-heading">Your Destination for Quality Clothing.</h2>
            <p className="promo-copy">
              At {BUSINESS_INFO.name}, we bring together timeless Indian craftsmanship and
              contemporary everyday apparel. As a trusted {BUSINESS_INFO.type.toLowerCase()} in
              Nandyal, we serve both individual shoppers and retail cloth merchants looking for
              dependable variety across men&apos;s, women&apos;s, and children&apos;s wear.
            </p>
            <div className="promo-highlights">
              <div className="promo-pill">
                <Store size={18} />
                <span>Wholesale Availability Across Categories</span>
              </div>
              <div className="promo-pill">
                <PackageCheck size={18} />
                <span>Direct WhatsApp Ordering &amp; Bulk Enquiries</span>
              </div>
            </div>
            <div className="promo-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigateTo('shop', { category: 'All' })}
              >
                Browse Full Catalogue <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigateTo('wholesale')}
              >
                Wholesale Enquiries
              </button>
            </div>
          </div>

          <div className="promo-visual">
            <img
              src="./images/about-showroom.jpg"
              alt="Mahendra Dresses wholesale clothing display and textile shelves"
              className="promo-img"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <CategoriesSection />

      {/* Featured / New Arrivals */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Fresh From Our Collection</span>
            <h2 className="section-title">New Arrivals &amp; Highlights</h2>
            <p className="section-subtitle">
              Selected pieces from our demo catalogue — choose your size and colour, add to cart,
              and send your order directly on WhatsApp.
            </p>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="featured-footer">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigateTo('shop', { category: 'All' })}
            >
              View All Products <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Wholesale & Bulk Orders Banner */}
      <section className="wholesale-banner surface-wood-warm">
        <div className="container wholesale-banner-inner">
          <div className="wholesale-banner-text">
            <span className="eyebrow-light">B2B &amp; Trade Distribution</span>
            <h2>WHOLESALE &amp; BULK ORDERS</h2>
            <p>
              Stocking a boutique, family garment store, or festive counter? Connect directly with{' '}
              {BUSINESS_INFO.name} in Nandyal for bulk clothing availability across kurtis,
              men&apos;s shirts, trousers, sweaters, traditional wear, and kids&apos; collections.
            </p>
          </div>
          <div className="wholesale-banner-actions">
            <button
              type="button"
              className="btn btn-terracotta"
              onClick={() => navigateTo('wholesale')}
            >
              Enquire for Wholesale <ArrowRight size={16} />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-cream"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Professional Contact Us Strip */}
      <section className="contact-strip surface-linen">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Connect With Us</span>
            <h2 className="section-title">Contact {BUSINESS_INFO.name}</h2>
            <p className="section-subtitle">{BUSINESS_INFO.address.full}</p>
          </div>

          <div className="contact-options-grid">
            <a href={BUSINESS_INFO.telHref} className="contact-option-card">
              <div className="contact-icon-circle">
                <Phone size={22} />
              </div>
              <h3>Call Now</h3>
              <p>{BUSINESS_INFO.phoneDisplay}</p>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-option-card"
            >
              <div className="contact-icon-circle whatsapp">
                <MessageCircle size={22} />
              </div>
              <h3>WhatsApp</h3>
              <p>+91 {BUSINESS_INFO.phoneDisplay}</p>
            </a>

            <a
              href={BUSINESS_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-option-card"
            >
              <div className="contact-icon-circle instagram">
                <Instagram size={22} />
              </div>
              <h3>Instagram</h3>
              <p>@mahendra_dresses_offical_</p>
            </a>

            <a href={BUSINESS_INFO.mailtoHref} className="contact-option-card">
              <div className="contact-icon-circle">
                <Mail size={22} />
              </div>
              <h3>Email</h3>
              <p className="email-break">{BUSINESS_INFO.email}</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
