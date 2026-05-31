import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <h1 className="glow-text">Laulaak</h1>
        </Link>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/audio">Audio Bayanaat</Link></li>
          <li><Link to="/video">Video Bayanaat</Link></li>
          {user ? (
            <>
              {user.role === 'admin' && (
                <li><Link to="/admin" className="admin-link">Dashboard</Link></li>
              )}
              <li>
                <button onClick={handleLogout} className="logout-btn" title="Logout">
                  <LogOut size={18} />
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link to="/login" className="login-link">
                <UserIcon size={18} /> Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
