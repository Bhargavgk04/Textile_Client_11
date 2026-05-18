import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const AdminLogin = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const endpoint = isRegister ? '/admin/register' : '/admin/login';
      const { data } = await api.post(endpoint, { username, password });
      localStorage.setItem('adminInfo', JSON.stringify(data));
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || (isRegister ? 'Registration failed' : 'Invalid credentials'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: 'var(--color-bg)'
    }}>
      <div style={{
        backgroundColor: 'var(--color-white)',
        padding: 'var(--spacing-xl)',
        border: '1px solid var(--color-border)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--spacing-md)' }}>
          {isRegister ? 'Admin Setup' : 'Admin Access'}
        </h1>
        
        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          {error && <div style={{ color: 'var(--color-error)', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}
          <div className="form-group">
            <label className="form-label">Username</label>
            <input 
              type="text" 
              className="form-input" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-md)' }} disabled={loading}>
            {loading ? 'Processing...' : (isRegister ? 'Register Admin' : 'Sign In')}
          </button>
        </form>

        <p style={{ marginTop: '1rem', fontSize: '0.8rem', cursor: 'pointer', color: 'var(--color-accent)' }} onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Already have an account? Sign In' : 'First time setup? Register Admin'}
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
