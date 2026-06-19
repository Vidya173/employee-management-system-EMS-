import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">✦ EMS</Link>
        <div className="nav-links">
          <NavLink to="/employees">Employees</NavLink>
        </div>
        <div className="nav-user">
          <ThemeToggle />
          <span className="user-chip">
            {user.username} <span className="role-tag">{user.role}</span>
          </span>
          <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}
