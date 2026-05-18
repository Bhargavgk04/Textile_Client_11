import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Package, FolderTree, LogOut, LayoutDashboard } from 'lucide-react';
import './AdminLayout.css';

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // We will clear auth state here later
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout-container">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Link to="/admin">DEV TEXTILE</Link>
          <span className="admin-badge">Admin Panel</span>
        </div>
        
        <nav className="admin-nav">
          <Link to="/admin" className="admin-nav-link">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/admin/products" className="admin-nav-link">
            <Package size={20} />
            <span>Products</span>
          </Link>
          <Link to="/admin/categories" className="admin-nav-link">
            <FolderTree size={20} />
            <span>Categories</span>
          </Link>
        </nav>

        <div className="admin-sidebar-footer">
          <button className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="admin-main-content">
        <div className="admin-topbar">
          <h2>Welcome, Admin</h2>
          <Link to="/" className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>View Store</Link>
        </div>
        <div className="admin-content-inner">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
