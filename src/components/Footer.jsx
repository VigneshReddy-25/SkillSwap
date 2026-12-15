import { Link } from 'react-router-dom';
import { ArrowLeftRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Footer() {
  const { isAuthenticated } = useAuth();

  return (
    <footer className="ss-footer py-5 mt-auto">
      <div className="container">
        <div className="row g-4 justify-content-between">
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 fw-bold text-dark mb-3">
              <span className="ss-brand-mark" style={{ width: 32, height: 32 }}>
                <ArrowLeftRight size={17} />
              </span>
              <span className="fs-5">SkillSwap</span>
            </div>
            <p className="ss-text-muted small mb-0" style={{ maxWidth: '320px' }}>
              A peer-to-peer skill exchange platform where makers, designers, and lifelong learners
              grow together without money changing hands.
            </p>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="fw-bold small text-uppercase ss-text-muted mb-3">Platform</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <a href="/#how-it-works" className="ss-text-slate">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/#categories" className="ss-text-slate">
                  Categories
                </a>
              </li>
              <li>
                <Link to={isAuthenticated ? '/explore' : '/register'} className="ss-text-slate">
                  Explore Skills
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="fw-bold small text-uppercase ss-text-muted mb-3">Account</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              {isAuthenticated ? (
                <>
                  <li>
                    <Link to="/dashboard" className="ss-text-slate">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link to="/profile" className="ss-text-slate">
                      My Profile
                    </Link>
                  </li>
                  <li>
                    <Link to="/messages" className="ss-text-slate">
                      Messages
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/login" className="ss-text-slate">
                      Log in
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" className="ss-text-slate">
                      Create Account
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <hr className="my-4 border-light-subtle" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small ss-text-muted">
          <span>&copy; {new Date().getFullYear()} SkillSwap. Peer-to-peer knowledge exchange.</span>
          <span>Zero fees. Pure learning.</span>
        </div>
      </div>
    </footer>
  );
}
