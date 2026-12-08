import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
  FileText,
  Send,
  GraduationCap,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const roles = portfolioData.personal.typingRoles;
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentRole = roles[currentRoleIndex];
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;

    const typingSpeed = isDeleting ? 38 : 75;
    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        pauseTimer = setTimeout(() => setIsDeleting(true), 1700);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        const nextText = isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1);
        setDisplayText(nextText);
      }
    }, typingSpeed);

    return () => {
      clearTimeout(timer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [displayText, isDeleting, currentRoleIndex, roles, prefersReducedMotion]);

  const activeTypingText = prefersReducedMotion ? roles[0] : displayText;

  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative min-h-[86vh] pt-8 sm:pt-12 lg:pt-16 pb-16 sm:pb-20 flex items-center overflow-hidden"
    >
      {/* Subtle Background Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none -z-20 opacity-70" />
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gradient-to-tr from-indigo-600/16 via-blue-500/10 to-transparent rounded-full blur-3xl dark:from-indigo-600/20 dark:via-sky-500/12" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-700 border border-amber-500/25 dark:bg-amber-400/10 dark:text-amber-300 dark:border-amber-400/25">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
              </span>
              <span>Open for Full Stack Developer Internships &amp; Fresher Roles</span>
            </div>

            {/* Heading & Typing Role */}
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.16em] text-indigo-600 dark:text-sky-400 font-semibold">
                {portfolioData.personal.title} &bull; {portfolioData.personal.location}
              </p>

              <h1 className="text-[clamp(1.95rem,5vw,3.9rem)] font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.12]">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-indigo-500 via-blue-500 to-sky-400 bg-clip-text text-transparent">
                  {portfolioData.personal.name}
                </span>
              </h1>

              {/* Animated Typing Subheading */}
              <div className="min-h-[2.5rem] sm:min-h-[3rem] flex items-center justify-center lg:justify-start">
                <span className="text-lg sm:text-2xl lg:text-[1.65rem] font-semibold text-slate-700 dark:text-slate-200 font-mono">
                  <span className="text-amber-500 dark:text-amber-400 mr-1.5">&gt;</span>
                  {activeTypingText}
                  {!prefersReducedMotion && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-0.5 h-5 sm:h-7 bg-sky-400 ml-1 align-middle animate-pulse"
                    />
                  )}
                </span>
              </div>
            </div>

            {/* Professional Introduction */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Aspiring <strong className="text-slate-900 dark:text-white font-semibold">Full Stack Developer</strong>{' '}
              training at Red &amp; White Skill Education and building responsive web applications and REST APIs using{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">React.js</strong>,{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">Redux</strong>,{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">Node.js</strong>,{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">Express.js</strong>, and{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">MongoDB</strong>.
            </p>

            {/* Quick Meta Info */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-500 shrink-0" aria-hidden="true" />
                <span>{portfolioData.personal.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>Red &amp; White Skill Education (2025&ndash;Present)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>Tech Wars 2026 Hackathon</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#projects"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-500 hover:from-indigo-500 hover:to-sky-400 shadow-lg shadow-indigo-600/25 hover:shadow-sky-500/35 transition-all hover:-translate-y-0.5 active:translate-y-0 text-sm sm:text-base"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={portfolioData.personal.resumePdfUrl}
                download="Amit_Chavda_Resume.pdf"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-800 dark:text-white glass-panel hover:border-sky-400/50 transition-all hover:-translate-y-0.5 active:translate-y-0 text-sm sm:text-base"
              >
                <Download className="w-4 h-4 text-amber-500 dark:text-amber-400" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>

              <a
                href="#contact"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 dark:hover:border-sky-400/50 transition-all hover:-translate-y-0.5 text-sm sm:text-base"
              >
                <Send className="w-4 h-4 text-sky-500 dark:text-sky-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons & Online Resume Modal Trigger */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-4 border-t border-slate-200/70 dark:border-slate-800/80">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mr-1">
                Connect:
              </span>
              <a
                href={portfolioData.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (@chavdaamit)"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl glass-panel text-slate-700 dark:text-slate-200 hover:text-white hover:bg-slate-900 dark:hover:bg-indigo-600 hover:border-indigo-500/50 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl glass-panel text-slate-700 dark:text-slate-200 hover:text-white hover:bg-[#0077b5] hover:border-[#0077b5] transition-all"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                aria-label="Send email to Amit Chavda"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl glass-panel text-slate-700 dark:text-slate-200 hover:text-white hover:bg-indigo-600 hover:border-indigo-500 transition-all"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="min-h-[44px] ml-1 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-sky-400 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-500 dark:text-sky-400" aria-hidden="true" />
                <span>Preview Resume</span>
              </button>
            </div>
          </div>

          {/* Right Column: Clean Profile Photo Frame (Unchanged Photo, Text-Free) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-[270px] sm:max-w-[350px] lg:max-w-[420px]">
              {/* Subtle blue/purple glowing aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-blue-600/40 via-indigo-500/35 to-purple-600/40 blur-xl opacity-55 animate-glow"
              />

              {/* Subtle blue/purple glowing border */}
              <div className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-blue-500/70 via-indigo-500/65 to-purple-500/70 shadow-2xl shadow-indigo-950/60">
                {/* Dark navy clean frame */}
                <div className="rounded-[22px] bg-[#060b1c] p-2.5 sm:p-3 flex items-center justify-center">
                  <div className="w-full aspect-square rounded-2xl overflow-hidden bg-[#0a1128]">
                    <img
                      src={portfolioData.personal.avatarUrl}
                      alt="Amit Chavda"
                      width={420}
                      height={420}
                      loading="eager"
                      fetchPriority="high"
                      className="w-full h-full object-cover rounded-2xl block"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Highlight Bar */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {portfolioData.personal.stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-panel p-4 sm:p-5 rounded-2xl text-center hover:border-sky-400/40 transition-colors"
              >
                <div className="text-lg sm:text-xl lg:text-2xl font-extrabold bg-gradient-to-r from-indigo-500 via-blue-500 to-sky-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
