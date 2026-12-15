import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSkills } from '../context/SkillContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { computeSwapMatch } from '../utils/matching';
import UserCard from '../components/UserCard';

export default function ExplorePage() {
  useDocumentTitle('Explore Skills');
  const { users, currentUser } = useAuth();
  const { categories, experienceLevels } = useSkills();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [skillFocus, setSkillFocus] = useState('All');
  const [mutualOnly, setMutualOnly] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedLevel('All');
    setSkillFocus('All');
    setMutualOnly(false);
    if (searchParams.has('category')) {
      setSearchParams({});
    }
  };

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return users
      .filter((u) => u.id !== currentUser?.id)
      .map((user) => ({
        user,
        match: computeSwapMatch(currentUser, user),
      }))
      .filter(({ user, match }) => {
        if (mutualOnly && !match.isTwoWay) {
          return false;
        }

        if (selectedLevel !== 'All') {
          const matchesUserLevel = user.experienceLevel === selectedLevel;
          const matchesSkillLevel = (user.skills || []).some(
            (s) => s.level === selectedLevel
          );
          if (!matchesUserLevel && !matchesSkillLevel) return false;
        }

        if (selectedCategory !== 'All') {
          const hasCategory = (user.skills || []).some((s) => {
            const catOk = s.category === selectedCategory;
            const typeOk = skillFocus === 'All' || s.type === skillFocus;
            return catOk && typeOk;
          });
          if (!hasCategory) return false;
        } else if (skillFocus !== 'All') {
          const hasType = (user.skills || []).some((s) => s.type === skillFocus);
          if (!hasType) return false;
        }

        if (q) {
          const nameMatch = (user.name || '').toLowerCase().includes(q);
          const headlineMatch = (user.headline || '').toLowerCase().includes(q);
          const locationMatch = (user.location || '').toLowerCase().includes(q);
          const skillMatch = (user.skills || []).some(
            (s) =>
              (s.name || '').toLowerCase().includes(q) ||
              (s.category || '').toLowerCase().includes(q) ||
              (s.description || '').toLowerCase().includes(q)
          );
          if (!nameMatch && !headlineMatch && !locationMatch && !skillMatch) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => b.match.score - a.match.score);
  }, [
    users,
    currentUser,
    searchQuery,
    selectedCategory,
    selectedLevel,
    skillFocus,
    mutualOnly,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedLevel !== 'All' ||
    skillFocus !== 'All' ||
    mutualOnly;

  return (
    <div className="container py-4 py-lg-5">
      <div className="mb-4">
        <h1 className="ss-heading mb-2">Explore Community Skills</h1>
        <p className="ss-text-slate mb-0">
          Search by name or skill, narrow down by category and experience level, and message your
          ideal swap partner.
        </p>
      </div>

      {/* Search Bar */}
      <div className="ss-card p-3 mb-4">
        <div className="row g-2 align-items-center">
          <div className="col">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 text-muted">
                <Search size={18} />
              </span>
              <input
                type="search"
                className="form-control border-start-0 ps-0"
                placeholder="Search by user name, skill (e.g., React, UI/UX, Spanish), or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search users and skills"
              />
            </div>
          </div>
          {hasActiveFilters && (
            <div className="col-auto">
              <button type="button" className="btn btn-soft" onClick={resetFilters}>
                <RotateCcw size={15} /> Reset
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="row g-4">
        {/* Filter Sidebar */}
        <aside className="col-lg-3">
          <div className="ss-card p-4 sticky-lg-top" style={{ top: '88px' }}>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="d-flex align-items-center gap-2 fw-bold">
                <SlidersHorizontal size={17} style={{ color: 'var(--ss-indigo)' }} />
                <span>Filters</span>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn-link btn-sm p-0 text-decoration-none"
                  onClick={resetFilters}
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="filter-category" className="form-label">
                Category
              </label>
              <select
                id="filter-category"
                className="form-select form-select-sm"
                value={selectedCategory}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedCategory(val);
                  if (val === 'All') {
                    setSearchParams({});
                  } else {
                    setSearchParams({ category: val });
                  }
                }}
              >
                <option value="All">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label htmlFor="filter-level" className="form-label">
                Experience Level
              </label>
              <select
                id="filter-level"
                className="form-select form-select-sm"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
              >
                <option value="All">All Levels</option>
                {experienceLevels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label htmlFor="filter-focus" className="form-label">
                Skill Listing Type
              </label>
              <select
                id="filter-focus"
                className="form-select form-select-sm"
                value={skillFocus}
                onChange={(e) => setSkillFocus(e.target.value)}
              >
                <option value="All">Offering &amp; Learning</option>
                <option value="Offering">Offering (Teaching)</option>
                <option value="Learning">Learning (Seeking)</option>
              </select>
            </div>

            <div className="form-check form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                id="filter-mutual"
                checked={mutualOnly}
                onChange={(e) => setMutualOnly(e.target.checked)}
              />
              <label className="form-check-label small fw-semibold" htmlFor="filter-mutual">
                Mutual two-way matches only
              </label>
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <section className="col-lg-9">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <span className="small ss-text-muted fw-medium">
              Showing <strong className="text-dark">{filteredUsers.length}</strong>{' '}
              {filteredUsers.length === 1 ? 'member' : 'members'}
            </span>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="ss-card p-5 text-center">
              <Users size={40} className="ss-text-muted mb-3" />
              <h5 className="fw-bold mb-2">No matching community members found</h5>
              <p className="ss-text-muted small mb-4">
                Try broadening your search keywords or clearing one of the active filters.
              </p>
              <button type="button" className="btn btn-primary btn-sm" onClick={resetFilters}>
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {filteredUsers.map(({ user }) => (
                <div key={user.id} className="col-md-6">
                  <UserCard user={user} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
