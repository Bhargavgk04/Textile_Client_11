import { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import './AdminStyles.css';

const STORAGE_KEY = 'admin_category_form';

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [parentCategory, setParentCategory] = useState('');
  const [image, setImage] = useState(null);
  const toast = useToast();
  
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fileInputRef = useRef(null);

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      setName(data.name || '');
      setDescription(data.description || '');
      setParentCategory(data.parentCategory || '');
    }
  }, []);

  useEffect(() => {
    const formData = { name, description, parentCategory };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }, [name, description, parentCategory]);

  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/categories');
      setCategories(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('parentCategory', parentCategory || '');
    if (image) {
      formData.append('image', image);
    }

    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Category updated successfully!');
      } else {
        await api.post('/categories', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Category added successfully!');
      }
      resetForm();
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      toast.error(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await api.delete(`/categories/${id}`);
        toast.success('Category deleted successfully!');
        fetchCategories();
      } catch (err) {
        toast.error(err.response?.data?.message || err.message);
      }
    }
  };

  const handleEdit = (category) => {
    setName(category.name);
    setDescription(category.description);
    setParentCategory(category.parentCategory?._id || category.parentCategory || '');
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setEditingId(category._id);
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setParentCategory('');
    setImage(null);
    setEditingId(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="admin-page">
      <h2>Manage Categories</h2>
      
      {error && <div className="admin-error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="admin-form">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Category Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label className="form-label">Parent Category (Optional)</label>
            <select 
              className="form-input" 
              value={parentCategory} 
              onChange={(e) => setParentCategory(e.target.value)}
            >
              <option value="">None (Top Level)</option>
              {categories
                .filter(c => c._id !== editingId) // Don't let a category be its own parent
                .map(c => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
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
          />
        </div>

        <div className="form-group">
          <label className="form-label">Category Image</label>
          <input 
            type="file" 
            className="form-input" 
            onChange={(e) => setImage(e.target.files[0])} 
            accept="image/*"
            ref={fileInputRef}
          />
          {editingId && <small style={{ color: 'var(--color-accent)' }}>Leave empty to keep current image.</small>}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Saving...' : (editingId ? 'Update Category' : 'Add Category')}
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
              <th>Parent</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category._id}>
                <td>
                  {category.image ? (
                    <img src={category.image} alt={category.name} style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '40px', height: '40px', background: 'var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem' }}>No Img</div>
                  )}
                </td>
                <td>{category.name}</td>
                <td style={{ color: 'var(--color-accent)', fontSize: '0.9rem' }}>
                  {category.parentCategory?.name || 'Top Level'}
                </td>
                <td style={{ fontSize: '0.9rem' }}>{category.description}</td>
                <td>
                  <button onClick={() => handleEdit(category)} className="btn-action edit">Edit</button>
                  <button onClick={() => handleDelete(category._id)} className="btn-action delete">Delete</button>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '1rem' }}>No categories found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCategories;
