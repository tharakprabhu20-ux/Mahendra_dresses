import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { DELIVERY_CONFIG, ADMIN_CREDENTIALS } from '../config/business';
import { PRODUCTS as DEFAULT_PRODUCTS } from '../data/catalog';

const StoreContext = createContext(null);

const CART_STORAGE_KEY = 'mahendra_dresses_cart_v1';
const WISHLIST_STORAGE_KEY = 'mahendra_dresses_wishlist_v1';
const CATALOG_STORAGE_KEY = 'mahendra_dresses_catalog_v1';
const ADMIN_SESSION_KEY = 'mahendra_dresses_admin_auth_v1';

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() =>
    readStorage(CATALOG_STORAGE_KEY, DEFAULT_PRODUCTS)
  );
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() =>
    readStorage(ADMIN_SESSION_KEY, false)
  );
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
      window.localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(isAdminLoggedIn));
    } catch {
      // Ignore storage quota errors
    }
  }, [isAdminLoggedIn]);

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
    handleHashChange();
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

  // Admin Actions
  const loginAdmin = (username, password) => {
    if (
      username.trim() === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      setIsAdminLoggedIn(true);
      showToast('Logged in to Mahendra Dresses Admin Portal');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    showToast('Logged out of Admin Portal');
  };

  const addProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Uploaded "${newProduct.name}" to store catalog`);
  };

  const updateProduct = (productId, updates) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...updates } : p))
    );
    showToast('Product updated');
  };

  const toggleProductStock = (productId) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextStock = !p.inStock;
        return {
          ...p,
          inStock: nextStock,
          stockLabel: nextStock ? 'In Stock (Retail & Wholesale)' : 'No Stock (Out of Stock)',
        };
      })
    );
    showToast('Stock status updated');
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast('Product removed from catalog');
  };

  const resetCatalog = () => {
    setProducts(DEFAULT_PRODUCTS);
    showToast('Catalog reset to default items');
  };

  // Cart Actions
  const addToCart = (product, size, color, quantity = 1) => {
    if (!product.inStock) {
      showToast('This item is currently out of stock');
      return;
    }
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
    products,
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    addProduct,
    updateProduct,
    toggleProductStock,
    deleteProduct,
    resetCatalog,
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
