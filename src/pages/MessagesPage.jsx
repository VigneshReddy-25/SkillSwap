import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Send,
  Search,
  MessageCircle,
  ArrowLeft,
  Compass,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatConversationTime, formatMessageTime } from '../utils/formatters';
import Avatar from '../components/Avatar';

export default function MessagesPage() {
  useDocumentTitle('Messages');
  const { currentUser, getUserById } = useAuth();
  const { conversations, sendMessage, markConversationRead } = useChat();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramConvId = searchParams.get('conversationId');
  const [activeConvId, setActiveConvId] = useState(paramConvId || '');
  const [mobileShowChat, setMobileShowChat] = useState(Boolean(paramConvId));
  const [threadSearch, setThreadSearch] = useState('');
  const [messageText, setMessageText] = useState('');

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (paramConvId) {
      setActiveConvId(paramConvId);
      setMobileShowChat(true);
    }
  }, [paramConvId]);

  useEffect(() => {
    if (!paramConvId && !activeConvId && conversations.length > 0) {
      setActiveConvId(conversations[0].id);
    }
  }, [paramConvId, activeConvId, conversations]);

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConvId) || null,
    [conversations, activeConvId]
  );

  useEffect(() => {
    if (activeConversation?.id) {
      markConversationRead(activeConversation.id);
    }
  }, [activeConversation?.id, markConversationRead]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages?.length]);

  const filteredConversations = useMemo(() => {
    const q = threadSearch.trim().toLowerCase();
    return conversations.filter((conv) => {
      if (!q) return true;
      const partnerId = conv.participants.find((id) => id !== currentUser?.id);
      const partner = getUserById(partnerId);
      const nameMatch = (partner?.name || '').toLowerCase().includes(q);
      const msgMatch = conv.messages.some((m) => m.text.toLowerCase().includes(q));
      return nameMatch || msgMatch;
    });
  }, [conversations, threadSearch, currentUser, getUserById]);

  const activePartner = useMemo(() => {
    if (!activeConversation || !currentUser) return null;
    const partnerId = activeConversation.participants.find((id) => id !== currentUser.id);
    return getUserById(partnerId);
  }, [activeConversation, currentUser, getUserById]);

  const handleSelectThread = (convId) => {
    setActiveConvId(convId);
    setMobileShowChat(true);
    setSearchParams({ conversationId: convId });
    markConversationRead(convId);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!activeConversation || !messageText.trim()) return;
    const result = sendMessage(activeConversation.id, messageText);
    if (result.ok) {
      setMessageText('');
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h1 className="ss-heading h3 mb-1">Messages</h1>
          <p className="small ss-text-muted mb-0">
            Coordinate 1-on-1 skill swap sessions with your peers.
          </p>
        </div>
        <Link to="/explore" className="btn btn-outline-primary btn-sm">
          <Compass size={15} /> Find Peers
        </Link>
      </div>

      {conversations.length === 0 ? (
        <div className="ss-card p-5 text-center my-4">
          <MessageCircle size={42} className="ss-text-muted mb-3" />
          <h5 className="fw-bold mb-2">Your inbox is empty</h5>
          <p className="ss-text-muted small mb-4">
            Browse the Explore directory and click <strong>Message</strong> on any member card to
            propose a skill exchange.
          </p>
          <Link to="/explore" className="btn btn-primary">
            Explore Community Members
          </Link>
        </div>
      ) : (
        <div className="ss-chat-shell row g-0">
          {/* Left Column: Conversation List */}
          <div
            className={`col-md-4 ss-chat-sidebar ${
              mobileShowChat ? 'd-none d-md-flex' : 'd-flex'
            }`}
          >
            <div className="p-3 border-bottom bg-white">
              <div className="input-group input-group-sm">
                <span className="input-group-text bg-light border-end-0 text-muted">
                  <Search size={15} />
                </span>
                <input
                  type="search"
                  className="form-control bg-light border-start-0 ps-0"
                  placeholder="Search conversations..."
                  value={threadSearch}
                  onChange={(e) => setThreadSearch(e.target.value)}
                  aria-label="Search conversations"
                />
              </div>
            </div>

            <div className="ss-chat-thread-list">
              {filteredConversations.length === 0 ? (
                <div className="p-4 text-center small ss-text-muted">
                  No conversations match "{threadSearch}".
                </div>
              ) : (
                filteredConversations.map((conv) => {
                  const partnerId = conv.participants.find((id) => id !== currentUser?.id);
                  const partner = getUserById(partnerId);
                  if (!partner) return null;
                  const lastMsg = conv.messages[conv.messages.length - 1];
                  const unread = conv.unreadBy?.[currentUser.id] || 0;
                  const isActive = conv.id === activeConversation?.id;

                  return (
                    <button
                      key={conv.id}
                      type="button"
                      className={`ss-chat-thread-item ${isActive ? 'active' : ''}`}
                      onClick={() => handleSelectThread(conv.id)}
                    >
                      <Avatar user={partner} size={44} />
                      <div className="flex-grow-1 overflow-hidden">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="fw-bold small text-dark text-truncate">
                            {partner.name}
                          </span>
                          <span className="ss-text-muted flex-shrink-0 ms-2" style={{ fontSize: '0.72rem' }}>
                            {lastMsg ? formatConversationTime(lastMsg.timestamp) : 'New'}
                          </span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center gap-2">
                          <span className="small ss-text-muted text-truncate">
                            {lastMsg
                              ? `${lastMsg.senderId === currentUser.id ? 'You: ' : ''}${lastMsg.text}`
                              : 'Start a conversation...'}
                          </span>
                          {unread > 0 && <span className="ss-unread-dot flex-shrink-0">{unread}</span>}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Active Chat Window */}
          <div
            className={`col-md-8 ss-chat-window ${
              mobileShowChat ? 'd-flex' : 'd-none d-md-flex'
            }`}
          >
            {activeConversation && activePartner ? (
              <>
                <div className="p-3 border-bottom bg-white d-flex align-items-center justify-content-between gap-2">
                  <div className="d-flex align-items-center gap-2">
                    <button
                      type="button"
                      className="btn btn-soft btn-sm d-md-none p-2"
                      onClick={() => setMobileShowChat(false)}
                      aria-label="Back to conversations"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <Avatar user={activePartner} size={40} />
                    <div>
                      <Link
                        to={`/profile/${activePartner.id}`}
                        className="fw-bold text-dark small d-inline-flex align-items-center gap-1"
                      >
                        {activePartner.name} <ExternalLink size={12} className="ss-text-muted" />
                      </Link>
                      <div className="ss-text-muted" style={{ fontSize: '0.75rem' }}>
                        {activePartner.headline || activePartner.location}
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/profile/${activePartner.id}`}
                    className="btn btn-outline-primary btn-sm"
                  >
                    View Profile
                  </Link>
                </div>

                <div className="ss-chat-messages">
                  {activeConversation.messages.length === 0 ? (
                    <div className="m-auto text-center p-4" style={{ maxWidth: '360px' }}>
                      <MessageCircle size={34} className="ss-text-muted mb-2" />
                      <h6 className="fw-bold mb-1">Say hello to {activePartner.name.split(' ')[0]}</h6>
                      <p className="small ss-text-muted mb-0">
                        Introduce yourself, mention which skill you want to swap, and suggest a
                        time to connect.
                      </p>
                    </div>
                  ) : (
                    activeConversation.messages.map((msg) => {
                      const isSent = msg.senderId === currentUser.id;
                      return (
                        <div
                          key={msg.id}
                          className={`d-flex flex-column ${
                            isSent ? 'align-items-end' : 'align-items-start'
                          }`}
                        >
                          <div
                            className={`ss-bubble ${
                              isSent ? 'ss-bubble-sent' : 'ss-bubble-received'
                            }`}
                          >
                            {msg.text}
                          </div>
                          <span
                            className="ss-text-muted mt-1 px-1"
                            style={{ fontSize: '0.7rem' }}
                          >
                            {formatMessageTime(msg.timestamp)}
                          </span>
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="p-3 border-top bg-white d-flex align-items-center gap-2"
                >
                  <input
                    type="text"
                    className="form-control"
                    placeholder={`Message ${activePartner.name.split(' ')[0]}...`}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    aria-label="Type a message"
                  />
                  <button
                    type="submit"
                    className="btn btn-primary px-3"
                    disabled={!messageText.trim()}
                    aria-label="Send message"
                  >
                    <Send size={17} />
                    <span className="d-none d-sm-inline">Send</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="m-auto text-center p-4">
                <MessageCircle size={38} className="ss-text-muted mb-2" />
                <p className="small ss-text-muted mb-0">
                  Select a conversation from the left to view messages.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
