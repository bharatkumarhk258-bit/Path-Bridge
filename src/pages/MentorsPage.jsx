import React, { useState } from 'react';
import { MapPin, Clock, Languages, Send, CheckCircle2 } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ModalDialog } from '../components/ModalDialog';
import { useApp } from '../context/AppContext';

export function MentorsPage() {
  const { mentors, mentorRequests, requestMentorship } = useApp();
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [topic, setTopic] = useState('Resume & Portfolio Review');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedMentor || !message.trim()) return;
    requestMentorship(selectedMentor.id, topic, message.trim());
    setMessage('');
    setSelectedMentor(null);
  };

  const inputCls = 'input';

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Page Header */}
        <header className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] tracking-tight">
            Mentor Connect
          </h1>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-2xl leading-relaxed">
            Connect with demo industry mentors and scholarship advisors for resume reviews, roadmaps, and guidance.
          </p>
        </header>

        {/* Mentor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {mentors.map((mentor) => {
            const requested = mentorRequests.some((r) => r.mentorId === mentor.id);
            return (
              <article
                key={mentor.id}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm flex flex-col justify-between gap-5 h-full hover:border-[var(--color-secondary-border)] transition-all duration-200"
              >
                <div className="space-y-4">
                  {/* Mentor Identity */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-11 h-11 rounded-full bg-[var(--color-secondary-bg)] border border-[var(--color-secondary-border)] text-[var(--color-secondary-text)] text-sm font-bold flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        {mentor.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-base font-bold text-[var(--color-text-primary)] leading-snug truncate">
                          {mentor.name}
                        </h2>
                        <p className="text-xs text-[var(--color-text-secondary)] mt-0.5 leading-snug">
                          {mentor.role} • {mentor.organization}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-md bg-[var(--color-secondary-bg)] border border-[var(--color-secondary-border)] text-[11px] font-semibold text-[var(--color-secondary-text)]">
                      {mentor.experience}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{mentor.bio}</p>

                  {/* Skill Tags */}
                  <div className="flex flex-wrap gap-2">
                    {mentor.expertise.map((exp) => (
                      <span
                        key={exp}
                        className="px-2.5 py-1 rounded-md bg-[var(--color-surface-elevated)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-[11px] font-medium hover:border-[var(--color-secondary-border)] transition-colors"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>

                  {/* Location, Availability & Languages */}
                  <div className="space-y-2 text-xs text-[var(--color-text-secondary)] pt-1">
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[var(--color-text-muted)] shrink-0" aria-hidden="true" />
                      <span>{mentor.location}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[var(--color-text-muted)] shrink-0" aria-hidden="true" />
                      <span>{mentor.availability}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Languages className="w-3.5 h-3.5 text-[var(--color-text-muted)] shrink-0" aria-hidden="true" />
                      <span>{mentor.languages.join(', ')}</span>
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
                  {requested ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-success)]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Request sent (Demo)</span>
                    </span>
                  ) : (
                    <span className="text-xs text-[var(--color-text-muted)]">Demo mentor profile</span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setTopic('Resume & Portfolio Review');
                      setMessage('');
                      setSelectedMentor(mentor);
                    }}
                    aria-label={`Request mentorship from ${mentor.name}`}
                    className="btn-primary text-xs w-full sm:w-auto"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Request Mentorship</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Submitted Requests */}
        {mentorRequests.length > 0 && (
          <section className="rounded-xl border border-[var(--color-secondary-border)] bg-[var(--color-secondary-bg)] p-5 space-y-3">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">Your Mentorship Requests</h2>
            <div className="space-y-2.5">
              {mentorRequests.map((req) => {
                const m = mentors.find((x) => x.id === req.mentorId);
                return (
                  <div
                    key={req.id}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[var(--color-text-primary)]">
                        {m?.name} — {req.topic}
                      </p>
                      <p className="text-[var(--color-text-secondary)] mt-0.5">{req.message}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[var(--color-success-bg)] text-[var(--color-success)] border border-[var(--color-success)]/35 font-semibold shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{req.status}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Request Mentorship Modal */}
      <ModalDialog
        open={Boolean(selectedMentor)}
        onClose={() => setSelectedMentor(null)}
        title={`Request Mentorship: ${selectedMentor?.name || ''}`}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="mentor-topic" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Topic
            </label>
            <select
              id="mentor-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className={inputCls}
            >
              <option>Resume &amp; Portfolio Review</option>
              <option>Skill Gap &amp; Learning Roadmap</option>
              <option>Scholarship Essay / SOP Feedback</option>
              <option>Mock Interview Preparation</option>
            </select>
          </div>

          <div>
            <label htmlFor="mentor-msg" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Short introduction &amp; question
            </label>
            <textarea
              id="mentor-msg"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi! I am a 2nd-year BTech CS student preparing for Data Science internships..."
              className={inputCls}
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setSelectedMentor(null)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary text-xs"
            >
              Send Request
            </button>
          </div>
        </form>
      </ModalDialog>
    </AppShell>
  );
}
