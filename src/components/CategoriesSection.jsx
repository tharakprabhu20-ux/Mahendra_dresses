import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import './CategoriesSection.css';

export default function CategoriesSection({ limit }) {
  const { navigateTo } = useStore();
  const visibleCategories = limit ? CATEGORIES.slice(0, limit) : CATEGORIES;

  return (
    <section id="categories-section" className="categories-section surface-linen">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Curated Collections</span>
          <h2 className="section-title">Explore by Category</h2>
          <p className="section-subtitle">
            From traditional Indian ethnic wear and handblock kurtis to tailored men&apos;s
            shirts, trousers, sweaters, and kids&apos; clothing.
          </p>
        </div>

        <div className="categories-grid">
          {visibleCategories.map((cat) => (
            <div key={cat.id} className="category-card">
              <div className="category-img-wrap">
                <img src={cat.image} alt={cat.name} loading="lazy" className="category-img" />
                <div className="category-overlay" />
              </div>

              <div className="category-content">
                <h3 className="category-title">{cat.name}</h3>
                <p className="category-desc">{cat.description}</p>
                <button
                  type="button"
                  className="btn btn-outline-cream btn-sm category-btn"
                  onClick={() => navigateTo('shop', { category: cat.name })}
                >
                  Explore <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
