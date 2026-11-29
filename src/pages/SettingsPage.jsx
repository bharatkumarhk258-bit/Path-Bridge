import React from 'react';
import { RotateCcw } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export function SettingsPage() {
  const { settings, updateSettings, resetDemoData } = useApp();

  return (
    <AppShell
      title="Settings"
      subtitle="Manage notifications, language preferences, privacy, and demo workspace controls."
    >
      <div className="max-w-3xl space-y-5">
        <section className="rounded-lg border border-[#E2E8F0] bg-white p-5 space-y-3.5 shadow-[0_1px_2px_rgba(20,36,58,0.04)]">
          <h2 className="text-sm font-bold text-[#14243A]">Notification Preferences</h2>
          <div className="space-y-2.5">
            {[
              { key: 'deadlineAlerts', label: 'Upcoming deadline reminders for saved opportunities' },
              { key: 'weeklyMatches', label: 'Weekly Opportunity DNA match digest' },
              { key: 'mentorReplies', label: 'Mentorship request updates' },
            ].map((n) => (
              <label key={n.key} className="flex items-center gap-2.5 text-sm text-[#172B4D] cursor-pointer">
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
        </section>

        <section className="rounded-lg border border-[#E2E8F0] bg-white p-5 space-y-3.5 shadow-[0_1px_2px_rgba(20,36,58,0.04)]">
          <h2 className="text-sm font-bold text-[#14243A]">Language &amp; Accessibility</h2>
          <div>
            <label htmlFor="settings-lang" className="block text-xs font-medium text-[#64748B] mb-1.5">
              Interface Language
            </label>
            <select
              id="settings-lang"
              value={settings.language}
              onChange={(e) => updateSettings('language', 'language', e.target.value)}
              className="w-full sm:w-72 px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm bg-white"
            >
              <option value="en">Simple English (Default)</option>
              <option value="hi">हिन्दी (Interface Placeholder)</option>
            </select>
          </div>
        </section>

        <section className="rounded-lg border border-[#E2E8F0] bg-white p-5 space-y-3.5 shadow-[0_1px_2px_rgba(20,36,58,0.04)]">
          <h2 className="text-sm font-bold text-[#14243A]">Privacy Settings</h2>
          <div className="space-y-2.5">
            <label className="flex items-center gap-2.5 text-sm text-[#172B4D] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(settings.privacy.showProfileToMentors)}
                onChange={(e) => updateSettings('privacy', 'showProfileToMentors', e.target.checked)}
                className="rounded border-[#CBD5E1]"
              />
              <span>Share skills &amp; education with mentors when requesting guidance</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-[#172B4D] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(settings.privacy.anonymousAnalytics)}
                onChange={(e) => updateSettings('privacy', 'anonymousAnalytics', e.target.checked)}
                className="rounded border-[#CBD5E1]"
              />
              <span>Allow anonymous matching accuracy feedback</span>
            </label>
          </div>
        </section>

        <section className="rounded-lg border border-[#E2E8F0] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_1px_2px_rgba(20,36,58,0.04)]">
          <div>
            <h2 className="text-sm font-bold text-[#14243A]">Demo Workspace</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Restore Aarav Sharma&apos;s default profile, saved listings, and tracker items.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#14243A] hover:bg-[#F8FAFC] shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
        </section>
      </div>
    </AppShell>
  );
}

