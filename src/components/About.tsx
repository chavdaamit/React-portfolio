import React from 'react';
import {
  Languages,
  CheckCircle2,
  MapPin,
  Sparkles,
  BookOpen,
  ArrowUpRight,
  Layers,
  Server,
  Database,
  Code2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface AboutProps {
  onOpenResume: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenResume }) => {
  const focusPillars = [
    {
      icon: Layers,
      title: 'Responsive Frontend UIs',
      desc: 'Crafting clean, mobile-first interfaces using HTML5, CSS3, Bootstrap, JavaScript, React.js, and Redux.',
    },
    {
      icon: Server,
      title: 'RESTful API Engineering',
      desc: 'Building structured Node.js & Express.js endpoints with JWT authentication, bcrypt hashing, and validation.',
    },
    {
      icon: Database,
      title: 'Database-Driven Apps',
      desc: 'Modeling relational & document schemas in MongoDB with Mongoose ODM for reliable CRUD workflows.',
    },
    {
      icon: Code2,
      title: 'Maintainable Git Workflow',
      desc: 'Shipping modular code across 79+ GitHub repositories with clean structure and Postman-tested APIs.',
    },
  ];

  return (
    <section id="about" tabIndex={-1} className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-700 dark:text-sky-300 border border-indigo-500/20 dark:border-sky-400/25 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" aria-hidden="true" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Building responsive frontends &amp; reliable backend APIs
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
            Aspiring Full Stack Developer focused on turning real-world requirements into clean, database-driven web applications.
          </p>
        </div>

        {/* Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Introduction & Languages */}
          <div className="lg:col-span-7 space-y-6 reveal-on-scroll">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
                <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-sky-400">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Who I Am</span>
              </h3>

              <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                <p>
                  I&apos;m <strong className="text-slate-900 dark:text-white">Amit Chavda</strong>, an aspiring{' '}
                  <strong className="text-slate-900 dark:text-white">Full Stack Developer</strong> based in{' '}
                  <span className="inline-flex items-center text-indigo-600 dark:text-sky-400 font-semibold">
                    <MapPin className="w-4 h-4 inline mr-1" aria-hidden="true" />
                    Bhavnagar, Gujarat, India
                  </span>
                  . I am passionate about designing and engineering end-to-end web solutions that balance clean aesthetics with dependable server logic.
                </p>
                <p>
                  My primary focus is building <strong className="text-slate-900 dark:text-white">responsive websites</strong>, interactive{' '}
                  <strong className="text-slate-900 dark:text-white">React.js &amp; Redux applications</strong>, secure{' '}
                  <strong className="text-slate-900 dark:text-white">REST APIs</strong> with Node.js and Express.js, and{' '}
                  <strong className="text-slate-900 dark:text-white">database-driven applications</strong> powered by MongoDB and Mongoose.
                </p>
                <p>
                  As an entry-level developer training at Red &amp; White Skill Education, Bhavnagar, I have gained practical experience building <strong className="text-slate-900 dark:text-white">React applications</strong> and <strong className="text-slate-900 dark:text-white">Node.js REST APIs</strong> across real-world projects on GitHub, prioritizing clean code, structured error handling, and continuous growth.
                </p>
              </div>

              {/* Spoken Languages */}
              <div className="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
                <h4 className="text-xs uppercase font-semibold tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                  <Languages className="w-4 h-4 text-sky-500" aria-hidden="true" />
                  <span>Languages</span>
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {portfolioData.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium"
                    >
                      <span className="font-semibold">{lang.name}</span>
                      <span className="text-slate-500 dark:text-slate-400 ml-1.5 font-normal">
                        ({lang.proficiency})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Resume CTA Banner */}
            <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-700 to-sky-600 text-white shadow-xl shadow-indigo-600/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold">Looking for an enthusiastic Fresher?</h3>
                <p className="text-xs sm:text-sm text-indigo-100 mt-1">
                  Preview or download my verified resume with full project and training details.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white text-slate-950 hover:bg-slate-100 transition-colors inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>Preview CV</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={portfolioData.personal.resumePdfUrl}
                  download="Amit_Chavda_Resume.pdf"
                  className="min-h-[44px] inline-flex items-center px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-white/15 hover:bg-white/25 transition-colors"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 reveal-on-scroll">
            {focusPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="glass-panel p-5 rounded-2xl hover:border-sky-400/40 transition-all hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-sky-400 shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span>{pillar.title}</span>
                        <CheckCircle2 className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" aria-hidden="true" />
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
