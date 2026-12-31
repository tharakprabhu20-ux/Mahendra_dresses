import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { DELIVERY_CONFIG } from '../config/business';

const StoreContext = createContext(null);

const CART_STORAGE_KEY = 'mahendra_dresses_cart_v1';
const WISHLIST_STORAGE_KEY = 'mahendra_dresses_wishlist_v1';

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_STORAGE_KEY, []));
  const [activePage, setActivePage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  // Sync with browser hash for back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;
      if (hash.startsWith('product/')) {
        const id = hash.replace('product/', '');
        setSelectedProductId(id);
        setActivePage('product');
      } else {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__mdToastTimer);
    window.__mdToastTimer = window.setTimeout(() => setToast(null), 3200);
  };

  const navigateTo = (page, options = {}) => {
    if (options.category !== undefined) {
      setSelectedCategory(options.category);
    }
    if (options.productId !== undefined) {
      setSelectedProductId(options.productId);
      window.location.hash = `product/${options.productId}`;
    } else {
      window.location.hash = page;
    }
    setActivePage(page);
    setIsCartOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product, size, color, quantity = 1) => {
    const chosenSize = size || product.sizes[0];
    const chosenColor = color || product.colors[0]?.name || 'Standard';
    const itemKey = `${product.id}__${chosenSize}__${chosenColor}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          category: product.category,
          size: chosenSize,
          color: chosenColor,
          quantity,
        },
      ];
    });
    showToast(`Added "${product.name}" (${chosenSize}, ${chosenColor}) to cart`);
  };

  const removeFromCart = (itemKey) => {
    setCart((prev) => prev.filter((item) => item.key !== itemKey));
  };

  const updateCartQuantity = (itemKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return next;
    });
  };

  const totals = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryCharge =
      !DELIVERY_CONFIG.enabled || subtotal === 0 || subtotal >= DELIVERY_CONFIG.freeAbove
        ? 0
        : DELIVERY_CONFIG.standardCharge;
    const grandTotal = subtotal + deliveryCharge;
    return { totalItems, subtotal, deliveryCharge, grandTotal };
  }, [cart]);

  const value = {
    cart,
    wishlist,
    activePage,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    selectedProductId,
    isCartOpen,
    setIsCartOpen,
    toast,
    showToast,
    navigateTo,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    ...totals,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
