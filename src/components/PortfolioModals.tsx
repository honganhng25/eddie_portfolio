import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, ArrowUpRight, Send, Play } from 'lucide-react';
import {
  ProjectItem,
  SERVICES_DATA,
  INQUIRY_EMAIL,
  INQUIRY_ENDPOINT,
  buildInquiryMailto,
  buildInquiryPayload,
  getProjectMedia,
} from '../utils/portfolioLogic';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProject?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  initialProject = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES_DATA[0].name);
  const [message, setMessage] = useState(
    initialProject
      ? `Hi Eddie, I'd love to discuss a project similar to ${initialProject}.`
      : ''
  );
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);

  if (!isOpen) return null;

  const fields = { name, email, service, message };

  // Sends the inquiry to INQUIRY_EMAIL. The success screen only shows once the
  // mail service confirms it accepted the message.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and project brief.');
      return;
    }
    setError('');
    setSendFailed(false);
    setSending(true);
    try {
      const response = await fetch(INQUIRY_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(buildInquiryPayload(fields)),
      });
      const result = await response.json().catch(() => null);
      const accepted =
        response.ok && String(result?.success ?? '').toLowerCase() === 'true';
      if (!accepted) throw new Error('Inquiry was not accepted');
      setSubmitted(true);
    } catch {
      setSendFailed(true);
      setError(
        `Your message could not be sent from this page. You can email it to ${INQUIRY_EMAIL} instead.`
      );
    } finally {
      setSending(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setSendFailed(false);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-[36px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-light">
              Start a Collaboration
            </p>
            <h3
              id="contact-modal-title"
              className="text-2xl sm:text-3xl font-black uppercase tracking-tight"
            >
              Work with Eddie
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close contact dialog"
            className="w-10 h-10 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 flex flex-col items-center text-center gap-4">
            <CheckCircle2 className="w-12 h-12 text-[#BBCCD7]" />
            <h4 className="text-xl font-bold uppercase tracking-wide">
              Inquiry Received
            </h4>
            <p className="text-sm text-[#D7E2EA]/80 font-light max-w-sm leading-relaxed">
              Thanks, {name}! Eddie will review your {service.toLowerCase()} inquiry and reply to{' '}
              <span className="text-white font-medium">{email}</span> within 24 hours.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-4 rounded-full border-2 border-[#D7E2EA] px-8 py-2.5 text-sm font-medium uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
            >
              Back to Portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141414] px-4 py-3 text-sm text-white placeholder-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141414] px-4 py-3 text-sm text-white placeholder-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-service"
                className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5"
              >
                Discipline
              </label>
              <select
                id="contact-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#D7E2EA] focus:outline-none"
              >
                {SERVICES_DATA.map((item) => (
                  <option
                    key={item.number}
                    value={item.name}
                    className="bg-[#0C0C0C]"
                  >
                    {item.number} — {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5"
              >
                Project Brief
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell Eddie about your timeline, goals, and 3D vision..."
                className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141414] px-4 py-3 text-sm text-white placeholder-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-rose-400">
                {error}
              </p>
            )}

            {sendFailed && (
              <a
                href={buildInquiryMailto(fields)}
                className="self-start text-xs font-medium uppercase tracking-widest text-[#D7E2EA] underline underline-offset-4 hover:text-white"
              >
                Open in my email app
              </a>
            )}

            <button
              type="submit"
              disabled={sending}
              className="mt-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3.5 text-sm flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95 disabled:opacity-60 disabled:cursor-wait"
              style={{
                background:
                  'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow:
                  '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                outline: '2px solid #FFFFFF',
                outlineOffset: '-3px',
              }}
            >
              <Send className="w-4 h-4" />
              {sending ? 'Sending…' : 'Send Inquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Start from the clip again whenever a different project is opened.
  useEffect(() => {
    setActiveIndex(0);
  }, [project?.number]);

  if (!project) return null;

  const media = getProjectMedia(project);
  const active = media[Math.min(activeIndex, Math.max(media.length - 1, 0))];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-8 text-[#D7E2EA] shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="text-4xl sm:text-6xl font-black leading-none tabular-nums">
              {project.number}
            </span>
            <div>
              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                Project
              </p>
              <h3
                id="project-modal-title"
                className="text-xl sm:text-3xl font-bold uppercase tracking-wide"
              >
                {project.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="w-10 h-10 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {active && (
          <div className="rounded-[28px] overflow-hidden bg-[#16181C] mb-4 h-[240px] sm:h-[400px]">
            {active.kind === 'video' ? (
              <video
                key={active.src}
                src={active.src}
                poster={active.poster}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="w-full h-full object-contain bg-black"
              />
            ) : (
              <img
                src={active.src}
                alt={`${project.name} view ${activeIndex + 1}`}
                className="w-full h-full object-contain bg-black"
              />
            )}
          </div>
        )}

        {media.length > 1 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-6">
            {media.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${item.kind === 'video' ? 'clip' : 'picture'} ${idx + 1}`}
                className={`relative h-20 sm:h-24 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer bg-[#16181C] ${
                  activeIndex === idx
                    ? 'border-[#D7E2EA] opacity-100'
                    : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                {(item.kind === 'image' || item.poster) && (
                  <img
                    src={item.kind === 'image' ? item.src : item.poster}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                )}
                {item.kind === 'video' && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="w-6 h-6 text-white" fill="currentColor" />
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#D7E2EA]/15">
          <p className="max-w-xl text-sm sm:text-base font-light text-[#D7E2EA]/85 leading-relaxed">
            {project.description}
          </p>

          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full text-white font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-center transition-transform duration-200 hover:scale-[1.03] active:scale-95"
              style={{
                background:
                  'linear-gradient(100deg, #0B3BD6 0%, #0FB5E0 100%)',
              }}
            >
              Enter the Project
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <span
              aria-disabled="true"
              title="Link not added yet"
              className="rounded-full border-2 border-[#D7E2EA]/30 text-[#D7E2EA]/40 font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-center cursor-not-allowed"
            >
              Enter the Project
              <ArrowUpRight className="w-4 h-4" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
