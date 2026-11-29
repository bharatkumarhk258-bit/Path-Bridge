import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Plus, X, Sparkles } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useApp } from '../context/AppContext';
import { SKILL_SUGGESTIONS, INTEREST_OPTIONS } from '../data/mentors';
import { calculateProfileCompletion } from '../utils/matchingEngine';

const STEPS = [
  'Basic Profile',
  'Skills',
  'Interests',
  'Preferences',
  'Profile Completion',
];

export function OnboardingPage() {
  const { profile, completeOnboarding } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: profile?.name || '',
    college: profile?.college || '',
    degree: profile?.degree || 'BTech',
    branch: profile?.branch || '',
    currentYear: profile?.currentYear || 2,
    graduationYear: profile?.graduationYear || 2028,
    location: profile?.location || 'India',
    cgpa: profile?.cgpa ?? '',
    skills: profile?.skills || [],
    interests: profile?.interests || [],
    preferences: {
      workMode: profile?.preferences?.workMode || 'Remote',
      preferredLocation: profile?.preferences?.preferredLocation || 'India',
      categories: profile?.preferences?.categories || ['Internships', 'Scholarships'],
      paidOnly: profile?.preferences?.paidOnly || false,
      deadlineWindow: profile?.preferences?.deadlineWindow || '30days',
    },
  });
  const [customSkill, setCustomSkill] = useState('');

  const completion = calculateProfileCompletion(form);

  const toggleItem = (field, item) => {
    setForm((prev) => {
      const exists = prev[field].includes(item);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((x) => x !== item) : [...prev[field], item],
      };
    });
  };

  const togglePrefCategory = (cat) => {
    setForm((prev) => {
      const current = prev.preferences.categories || [];
      const exists = current.includes(cat);
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          categories: exists ? current.filter((c) => c !== cat) : [...current, cat],
        },
      };
    });
  };

  const addCustomSkill = (e) => {
    e.preventDefault();
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!form.skills.includes(trimmed)) {
      setForm((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    }
    setCustomSkill('');
  };

  const handleFinish = () => {
    completeOnboarding(form);
    navigate('/dashboard');
  };

  const [stepError, setStepError] = useState('');

  const handleNext = () => {
    setStepError('');
    if (step === 0 && !form.name.trim()) {
      setStepError('Please enter your full name before continuing.');
      return;
    }
    if (step === 0 && !form.college.trim()) {
      setStepError('Please enter your college or university name before continuing.');
      return;
    }
    if (step === 1 && form.skills.length === 0) {
      setStepError('Please add at least one skill before continuing. You can type a custom skill below the list.');
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Logo />
          <span className="text-xs font-medium text-[#64748B]">
            Step {step + 1} of {STEPS.length}
          </span>
        </div>

        {/* Stepper */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
          <div className="grid grid-cols-5 gap-2">
            {STEPS.map((label, idx) => {
              const done = idx < step;
              const active = idx === step;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setStep(idx)}
                  className="text-left group"
                >
                  <div
                    className={`h-1.5 rounded-full mb-2 transition-colors ${
                      done ? 'bg-[#22C55E]' : active ? 'bg-[#2563EB]' : 'bg-[#E2E8F0]'
                    }`}
                  />
                  <span
                    className={`text-[11px] font-medium block truncate ${
                      active ? 'text-[#173B73] font-semibold' : 'text-[#64748B]'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Card */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm">
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-[#14243A]">Basic academic profile</h1>
                <p className="text-sm text-[#64748B] mt-1">
                  Used to evaluate eligibility criteria and personalise your matches.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ob-name" className="block text-xs font-semibold text-[#14243A] mb-1.5">Full Name</label>
                  <input
                    id="ob-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ob-college" className="block text-xs font-semibold text-[#14243A] mb-1.5">College / University</label>
                  <input
                    id="ob-college"
                    type="text"
                    value={form.college}
                    onChange={(e) => setForm({ ...form, college: e.target.value })}
                    placeholder="e.g., Government Engineering College"
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ob-degree" className="block text-xs font-semibold text-[#14243A] mb-1.5">Degree</label>
                  <select
                    id="ob-degree"
                    value={form.degree}
                    onChange={(e) => setForm({ ...form, degree: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm bg-white"
                  >
                    <option value="BTech">BTech</option>
                    <option value="BE">BE</option>
                    <option value="BSc">BSc</option>
                    <option value="BCA">BCA</option>
                    <option value="BDes">BDes</option>
                    <option value="MCA">MCA</option>
                    <option value="MTech">MTech</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ob-branch" className="block text-xs font-semibold text-[#14243A] mb-1.5">Branch / Major</label>
                  <input
                    id="ob-branch"
                    type="text"
                    value={form.branch}
                    onChange={(e) => setForm({ ...form, branch: e.target.value })}
                    placeholder="e.g., Computer Science"
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ob-year" className="block text-xs font-semibold text-[#14243A] mb-1.5">Current Year</label>
                  <select
                    id="ob-year"
                    value={form.currentYear}
                    onChange={(e) => setForm({ ...form, currentYear: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm bg-white"
                  >
                    <option value={1}>1st Year</option>
                    <option value={2}>2nd Year</option>
                    <option value={3}>3rd Year</option>
                    <option value={4}>4th Year</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ob-grad" className="block text-xs font-semibold text-[#14243A] mb-1.5">Graduation Year</label>
                  <input
                    id="ob-grad"
                    type="number"
                    value={form.graduationYear}
                    onChange={(e) => setForm({ ...form, graduationYear: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ob-location" className="block text-xs font-semibold text-[#14243A] mb-1.5">Location</label>
                  <input
                    id="ob-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g., India"
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ob-cgpa" className="block text-xs font-semibold text-[#14243A] mb-1.5">Current CGPA (optional)</label>
                  <input
                    id="ob-cgpa"
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    value={form.cgpa}
                    onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
                    placeholder="e.g., 7.8"
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-[#14243A]">Your skills</h1>
                <p className="text-sm text-[#64748B] mt-1">
                  Skills carry 40% weight in PathBridge&apos;s matching engine. Select or add custom skills.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {SKILL_SUGGESTIONS.map((skill) => {
                  const selected = form.skills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleItem('skills', skill)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        selected
                          ? 'bg-[#173B73] text-white border-[#173B73]'
                          : 'bg-white text-[#172B4D] border-[#E2E8F0] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={addCustomSkill} className="flex gap-2">
                <input
                  type="text"
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  placeholder="Add a custom skill (e.g., Figma, Excel, C++)"
                  aria-label="Custom skill"
                  className="flex-1 px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-blue-700 inline-flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </form>

              {form.skills.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[#64748B] mb-2">
                    Selected ({form.skills.length}):
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {form.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-[#173B73] border border-blue-200 text-xs font-medium"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => toggleItem('skills', skill)}
                          aria-label={`Remove ${skill}`}
                          className="hover:text-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-[#14243A]">Your interests</h1>
                <p className="text-sm text-[#64748B] mt-1">
                  Tell us which types of opportunities and domains excite you.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {INTEREST_OPTIONS.map((interest) => {
                  const selected = form.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleItem('interests', interest)}
                      className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors ${
                        selected
                          ? 'bg-[#173B73] text-white border-[#173B73]'
                          : 'bg-white text-[#172B4D] border-[#E2E8F0] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-[#14243A]">Opportunity preferences</h1>
                <p className="text-sm text-[#64748B] mt-1">
                  Set your preferred work mode, categories, and stipend filter.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pref-mode" className="block text-xs font-semibold text-[#14243A] mb-1.5">
                    Remote or Onsite
                  </label>
                  <select
                    id="pref-mode"
                    value={form.preferences.workMode}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        preferences: { ...form.preferences, workMode: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm bg-white"
                  >
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Onsite">Onsite</option>
                    <option value="Any">Any</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="pref-loc" className="block text-xs font-semibold text-[#14243A] mb-1.5">
                    Preferred Location
                  </label>
                  <input
                    id="pref-loc"
                    type="text"
                    value={form.preferences.preferredLocation}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        preferences: { ...form.preferences, preferredLocation: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#14243A] mb-2">Preferred Categories</p>
                <div className="flex flex-wrap gap-2">
                  {['Internships', 'Scholarships', 'Hackathons', 'Fellowships', 'Research', 'Courses'].map((cat) => {
                    const active = form.preferences.categories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => togglePrefCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                          active
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-white text-[#172B4D] border-[#E2E8F0]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-sm text-[#172B4D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.preferences.paidOnly}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        preferences: { ...form.preferences, paidOnly: e.target.checked },
                      })
                    }
                    className="rounded border-[#CBD5E1]"
                  />
                  <span>Prefer paid / funded opportunities only</span>
                </label>

                <div className="flex items-center gap-2 text-sm">
                  <label htmlFor="pref-deadline" className="text-[#64748B]">Deadline focus:</label>
                  <select
                    id="pref-deadline"
                    value={form.preferences.deadlineWindow}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        preferences: { ...form.preferences, deadlineWindow: e.target.value },
                      })
                    }
                    className="px-2.5 py-1 rounded-lg border border-[#E2E8F0] text-sm bg-white"
                  >
                    <option value="14days">Next 14 days</option>
                    <option value="30days">Next 30 days</option>
                    <option value="all">All upcoming</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-[#14243A]">Profile completion summary</h1>
                  <p className="text-sm text-[#64748B] mt-1">
                    Review your details and save to generate your Opportunity DNA matches.
                  </p>
                </div>
                <span className="text-2xl font-extrabold text-[#22C55E]">{completion.score}%</span>
              </div>

              <div className="w-full h-2.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                <div
                  className="h-full bg-[#22C55E] transition-all"
                  style={{ width: `${completion.score}%` }}
                />
              </div>

              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-sm space-y-1.5">
                <p><strong>Student:</strong> {form.name || 'Not set'} ({form.degree} {form.branch})</p>
                <p><strong>College:</strong> {form.college || 'Not set'}</p>
                <p><strong>Skills ({form.skills.length}):</strong> {form.skills.join(', ') || 'None added'}</p>
                <p><strong>Interests:</strong> {form.interests.join(', ') || 'None added'}</p>
                <p><strong>Work mode:</strong> {form.preferences.workMode}</p>
              </div>

              {completion.missing.length > 0 && (
                <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3">
                  Optional items you can still add: {completion.missing.join(', ')}.
                </p>
              )}
            </div>
          )}

          {/* Footer Navigation */}
          <div className="mt-8 pt-5 border-t border-[#E2E8F0] flex flex-col gap-3">
            {stepError && (
              <p className="text-sm text-red-600 font-medium text-center rounded-lg bg-red-50 border border-red-200 px-4 py-2">
                {stepError}
              </p>
            )}
            <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => { setStepError(''); setStep((s) => Math.max(0, s - 1)); }}
              disabled={step === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E8F0] text-sm font-medium text-[#172B4D] disabled:opacity-40 hover:bg-[#F8FAFC]"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#173B73] text-white text-sm font-semibold hover:bg-[#14243A]"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#22C55E] text-[#14243A] text-sm font-bold hover:bg-green-400"
              >
                <Check className="w-4 h-4" /> Save &amp; Open Dashboard
              </button>
            )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

