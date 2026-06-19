import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';

export default function Login() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.login(username, password);
      login(res.token, res.user);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fill = (u, p) => { setUsername(u); setPassword(p); };

  return (
    <div className="login-split">
      <ThemeToggle className="login-theme-toggle" />

      {/* Left: login form */}
      <div className="login-pane login-form-pane">
        <div className="login-card">
          <h1>Employee Management</h1>
          <p className="muted">Sign in to continue</p>
          <form onSubmit={handleSubmit}>
            <label>Username</label>
            <input value={username} onChange={e => setUsername(e.target.value)} required autoFocus />
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            {error && <div className="error">{error}</div>}
            <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <div className="demo-creds">
            <div className="muted">Demo accounts:</div>
            <button type="button" className="cred-chip" onClick={() => fill('admin', 'admin123')}>
              <b>Admin</b> admin / admin123
            </button>
            <button type="button" className="cred-chip" onClick={() => fill('aarav', 'employee123')}>
              <b>Employee</b> aarav / employee123
            </button>
          </div>
        </div>
      </div>

      {/* Right: employee photo */}
      <div className="login-pane login-photo-pane">
        <img
          className="login-photo"
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80"
          alt="Team at work"
        />
        <div className="login-photo-overlay">
          <h2>Manage your team with ease</h2>
          <p>Track employees, departments, and performance — all in one place.</p>
        </div>
      </div>
    </div>
  );
}
