import { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import './AdminStyles.css';

const STORAGE_KEY = 'admin_product_form';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const toast = useToast();
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [inStock, setInStock] = useState(true);
  const [size, setSize] = useState('');
  const [weight, setWeight] = useState('');
  const [gsm, setGsm] = useState('');
  const [image, setImage] = useState(null);
  
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef(null);

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      setName(data.name || '');
      setPrice(data.price || '');
      setDescription(data.description || '');
      setCategory(data.category || '');
      setInStock(data.inStock !== undefined ? data.inStock : true);
      setSize(data.size || '');
      setWeight(data.weight || '');
      setGsm(data.gsm || '');
    }
  }, []);

  useEffect(() => {
    const formData = { name, price, description, category, inStock, size, weight, gsm };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }, [name, price, description, category, inStock, size, weight, gsm]);

  const fetchData = async () => {
    try {
      const [productRes, categoryRes] = await Promise.all([
        api.get('/products'),
        api.get('/categories')
      ]);
      setProducts(productRes.data);
      setCategories(categoryRes.data);
      if (categoryRes.data.length > 0 && !category) {
        setCategory(categoryRes.data[0]._id);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('inStock', inStock);
    formData.append('size', size);
    formData.append('weight', weight);
    formData.append('gsm', gsm);
    formData.append('availability', inStock ? 'In Stock' : 'Out of Stock');
    if (image) {
      formData.append('image', image);
    }

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Product updated successfully!');
      } else {
        if (!image) {
          throw new Error("Please select an image for the new product.");
        }
        await api.post('/products', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Product added successfully!');
      }
      
      resetForm();
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      toast.error(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${id}`);
        toast.success('Product deleted successfully!');
        fetchData();
      } catch (err) {
        toast.error(err.response?.data?.message || err.message);
      }
    }
  };

  const handleEdit = (product) => {
    setName(product.name);
    setPrice(product.price);
    setDescription(product.description);
    setCategory(product.category._id || product.category);
    setInStock(product.inStock);
    setSize(product.size || '');
    setWeight(product.weight || '');
    setGsm(product.gsm || '');
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setEditingId(product._id);
  };

  const resetForm = () => {
    setName('');
    setPrice('');
    setDescription('');
    if (categories.length > 0) setCategory(categories[0]._id);
    setInStock(true);
    setSize('');
    setWeight('');
    setGsm('');
    setImage(null);
    setEditingId(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="admin-page">
      <h2>Manage Products</h2>
      
      {error && <div className="admin-error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="admin-form">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Product Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label className="form-label">Price (₹)</label>
            <input 
              type="number" 
              className="form-input" 
              value={price} 
              onChange={(e) => setPrice(e.target.value)} 
              step="0.01"
              required 
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Size</label>
            <input 
              type="text" 
              className="form-input" 
              value={size} 
              onChange={(e) => setSize(e.target.value)} 
              placeholder="e.g. 70x140 cm"
              required 
            />
          </div>
          <div className="form-group">
            <label className="form-label">Weight</label>
            <input 
              type="text" 
              className="form-input" 
              value={weight} 
              onChange={(e) => setWeight(e.target.value)} 
              placeholder="e.g. 500g"
              required 
            />
          </div>
          <div className="form-group">
            <label className="form-label">GSM</label>
            <input 
              type="number" 
              className="form-input" 
              value={gsm} 
              onChange={(e) => setGsm(e.target.value)} 
              placeholder="e.g. 450"
              required 
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select 
              className="form-input" 
              value={category} 
              onChange={(e) => setCategory(e.target.value)} 
              required
            >
              <option value="" disabled>Select a category</option>
              {categories.map(c => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Stock Status</label>
            <select 
              className="form-input" 
              value={inStock} 
              onChange={(e) => setInStock(e.target.value === 'true')}
            >
              <option value="true">In Stock</option>
              <option value="false">Out of Stock</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea 
            className="form-input" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            rows="3"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Product Image</label>
          <input 
            type="file" 
            className="form-input" 
            onChange={(e) => setImage(e.target.files[0])} 
            accept="image/*"
            ref={fileInputRef}
          />
          {editingId && <small style={{ color: 'var(--color-accent)' }}>Leave empty to keep the existing image.</small>}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Saving...' : (editingId ? 'Update Product' : 'Add Product')}
          </button>
          {editingId && (
            <button type="button" className="btn-outline" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="admin-table-container mt-lg">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>
                  <img src={product.image} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                </td>
                <td>{product.name}</td>
                <td>{product.category?.name}</td>
                <td>₹{product.price.toFixed(2)}</td>
                <td>
                  <span style={{ color: product.inStock ? 'var(--color-success)' : 'var(--color-error)' }}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td>
                  <button onClick={() => handleEdit(product)} className="btn-action edit">Edit</button>
                  <button onClick={() => handleDelete(product._id)} className="btn-action delete">Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '1rem' }}>No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProducts;
