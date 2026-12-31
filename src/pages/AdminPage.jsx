import React, { useState } from 'react';
import {
  Lock,
  LogOut,
  PlusCircle,
  Upload,
  Trash2,
  Download,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Eye,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../config/business';
import './AdminPage.css';

const COLOR_HEX_MAP = {
  Cream: '#F5EBDD',
  Olive: '#737B53',
  'Forest Green': '#283C30',
  Terracotta: '#A45E43',
  'Warm Brown': '#806044',
  Beige: '#E8D9C5',
  Black: '#1E1E1E',
  White: '#FFFFFF',
  Maroon: '#6B2428',
  Navy: '#1E2D40',
};

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 720;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AdminPage() {
  const {
    products,
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    addProduct,
    updateProduct,
    toggleProductStock,
    deleteProduct,
    resetCatalog,
    navigateTo,
    showToast,
  } = useStore();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Kurtis',
    parentCategory: "Women's Wear",
    price: '',
    stockStatus: 'in-stock',
    sizes: 'S, M, L, XL',
    colors: 'Terracotta, Cream, Olive',
    fabric: '100% Cotton',
    description: '',
    imagePreview: '',
    imageUrl: '',
    isNewArrival: true,
  });

  const handleLogin = (e) => {
    e.preventDefault();
    const ok = loginAdmin(username, password);
    if (!ok) {
      setLoginError('Invalid username or password. Please check your admin credentials.');
    } else {
      setLoginError('');
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setNewItem((prev) => ({ ...prev, imagePreview: compressed }));
      showToast('Image uploaded and optimized');
    } catch {
      showToast('Could not process the selected image file');
    }
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newItem.name.trim() || !newItem.price) {
      showToast('Please enter a product name and price');
      return;
    }
    const chosenImage =
      newItem.imagePreview || newItem.imageUrl.trim() || './images/prod-womens-kurti.jpg';

    const parsedSizes = newItem.sizes
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedColors = newItem.colors
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean)
      .map((name) => ({
        name,
        hex: COLOR_HEX_MAP[name] || '#806044',
      }));

    const isAvailable = newItem.stockStatus !== 'no-stock';
    const stockLabel =
      newItem.stockStatus === 'no-stock'
        ? 'No Stock (Out of Stock)'
        : newItem.stockStatus === 'limited'
        ? 'Limited Stock'
        : 'In Stock (Retail & Wholesale)';

    const product = {
      id: `md-${Date.now().toString().slice(-6)}`,
      name: newItem.name.trim(),
      category: newItem.category,
      parentCategory: newItem.parentCategory,
      price: Number(newItem.price),
      isNewArrival: newItem.isNewArrival,
      inStock: isAvailable,
      stockLabel,
      sizes: parsedSizes.length ? parsedSizes : ['Free Size'],
      colors: parsedColors.length ? parsedColors : [{ name: 'Standard', hex: '#806044' }],
      images: [chosenImage],
      description:
        newItem.description.trim() ||
        `${newItem.name.trim()} — freshly stocked at Mahendra Dresses, Nandyal.`,
      fabric: newItem.fabric.trim() || 'Cotton Blend',
      care: 'Gentle wash recommended.',
      isDemo: false,
    };

    addProduct(product);
    setNewItem({
      name: '',
      category: 'Kurtis',
      parentCategory: "Women's Wear",
      price: '',
      stockStatus: 'in-stock',
      sizes: 'S, M, L, XL',
      colors: 'Terracotta, Cream, Olive',
      fabric: '100% Cotton',
      description: '',
      imagePreview: '',
      imageUrl: '',
      isNewArrival: true,
    });
  };

  const handleExportCatalog = () => {
    const fileContent = `export const CATEGORIES = ${JSON.stringify(CATEGORIES, null, 2)};\n\nexport const PRODUCTS = ${JSON.stringify(products, null, 2)};\n`;
    const blob = new Blob([fileContent], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'catalog.js';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded updated catalog.js');
  };

  if (!isAdminLoggedIn) {
    return (
      <div className="admin-page surface-linen">
        <div className="container admin-login-wrap">
          <form className="admin-login-card" onSubmit={handleLogin}>
            <div className="admin-lock-badge">
              <Lock size={24} />
            </div>
            <h1>Admin Portal Login</h1>
            <p>
              Sign in to upload daily stock images, update prices, and manage available or
              out-of-stock items for Mahendra Dresses.
            </p>

            {loginError && <div className="admin-error-box">{loginError}</div>}

            <div className="form-field">
              <label htmlFor="admin-user">Username</label>
              <input
                id="admin-user"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                autoComplete="username"
              />
            </div>

            <div className="form-field">
              <label htmlFor="admin-pass">Password</label>
              <input
                id="admin-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="btn btn-primary admin-login-btn">
              Sign In to Admin Portal
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page surface-linen">
      <div className="admin-topbar surface-wood-warm">
        <div className="container admin-topbar-inner">
          <div>
            <span className="eyebrow-light">Mahendra Dresses · Store Management</span>
            <h1>Daily Stock &amp; Inventory Portal</h1>
          </div>
          <div className="admin-top-actions">
            <button
              type="button"
              className="btn btn-outline-cream btn-sm"
              onClick={() => navigateTo('shop', { category: 'All' })}
            >
              <Eye size={15} /> View Live Shop
            </button>
            <button
              type="button"
              className="btn btn-terracotta btn-sm"
              onClick={handleExportCatalog}
            >
              <Download size={15} /> Export catalog.js
            </button>
            <button
              type="button"
              className="btn btn-outline-cream btn-sm"
              onClick={logoutAdmin}
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container admin-container">
        <div className="admin-info-note">
          <strong>How updates work:</strong> Changes you upload or edit here appear immediately
          in this browser&apos;s storefront. Because the site is hosted statically on GitHub
          Pages, use <strong>Export catalog.js</strong> and replace{' '}
          <code>src/data/catalog.js</code> when you want to publish daily stock updates to all
          visitors.
        </div>

        {/* Upload New Daily Stock */}
        <form className="admin-upload-card" onSubmit={handleCreateProduct}>
          <h2>
            <PlusCircle size={20} /> Upload Daily Stock Item
          </h2>

          <div className="admin-form-grid">
            <div className="form-field">
              <label htmlFor="up-name">Product Name *</label>
              <input
                id="up-name"
                type="text"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                placeholder="e.g., Pure Cotton Printed Kurti"
              />
            </div>

            <div className="form-field">
              <label htmlFor="up-price">Price (₹) *</label>
              <input
                id="up-price"
                type="number"
                min="1"
                value={newItem.price}
                onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                placeholder="e.g., 799"
              />
            </div>

            <div className="form-field">
              <label htmlFor="up-cat">Category</label>
              <select
                id="up-cat"
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
              >
                {CATEGORIES.filter((c) => c.name !== 'New Arrivals').map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="up-stock">Stock Status</label>
              <select
                id="up-stock"
                value={newItem.stockStatus}
                onChange={(e) => setNewItem({ ...newItem, stockStatus: e.target.value })}
              >
                <option value="in-stock">Available Stock (In Stock)</option>
                <option value="limited">Limited Stock</option>
                <option value="no-stock">No Stock (Out of Stock)</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="up-sizes">Available Sizes (comma separated)</label>
              <input
                id="up-sizes"
                type="text"
                value={newItem.sizes}
                onChange={(e) => setNewItem({ ...newItem, sizes: e.target.value })}
                placeholder="S, M, L, XL, XXL"
              />
            </div>

            <div className="form-field">
              <label htmlFor="up-colors">Available Colours (comma separated)</label>
              <input
                id="up-colors"
                type="text"
                value={newItem.colors}
                onChange={(e) => setNewItem({ ...newItem, colors: e.target.value })}
                placeholder="Cream, Olive, Terracotta"
              />
            </div>

            <div className="form-field">
              <label htmlFor="up-file">Upload Product Photo (Phone / PC)</label>
              <label className="file-upload-box" htmlFor="up-file">
                <Upload size={17} />
                <span>
                  {newItem.imagePreview ? 'Photo Ready (Click to change)' : 'Choose Image File'}
                </span>
                <input
                  id="up-file"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  hidden
                />
              </label>
            </div>

            <div className="form-field">
              <label htmlFor="up-url">Or Image URL / Path (Optional)</label>
              <input
                id="up-url"
                type="text"
                value={newItem.imageUrl}
                onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
                placeholder="./images/prod-womens-kurti.jpg"
              />
            </div>

            <div className="form-field full-span">
              <label htmlFor="up-desc">Description &amp; Fabric Notes</label>
              <textarea
                id="up-desc"
                rows="2"
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                placeholder="Short description of fabric, fit, and wholesale/retail availability..."
              />
            </div>
          </div>

          {newItem.imagePreview && (
            <div className="upload-preview-row">
              <img src={newItem.imagePreview} alt="Upload preview" />
              <span>Preview ready to publish</span>
            </div>
          )}

          <div className="admin-submit-row">
            <label className="inline-check">
              <input
                type="checkbox"
                checked={newItem.isNewArrival}
                onChange={(e) => setNewItem({ ...newItem, isNewArrival: e.target.checked })}
              />
              Mark as New Arrival
            </label>
            <button type="submit" className="btn btn-primary">
              <PlusCircle size={17} /> Add to Daily Stock
            </button>
          </div>
        </form>

        {/* Inventory Management Table */}
        <div className="admin-inventory-card">
          <div className="inventory-header">
            <h2>Manage Stock &amp; Prices ({products.length} items)</h2>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={resetCatalog}
            >
              <RotateCcw size={14} /> Reset Default Demo Catalog
            </button>
          </div>

          <div className="inventory-table-wrap">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price (₹)</th>
                  <th>Stock Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="inv-product-cell">
                        <img src={item.images[0]} alt={item.name} />
                        <div>
                          <strong>{item.name}</strong>
                          <span>{item.sizes.join(', ')}</span>
                        </div>
                      </div>
                    </td>
                    <td>{item.category}</td>
                    <td>
                      <input
                        type="number"
                        className="inv-price-input"
                        value={item.price}
                        aria-label={`Price for ${item.name}`}
                        onChange={(e) =>
                          updateProduct(item.id, { price: Number(e.target.value) || 0 })
                        }
                      />
                      <span className="inv-price-formatted">{formatINR(item.price)}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className={`stock-toggle-btn ${item.inStock ? 'in' : 'out'}`}
                        onClick={() => toggleProductStock(item.id)}
                      >
                        {item.inStock ? (
                          <>
                            <CheckCircle2 size={14} /> Available Stock
                          </>
                        ) : (
                          <>
                            <XCircle size={14} /> No Stock
                          </>
                        )}
                      </button>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="inv-delete-btn"
                        aria-label={`Delete ${item.name}`}
                        onClick={() => deleteProduct(item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
