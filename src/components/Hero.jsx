import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import './Hero.css';

export default function Hero() {
  const { navigateTo } = useStore();

  const scrollToCategories = () => {
    const el = document.getElementById('categories-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateTo('shop', { category: 'All' });
    }
  };

  return (
    <section className="hero-section" aria-label="Featured Collection">
      <div className="hero-media">
        <img
          src="./images/hero-fashion.jpg"
          alt="Mahendra Dresses — Vintage Village Elegance Meets Modern Fashion"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />
      </div>

      <div className="container hero-content animate-in">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>Vintage Village Elegance Meets Modern Fashion</span>
        </div>

        <h1 className="hero-title">Discover Fashion. Celebrate Tradition.</h1>

        <p className="hero-subtitle">
          Explore quality clothing collections for every style, every age and every occasion.
        </p>

        <div className="hero-cta-group">
          <button
            type="button"
            className="btn btn-terracotta"
            onClick={() => navigateTo('shop', { category: 'All' })}
          >
            SHOP COLLECTION <ArrowRight size={16} />
          </button>

          <button
            type="button"
            className="btn btn-outline-cream"
            onClick={scrollToCategories}
          >
            EXPLORE CATEGORIES
          </button>
        </div>
      </div>
    </section>
  );
}
