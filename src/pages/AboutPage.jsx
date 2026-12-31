import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';
import { useStore } from '../context/StoreContext';
import './AboutPage.css';

export default function AboutPage() {
  const { navigateTo } = useStore();

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to know more about your clothing collections and wholesale services.`
  );

  return (
    <div className="about-page surface-linen">
      <div className="shop-banner">
        <div className="container">
          <span className="section-eyebrow">Our Identity &amp; Service</span>
          <h1 className="shop-title">About {BUSINESS_INFO.name}</h1>
          <p className="shop-subtitle">
            {BUSINESS_INFO.type} in Nandyal, Andhra Pradesh — bringing together traditional
            Indian silhouettes and modern everyday apparel.
          </p>
        </div>
      </div>

      <div className="container about-container">
        <div className="about-split">
          <div className="about-img-wrap">
            <img
              src="./images/about-showroom.jpg"
              alt="Mahendra Dresses showroom shelves and clothing inventory"
            />
          </div>

          <div className="about-content">
            <span className="section-eyebrow">Vintage Village Elegance Meets Modern Fashion</span>
            <h2>Quality Clothing Distribution for Every Generation</h2>
            <p>
              Managed by <strong>{BUSINESS_INFO.instagramProfileName}</strong>,{' '}
              {BUSINESS_INFO.name} operates as a dedicated clothing wholesale distributor
              located near KVR Hospital Line, Nandyal Hotel Pallas Pride Back Side, Nandyal,
              Andhra Pradesh.
            </p>
            <p>
              Our focus is straightforward: offering a wide, thoughtfully curated selection of
              clothing across men&apos;s, women&apos;s, and children&apos;s wear while
              providing responsive, personal customer service for both individual buyers and
              wholesale trade partners.
            </p>

            <ul className="about-pillars">
              <li>
                <CheckCircle2 size={18} />
                <span>
                  <strong>Clothing Distribution:</strong> Reliable wholesale supply for retail
                  stores, boutiques, and bulk buyers.
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>
                  <strong>Wide Clothing Selection:</strong> Men&apos;s shirts &amp; trousers,
                  women&apos;s kurtis &amp; traditional wear, sweaters, casual wear, and kids&apos;
                  clothing.
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>
                  <strong>Dedicated Wholesale Enquiries:</strong> Direct coordination on
                  WhatsApp and email for bulk requirements.
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>
                  <strong>Personal Customer Service:</strong> Clear sizing, colour, and stock
                  confirmation directly with our Nandyal team.
                </span>
              </li>
            </ul>

            <div className="about-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigateTo('shop', { category: 'All' })}
              >
                Explore Collections <ArrowRight size={16} />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
