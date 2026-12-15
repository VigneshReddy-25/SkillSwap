import { Link, useNavigate } from 'react-router-dom';
import { MapPin, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { computeSwapMatch, getSkillsByType } from '../utils/matching';
import Avatar from './Avatar';
import SkillBadge from './SkillBadge';

export default function UserCard({ user, showMatch = true }) {
  const { currentUser, isAuthenticated } = useAuth();
  const { startConversation } = useChat();
  const navigate = useNavigate();

  const offered = getSkillsByType(user, 'Offering');
  const wanted = getSkillsByType(user, 'Learning');
  const match = showMatch && currentUser ? computeSwapMatch(currentUser, user) : null;

  const handleMessage = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const convId = startConversation(user.id);
    if (convId) {
      navigate(`/messages?conversationId=${convId}`);
    }
  };

  return (
    <div className="ss-card ss-card-hover p-4 h-100 d-flex flex-column">
      <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
        <div className="d-flex align-items-center gap-3">
          <Avatar user={user} size={52} />
          <div>
            <h5 className="fw-bold mb-0 fs-6 text-dark">{user.name}</h5>
            <div className="small ss-text-slate">{user.headline || 'Community Member'}</div>
            <div className="d-flex align-items-center gap-2 mt-1">
              <span className="small ss-text-muted d-inline-flex align-items-center gap-1">
                <MapPin size={13} /> {user.location || 'Remote'}
              </span>
            </div>
          </div>
        </div>
        <span
          className={`ss-level-badge ss-level-${(user.experienceLevel || 'Beginner').toLowerCase()}`}
        >
          {user.experienceLevel}
        </span>
      </div>

      {match?.isTwoWay && (
        <div className="mb-3">
          <span className="ss-match-pill">
            <Sparkles size={13} /> Mutual Swap Match
          </span>
        </div>
      )}

      {user.bio && (
        <p
          className="small ss-text-slate mb-3"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {user.bio}
        </p>
      )}

      <div className="mb-3">
        <div className="text-uppercase fw-bold ss-text-muted mb-2" style={{ fontSize: '0.7rem' }}>
          Skills Offered
        </div>
        <div className="d-flex flex-wrap gap-1">
          {offered.length > 0 ? (
            offered.slice(0, 3).map((skill) => (
              <SkillBadge key={skill.id} skill={skill} compact />
            ))
          ) : (
            <span className="small ss-text-muted">None listed yet</span>
          )}
          {offered.length > 3 && (
            <span className="small ss-text-muted align-self-center ms-1">
              +{offered.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="mb-4">
        <div className="text-uppercase fw-bold ss-text-muted mb-2" style={{ fontSize: '0.7rem' }}>
          Wants to Learn
        </div>
        <div className="d-flex flex-wrap gap-1">
          {wanted.length > 0 ? (
            wanted.slice(0, 3).map((skill) => (
              <SkillBadge key={skill.id} skill={skill} compact />
            ))
          ) : (
            <span className="small ss-text-muted">Open to suggestions</span>
          )}
          {wanted.length > 3 && (
            <span className="small ss-text-muted align-self-center ms-1">
              +{wanted.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="mt-auto d-flex gap-2 pt-2 border-top border-light-subtle">
        <Link
          to={isAuthenticated ? `/profile/${user.id}` : '/login'}
          className="btn btn-outline-primary btn-sm flex-grow-1"
        >
          View Profile <ArrowRight size={14} />
        </Link>
        {(!currentUser || currentUser.id !== user.id) && (
          <button
            type="button"
            onClick={handleMessage}
            className="btn btn-primary btn-sm flex-grow-1"
          >
            <MessageCircle size={14} /> Message
          </button>
        )}
      </div>
    </div>
  );
}
