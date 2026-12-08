import React, { useState } from 'react';
import { Code, Server, Database, Wrench, Sparkles, Layers } from 'lucide-react';
import { SkillIcon } from './Icons';
import { portfolioData, type SkillCategory } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | SkillCategory['id']>('all');

  const tabs: Array<{ id: 'all' | SkillCategory['id']; name: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'all', name: 'All Categories', icon: Layers },
    { id: 'frontend', name: 'Frontend', icon: Code },
    { id: 'backend', name: 'Backend', icon: Server },
    { id: 'database', name: 'Database', icon: Database },
    { id: 'tools', name: 'Tools', icon: Wrench },
  ];

  const categoryIconMap: Record<SkillCategory['id'], React.ComponentType<{ className?: string }>> = {
    frontend: Code,
    backend: Server,
    database: Database,
    tools: Wrench,
  };

  const filteredCategories =
    activeTab === 'all'
      ? portfolioData.skillsCategories
      : portfolioData.skillsCategories.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="py-20 sm:py-24 relative bg-slate-100/60 dark:bg-slate-950/40 border-y border-slate-200/70 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-700 dark:text-sky-300 border border-indigo-500/20 dark:border-sky-400/25 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" aria-hidden="true" />
            <span>Technical Skills</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Core Technologies &amp; Engineering Stack
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
            Organized across Frontend, Backend, Database, and Developer Tools &mdash; focused on building full stack MERN applications.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 reveal-on-scroll" role="tablist" aria-label="Filter skills by category">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/25'
                    : 'glass-panel text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-sky-400/40'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Organized Category Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 reveal-on-scroll">
          {filteredCategories.map((cat) => {
            const CategoryIcon = categoryIconMap[cat.id];
            return (
              <div
                key={cat.id}
                className={`glass-panel p-6 sm:p-7 rounded-3xl transition-all hover:border-sky-400/40 ${
                  filteredCategories.length === 1 ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Category Header */}
                <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80 dark:border-slate-800/80">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600/15 to-sky-500/15 border border-indigo-500/25 dark:border-sky-400/25 text-indigo-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                      <CategoryIcon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                          {cat.name}
                        </h3>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                          {cat.subtitle}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress-Free Skill Cards Grid */}
                <div
                  className={`grid gap-3 ${
                    filteredCategories.length === 1
                      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
                      : 'grid-cols-2 sm:grid-cols-3'
                  }`}
                >
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group p-3.5 rounded-2xl bg-white/75 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-500/50 dark:hover:border-sky-400/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all hover:-translate-y-0.5 flex flex-col gap-2.5"
                    >
                      <div className="w-9 h-9 rounded-xl bg-indigo-500/10 dark:bg-sky-400/10 text-indigo-600 dark:text-sky-400 flex items-center justify-center group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-sky-500 group-hover:text-white transition-all">
                        <SkillIcon name={skill.icon} className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-sky-300 transition-colors">
                          {skill.name}
                        </div>
                        {skill.tag && (
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                            {skill.tag}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
