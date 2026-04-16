import React from 'react';
import '../styles/GitHub.css';

const RepoList = ({ repos, loading }) => {
  if (loading) {
    return <div className="loading">Loading repositories...</div>;
  }

  if (!repos || repos.length === 0) {
    return <div className="no-repos">No repositories found</div>;
  }

  return (
    <div className="repos-container">
      <h3>Public Repositories</h3>
      <div className="repos-list">
        {repos.map((repo) => (
          <div key={repo.id} className="repo-item">
            <div className="repo-header">
              <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="repo-name">
                {repo.name}
              </a>
              {repo.language && (
                <span className="repo-language">{repo.language}</span>
              )}
            </div>
            {repo.description && (
              <p className="repo-description">{repo.description}</p>
            )}
            <div className="repo-stats">
              <span className="stat-item">
                <strong>{repo.stargazers_count}</strong> stars
              </span>
              <span className="stat-item">
                <strong>{repo.forks_count}</strong> forks
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RepoList;