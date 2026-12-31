import React, { useState } from 'react';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  MessageCircle,
  Phone,
  Mail,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', page: 'home', category: 'All' },
  { label: 'Shop', page: 'shop', category: 'All' },
  { label: 'Men', page: 'shop', category: "Men's Wear" },
  { label: 'Women', page: 'shop', category: "Women's Wear" },
  { label: 'Kids', page: 'shop', category: "Kids' Wear" },
  { label: 'New Arrivals', page: 'shop', category: 'New Arrivals' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export default function Navbar() {
  const {
    activePage,
    selectedCategory,
    searchQuery,
    setSearchQuery,
    totalItems,
    setIsCartOpen,
    navigateTo,
  } = useStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [logoTapCount, setLogoTapCount] = useState(0);

  const handleLogoClick = () => {
    const next = logoTapCount + 1;
    if (next >= 5) {
      setLogoTapCount(0);
      navigateTo('admin');
      return;
    }
    setLogoTapCount(next);
    window.clearTimeout(window.__mdLogoTapTimer);
    window.__mdLogoTapTimer = window.setTimeout(() => setLogoTapCount(0), 2000);
    navigateTo('home', { category: 'All' });
  };

  const handleNavClick = (item) => {
    setMobileOpen(false);
    navigateTo(item.page, item.category !== undefined ? { category: item.category } : {});
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    setSearchOpen(false);
    navigateTo('shop', { category: 'All' });
  };

  const isActive = (item) => {
    if (item.page !== activePage) return false;
    if (item.page === 'shop') {
      return selectedCategory === item.category;
    }
    return true;
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about your clothing collections.`
  );

  return (
    <header className="site-header">
      {/* Top Announcement Bar */}
      <div className="announcement-bar">
        <div className="container announcement-inner">
          <span>
            {BUSINESS_INFO.type} · Nandyal, Andhra Pradesh
          </span>
          <div className="announcement-links">
            <a href={BUSINESS_INFO.telHref} aria-label="Call Mahendra Dresses">
              <Phone size={13} /> {BUSINESS_INFO.phoneDisplay}
            </a>
            <a href={BUSINESS_INFO.mailtoHref} aria-label="Email Mahendra Dresses">
              <Mail size={13} /> {BUSINESS_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="navbar-main">
        <div className="container navbar-inner">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <button
            type="button"
            className="brand-logo"
            onClick={handleLogoClick}
          >
            <span className="brand-monogram" aria-hidden="true">MD</span>
            <span className="brand-text">
              <span className="brand-name">Mahendra Dresses</span>
              <span className="brand-sub">Nandyal · Est. Heritage</span>
            </span>
          </button>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`nav-link ${isActive(item) ? 'active' : ''}`}
                onClick={() => handleNavClick(item)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Search products"
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <Search size={20} />
            </button>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn whatsapp-icon-btn"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
            >
              <MessageCircle size={20} />
            </a>

            <button
              type="button"
              className="icon-btn cart-btn"
              aria-label={`Open shopping cart with ${totalItems} items`}
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="search-drawer">
            <form className="container search-form" onSubmit={handleSearchSubmit}>
              <Search size={18} className="search-input-icon" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search kurtis, shirts, trousers, sweaters, kids wear..."
                aria-label="Search products"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchQuery('')}
                >
                  Clear
                </button>
              )}
              <button type="submit" className="btn btn-primary btn-sm">
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <form className="mobile-search-form" onSubmit={handleSearchSubmit}>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Go
            </button>
          </form>

          <div className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`mobile-nav-link ${isActive(item) ? 'active' : ''}`}
                onClick={() => handleNavClick(item)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => {
                setMobileOpen(false);
                navigateTo('wholesale');
              }}
            >
              Wholesale & Bulk Orders
            </button>
          </div>

          <div className="mobile-drawer-footer">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <MessageCircle size={16} /> WhatsApp Shop
            </a>
            <a href={BUSINESS_INFO.telHref} className="btn btn-outline btn-sm">
              <Phone size={16} /> Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
