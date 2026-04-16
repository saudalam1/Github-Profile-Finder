import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import GitHubFinder from './pages/GitHubFinder';
import ChatPage from './pages/ChatPage';
import './styles/App.css';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.body.className = darkMode ? 'theme-dark' : 'theme-light';
  }, [darkMode]);

  return (
    <Router>
      <div className={`app-shell ${darkMode ? 'dark' : 'light'}`}>
        <aside className="sidebar">
          <div>
            <div className="brand">Frontend</div>
            <div className="brand-sub">Portfolio UI</div>
          </div>

          <nav className="nav" aria-label="Primary navigation">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Home</NavLink>
            <NavLink to="/github" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>GitHub Finder</NavLink>
            <NavLink to="/chat" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Chat UI</NavLink>
          </nav>

          <button className="theme-toggle" onClick={() => setDarkMode((v) => !v)} type="button">
            {darkMode ? 'Switch to Light' : 'Switch to Dark'}
          </button>
        </aside>

        <main className="main-panel">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/github" element={<GitHubFinder />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;