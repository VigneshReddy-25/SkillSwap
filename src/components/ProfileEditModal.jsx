import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSkills } from '../context/SkillContext';
import Avatar from './Avatar';

export default function ProfileEditModal({ isOpen, onClose }) {
  const { currentUser, updateProfile } = useAuth();
  const { experienceLevels } = useSkills();

  const [name, setName] = useState('');
  const [headline, setHeadline] = useState('');
  const [location, setLocation] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('Intermediate');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen || !currentUser) return;
    setError('');
    setName(currentUser.name || '');
    setHeadline(currentUser.headline || '');
    setLocation(currentUser.location || '');
    setExperienceLevel(currentUser.experienceLevel || 'Intermediate');
    setAvatarUrl(currentUser.avatarUrl || '');
    setBio(currentUser.bio || '');
  }, [isOpen, currentUser]);

  if (!isOpen || !currentUser) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }

    updateProfile({
      name,
      headline,
      location,
      experienceLevel,
      avatarUrl,
      bio,
    });
    onClose();
  };

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      role="dialog"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
      onClick={onClose}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content border-0 rounded-4 shadow-lg">
          <div className="modal-header border-bottom-0 pb-0 px-4 pt-4">
            <h5 className="modal-title fw-bold">Edit Profile</h5>
            <button
              type="button"
              className="btn btn-soft btn-sm p-2"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body px-4 py-3">
              {error && (
                <div className="alert alert-danger py-2 small mb-3" role="alert">
                  {error}
                </div>
              )}

              <div className="d-flex align-items-center gap-3 p-3 rounded-4 bg-light mb-3">
                <Avatar
                  user={{ ...currentUser, name: name || currentUser.name, avatarUrl }}
                  size={60}
                />
                <div className="flex-grow-1">
                  <label htmlFor="profile-avatar-url" className="form-label mb-1">
                    Avatar Image URL (optional)
                  </label>
                  <input
                    id="profile-avatar-url"
                    type="url"
                    className="form-control form-control-sm"
                    placeholder="https://example.com/avatar.jpg (leave blank for initials)"
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label htmlFor="profile-name" className="form-label">
                    Full Name *
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="profile-headline" className="form-label">
                    Headline / Role
                  </label>
                  <input
                    id="profile-headline"
                    type="text"
                    className="form-control"
                    placeholder="e.g., Frontend Developer & Mentor"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label htmlFor="profile-location" className="form-label">
                    Location
                  </label>
                  <input
                    id="profile-location"
                    type="text"
                    className="form-control"
                    placeholder="e.g., Bengaluru, India"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="profile-experience" className="form-label">
                    Overall Experience Level
                  </label>
                  <select
                    id="profile-experience"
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

              <div className="mb-2">
                <label htmlFor="profile-bio" className="form-label">
                  About / Bio
                </label>
                <textarea
                  id="profile-bio"
                  rows={4}
                  className="form-control"
                  placeholder="Tell peers what you love teaching and what you are excited to learn next..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer border-top-0 px-4 pb-4 pt-2">
              <button type="button" className="btn btn-soft" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
