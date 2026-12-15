import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  Compass,
  LayoutDashboard,
  MessageCircle,
  User,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import Avatar from './Avatar';

export default function Navbar() {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const { totalUnreadCount } = useChat();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar navbar-expand-lg sticky-top ss-navbar">
      <div className="container">
        <Link
          className="navbar-brand d-flex align-items-center gap-2 fw-bold text-dark"
          to={isAuthenticated ? '/dashboard' : '/'}
          onClick={closeMenu}
        >
          <span className="ss-brand-mark">
            <ArrowLeftRight size={20} />
          </span>
          <span className="fs-5 tracking-tight">SkillSwap</span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none p-2"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          {isAuthenticated ? (
            <>
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-1">
                <li className="nav-item">
                  <NavLink className="nav-link ss-nav-link" to="/dashboard" onClick={closeMenu}>
                    <LayoutDashboard size={17} /> Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link ss-nav-link" to="/explore" onClick={closeMenu}>
                    <Compass size={17} /> Explore
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link ss-nav-link" to="/messages" onClick={closeMenu}>
                    <MessageCircle size={17} />
                    <span>Messages</span>
                    {totalUnreadCount > 0 && (
                      <span className="ss-unread-dot ms-1">{totalUnreadCount}</span>
                    )}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link ss-nav-link" to="/profile" onClick={closeMenu}>
                    <User size={17} /> My Profile
                  </NavLink>
                </li>
              </ul>

              <div className="d-flex align-items-center gap-3 pt-2 pt-lg-0">
                <Link
                  to="/profile"
                  onClick={closeMenu}
                  className="d-flex align-items-center gap-2 text-dark"
                >
                  <Avatar user={currentUser} size={36} />
                  <div className="d-none d-xl-block lh-sm">
                    <div className="fw-semibold small">{currentUser?.name}</div>
                    <div className="ss-text-muted" style={{ fontSize: '0.75rem' }}>
                      {currentUser?.experienceLevel}
                    </div>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn btn-soft btn-sm"
                >
                  <LogOut size={15} /> Log out
                </button>
              </div>
            </>
          ) : (
            <>
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-1">
                <li className="nav-item">
                  <a className="nav-link ss-nav-link" href="/#how-it-works" onClick={closeMenu}>
                    How It Works
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link ss-nav-link" href="/#categories" onClick={closeMenu}>
                    Categories
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link ss-nav-link" href="/#community" onClick={closeMenu}>
                    Community
                  </a>
                </li>
              </ul>

              <div className="d-flex align-items-center gap-2 pt-2 pt-lg-0">
                <Link to="/login" className="btn btn-outline-primary btn-sm" onClick={closeMenu}>
                  Log in
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm" onClick={closeMenu}>
                  Start Swapping
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
