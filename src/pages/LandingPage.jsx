import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  UserPlus,
  Search,
  MessageSquare,
  ShieldCheck,
  Wallet,
  Zap,
  Globe,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSkills } from '../context/SkillContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ExchangeIllustration from '../components/ExchangeIllustration';
import CategoryIcon from '../components/CategoryIcon';
import UserCard from '../components/UserCard';

export default function LandingPage() {
  useDocumentTitle('Your Skills Have Value. Exchange Them');
  const { users, isAuthenticated } = useAuth();
  const { categories } = useSkills();

  const featuredUsers = users.slice(0, 3);

  const categoryCounts = categories.map((cat) => {
    const count = users.reduce(
      (acc, user) =>
        acc + (user.skills || []).filter((s) => s.category === cat.name).length,
      0
    );
    return { ...cat, count };
  });

  return (
    <div>
      {/* Hero Section */}
      <section className="ss-hero-section py-5 py-lg-6">
        <div className="container py-4 py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="ss-pill-badge mb-3">
                <span>Zero Money • 100% Peer-to-Peer Learning</span>
              </div>
              <h1 className="ss-hero-title mb-4">
                Your Skills Have Value.{' '}
                <span className="ss-gradient-text">Exchange Them.</span>
              </h1>
              <p className="fs-5 ss-text-slate mb-4" style={{ maxWidth: '540px' }}>
                Teach what you already know and learn what you have always wanted—directly from
                talented peers around the world without paying a cent.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-4">
                <Link
                  to={isAuthenticated ? '/dashboard' : '/register'}
                  className="btn btn-primary btn-lg"
                >
                  Start Swapping <ArrowRight size={18} />
                </Link>
                {isAuthenticated ? (
                  <Link to="/explore" className="btn btn-outline-primary btn-lg">
                    <Compass size={18} /> Explore Skills
                  </Link>
                ) : (
                  <a href="#community" className="btn btn-outline-primary btn-lg">
                    <Compass size={18} /> Explore Skills
                  </a>
                )}
              </div>

              <div className="d-flex flex-wrap align-items-center gap-4 pt-2 small ss-text-muted">
                <div>
                  <strong className="text-dark fs-6">{users.length}+</strong> active peer mentors
                </div>
                <div>
                  <strong className="text-dark fs-6">6</strong> core skill tracks
                </div>
                <div>
                  <strong className="text-dark fs-6">$0</strong> platform fees
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <ExchangeIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-5 my-3">
        <div className="container py-3">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '620px' }}>
            <span className="text-uppercase fw-bold small" style={{ color: 'var(--ss-indigo)' }}>
              How It Works
            </span>
            <h2 className="ss-heading mt-2 mb-3">Three simple steps to your next skill</h2>
            <p className="ss-text-slate mb-0">
              Skip expensive courses and trade practical knowledge directly with someone who needs
              your expertise.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="ss-card p-4 h-100">
                <div
                  className="ss-icon-tile mb-3"
                  style={{ backgroundColor: '#eef2ff', color: '#4f46e5' }}
                >
                  <UserPlus size={22} />
                </div>
                <div className="small fw-bold ss-text-muted mb-1">Step 01</div>
                <h5 className="fw-bold mb-2">List What You Teach &amp; Want</h5>
                <p className="ss-text-slate small mb-0">
                  Create your profile in minutes by tagging skills you can offer and subjects you
                  are eager to learn, along with your experience level.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="ss-card p-4 h-100">
                <div
                  className="ss-icon-tile mb-3"
                  style={{ backgroundColor: '#f5f3ff', color: '#7c3aed' }}
                >
                  <Search size={22} />
                </div>
                <div className="small fw-bold ss-text-muted mb-1">Step 02</div>
                <h5 className="fw-bold mb-2">Discover Mutual Matches</h5>
                <p className="ss-text-slate small mb-0">
                  Browse community profiles by category, skill, or experience level. SkillSwap
                  highlights two-way swaps where you help each other equally.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="ss-card p-4 h-100">
                <div
                  className="ss-icon-tile mb-3"
                  style={{ backgroundColor: '#ecfdf5', color: '#059669' }}
                >
                  <MessageSquare size={22} />
                </div>
                <div className="small fw-bold ss-text-muted mb-1">Step 03</div>
                <h5 className="fw-bold mb-2">Message &amp; Start Swapping</h5>
                <p className="ss-text-slate small mb-0">
                  Reach out through built-in messaging, agree on session goals, and exchange live
                  walkthroughs, feedback, or language practice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Skill Categories */}
      <section id="categories" className="py-5 bg-white border-top border-bottom">
        <div className="container py-3">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
            <div>
              <span className="text-uppercase fw-bold small" style={{ color: 'var(--ss-indigo)' }}>
                Popular Categories
              </span>
              <h2 className="ss-heading mt-1 mb-0">Explore skills across 6 disciplines</h2>
            </div>
            <Link
              to={isAuthenticated ? '/explore' : '/register'}
              className="btn btn-outline-primary btn-sm align-self-start align-self-md-auto"
            >
              Browse All Skills <ArrowRight size={15} />
            </Link>
          </div>

          <div className="row g-3">
            {categoryCounts.map((cat) => (
              <div key={cat.name} className="col-sm-6 col-lg-4">
                <Link
                  to={isAuthenticated ? `/explore?category=${encodeURIComponent(cat.name)}` : '/register'}
                  className="ss-card ss-card-hover p-4 d-flex align-items-start gap-3 h-100 text-dark"
                >
                  <div
                    className="ss-icon-tile"
                    style={{ backgroundColor: cat.bg, color: cat.color }}
                  >
                    <CategoryIcon name={cat.icon} size={22} />
                  </div>
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <h6 className="fw-bold mb-0">{cat.name}</h6>
                      <span className="badge rounded-pill text-bg-light border small text-dark">
                        {cat.count} skills
                      </span>
                    </div>
                    <p className="small ss-text-muted mb-0">{cat.description}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Community Members */}
      <section id="community" className="py-5 my-3">
        <div className="container py-3">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
            <div>
              <span className="text-uppercase fw-bold small" style={{ color: 'var(--ss-indigo)' }}>
                Featured Members
              </span>
              <h2 className="ss-heading mt-1 mb-0">Meet peers ready to swap today</h2>
            </div>
            <Link
              to={isAuthenticated ? '/explore' : '/register'}
              className="btn btn-primary btn-sm align-self-start align-self-md-auto"
            >
              {isAuthenticated ? 'Open Explore Directory' : 'Join to Connect with Peers'}{' '}
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="row g-4">
            {featuredUsers.map((member) => (
              <div key={member.id} className="col-md-6 col-lg-4">
                <UserCard user={member} showMatch={false} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-5 bg-white border-top">
        <div className="container py-3">
          <div className="row g-4 align-items-center">
            <div className="col-lg-5">
              <span className="text-uppercase fw-bold small" style={{ color: 'var(--ss-indigo)' }}>
                Why SkillSwap
              </span>
              <h2 className="ss-heading mt-2 mb-3">Built for practical, generous learning</h2>
              <p className="ss-text-slate mb-4">
                Whether you are switching careers, sharpening a side-project skill, or practicing a
                new language, peer exchange beats passive video playlists.
              </p>
              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                className="btn btn-primary"
              >
                Create Your Free Profile <ArrowRight size={16} />
              </Link>
            </div>

            <div className="col-lg-7">
              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="ss-card-subtle p-4 h-100">
                    <Wallet size={22} className="mb-2" style={{ color: 'var(--ss-indigo)' }} />
                    <h6 className="fw-bold mb-1">Zero Monetary Cost</h6>
                    <p className="small ss-text-muted mb-0">
                      Knowledge is the only currency. Never pay tuition or subscription markups.
                    </p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="ss-card-subtle p-4 h-100">
                    <Zap size={22} className="mb-2" style={{ color: 'var(--ss-violet)' }} />
                    <h6 className="fw-bold mb-1">Hands-On Feedback</h6>
                    <p className="small ss-text-muted mb-0">
                      Get live code reviews, portfolio critiques, and real conversational practice.
                    </p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="ss-card-subtle p-4 h-100">
                    <Globe size={22} className="mb-2 text-primary" />
                    <h6 className="fw-bold mb-1">Global Community</h6>
                    <p className="small ss-text-muted mb-0">
                      Connect with engineers, designers, marketers, and native speakers worldwide.
                    </p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="ss-card-subtle p-4 h-100">
                    <ShieldCheck size={22} className="mb-2 text-success" />
                    <h6 className="fw-bold mb-1">Clear Skill Levels</h6>
                    <p className="small ss-text-muted mb-0">
                      Filter effortlessly by Beginner, Intermediate, or Advanced expertise.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
