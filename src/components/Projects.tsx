import React, { useState } from 'react';
import { ExternalLink, Sparkles, CheckCircle2, FolderGit2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData, type Project } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Full Stack & Backend' | 'Frontend'>('All');

  const filterTabs: Array<'All' | 'Full Stack & Backend' | 'Frontend'> = [
    'All',
    'Full Stack & Backend',
    'Frontend',
  ];

  const filteredProjects = portfolioData.projects.filter((project) => {
    if (filter === 'All') return true;
    return project.category === filter;
  });

  return (
    <section id="projects" tabIndex={-1} className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-700 dark:text-sky-300 border border-indigo-500/20 dark:border-sky-400/25 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" aria-hidden="true" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Projects &amp; Practical Implementations
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
            Full stack REST APIs, authentication systems, and responsive frontend web applications published on GitHub &amp; Netlify.
          </p>
        </div>

        {/* Filter Buttons */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-12 reveal-on-scroll"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {filterTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              onClick={() => setFilter(tab)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                filter === tab
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/25'
                  : 'glass-panel text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-sky-400/40'
              }`}
            >
              {tab === 'All' ? 'All Projects' : tab}
            </button>
          ))}
        </div>

        {/* Projects Grid: 2 Columns on Tablet/Desktop for Larger, Clearer Screenshots & Consistent Heights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal-on-scroll">
          {filteredProjects.map((project: Project) => (
            <article
              key={project.id}
              className="glass-panel rounded-3xl overflow-hidden h-full flex flex-col hover:border-sky-400/50 hover:shadow-xl hover:shadow-indigo-950/25 transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Larger Consistent 16:10 Project Screenshot */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060b1c] border-b border-slate-200/80 dark:border-slate-800/80 shrink-0">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-700 dark:text-sky-300 border border-indigo-500/20 dark:border-sky-400/25">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25 inline-flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-500 dark:text-amber-400" aria-hidden="true" />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-sky-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-1.5 pt-1">
                    {project.highlights.slice(0, 3).map((highlight, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Used */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="px-6 sm:px-7 py-4 bg-slate-50/80 dark:bg-slate-950/60 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 hover:border-indigo-500/60 dark:hover:border-sky-400/50 hover:text-indigo-600 dark:hover:text-sky-400 transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <span />
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-sky-500 shadow-sm shadow-indigo-600/20 transition-all"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* GitHub Callout */}
        <div className="mt-14 text-center reveal-on-scroll">
          <a
            href={portfolioData.personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-700/80 hover:border-sky-400/50 shadow-md transition-all hover:-translate-y-0.5 text-sm"
          >
            <FolderGit2 className="w-4 h-4 text-sky-400" aria-hidden="true" />
            <span>Explore All Repositories on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};
