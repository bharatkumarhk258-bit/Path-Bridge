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

  return (
    <AppShell
      title="Mentor Connect"
      subtitle="Connect with demo industry mentors and scholarship advisors for resume reviews, roadmaps, and guidance."
    >
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-5">
          {mentors.map((mentor) => {
            const requested = mentorRequests.some((r) => r.mentorId === mentor.id);
            return (
              <article
                key={mentor.id}
                className="rounded-xl border border-[#E2E8F0] bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-[#173B73] text-white font-bold flex items-center justify-center shrink-0">
                        {mentor.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-[#14243A]">{mentor.name}</h2>
                        <p className="text-xs text-[#64748B]">
                          {mentor.role} • {mentor.organization}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-semibold text-[#173B73]">
                      {mentor.experience}
                    </span>
                  </div>

                  <p className="text-xs text-[#172B4D] leading-relaxed">{mentor.bio}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {mentor.expertise.map((exp) => (
                      <span
                        key={exp}
                        className="px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-[#173B73] text-[11px] font-medium"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-1 text-xs text-[#64748B] pt-1">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> {mentor.location}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {mentor.availability}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Languages className="w-3.5 h-3.5" /> {mentor.languages.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                  {requested ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22C55E]">
                      <CheckCircle2 className="w-4 h-4" /> Request sent (Demo)
                    </span>
                  ) : (
                    <span className="text-xs text-[#64748B]">Demo mentor profile</span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setTopic('Resume & Portfolio Review');
                      setMessage('');
                      setSelectedMentor(mentor);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#173B73] text-white text-xs font-semibold hover:bg-[#14243A]"
                  >
                    <Send className="w-3.5 h-3.5" /> Request Mentorship
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Submitted Requests */}
        {mentorRequests.length > 0 && (
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-[#14243A]">Your Mentorship Requests</h2>
            <div className="space-y-2">
              {mentorRequests.map((req) => {
                const m = mentors.find((x) => x.id === req.mentorId);
                return (
                  <div
                    key={req.id}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#14243A]">
                        {m?.name} — {req.topic}
                      </p>
                      <p className="text-[#64748B] mt-0.5">{req.message}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-green-50 text-green-700 border border-green-200 font-semibold shrink-0">
                      {req.status}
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
            <label htmlFor="mentor-topic" className="block text-xs font-semibold text-[#14243A] mb-1.5">
              Topic
            </label>
            <select
              id="mentor-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm bg-white"
            >
              <option>Resume &amp; Portfolio Review</option>
              <option>Skill Gap &amp; Learning Roadmap</option>
              <option>Scholarship Essay / SOP Feedback</option>
              <option>Mock Interview Preparation</option>
            </select>
          </div>

          <div>
            <label htmlFor="mentor-msg" className="block text-xs font-semibold text-[#14243A] mb-1.5">
              Short introduction &amp; question
            </label>
            <textarea
              id="mentor-msg"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi! I am a 2nd-year BTech CS student preparing for Data Science internships..."
              className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setSelectedMentor(null)}
              className="px-4 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#173B73] text-white text-xs font-semibold"
            >
              Send Request
            </button>
          </div>
        </form>
      </ModalDialog>
    </AppShell>
  );
}

