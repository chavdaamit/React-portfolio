import React, { useState, useRef } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  MessageSquare,
  Sparkles,
  ExternalLink,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

interface ContactProps {
  onShowToast: (message: string) => void;
}

type FormField = 'name' | 'email' | 'subject' | 'message';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<FormField, string>>;
type TouchedFields = Partial<Record<FormField, boolean>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field: FormField, value: string): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters long.';
      return undefined;
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Enter a valid email address (for example, name@example.com).';
      }
      return undefined;
    case 'subject':
      if (!trimmed) return 'Please enter a subject for your message.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters long.';
      if (trimmed.length > 140) return 'Subject must be 140 characters or fewer.';
      return undefined;
    case 'message':
      if (!trimmed) return 'Please write a message before sending.';
      if (trimmed.length < 10) return 'Message should be at least 10 characters.';
      return undefined;
  }
}

export const Contact: React.FC<ContactProps> = ({ onShowToast }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [touched, setTouched] = useState<TouchedFields>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draftPrepared, setDraftPrepared] = useState<FormValues | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const subjectInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    onShowToast(`${label} copied to clipboard!`);
    setTimeout(() => {
      setCopiedField(null);
    }, 2500);
  };

  const buildMailtoHref = (payload: FormValues) => {
    const bodyText = `Hi Amit,\n\n${payload.message.trim()}\n\nFrom: ${payload.name.trim()}\nReply-To: ${payload.email.trim()}`;
    return `mailto:${portfolioData.personal.email}?subject=${encodeURIComponent(
      payload.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleFieldChange = (field: FormField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field] || errors[field]) {
      const nextError = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextError }));
    }
  };

  const handleFieldBlur = (field: FormField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextError = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: nextError }));
    if (nextError) {
      setLiveAnnouncement('');
      setTimeout(() => {
        setLiveAnnouncement(`${field}: ${nextError}`);
      }, 300);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const fields: FormField[] = ['name', 'email', 'subject', 'message'];
    const nextErrors: FormErrors = {};
    const nextTouched: TouchedFields = {};

    for (const field of fields) {
      nextTouched[field] = true;
      const err = validateField(field, formData[field]);
      if (err) nextErrors[field] = err;
    }

    setTouched(nextTouched);
    setErrors(nextErrors);

    const firstInvalidField = fields.find((f) => Boolean(nextErrors[f]));
    if (firstInvalidField) {
      const refMap: Record<
        FormField,
        React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>
      > = {
        name: nameInputRef,
        email: emailInputRef,
        subject: subjectInputRef,
        message: messageInputRef,
      };
      refMap[firstInvalidField].current?.focus();
      setLiveAnnouncement(`Please fix the form errors: ${nextErrors[firstInvalidField]}`);
      return;
    }

    setIsSubmitting(true);
    const snapshot = { ...formData };
    const mailtoUrl = buildMailtoHref(snapshot);

    // Hand off directly to the user's configured email client without fake backend confirmation
    setDraftPrepared(snapshot);
    setLiveAnnouncement('Opening your email application with the prepared message.');
    onShowToast('Opening your email client to send your message.');

    try {
      window.location.href = mailtoUrl;
    } catch {
      // Fallback link remains visible in the banner below
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="py-20 sm:py-24 relative bg-slate-100/60 dark:bg-slate-950/40 border-t border-slate-200/70 dark:border-slate-800/60"
    >
      {/* Polite live region for validation & action announcements */}
      <div className="visually-hidden" aria-live="polite" role="status">
        {liveAnnouncement}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-700 dark:text-sky-300 border border-indigo-500/20 dark:border-sky-400/25 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" aria-hidden="true" />
            <span>Contact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let&apos;s Connect &amp; Collaborate
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
            Open to Full Stack Developer internships and fresher roles. Reach out directly via email, LinkedIn, or GitHub, or compose a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-4 reveal-on-scroll">
            {/* Email Card */}
            <div className="glass-panel p-5 rounded-3xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Email
                  </h3>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-sky-400 transition-colors break-all"
                  >
                    {portfolioData.personal.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(portfolioData.personal.email, 'Email')}
                aria-label="Copy email address"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-sky-400 transition-colors shrink-0"
              >
                {copiedField === 'Email' ? (
                  <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* LinkedIn & GitHub Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={portfolioData.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-5 rounded-3xl hover:border-sky-400/50 transition-all hover:-translate-y-0.5 flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#0077b5]/15 text-[#0077b5] dark:text-sky-400 flex items-center justify-center shrink-0">
                    <LinkedinIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      LinkedIn
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-400 transition-colors truncate">
                      /in/amit1201
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-sky-400 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={portfolioData.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-5 rounded-3xl hover:border-indigo-400/50 transition-all hover:-translate-y-0.5 flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
                    <GithubIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      GitHub
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-400 transition-colors truncate">
                      @chavdaamit
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Phone Card */}
            <div className="glass-panel p-5 rounded-3xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Phone
                  </h3>
                  <a
                    href={`tel:${portfolioData.personal.phone}`}
                    className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-sky-500 transition-colors"
                  >
                    {portfolioData.personal.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(portfolioData.personal.phone, 'Phone number')}
                aria-label="Copy phone number"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-sky-500 transition-colors shrink-0"
              >
                {copiedField === 'Phone number' ? (
                  <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* WhatsApp Card */}
            <div className="glass-panel p-5 rounded-3xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    WhatsApp
                  </h3>
                  <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Direct Chat
                  </div>
                </div>
              </div>

              <a
                href={portfolioData.personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-sm transition-all shrink-0"
              >
                <span>Message</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Location Card */}
            <div className="glass-panel p-5 rounded-3xl flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Location
                </h3>
                <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {portfolioData.personal.location}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Open to On-Site, Hybrid &amp; Remote Roles
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Accessible Validated Contact Form */}
          <div className="lg:col-span-7 reveal-on-scroll">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-indigo-500/20 dark:border-sky-400/20 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-sky-400">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 id="contact-form-heading" className="text-xl font-bold text-slate-900 dark:text-white">
                    Compose an Email Message
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    All fields marked <span className="text-rose-500">*</span> are validated before opening your email client.
                  </p>
                </div>
              </div>

              {draftPrepared && (
                <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-slate-800 dark:text-sky-100 text-xs sm:text-sm mb-6 space-y-2.5">
                  <p>
                    <strong className="font-semibold">Email draft prepared for {portfolioData.personal.email}.</strong>{' '}
                    Your default email app should open with your message filled in so you can review and hit Send.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref(draftPrepared)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
                    >
                      <span>Open Email App</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        copyToClipboard(
                          `Subject: ${draftPrepared.subject}\nFrom: ${draftPrepared.name} (${draftPrepared.email})\n\n${draftPrepared.message}`,
                          'Formatted message'
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-300/80 dark:hover:bg-slate-700 transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Message</span>
                    </button>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="contact-form-heading"
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-1.5"
                    >
                      Your Name <span className="text-rose-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      enterKeyHint="next"
                      placeholder="e.g. Rohan Patel"
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      onBlur={() => handleFieldBlur('name')}
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`contact-input w-full px-4 py-3 min-h-[48px] rounded-xl bg-white/85 dark:bg-slate-900/80 border text-slate-900 dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all ${
                        errors.name
                          ? 'border-rose-500 user-invalid-fallback'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-1.5"
                    >
                      Your Email <span className="text-rose-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={emailInputRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      onBlur={() => handleFieldBlur('email')}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`contact-input w-full px-4 py-3 min-h-[48px] rounded-xl bg-white/85 dark:bg-slate-900/80 border text-slate-900 dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all ${
                        errors.email
                          ? 'border-rose-500 user-invalid-fallback'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-1.5"
                  >
                    Subject <span className="text-rose-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={subjectInputRef}
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={3}
                    maxLength={140}
                    enterKeyHint="next"
                    placeholder="Internship Opportunity / Full Stack Role"
                    value={formData.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    onBlur={() => handleFieldBlur('subject')}
                    aria-invalid={errors.subject ? 'true' : 'false'}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`contact-input w-full px-4 py-3 min-h-[48px] rounded-xl bg-white/85 dark:bg-slate-900/80 border text-slate-900 dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all ${
                      errors.subject
                        ? 'border-rose-500 user-invalid-fallback'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-1.5"
                  >
                    Your Message <span className="text-rose-500" aria-hidden="true">*</span>
                  </label>
                  <span id="contact-message-hint" className="block text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                    Minimum 10 characters.
                  </span>
                  <textarea
                    ref={messageInputRef}
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    placeholder="Share details about the role, project, or collaboration..."
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    onBlur={() => handleFieldBlur('message')}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={
                      errors.message
                        ? 'contact-message-hint contact-message-error'
                        : 'contact-message-hint'
                    }
                    className={`contact-input w-full px-4 py-3 rounded-xl bg-white/85 dark:bg-slate-900/80 border text-slate-900 dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all ${
                      errors.message
                        ? 'border-rose-500 user-invalid-fallback'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-500 hover:from-indigo-500 hover:to-sky-400 shadow-lg shadow-indigo-600/25 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 text-sm sm:text-base"
                >
                  {isSubmitting ? (
                    <span>Preparing email...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Message via Email</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
