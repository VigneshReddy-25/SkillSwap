import { useState } from 'react';
import { Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { LogIn, Eye, EyeOff, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function LoginPage() {
  useDocumentTitle('Log In');
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate(from, { replace: true });
  };

  const handleDemoLogin = (demoEmail, demoPassword) => {
    setError('');
    setEmail(demoEmail);
    setPassword(demoPassword);
    const result = login(demoEmail, demoPassword);
    if (result.ok) {
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="ss-auth-wrapper py-5">
      <div className="container py-3">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-5">
            <div className="ss-card p-4 p-md-5">
              <div className="text-center mb-4">
                <h2 className="ss-heading mb-2">Welcome back</h2>
                <p className="ss-text-muted small mb-0">
                  Sign in to manage your skills and message your swap partners.
                </p>
              </div>

              {error && (
                <div className="alert alert-danger py-2 small mb-3" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="login-email" className="form-label">
                    Email address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="login-password" className="form-label">
                    Password
                  </label>
                  <div className="input-group">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      className="form-control"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary border"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100 mb-3">
                  <LogIn size={17} /> Log In
                </button>
              </form>

              <div className="p-3 rounded-4 bg-light border mb-3">
                <div className="d-flex align-items-center gap-1 small fw-bold text-dark mb-2">
                  <Sparkles size={14} style={{ color: 'var(--ss-indigo)' }} />
                  Quick Demo Accounts
                </div>
                <div className="d-grid gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm justify-content-between"
                    onClick={() => handleDemoLogin('aarav@skillswap.demo', 'password123')}
                  >
                    <span>Aarav Mehta (React &harr; UI/UX)</span>
                    <span className="small opacity-75">Demo Login</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm justify-content-between"
                    onClick={() => handleDemoLogin('maya@skillswap.demo', 'password123')}
                  >
                    <span>Maya Lin (UI/UX &harr; React)</span>
                    <span className="small opacity-75">Demo Login</span>
                  </button>
                </div>
                <div className="ss-text-muted mt-2" style={{ fontSize: '0.75rem' }}>
                  Credentials: <code>aarav@skillswap.demo</code> / <code>password123</code>
                </div>
              </div>

              <div className="text-center small ss-text-muted">
                New to SkillSwap?{' '}
                <Link to="/register" className="fw-semibold" style={{ color: 'var(--ss-indigo)' }}>
                  Create an account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
