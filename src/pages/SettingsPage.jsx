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
        <section className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-3.5">
          <h2 className="text-sm font-bold text-[#F5F5F5]">Notification Preferences</h2>
          <div className="space-y-2.5">
            {[
              { key: 'deadlineAlerts', label: 'Upcoming deadline reminders for saved opportunities' },
              { key: 'weeklyMatches', label: 'Weekly Opportunity DNA match digest' },
              { key: 'mentorReplies', label: 'Mentorship request updates' },
            ].map((n) => (
              <label key={n.key} className="flex items-center gap-2.5 text-sm text-[#F5F5F5] cursor-pointer">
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
        </section>

        <section className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-3.5">
          <h2 className="text-sm font-bold text-[#F5F5F5]">Language &amp; Accessibility</h2>
          <div>
            <label htmlFor="settings-lang" className="block text-xs font-medium text-[#A3A3A3] mb-1.5">
              Interface Language
            </label>
            <select
              id="settings-lang"
              value={settings.language}
              onChange={(e) => updateSettings('language', 'language', e.target.value)}
              className="w-full sm:w-72 px-3 py-2 rounded-lg bg-[#181818] border border-[#343434] text-sm text-[#F5F5F5] focus:outline-none focus:border-[#3B82F6]"
            >
              <option value="en">Simple English (Default)</option>
              <option value="hi">हिन्दी (Interface Placeholder)</option>
            </select>
          </div>
        </section>

        <section className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-3.5">
          <h2 className="text-sm font-bold text-[#F5F5F5]">Privacy Settings</h2>
          <div className="space-y-2.5">
            <label className="flex items-center gap-2.5 text-sm text-[#F5F5F5] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(settings.privacy.showProfileToMentors)}
                onChange={(e) => updateSettings('privacy', 'showProfileToMentors', e.target.checked)}
                className="rounded border-[#343434] bg-[#181818] accent-[#34D399]"
              />
              <span>Share skills &amp; education with mentors when requesting guidance</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-[#F5F5F5] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(settings.privacy.anonymousAnalytics)}
                onChange={(e) => updateSettings('privacy', 'anonymousAnalytics', e.target.checked)}
                className="rounded border-[#343434] bg-[#181818] accent-[#34D399]"
              />
              <span>Allow anonymous matching accuracy feedback</span>
            </label>
          </div>
        </section>

        <section className="rounded-xl border border-[#56648C] bg-[#1D2951] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-[#F5F5F5]">Demo Workspace</h2>
            <p className="text-xs text-[#C4CDE7] mt-0.5">
              Restore Aarav Sharma&apos;s default profile, saved listings, and tracker items.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#56648C] bg-[#313D68] text-xs font-semibold text-[#F5F5F5] hover:bg-[#3B82F6] hover:border-[#3B82F6] shrink-0 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
        </section>
      </div>
    </AppShell>
  );
}
