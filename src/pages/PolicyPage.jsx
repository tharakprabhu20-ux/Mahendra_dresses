import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO } from '../config/business';

const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Information We Collect',
        body: `When you prepare an order or enquiry on the ${BUSINESS_INFO.name} website, details such as your name, phone number, WhatsApp number, delivery address, and selected items are formatted locally in your browser so you can send them directly to our official WhatsApp or email.`,
      },
      {
        heading: 'Local Storage',
        body: 'Your shopping cart and wishlist are saved in your browser local storage for convenience. We do not sell or share your personal details with third-party advertisers.',
      },
      {
        heading: 'Contact for Privacy Questions',
        body: `For any privacy-related queries, please contact ${BUSINESS_INFO.name} at ${BUSINESS_INFO.email} or call ${BUSINESS_INFO.phoneDisplay}.`,
      },
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    sections: [
      {
        heading: 'Order Confirmation & Dispatch',
        body: `Orders placed via WhatsApp are reviewed by ${BUSINESS_INFO.name} for stock and size availability. Dispatch timelines and courier or transport details are shared directly on WhatsApp once confirmed.`,
      },
      {
        heading: 'Delivery Charges',
        body: 'Standard retail delivery charges (when applicable) are displayed in your cart summary. Wholesale and bulk transport charges are confirmed individually based on destination and parcel weight.',
      },
    ],
  },
  returns: {
    title: 'Return & Exchange Policy',
    sections: [
      {
        heading: 'Eligibility',
        body: `If you receive a damaged or incorrect item, please notify ${BUSINESS_INFO.name} on WhatsApp (+91 ${BUSINESS_INFO.phoneDisplay}) or email (${BUSINESS_INFO.email}) with your Order Reference and clear photos within 48 hours of delivery.`,
      },
      {
        heading: 'Condition of Items',
        body: 'Returned or exchanged garments must be unused, unwashed, and in original packaging with tags intact.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      {
        heading: 'Order Acceptance',
        body: `Submitting an order summary on this website prepares a WhatsApp message for ${BUSINESS_INFO.name}. Orders are only confirmed after our team verifies stock availability and confirms the order with you.`,
      },
      {
        heading: 'Pricing & Catalogue',
        body: 'Demo products and prices are displayed for catalog demonstration until updated with live store inventory. Wholesale pricing and bulk terms are discussed directly with our Nandyal distribution team.',
      },
    ],
  },
};

export default function PolicyPage({ type = 'privacy' }) {
  const { navigateTo } = useStore();
  const policy = POLICIES[type] || POLICIES.privacy;

  return (
    <div className="surface-linen" style={{ paddingBlock: '2.5rem 4.5rem' }}>
      <div className="container" style={{ maxWidth: '820px' }}>
        <button
          type="button"
          className="back-link"
          onClick={() => navigateTo('home')}
        >
          <ArrowLeft size={16} /> Back to Home
        </button>

        <div
          style={{
            backgroundColor: 'var(--cream-light)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          }}
        >
          <span className="section-eyebrow">{BUSINESS_INFO.name}</span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: 'var(--forest)', margin: '0.4rem 0 1.5rem' }}>
            {policy.title}
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {policy.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 style={{ fontSize: '1.35rem', color: 'var(--forest)', marginBottom: '0.45rem' }}>
                  {sec.heading}
                </h2>
                <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
