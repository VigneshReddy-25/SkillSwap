import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSkills } from '../context/SkillContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function RegisterPage() {
  useDocumentTitle('Create Account');
  const { register, isAuthenticated } = useAuth();
  const { experienceLevels } = useSkills();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [location, setLocation] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('Beginner');
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const result = register({
      name,
      email,
      password,
      location,
      experienceLevel,
    });

    if (!result.ok) {
      setError(result.error);
      return;
    }

    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="ss-auth-wrapper py-5">
      <div className="container py-2">
        <div className="row justify-content-center">
          <div className="col-md-9 col-lg-6">
            <div className="ss-card p-4 p-md-5">
              <div className="text-center mb-4">
                <h2 className="ss-heading mb-2">Join SkillSwap</h2>
                <p className="ss-text-muted small mb-0">
                  Create your free account and start exchanging knowledge with peers.
                </p>
              </div>

              {error && (
                <div className="alert alert-danger py-2 small mb-3" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="reg-name" className="form-label">
                    Full Name *
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    className="form-control"
                    placeholder="e.g., Jordan Taylor"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="reg-email" className="form-label">
                    Email address *
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    className="form-control"
                    placeholder="jordan@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-sm-6">
                    <label htmlFor="reg-password" className="form-label">
                      Password *
                    </label>
                    <input
                      id="reg-password"
                      type="password"
                      className="form-control"
                      placeholder="At least 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-sm-6">
                    <label htmlFor="reg-confirm" className="form-label">
                      Confirm Password *
                    </label>
                    <input
                      id="reg-confirm"
                      type="password"
                      className="form-control"
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-sm-6">
                    <label htmlFor="reg-location" className="form-label">
                      Location
                    </label>
                    <input
                      id="reg-location"
                      type="text"
                      className="form-control"
                      placeholder="e.g., Austin, USA"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                  <div className="col-sm-6">
                    <label htmlFor="reg-level" className="form-label">
                      Experience Level
                    </label>
                    <select
                      id="reg-level"
                      className="form-select"
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                    >
                      {experienceLevels.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100 mb-3">
                  <UserPlus size={17} /> Create Account
                </button>
              </form>

              <div className="text-center small ss-text-muted">
                Already have an account?{' '}
                <Link to="/login" className="fw-semibold" style={{ color: 'var(--ss-indigo)' }}>
                  Log in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
