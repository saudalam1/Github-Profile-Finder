import React from 'react';
import '../styles/GitHub.css';

const UserCard = ({ user, loading, error }) => {
  if (loading) {
    return <div className="loading">Loading user profile...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="user-card">
      <img src={user.avatar_url} alt={user.login} className="user-avatar" />
      <div className="user-info">
        <h2>{user.name || user.login}</h2>
        <p className="username">@{user.login}</p>
        {user.bio && <p className="bio">{user.bio}</p>}
        <div className="user-details">
          <span>{user.location || 'Location not available'}</span>
        </div>
        <div className="user-stats">
          <div className="stat">
            <strong>{user.public_repos}</strong>
            <span>Repositories</span>
          </div>
          <div className="stat">
            <strong>{user.followers}</strong>
            <span>Followers</span>
          </div>
          <div className="stat">
            <strong>{user.following}</strong>
            <span>Following</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;