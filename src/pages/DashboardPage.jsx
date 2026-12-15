import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Compass,
  Edit3,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Award,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  computeSwapMatch,
  getProfileCompletion,
  getSkillsByType,
} from '../utils/matching';
import { formatConversationTime } from '../utils/formatters';
import Avatar from '../components/Avatar';
import SkillBadge from '../components/SkillBadge';
import UserCard from '../components/UserCard';
import SkillModal from '../components/SkillModal';
import ProfileEditModal from '../components/ProfileEditModal';

export default function DashboardPage() {
  useDocumentTitle('Dashboard');
  const { currentUser, users, getUserById } = useAuth();
  const { conversations, totalUnreadCount } = useChat();

  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [skillModalType, setSkillModalType] = useState('Offering');
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const offeredSkills = useMemo(() => getSkillsByType(currentUser, 'Offering'), [currentUser]);
  const wantedSkills = useMemo(() => getSkillsByType(currentUser, 'Learning'), [currentUser]);
  const completion = useMemo(() => getProfileCompletion(currentUser), [currentUser]);

  const recommendedMembers = useMemo(() => {
    if (!currentUser) return [];
    return users
      .filter((u) => u.id !== currentUser.id)
      .map((user) => ({
        user,
        match: computeSwapMatch(currentUser, user),
      }))
      .sort((a, b) => b.match.score - a.match.score)
      .slice(0, 3);
  }, [users, currentUser]);

  const recentConversations = conversations.slice(0, 3);
  const firstName = currentUser?.name?.split(' ')[0] || 'Learner';

  const openAddSkill = (type) => {
    setSkillModalType(type);
    setSkillModalOpen(true);
  };

  return (
    <div className="container py-4 py-lg-5">
      {/* Welcome Banner */}
      <div className="ss-card p-4 p-lg-5 mb-4" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f5f7ff 100%)' }}>
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <span className="ss-pill-badge mb-3">
              <Sparkles size={14} /> Peer Exchange Workspace
            </span>
            <h1 className="ss-heading mb-2">Welcome back, {firstName}</h1>
            <p className="ss-text-slate mb-0">
              You have <strong>{offeredSkills.length}</strong> skills offered,{' '}
              <strong>{wantedSkills.length}</strong> skills you want to learn, and{' '}
              <strong>{totalUnreadCount}</strong> unread{' '}
              {totalUnreadCount === 1 ? 'message' : 'messages'}.
            </p>
          </div>

          <div className="col-lg-4 d-flex flex-wrap justify-content-lg-end gap-2">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => openAddSkill('Offering')}
            >
              <Plus size={17} /> Add Skill
            </button>
            <Link to="/explore" className="btn btn-outline-primary">
              <Compass size={17} /> Explore Peers
            </Link>
          </div>
        </div>
      </div>

      {/* Top Grid: Profile Completion + Quick Actions + Skills Summary */}
      <div className="row g-4 mb-4">
        <div className="col-lg-4">
          <div className="ss-card p-4 h-100 d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="fw-bold mb-0">Profile Completion</h6>
              <span className="fw-bold" style={{ color: 'var(--ss-indigo)' }}>
                {completion.percent}%
              </span>
            </div>

            <div className="ss-progress mb-3">
              <div className="ss-progress-bar" style={{ width: `${completion.percent}%` }} />
            </div>

            {completion.percent === 100 ? (
              <div className="d-flex align-items-center gap-2 text-success small fw-medium mb-3">
                <CheckCircle2 size={17} />
                Your profile is complete and ready for skill matches!
              </div>
            ) : (
              <div className="mb-3">
                <div className="small ss-text-muted mb-2">Complete these to boost matches:</div>
                <ul className="list-unstyled small ss-text-slate mb-0 d-flex flex-column gap-1">
                  {completion.missing.slice(0, 3).map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-auto d-flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => setProfileModalOpen(true)}
              >
                <Edit3 size={14} /> Edit Profile
              </button>
              <Link to="/profile" className="btn btn-outline-primary btn-sm">
                View My Profile
              </Link>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="ss-card p-4 h-100 d-flex flex-column">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="d-flex align-items-center gap-2">
                <Award size={19} style={{ color: 'var(--ss-indigo)' }} />
                <h6 className="fw-bold mb-0">Skills Offered</h6>
              </div>
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => openAddSkill('Offering')}
              >
                <Plus size={14} /> Add
              </button>
            </div>

            <div className="d-flex flex-wrap gap-2 mb-3">
              {offeredSkills.length > 0 ? (
                offeredSkills.map((skill) => (
                  <SkillBadge key={skill.id} skill={skill} showLevel />
                ))
              ) : (
                <p className="small ss-text-muted mb-0">
                  Add a skill you can teach so peers know what you bring to a swap.
                </p>
              )}
            </div>

            <div className="mt-auto pt-2 border-top border-light-subtle d-flex align-items-center justify-content-between">
              <span className="small ss-text-muted">Total offered</span>
              <span className="fw-bold small">{offeredSkills.length}</span>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="ss-card p-4 h-100 d-flex flex-column">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="d-flex align-items-center gap-2">
                <BookOpen size={19} style={{ color: 'var(--ss-violet)' }} />
                <h6 className="fw-bold mb-0">Skills Wanted</h6>
              </div>
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => openAddSkill('Learning')}
              >
                <Plus size={14} /> Add
              </button>
            </div>

            <div className="d-flex flex-wrap gap-2 mb-3">
              {wantedSkills.length > 0 ? (
                wantedSkills.map((skill) => (
                  <SkillBadge key={skill.id} skill={skill} showLevel />
                ))
              ) : (
                <p className="small ss-text-muted mb-0">
                  List skills you want to learn so SkillSwap can recommend matching mentors.
                </p>
              )}
            </div>

            <div className="mt-auto pt-2 border-top border-light-subtle d-flex align-items-center justify-content-between">
              <span className="small ss-text-muted">Total wanted</span>
              <span className="fw-bold small">{wantedSkills.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Members */}
      <div className="mb-5">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
          <div>
            <h4 className="ss-heading mb-1">Recommended Community Members</h4>
            <p className="small ss-text-muted mb-0">
              Ranked by overlapping skills you want to learn and skills you can teach.
            </p>
          </div>
          <Link to="/explore" className="btn btn-outline-primary btn-sm align-self-start">
            See All Members <ArrowRight size={14} />
          </Link>
        </div>

        <div className="row g-4">
          {recommendedMembers.map(({ user }) => (
            <div key={user.id} className="col-md-6 col-lg-4">
              <UserCard user={user} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row: Recent Conversations + Quick Actions */}
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="ss-card p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h5 className="fw-bold mb-0">Recent Conversations</h5>
              <Link to="/messages" className="small fw-semibold" style={{ color: 'var(--ss-indigo)' }}>
                Open Inbox <ArrowRight size={14} />
              </Link>
            </div>

            {recentConversations.length === 0 ? (
              <div className="text-center py-4">
                <MessageCircle size={32} className="ss-text-muted mb-2" />
                <p className="small ss-text-muted mb-3">
                  No conversations yet. Explore peers and start your first skill swap chat!
                </p>
                <Link to="/explore" className="btn btn-primary btn-sm">
                  Find a Swap Partner
                </Link>
              </div>
            ) : (
              <div className="d-flex flex-column gap-2">
                {recentConversations.map((conv) => {
                  const partnerId = conv.participants.find((id) => id !== currentUser?.id);
                  const partner = getUserById(partnerId);
                  if (!partner) return null;
                  const lastMsg = conv.messages[conv.messages.length - 1];
                  const unread = conv.unreadBy?.[currentUser.id] || 0;

                  return (
                    <Link
                      key={conv.id}
                      to={`/messages?conversationId=${conv.id}`}
                      className="d-flex align-items-center justify-content-between gap-3 p-3 rounded-4 border bg-white text-dark ss-card-hover"
                    >
                      <div className="d-flex align-items-center gap-3 overflow-hidden">
                        <Avatar user={partner} size={44} />
                        <div className="overflow-hidden">
                          <div className="fw-bold small">{partner.name}</div>
                          <div className="small ss-text-muted text-truncate">
                            {lastMsg ? lastMsg.text : 'Conversation started — say hello!'}
                          </div>
                        </div>
                      </div>

                      <div className="d-flex flex-column align-items-end gap-1 flex-shrink-0">
                        <span className="ss-text-muted" style={{ fontSize: '0.72rem' }}>
                          {lastMsg ? formatConversationTime(lastMsg.timestamp) : 'New'}
                        </span>
                        {unread > 0 && <span className="ss-unread-dot">{unread}</span>}
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-4">
          <div className="ss-card p-4 h-100">
            <h5 className="fw-bold mb-3">Quick Actions</h5>
            <div className="d-grid gap-2">
              <Link to="/explore" className="btn btn-outline-primary justify-content-between">
                <span>Discover New Skills</span>
                <Compass size={17} />
              </Link>
              <button
                type="button"
                className="btn btn-outline-primary justify-content-between"
                onClick={() => openAddSkill('Offering')}
              >
                <span>Offer a New Skill</span>
                <Plus size={17} />
              </button>
              <button
                type="button"
                className="btn btn-outline-primary justify-content-between"
                onClick={() => setProfileModalOpen(true)}
              >
                <span>Update Bio &amp; Level</span>
                <Edit3 size={17} />
              </button>
              <Link to="/messages" className="btn btn-soft justify-content-between">
                <span>Go to Messages</span>
                <MessageCircle size={17} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <SkillModal
        isOpen={skillModalOpen}
        onClose={() => setSkillModalOpen(false)}
        defaultType={skillModalType}
      />

      <ProfileEditModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />
    </div>
  );
}
