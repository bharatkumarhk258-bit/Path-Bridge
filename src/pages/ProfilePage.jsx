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

  const inputCls =
    'w-full px-3 py-2 rounded-lg bg-[#181818] border border-[#343434] text-sm text-[#F5F5F5] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:border-[#3B82F6]';

  return (
    <AppShell
      title="Profile & Settings"
      subtitle="Manage your academic profile, skills, document readiness, and notification preferences."
    >
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Student Profile Form */}
        <form onSubmit={handleSaveProfile} className="lg:col-span-8 space-y-6">
          <div className="rounded-xl border border-[#343434] bg-[#242424] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#F5F5F5]">Academic &amp; Personal Details</h2>
              <span className="text-xs font-bold text-[#34D399]">
                {profileCompletion.score}% Complete
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pf-name" className="block text-xs font-semibold text-[#F5F5F5] mb-1">Full Name</label>
                <input
                  id="pf-name"
                  type="text"
                  value={form.name || ''}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="pf-college" className="block text-xs font-semibold text-[#F5F5F5] mb-1">College</label>
                <input
                  id="pf-college"
                  type="text"
                  value={form.college || ''}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="pf-degree" className="block text-xs font-semibold text-[#F5F5F5] mb-1">Degree</label>
                <input
                  id="pf-degree"
                  type="text"
                  value={form.degree || ''}
                  onChange={(e) => setForm({ ...form, degree: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="pf-branch" className="block text-xs font-semibold text-[#F5F5F5] mb-1">Branch</label>
                <input
                  id="pf-branch"
                  type="text"
                  value={form.branch || ''}
                  onChange={(e) => setForm({ ...form, branch: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="pf-year" className="block text-xs font-semibold text-[#F5F5F5] mb-1">Current Year</label>
                <select
                  id="pf-year"
                  value={form.currentYear || 2}
                  onChange={(e) => setForm({ ...form, currentYear: Number(e.target.value) })}
                  className={inputCls}
                >
                  <option value={1}>Year 1</option>
                  <option value={2}>Year 2</option>
                  <option value={3}>Year 3</option>
                  <option value={4}>Year 4</option>
                </select>
              </div>
              <div>
                <label htmlFor="pf-cgpa" className="block text-xs font-semibold text-[#F5F5F5] mb-1">CGPA</label>
                <input
                  id="pf-cgpa"
                  type="number"
                  step="0.1"
                  value={form.cgpa ?? ''}
                  onChange={(e) => setForm({ ...form, cgpa: e.target.value === '' ? '' : Number(e.target.value) })}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="pf-loc" className="block text-xs font-semibold text-[#F5F5F5] mb-1">Location</label>
                <input
                  id="pf-loc"
                  type="text"
                  value={form.location || ''}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="pf-mode" className="block text-xs font-semibold text-[#F5F5F5] mb-1">Preferred Work Mode</label>
                <select
                  id="pf-mode"
                  value={form.preferences?.workMode || 'Remote'}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      preferences: { ...form.preferences, workMode: e.target.value },
                    })
                  }
                  className={inputCls}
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
          <div className="rounded-xl border border-[#343434] bg-[#242424] p-6 space-y-4">
            <h2 className="text-base font-bold text-[#F5F5F5]">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {form.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1D2951] text-[#C4CDE7] border border-[#56648C] text-xs font-medium"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    aria-label={`Remove ${skill}`}
                    className="hover:text-[#F87171]"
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
                className={inputCls}
              />
              <button
                type="button"
                onClick={addSkill}
                className="px-3.5 py-2 rounded-lg border border-[#56648C] bg-[#313D68] text-[#F5F5F5] text-xs font-semibold hover:bg-[#1D2951] inline-flex items-center gap-1 shrink-0 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {/* Interests */}
          <div className="rounded-xl border border-[#343434] bg-[#242424] p-6 space-y-3">
            <h2 className="text-base font-bold text-[#F5F5F5]">Interests</h2>
            <div className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((item) => {
                const active = form.interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-[#313D68] text-[#F5F5F5] border-[#56648C]'
                        : 'bg-[#2B2B2B] text-[#A3A3A3] border-[#343434] hover:text-[#F5F5F5]'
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#343434] bg-[#2B2B2B] text-xs font-semibold text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#56648C] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-sm font-semibold transition-colors"
            >
              <Save className="w-4 h-4" /> Save Profile Changes
            </button>
          </div>
        </form>

        {/* Right: Documents, Notifications, Language & Privacy */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-3">
            <h2 className="text-sm font-bold text-[#F5F5F5]">Document Readiness</h2>
            {[
              { key: 'resumeReady', label: 'Resume (PDF) ready' },
              { key: 'githubReady', label: 'GitHub portfolio organized' },
              { key: 'transcriptReady', label: 'College marksheet / bonafide ready' },
              { key: 'sopReady', label: 'Statement of Purpose draft ready' },
            ].map((doc) => (
              <label key={doc.key} className="flex items-center gap-2.5 text-xs text-[#F5F5F5] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(form.documents?.[doc.key])}
                  onChange={(e) => {
                    const updatedDocs = { ...form.documents, [doc.key]: e.target.checked };
                    setForm({ ...form, documents: updatedDocs });
                    updateProfile({ documents: updatedDocs });
                  }}
                  className="rounded border-[#343434] bg-[#181818] accent-[#34D399]"
                />
                <span>{doc.label}</span>
              </label>
            ))}
          </div>

          <div className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-3">
            <h2 className="text-sm font-bold text-[#F5F5F5]">Notification Settings</h2>
            {[
              { key: 'deadlineAlerts', label: 'Upcoming deadline reminders' },
              { key: 'weeklyMatches', label: 'Weekly Opportunity DNA digest' },
              { key: 'mentorReplies', label: 'Mentorship request updates' },
            ].map((n) => (
              <label key={n.key} className="flex items-center gap-2.5 text-xs text-[#F5F5F5] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(settings.notifications[n.key])}
                  onChange={(e) => updateSettings('notifications', n.key, e.target.checked)}
                  className="rounded border-[#343434] bg-[#181818] accent-[#34D399]"
                />
                <span>{n.label}</span>
              </label>
            ))}
          </div>

          <div className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-3">
            <h2 className="text-sm font-bold text-[#F5F5F5]">Language &amp; Privacy</h2>
            <div>
              <label htmlFor="lang-select" className="block text-xs text-[#A3A3A3] mb-1">
                Interface Language
              </label>
              <select
                id="lang-select"
                value={settings.language}
                onChange={(e) => updateSettings('language', 'language', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-[#343434] text-xs text-[#F5F5F5]"
              >
                <option value="en">Simple English (Default)</option>
                <option value="hi">हिन्दी (Interface Placeholder)</option>
              </select>
            </div>
            <label className="flex items-center gap-2.5 text-xs text-[#F5F5F5] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={Boolean(settings.privacy.showProfileToMentors)}
                onChange={(e) => updateSettings('privacy', 'showProfileToMentors', e.target.checked)}
                className="rounded border-[#343434] bg-[#181818] accent-[#34D399]"
              />
              <span>Share skills &amp; education with mentors on request</span>
            </label>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
