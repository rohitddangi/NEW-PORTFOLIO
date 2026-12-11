import { useState, useEffect } from 'react';
import { BookOpen, Star, Users, GitFork, ExternalLink, Search, RotateCcw } from 'lucide-react';
import { Github } from '../SocialIcons';
import { motion } from 'framer-motion';
import './GitHubStats.css';

const DEFAULT_USERNAME = 'rohitddangi';

const fallbackProfile = {
  name: 'Rohit Dangi',
  login: 'rohitddangi',
  avatar_url: '/assets/profile.png',
  bio: 'B.Tech CSE (AI & ML) student focused on Java, DSA, and Full-Stack Web Development.',
  public_repos: 10,
  followers: 0,
  stars: 0,
  forks: 0,
  isFallback: true,
};

export default function GitHubStats() {
  const [usernameInput, setUsernameInput] = useState(DEFAULT_USERNAME);
  const [activeUsername, setActiveUsername] = useState(DEFAULT_USERNAME);
  const [profile, setProfile] = useState(null);
  const [topRepos, setTopRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchGithub = async () => {
      setLoading(true);
      try {
        const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(activeUsername)}`);
        if (!userRes.ok) throw new Error('GitHub user lookup unavailable');
        const userData = await userRes.json();

        const reposRes = await fetch(
          `https://api.github.com/users/${encodeURIComponent(activeUsername)}/repos?sort=updated&per_page=100`
        );

        let stars = 0;
        let forks = 0;
        let reposList = [];

        if (reposRes.ok) {
          const repos = await reposRes.json();
          if (Array.isArray(repos)) {
            stars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
            forks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);
            reposList = repos
              .filter((r) => !r.fork)
              .slice(0, 4)
              .map((r) => ({
                id: r.id,
                name: r.name,
                description: r.description || 'Repository on GitHub',
                language: r.language || 'Code',
                stars: r.stargazers_count || 0,
                url: r.html_url,
              }));
          }
        }

        if (!cancelled) {
          setProfile({
            name: userData.name || userData.login,
            login: userData.login,
            avatar_url: userData.avatar_url,
            bio:
              userData.bio ||
              'B.Tech CSE (AI & ML) student building web applications and practicing Java & DSA.',
            public_repos: userData.public_repos ?? 0,
            followers: userData.followers ?? 0,
            stars,
            forks,
            isFallback: false,
          });
          setTopRepos(reposList);
        }
      } catch {
        if (!cancelled) {
          setProfile(fallbackProfile);
          setTopRepos([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchGithub();
    return () => {
      cancelled = true;
    };
  }, [activeUsername]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = usernameInput.trim();
    if (trimmed) setActiveUsername(trimmed);
  };

  const handleReset = () => {
    setUsernameInput(DEFAULT_USERNAME);
    setActiveUsername(DEFAULT_USERNAME);
  };

  const current = profile || fallbackProfile;

  return (
    <section id="github" className="portfolio-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">06 / Open Source &amp; GitHub</span>
          <h2 className="section-title">GitHub Activity</h2>
          <p className="section-description">
            Live integration with the GitHub API. Inspect my repositories or enter another GitHub
            username to preview public profile metrics.
          </p>
        </motion.div>

        <div className="github-shell surface-card">
          <form className="github-search-bar" onSubmit={handleSubmit}>
            <div className="github-input-box">
              <Search size={16} />
              <input
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="GitHub username..."
                aria-label="GitHub username"
                className="github-input-field"
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.58rem 1.15rem' }}>
              Load Profile
            </button>
            {activeUsername !== DEFAULT_USERNAME && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReset}
                style={{ padding: '0.58rem 0.9rem' }}
                aria-label="Reset to Rohit Dangi GitHub"
              >
                <RotateCcw size={15} />
              </button>
            )}
          </form>

          {loading ? (
            <div className="github-loading">Fetching GitHub profile data...</div>
          ) : (
            <div className="github-content">
              <div className="github-profile-row">
                <img
                  src={current.avatar_url}
                  alt={current.name}
                  className="github-avatar"
                  onError={(e) => {
                    e.currentTarget.src = '/assets/profile.png';
                  }}
                />
                <div className="github-profile-info">
                  <div className="github-name-row">
                    <h3 className="github-name">{current.name}</h3>
                    <a
                      href={`https://github.com/${current.login}`}
                      target="_blank"
                      rel="noreferrer"
                      className="github-handle"
                    >
                      <Github size={14} />
                      <span>@{current.login}</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                  <p className="github-bio">{current.bio}</p>
                  {current.isFallback && (
                    <p className="github-fallback-note">
                      Live GitHub API unavailable in this environment — visit{' '}
                      <a
                        href={`https://github.com/${DEFAULT_USERNAME}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        github.com/{DEFAULT_USERNAME}
                      </a>{' '}
                      directly for real-time activity.
                    </p>
                  )}
                </div>
              </div>

              {!current.isFallback && (
                <div className="github-metrics-grid">
                  <div className="github-metric-box">
                    <BookOpen size={17} />
                    <div>
                      <span className="metric-val">{current.public_repos}</span>
                      <span className="metric-lbl">Public Repos</span>
                    </div>
                  </div>
                  <div className="github-metric-box">
                    <Star size={17} />
                    <div>
                      <span className="metric-val">{current.stars}</span>
                      <span className="metric-lbl">Total Stars</span>
                    </div>
                  </div>
                  <div className="github-metric-box">
                    <GitFork size={17} />
                    <div>
                      <span className="metric-val">{current.forks}</span>
                      <span className="metric-lbl">Total Forks</span>
                    </div>
                  </div>
                  <div className="github-metric-box">
                    <Users size={17} />
                    <div>
                      <span className="metric-val">{current.followers}</span>
                      <span className="metric-lbl">Followers</span>
                    </div>
                  </div>
                </div>
              )}

              {topRepos.length > 0 && (
                <div className="github-repos-section">
                  <h4 className="github-repos-heading">Recent Public Repositories</h4>
                  <div className="github-repos-grid">
                    {topRepos.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="github-repo-card"
                      >
                        <div className="repo-top">
                          <span className="repo-name">{repo.name}</span>
                          <ExternalLink size={13} />
                        </div>
                        <p className="repo-desc">{repo.description}</p>
                        <div className="repo-footer">
                          <span className="tag-pill">{repo.language}</span>
                          <span className="repo-stars">
                            <Star size={12} />
                            {repo.stars}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
