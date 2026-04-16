// src/pages/GitHubFinder.jsx
import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';
import RepoList from '../components/RepoList';
import StatsChart from '../components/StatsChart';
import { searchUsers, searchUser, getUserRepos } from '../services/githubApi';
import '../styles/GitHub.css';

const GitHubFinder = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [selectedLogin, setSelectedLogin] = useState('');
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Step 1: search GitHub users (multiple results)
  const handleSearch = async (query) => {
    setLoading(true);
    setError('');
    setUser(null);
    setRepos([]);
    setSelectedLogin('');
    try {
      const users = await searchUsers(query);
      if (!users.length) {
        setError('No users found for that query');
      }
      setSearchResults(users);
    } catch (err) {
      setError(err.message);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Step 2: load full profile and repos when a result is clicked
  const handleSelectUser = async (login) => {
    setSelectedLogin(login);
    setLoading(true);
    setError('');
    setUser(null);
    setRepos([]);

    try {
      const profile = await searchUser(login);
      setUser(profile);

      if (profile.public_repos > 0) {
        const reposData = await getUserRepos(login);
        setRepos(reposData);
      }
    } catch (err) {
      setError(err.message);
      setUser(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  const reposCount = user ? user.public_repos : 0;
  const followers = user ? user.followers : 0;
  const following = user ? user.following : 0;

  return (
    <div className="github-finder">
      <div className="card">
        <h1>GitHub Profile Finder</h1>
        <p className="page-subtitle">
          Search GitHub by name or username, pick a profile, and inspect repositories and stats.
        </p>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {/* Search results list */}
        {searchResults.length > 0 && (
          <div className="results-list">
            <h3>Matches</h3>
            <div className="results-grid">
              {searchResults.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={
                    'result-item' +
                    (selectedLogin === item.login ? ' selected' : '')
                  }
                  onClick={() => handleSelectUser(item.login)}
                >
                  <img
                    src={item.avatar_url}
                    alt={item.login}
                    className="result-avatar"
                  />
                  <div className="result-meta">
                    <span className="result-login">@{item.login}</span>
                    {item.type && (
                      <span className="result-type">{item.type}</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* User profile / errors / loader */}
        <UserCard user={user} loading={loading} error={error} />

        {/* Charts and repositories */}
        {user && (
          <>
            <StatsChart
              reposCount={reposCount}
              followers={followers}
              following={following}
            />
            <RepoList repos={repos} loading={loading} />
          </>
        )}
      </div>
    </div>
  );
};

export default GitHubFinder;