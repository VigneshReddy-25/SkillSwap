import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Edit3,
  Plus,
  Trash2,
  MessageCircle,
  Sparkles,
  Award,
  BookOpen,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSkills } from '../context/SkillContext';
import { useChat } from '../context/ChatContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { computeSwapMatch, getSkillsByType } from '../utils/matching';
import { formatMemberSince } from '../utils/formatters';
import Avatar from '../components/Avatar';
import CategoryIcon from '../components/CategoryIcon';
import SkillModal from '../components/SkillModal';
import ProfileEditModal from '../components/ProfileEditModal';

export default function ProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, getUserById } = useAuth();
  const { deleteSkill, getCategoryMeta } = useSkills();
  const { startConversation } = useChat();

  const isOwnProfile = !id || id === currentUser?.id;
  const profileUser = isOwnProfile ? currentUser : getUserById(id);

  useDocumentTitle(profileUser ? profileUser.name : 'Profile Not Found');

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [skillModalType, setSkillModalType] = useState('Offering');
  const [editingSkill, setEditingSkill] = useState(null);

  const offeredSkills = useMemo(() => getSkillsByType(profileUser, 'Offering'), [profileUser]);
  const wantedSkills = useMemo(() => getSkillsByType(profileUser, 'Learning'), [profileUser]);

  const match = useMemo(() => {
    if (isOwnProfile || !currentUser || !profileUser) return null;
    return computeSwapMatch(currentUser, profileUser);
  }, [isOwnProfile, currentUser, profileUser]);

  if (!profileUser) {
    return (
      <div className="container py-5">
        <div className="ss-card p-5 text-center mx-auto" style={{ maxWidth: '520px' }}>
          <h4 className="fw-bold mb-2">Member Profile Not Found</h4>
          <p className="ss-text-muted small mb-4">
            We could not find a SkillSwap profile matching that ID.
          </p>
          <Link to="/explore" className="btn btn-primary btn-sm">
            <ArrowLeft size={15} /> Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const handleOpenAddSkill = (type) => {
    setEditingSkill(null);
    setSkillModalType(type);
    setSkillModalOpen(true);
  };

  const handleOpenEditSkill = (skill) => {
    setEditingSkill(skill);
    setSkillModalType(skill.type);
    setSkillModalOpen(true);
  };

  const handleMessageUser = () => {
    const convId = startConversation(profileUser.id);
    if (convId) {
      navigate(`/messages?conversationId=${convId}`);
    }
  };

  const renderSkillList = (skills, typeLabel) => {
    if (skills.length === 0) {
      return (
        <div className="p-4 rounded-4 border bg-light text-center">
          <p className="small ss-text-muted mb-2">
            {isOwnProfile
              ? `You haven't added any ${typeLabel.toLowerCase()} skills yet.`
              : `No ${typeLabel.toLowerCase()} skills listed yet.`}
          </p>
          {isOwnProfile && (
            <button
              type="button"
              className="btn btn-outline-primary btn-sm"
              onClick={() => handleOpenAddSkill(typeLabel === 'Offered' ? 'Offering' : 'Learning')}
            >
              <Plus size={14} /> Add {typeLabel === 'Offered' ? 'Offered' : 'Wanted'} Skill
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="d-flex flex-column gap-3">
        {skills.map((skill) => {
          const catMeta = getCategoryMeta(skill.category);
          const levelClass = `ss-level-${(skill.level || 'Beginner').toLowerCase()}`;
          return (
            <div
              key={skill.id}
              className="p-3 rounded-4 border bg-white d-flex flex-column flex-sm-row justify-content-between align-items-sm-start gap-3"
            >
              <div className="d-flex align-items-start gap-3">
                <div
                  className="ss-icon-tile"
                  style={{ width: 42, height: 42, backgroundColor: catMeta.bg, color: catMeta.color }}
                >
                  <CategoryIcon name={catMeta.icon} size={18} />
                </div>
                <div>
                  <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                    <h6 className="fw-bold mb-0">{skill.name}</h6>
                    <span className={`ss-level-badge ${levelClass}`}>{skill.level}</span>
                    <span className="badge rounded-pill text-bg-light border text-dark small">
                      {skill.category}
                    </span>
                  </div>
                  {skill.description && (
                    <p className="small ss-text-slate mb-0">{skill.description}</p>
                  )}
                </div>
              </div>

              {isOwnProfile && (
                <div className="d-flex gap-1 align-self-end align-self-sm-start flex-shrink-0">
                  <button
                    type="button"
                    className="btn btn-soft btn-sm p-2"
                    onClick={() => handleOpenEditSkill(skill)}
                    aria-label={`Edit ${skill.name}`}
                    title="Edit skill"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-soft btn-sm p-2 text-danger"
                    onClick={() => deleteSkill(skill.id)}
                    aria-label={`Delete ${skill.name}`}
                    title="Delete skill"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="container py-4 py-lg-5">
      {!isOwnProfile && (
        <div className="mb-3">
          <Link to="/explore" className="btn btn-soft btn-sm">
            <ArrowLeft size={15} /> Back to Explore
          </Link>
        </div>
      )}

      {/* Profile Header */}
      <div
        className="ss-card p-4 p-lg-5 mb-4"
        style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f5f7ff 100%)' }}
      >
        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-4">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-4">
            <Avatar user={profileUser} size={88} />
            <div>
              <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                <h1 className="ss-heading h2 mb-0">{profileUser.name}</h1>
                <span
                  className={`ss-level-badge ss-level-${(
                    profileUser.experienceLevel || 'Beginner'
                  ).toLowerCase()}`}
                >
                  {profileUser.experienceLevel} Level
                </span>
              </div>
              <p className="fs-6 ss-text-slate fw-medium mb-2">
                {profileUser.headline || 'SkillSwap Community Member'}
              </p>
              <div className="d-flex flex-wrap gap-3 small ss-text-muted">
                <span className="d-inline-flex align-items-center gap-1">
                  <MapPin size={15} /> {profileUser.location || 'Remote'}
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <Calendar size={15} /> Joined {formatMemberSince(profileUser.joinedAt)}
                </span>
              </div>
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2">
            {isOwnProfile ? (
              <>
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={() => setProfileModalOpen(true)}
                >
                  <Edit3 size={16} /> Edit Profile
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleOpenAddSkill('Offering')}
                >
                  <Plus size={16} /> Add Skill
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleMessageUser}
              >
                <MessageCircle size={17} /> Message {profileUser.name.split(' ')[0]}
              </button>
            )}
          </div>
        </div>

        {/* Mutual Match Highlight */}
        {!isOwnProfile && match && (match.theyTeachYou.length > 0 || match.youTeachThem.length > 0) && (
          <div className="mt-4 p-3 rounded-4 bg-white border d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">
            <div className="d-flex align-items-center gap-2">
              <Sparkles size={18} style={{ color: 'var(--ss-indigo)' }} />
              <span className="small fw-semibold text-dark">
                {match.isTwoWay ? 'Great two-way swap match! ' : 'Skill overlap detected: '}
                {match.theyTeachYou.length > 0 && (
                  <span>
                    Teaches <strong>{match.theyTeachYou.map((s) => s.name).join(', ')}</strong>
                  </span>
                )}
                {match.theyTeachYou.length > 0 && match.youTeachThem.length > 0 && ' • '}
                {match.youTeachThem.length > 0 && (
                  <span>
                    Wants <strong>{match.youTeachThem.map((s) => s.name).join(', ')}</strong>
                  </span>
                )}
              </span>
            </div>
            <span className="ss-match-pill align-self-start align-self-md-auto">
              {match.score}% Match
            </span>
          </div>
        )}
      </div>

      {/* Bio Card */}
      <div className="ss-card p-4 mb-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="fw-bold mb-0">About</h5>
          {isOwnProfile && (
            <button
              type="button"
              className="btn btn-soft btn-sm"
              onClick={() => setProfileModalOpen(true)}
            >
              <Edit3 size={14} /> Edit Bio
            </button>
          )}
        </div>
        {profileUser.bio ? (
          <p className="ss-text-slate mb-0">{profileUser.bio}</p>
        ) : (
          <p className="small ss-text-muted mb-0">
            {isOwnProfile
              ? 'Tell the community a bit about your background and how you prefer to run swap sessions.'
              : 'This member has not added a bio yet.'}
          </p>
        )}
      </div>

      {/* Skills Offered & Wanted */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="ss-card p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="d-flex align-items-center gap-2">
                <Award size={20} style={{ color: 'var(--ss-indigo)' }} />
                <h5 className="fw-bold mb-0">Skills Offered ({offeredSkills.length})</h5>
              </div>
              {isOwnProfile && (
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => handleOpenAddSkill('Offering')}
                >
                  <Plus size={14} /> Add Offered
                </button>
              )}
            </div>
            {renderSkillList(offeredSkills, 'Offered')}
          </div>
        </div>

        <div className="col-lg-6">
          <div className="ss-card p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="d-flex align-items-center gap-2">
                <BookOpen size={20} style={{ color: 'var(--ss-violet)' }} />
                <h5 className="fw-bold mb-0">Skills Wanted ({wantedSkills.length})</h5>
              </div>
              {isOwnProfile && (
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => handleOpenAddSkill('Learning')}
                >
                  <Plus size={14} /> Add Wanted
                </button>
              )}
            </div>
            {renderSkillList(wantedSkills, 'Wanted')}
          </div>
        </div>
      </div>

      {isOwnProfile && (
        <>
          <ProfileEditModal
            isOpen={profileModalOpen}
            onClose={() => setProfileModalOpen(false)}
          />
          <SkillModal
            isOpen={skillModalOpen}
            onClose={() => {
              setSkillModalOpen(false);
              setEditingSkill(null);
            }}
            editingSkill={editingSkill}
            defaultType={skillModalType}
          />
        </>
      )}
    </div>
  );
}
