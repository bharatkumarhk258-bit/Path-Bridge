import React, { useState, useEffect } from 'react';
import { Plus, X, RotateCcw, Save } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { INTEREST_OPTIONS } from '../data/mentors';

export function ProfilePage() {
  const {
    profile,
    profileCompletion,
    updateProfile,
    settings,
    updateSettings,
    resetDemoData,
    addToast,
  } = useApp();

  const [form, setForm] = useState(profile);
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!form.name?.trim()) {
      addToast('Full name is required.', 'error');
      return;
    }
    if (form.cgpa !== '' && form.cgpa !== null && form.cgpa !== undefined) {
      const cgpaNum = Number(form.cgpa);
      if (Number.isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
        addToast('CGPA must be between 0 and 10.', 'error');
        return;
      }
    }
    updateProfile({ ...form, cgpa: form.cgpa === '' ? '' : Number(form.cgpa) });
  };

  const addSkill = (e) => {
    e.preventDefault();
    const s = newSkill.trim();
    if (!s || form.skills.includes(s)) return;
    setForm((prev) => ({ ...prev, skills: [...prev.skills, s] }));
    setNewSkill('');
  };

  const removeSkill = (skill) => {
    setForm((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }));
  };

  const toggleInterest = (item) => {
    setForm((prev) => {
      const exists = prev.interests.includes(item);
      return {
        ...prev,
        interests: exists ? prev.interests.filter((i) => i !== item) : [...prev.interests, item],
      };
    });
  };

  return (
    <AppShell
      title="Profile & Settings"
      subtitle="Manage your academic profile, skills, document readiness, and notification preferences."
    >
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Student Profile Form */}
        <form onSubmit={handleSaveProfile} className="lg:col-span-8 space-y-6">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#14243A]">Academic &amp; Personal Details</h2>
              <span className="text-xs font-bold text-[#22C55E]">
                {profileCompletion.score}% Complete
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pf-name" className="block text-xs font-semibold text-[#14243A] mb-1">Full Name</label>
                <input
                  id="pf-name"
                  type="text"
                  value={form.name || ''}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                />
              </div>
              <div>
                <label htmlFor="pf-college" className="block text-xs font-semibold text-[#14243A] mb-1">College</label>
                <input
                  id="pf-college"
                  type="text"
                  value={form.college || ''}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                />
              </div>
              <div>
                <label htmlFor="pf-degree" className="block text-xs font-semibold text-[#14243A] mb-1">Degree</label>
                <input
                  id="pf-degree"
                  type="text"
                  value={form.degree || ''}
                  onChange={(e) => setForm({ ...form, degree: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                />
              </div>
              <div>
                <label htmlFor="pf-branch" className="block text-xs font-semibold text-[#14243A] mb-1">Branch</label>
                <input
                  id="pf-branch"
                  type="text"
                  value={form.branch || ''}
                  onChange={(e) => setForm({ ...form, branch: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                />
              </div>
              <div>
                <label htmlFor="pf-year" className="block text-xs font-semibold text-[#14243A] mb-1">Current Year</label>
                <select
                  id="pf-year"
                  value={form.currentYear || 2}
                  onChange={(e) => setForm({ ...form, currentYear: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm bg-white"
                >
                  <option value={1}>Year 1</option>
                  <option value={2}>Year 2</option>
                  <option value={3}>Year 3</option>
                  <option value={4}>Year 4</option>
                </select>
              </div>
              <div>
                <label htmlFor="pf-cgpa" className="block text-xs font-semibold text-[#14243A] mb-1">CGPA</label>
                <input
                  id="pf-cgpa"
                  type="number"
                  step="0.1"
                  value={form.cgpa ?? ''}
                  onChange={(e) => setForm({ ...form, cgpa: e.target.value === '' ? '' : Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                />
              </div>
              <div>
                <label htmlFor="pf-loc" className="block text-xs font-semibold text-[#14243A] mb-1">Location</label>
                <input
                  id="pf-loc"
                  type="text"
                  value={form.location || ''}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                />
              </div>
              <div>
                <label htmlFor="pf-mode" className="block text-xs font-semibold text-[#14243A] mb-1">Preferred Work Mode</label>
                <select
                  id="pf-mode"
                  value={form.preferences?.workMode || 'Remote'}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      preferences: { ...form.preferences, workMode: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm bg-white"
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                  <option value="Any">Any</option>
                </select>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-4">
            <h2 className="text-base font-bold text-[#14243A]">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {form.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-[#173B73] border border-blue-200 text-xs font-medium"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    aria-label={`Remove ${skill}`}
                    className="hover:text-red-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSkill(e);
                  }
                }}
                placeholder="Add skill (e.g., Pandas, React, Git)"
                aria-label="Add new skill"
                className="flex-1 px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm"
              />
              <button
                type="button"
                onClick={addSkill}
                className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold hover:bg-[#F8FAFC] inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {/* Interests */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-3">
            <h2 className="text-base font-bold text-[#14243A]">Interests</h2>
            <div className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((item) => {
                const active = form.interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                      active
                        ? 'bg-[#173B73] text-white border-[#173B73]'
                        : 'bg-white text-[#172B4D] border-[#E2E8F0]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setForm(profile);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#64748B] hover:text-[#172B4D]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#173B73] text-white text-sm font-semibold hover:bg-[#14243A]"
            >
              <Save className="w-4 h-4" /> Save Profile Changes
            </button>
          </div>
        </form>

        {/* Right: Documents, Notifications, Language & Privacy */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-3">
            <h2 className="text-sm font-bold text-[#14243A]">Document Readiness</h2>
            {[
              { key: 'resumeReady', label: 'Resume (PDF) ready' },
              { key: 'githubReady', label: 'GitHub portfolio organized' },
              { key: 'transcriptReady', label: 'College marksheet / bonafide ready' },
              { key: 'sopReady', label: 'Statement of Purpose draft ready' },
            ].map((doc) => (
              <label key={doc.key} className="flex items-center gap-2.5 text-xs text-[#172B4D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(form.documents?.[doc.key])}
                  onChange={(e) => {
                    const updatedDocs = { ...form.documents, [doc.key]: e.target.checked };
                    setForm({ ...form, documents: updatedDocs });
                    updateProfile({ documents: updatedDocs });
                  }}
                  className="rounded border-[#CBD5E1]"
                />
                <span>{doc.label}</span>
              </label>
            ))}
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-3">
            <h2 className="text-sm font-bold text-[#14243A]">Notification Settings</h2>
            {[
              { key: 'deadlineAlerts', label: 'Upcoming deadline reminders' },
              { key: 'weeklyMatches', label: 'Weekly Opportunity DNA digest' },
              { key: 'mentorReplies', label: 'Mentorship request updates' },
            ].map((n) => (
              <label key={n.key} className="flex items-center gap-2.5 text-xs text-[#172B4D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(settings.notifications[n.key])}
                  onChange={(e) => updateSettings('notifications', n.key, e.target.checked)}
                  className="rounded border-[#CBD5E1]"
                />
                <span>{n.label}</span>
              </label>
            ))}
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-3">
            <h2 className="text-sm font-bold text-[#14243A]">Language &amp; Privacy</h2>
            <div>
              <label htmlFor="lang-select" className="block text-xs text-[#64748B] mb-1">
                Interface Language
              </label>
              <select
                id="lang-select"
                value={settings.language}
                onChange={(e) => updateSettings('language', 'language', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-xs bg-white"
              >
                <option value="en">Simple English (Default)</option>
                <option value="hi">हिन्दी (Interface Placeholder)</option>
              </select>
            </div>
            <label className="flex items-center gap-2.5 text-xs text-[#172B4D] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={Boolean(settings.privacy.showProfileToMentors)}
                onChange={(e) => updateSettings('privacy', 'showProfileToMentors', e.target.checked)}
                className="rounded border-[#CBD5E1]"
              />
              <span>Share skills &amp; education with mentors on request</span>
            </label>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

