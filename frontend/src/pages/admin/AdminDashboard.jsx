import { useEffect, useState } from 'react';
import { ShoppingBag, LayoutDashboard, TrendingUp, Package } from 'lucide-react';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    recentProducts: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch dashboard stats', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    
    // Set up real-time refresh (every 30 seconds)
    const interval = setInterval(fetchStats, 30000);
    
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--color-accent)', fontStyle: 'italic' }}>Loading dashboard data...</div>;
  }

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: <ShoppingBag size={24} />,
      color: 'var(--color-text)',
    },
    {
      title: 'Categories',
      value: stats.totalCategories,
      icon: <LayoutDashboard size={24} />,
      color: 'var(--color-accent)',
    },
    {
      title: 'System Status',
      value: 'Online',
      icon: <TrendingUp size={24} />,
      color: 'var(--color-success)',
    },
  ];

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '3rem', fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
        <TrendingUp size={32} color="var(--color-accent)" />
        Dashboard Overview
      </h1>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem',
        marginBottom: '4rem'
      }}>
        {statCards.map((stat, index) => (
          <div 
            key={index}
            style={{
              backgroundColor: 'var(--color-white)',
              padding: '2rem',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.02)';
            }}
          >
            <div>
              <p style={{ color: 'var(--color-accent)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                {stat.title}
              </p>
              <h2 style={{ fontSize: '2.5rem', margin: 0, color: stat.color, fontFamily: 'var(--font-serif)' }}>
                {stat.value}
              </h2>
            </div>
            <div style={{ 
              backgroundColor: 'var(--color-bg)', 
              padding: '1rem', 
              borderRadius: '50%',
              color: stat.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '1.8rem' }}>
          <Package size={24} color="var(--color-accent)" />
          Recently Added Products
        </h2>
        
        {stats.recentProducts.length > 0 ? (
          <div style={{ 
            backgroundColor: 'var(--color-white)', 
            border: '1px solid var(--color-border)',
            overflowX: 'auto'
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)' }}>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--color-accent)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em' }}>Product</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--color-accent)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em' }}>Category</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--color-accent)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em' }}>Price</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--color-accent)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em' }}>Added On</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentProducts.map((product) => (
                  <tr key={product._id} style={{ borderBottom: '1px solid var(--color-border)', transition: 'background-color 0.2s ease' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-bg)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {product.images && product.images.length > 0 ? (
                          <img src={product.images[0].url} alt={product.name} style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--color-border)' }} />
                        ) : (
                          <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--color-bg)', borderRadius: '4px', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Package size={20} color="var(--color-accent)" />
                          </div>
                        )}
                        <span style={{ fontWeight: '500', fontFamily: 'var(--font-serif)', fontSize: '1.1rem' }}>{product.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--color-accent)' }}>{product.category?.name || 'Uncategorized'}</td>
                    <td style={{ padding: '1rem 1.5rem', fontFamily: 'var(--font-sans)', fontWeight: '500' }}>${product.price?.toFixed(2)}</td>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--color-accent)', fontSize: '0.9rem' }}>
                      {new Date(product.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ padding: '3rem', textAlign: 'center', border: '1px dashed var(--color-border)', backgroundColor: 'var(--color-white)' }}>
             <Package size={48} color="var(--color-accent-light)" style={{ marginBottom: '1rem' }} />
             <p style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>No products found in the database.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
