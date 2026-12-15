import { useState } from 'react';
import { getInitials } from '../utils/formatters';

export default function Avatar({ user, size = 48, className = '' }) {
  const [imgError, setImgError] = useState(false);

  const showImage = Boolean(user?.avatarUrl) && !imgError;
  const bg = user?.avatarBg || '#eef2ff';
  const color = user?.avatarColor || '#4338ca';
  const fontSize = Math.max(12, Math.round(size * 0.36));

  return (
    <div
      className={`ss-avatar ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: bg,
        color,
        fontSize: `${fontSize}px`,
      }}
      aria-label={user?.name || 'User avatar'}
    >
      {showImage ? (
        <img
          src={user.avatarUrl}
          alt={user.name || 'User'}
          onError={() => setImgError(true)}
        />
      ) : (
        <span>{getInitials(user?.name)}</span>
      )}
    </div>
  );
}
