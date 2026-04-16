import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/HomePage.css';

const HomePage = () => {
  const cards = [
    { title: 'GitHub Profile Finder', text: 'Search public GitHub users, inspect repos, and view profile stats.' },
    { title: 'Real-Time Chat UI', text: 'Simulated chat interface with typing indicator and online status.' },
    { title: 'Dark Mode', text: 'Clean dark-first interface with a professional dashboard feel.' },
    { title: 'Responsive Layout', text: 'Works well on desktop and mobile with a clean navigation flow.' },
  ];

  return (
    <div className="home-page">
      <section className="hero card">
        <div>
          <p className="eyebrow">Frontend portfolio project</p>
          <h1>Modern React dashboard with GitHub search and chat simulation</h1>
          <p className="hero-text">This app is built with React Router, Axios, Chart.js, and reusable components. Use the sidebar to explore each module.</p>
          <div className="hero-actions">
            <Link to="/github" className="primary-btn">Open GitHub Finder</Link>
            <Link to="/chat" className="secondary-btn">Open Chat UI</Link>
          </div>
        </div>
      </section>

      <section className="grid-section">
        {cards.map((card) => (
          <article key={card.title} className="info-card card">
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </section>

      <section className="panel card">
        <h2>What you can do</h2>
        <ul>
          <li>Search a GitHub user and inspect profile stats.</li>
          <li>Browse repositories with stars, forks, and language labels.</li>
          <li>Use the chat page to send messages instantly and see typing feedback.</li>
        </ul>
      </section>
    </div>
  );
};

export default HomePage;
