import React from 'react';
import {
  GraduationCap,
  Code2,
  Trophy,
  Award,
  MapPin,
  Calendar,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { portfolioData, type ExperienceItem } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const iconByType: Record<ExperienceItem['type'], React.ComponentType<{ className?: string }>> = {
    Education: GraduationCap,
    'Practical Projects': Code2,
    Hackathon: Trophy,
    Certification: Award,
  };

  const badgeStylesByType: Record<ExperienceItem['type'], string> = {
    Education:
      'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
    'Practical Projects':
      'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
    Hackathon:
      'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    Certification:
      'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  };

  return (
    <section
      id="experience"
      tabIndex={-1}
      className="py-20 sm:py-24 relative bg-slate-100/60 dark:bg-slate-950/40 border-y border-slate-200/70 dark:border-slate-800/60"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-700 dark:text-sky-300 border border-indigo-500/20 dark:border-sky-400/25 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" aria-hidden="true" />
            <span>Experience &amp; Education</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Learning Journey &amp; Practical Milestones
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
            My formal Full Stack training at Red &amp; White Skill Education, Bhavnagar alongside practical projects and competitive hackathon milestones.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-500/25 dark:border-sky-500/25 space-y-8">
          {portfolioData.experienceTimeline.map((item) => {
            const Icon = iconByType[item.type];
            return (
              <div key={item.id} className="relative reveal-on-scroll">
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[35px] sm:-left-[43px] top-6 w-5 h-5 rounded-full bg-slate-50 dark:bg-[#050814] border-2 border-indigo-500 dark:border-sky-400 flex items-center justify-center shadow-md shadow-sky-500/20"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                </div>

                {/* Timeline Card */}
                <div className="glass-panel p-6 sm:p-7 rounded-3xl hover:border-sky-400/40 transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 dark:bg-sky-400/10 text-indigo-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span
                          className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border mb-1 ${badgeStylesByType[item.type]}`}
                        >
                          {item.type}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-sky-300 border border-slate-200 dark:border-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" aria-hidden="true" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-indigo-600 dark:text-sky-400 font-medium mb-3">
                    <span>{item.organization}</span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-normal">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <ul className="space-y-2">
                    {item.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-sky-500 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
