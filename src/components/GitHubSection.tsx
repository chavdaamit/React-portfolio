import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  FolderGit2,
  Users,
  Star,
  GitFork,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

interface GitHubUserProfile {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
}

interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
}

const FALLBACK_REPOS = [
  {
    name: '03-React',
    description: 'React application workflows, hooks, state management, and reusable components.',
    language: 'JavaScript',
    url: 'https://github.com/chavdaamit/03-React',
  },
  {
    name: 'node.js',
    description: 'Backend services repository containing food_order API, auth_login, and REST modules.',
    language: 'JavaScript',
    url: 'https://github.com/chavdaamit/node.js',
  },
  {
    name: 'JWT-Authentication',
    description: 'Authentication system with bcrypt password hashing and JWT route security.',
    language: 'JavaScript',
    url: 'https://github.com/chavdaamit/JWT-Authentication',
  },
  {
    name: 'asus-laptop',
    description: 'Responsive ASUS Laptop product showcase clone deployed on Netlify.',
    language: 'HTML / CSS',
    url: 'https://github.com/chavdaamit/asus-laptop',
  },
  {
    name: 'E-commerce-project',
    description: 'Online retail store with catalog filtering, shopping cart, and state management.',
    language: 'JavaScript',
    url: 'https://github.com/chavdaamit/E-commerce-project',
  },
  {
    name: 'html-css-exam',
    description: 'Responsive web design practical project using CSS Grid and Flexbox.',
    language: 'HTML / CSS',
    url: 'https://github.com/chavdaamit/html-css-exam',
  },
];

export const GitHubSection: React.FC = () => {
  const [profile, setProfile] = useState<GitHubUserProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepoItem[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [retryCounter, setRetryCounter] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const username = portfolioData.personal.githubUsername;

    async function fetchProfileAndRepos() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
            signal: controller.signal,
          }),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error(`GitHub API returned status ${userRes.status}`);
        }

        const userData = (await userRes.json()) as GitHubUserProfile;
        const reposData = (await reposRes.json()) as GitHubRepoItem[];

        setProfile(userData);
        setRepos(Array.isArray(reposData) ? reposData : []);
        setError(null);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError('Unable to reach live GitHub API right now. Showing verified repository links below.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchProfileAndRepos();
    return () => controller.abort();
  }, [retryCounter]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryCounter((prev) => prev + 1);
  };

  return (
    <section id="github" tabIndex={-1} className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-700 dark:text-sky-300 border border-indigo-500/20 dark:border-sky-400/25 mb-3">
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub Activity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            GitHub Profile &amp; Repositories
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
            Explore my recent public repositories and live GitHub profile under{' '}
            <strong className="text-slate-900 dark:text-white">@{portfolioData.personal.githubUsername}</strong>.
          </p>
        </div>

        {/* GitHub Profile Snapshot Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl mb-10 border border-indigo-500/20 dark:border-sky-400/20 shadow-xl reveal-on-scroll">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
              <div className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-sky-400/40 p-1 bg-slate-900 shrink-0">
                <img
                  src={portfolioData.personal.avatarUrl}
                  alt="Amit Chavda GitHub avatar"
                  width={80}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {portfolioData.personal.name}
                </h3>
                <a
                  href={portfolioData.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-mono text-indigo-600 dark:text-sky-400 hover:underline inline-flex items-center justify-center sm:justify-start gap-1 mt-0.5"
                >
                  <span>@{portfolioData.personal.githubUsername}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Full Stack Developer &bull; React.js, Node.js, Express.js &amp; MongoDB
                </p>
              </div>
            </div>

            {/* Live Stats from GitHub API (Only Shown When Retrieved) */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {loading && (
                <div className="flex items-center gap-3" aria-label="Loading GitHub profile stats">
                  <div className="w-24 h-16 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
                  <div className="w-24 h-16 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
                </div>
              )}

              {!loading && profile && (
                <>
                  <div className="px-4 py-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center min-w-[104px]">
                    <div className="text-xl sm:text-2xl font-extrabold text-indigo-600 dark:text-sky-400 flex items-center justify-center gap-1.5">
                      <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                      <span>{profile.public_repos}</span>
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      Public Repos
                    </div>
                  </div>

                  <div className="px-4 py-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center min-w-[104px]">
                    <div className="text-xl sm:text-2xl font-extrabold text-amber-600 dark:text-amber-400 flex items-center justify-center gap-1.5">
                      <Users className="w-4 h-4" aria-hidden="true" />
                      <span>{profile.followers}</span>
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      Followers
                    </div>
                  </div>
                </>
              )}

              <a
                href={portfolioData.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-5 py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-sky-500 shadow-md transition-all text-xs sm:text-sm inline-flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Visit GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>

        {/* Error Banner if GitHub API Failed */}
        {error && (
          <div
            role="alert"
            className="mb-8 p-4 rounded-2xl glass-panel border border-amber-500/30 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-amber-800 dark:text-amber-200"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 font-semibold transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Loading Skeleton Grid */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-3xl h-44 animate-pulse flex flex-col justify-between"
              >
                <div className="h-5 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
              </div>
            ))}
          </div>
        )}

        {/* Live Repositories Grid */}
        {!loading && repos && repos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal-on-scroll">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-6 rounded-3xl hover:border-sky-400/50 hover:shadow-lg hover:shadow-indigo-950/20 transition-all hover:-translate-y-1 flex flex-col justify-between group h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-2 rounded-xl bg-indigo-500/10 dark:bg-sky-400/10 text-indigo-600 dark:text-sky-400 shrink-0">
                        <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-sky-400 transition-colors text-base font-mono truncate">
                        {repo.name}
                      </h3>
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-slate-400 group-hover:text-sky-400 shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {repo.description || `Public repository ${repo.name} on GitHub.`}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800 text-xs gap-2">
                  <span className="font-mono text-indigo-600 dark:text-sky-400 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400" aria-hidden="true" />
                    {repo.language || 'Code'}
                  </span>
                  <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 font-mono">
                    <span className="inline-flex items-center gap-1" title="Stars">
                      <Star className="w-3.5 h-3.5" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1" title="Forks">
                      <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Fallback Verified Repositories (When API is unavailable — No fake stats shown) */}
        {!loading && (!repos || repos.length === 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FALLBACK_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-6 rounded-3xl hover:border-sky-400/50 transition-all hover:-translate-y-1 flex flex-col justify-between group h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-2 rounded-xl bg-indigo-500/10 dark:bg-sky-400/10 text-indigo-600 dark:text-sky-400 shrink-0">
                        <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-sky-400 transition-colors text-base font-mono truncate">
                        {repo.name}
                      </h3>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-sky-400 shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {repo.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-indigo-600 dark:text-sky-400 font-semibold">
                  {repo.language}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
