import React from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Bookmark,
  ClipboardCheck,
  Clock,
  ArrowRight,
  Route,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import { AppShell } from '../components/AppShell';
import { OpportunityCard } from '../components/OpportunityCard';
import { useApp } from '../context/AppContext';

import { buildGapRoadmap } from '../utils/matchingEngine';

export function DashboardPage() {
  const {
    profile,
    profileCompletion,
    opportunities,
    savedIds,
    trackedApplications,
    roadmapCompletedSteps,
  } = useApp();

  const topMatches = opportunities.slice(0, 4);
  const topTarget = opportunities[0];
  const topRoadmap = topTarget ? buildGapRoadmap(profile, topTarget, topTarget.match) : null;
  const topCompleted = topTarget ? roadmapCompletedSteps[topTarget.id] || [] : [];
  const firstIncompleteIdx = topRoadmap
    ? topRoadmap.steps.findIndex((s) => !topCompleted.includes(s.id))
    : -1;
  const strongMatchesCount = opportunities.filter((o) => o.match.matchPercentage >= 65).length;

  const upcomingDeadlines = opportunities
    .filter((o) => {
      const days = Math.ceil((new Date(o.deadline) - Date.now()) / (1000 * 60 * 60 * 24));
      return days >= 0 && days <= 25;
    })
    .slice(0, 4);

  // Determine "Your next best step"
  const nextBestStep =
    profileCompletion.score < 100
      ? {
          title: 'Complete your student profile',
          desc: `Add ${profileCompletion.missing[0]} to improve matching accuracy.`,
          cta: 'Update profile',
          to: '/profile',
        }
      : !profile.documents?.githubReady
        ? {
            title: 'Bridge skill gaps for Data Science Internships',
            desc: 'Learn Pandas basics and organize 1 GitHub project to unlock 90%+ match scores.',
            cta: 'Open Gap Roadmap',
            to: '/roadmap',
          }
        : {
            title: 'Apply before upcoming deadlines',
            desc: `${upcomingDeadlines[0]?.title || 'A matched opportunity'} closes on ${upcomingDeadlines[0]?.deadline || 'soon'}.`,
            cta: 'Review applications',
            to: '/tracker',
          };

  const trackerChartData = [
    { name: 'Saved', count: trackedApplications.filter((a) => a.status === 'Saved').length, color: '#A3A3A3' },
    { name: 'Preparing', count: trackedApplications.filter((a) => a.status === 'Preparing').length, color: '#FBBF24' },
    { name: 'Applied', count: trackedApplications.filter((a) => a.status === 'Applied').length, color: '#3B82F6' },
    { name: 'Interview', count: trackedApplications.filter((a) => a.status === 'Interview').length, color: '#A78BFA' },
    { name: 'Selected', count: trackedApplications.filter((a) => a.status === 'Selected').length, color: '#34D399' },
  ];

  return (
    <AppShell
      title={`Welcome back, ${profile?.name || 'Student'}`}
      subtitle={
        profile?.isDemo
          ? 'Demo Mode: Viewing personalized matches for Aarav Sharma (BTech Computer Science, Year 2, India).'
          : `${profile?.degree || ''} ${profile?.branch || ''} • Year ${profile?.currentYear || ''}`
      }
    >
      <div className="space-y-6">
        {/* 1. Welcome, Profile Score & Your Next Best Step */}
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 rounded-xl border border-[var(--color-secondary-border)] bg-[var(--color-secondary-bg)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-secondary-text)]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-success)]" />
                Your next best step
              </span>
              <h2 className="text-lg font-bold text-[var(--color-text-primary)]">{nextBestStep.title}</h2>
              <p className="text-sm text-[var(--color-secondary-text)]">{nextBestStep.desc}</p>
            </div>
            <Link
              to={nextBestStep.to}
              className="btn-primary shrink-0"
            >
              {nextBestStep.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--color-text-secondary)]">Profile Completion</span>
              <span className="text-lg font-extrabold text-[var(--color-success)]">{profileCompletion.score}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] overflow-hidden my-2.5">
              <div
                className="h-full bg-[var(--color-success)] rounded-full transition-all"
                style={{ width: `${profileCompletion.score}%` }}
              />
            </div>
            <p className="text-xs text-[var(--color-text-secondary)]">
              {profileCompletion.missing.length === 0
                ? 'All core profile fields completed.'
                : `Missing: ${profileCompletion.missing.slice(0, 2).join(', ')}`}
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Matched Opportunities', value: strongMatchesCount, icon: Target, sub: '65%+ match score' },
            { label: 'Saved Opportunities', value: savedIds.length, icon: Bookmark, sub: 'Bookmarked' },
            { label: 'Applications Tracked', value: trackedApplications.length, icon: ClipboardCheck, sub: 'Active pipeline' },
            { label: 'Upcoming Deadlines', value: upcomingDeadlines.length, icon: Clock, sub: 'Within 25 days' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 hover:border-[var(--color-secondary-border)] transition-colors">
                <div className="flex items-center justify-between text-[var(--color-text-secondary)] mb-2">
                  <span className="text-xs font-medium">{stat.label}</span>
                  <Icon className="w-4 h-4 text-[var(--color-secondary-text)]" />
                </div>
                <p className="text-2xl font-extrabold text-[var(--color-text-primary)]">{stat.value}</p>
                <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">{stat.sub}</p>
              </div>
            );
          })}
        </div>

        {/* 2. Opportunities Selected For You */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Opportunities selected for you</h2>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Ranked by our transparent rule-based matching engine (demo dataset).
              </p>
            </div>
            <Link to="/discover" className="text-sm font-semibold text-[var(--color-accent)] hover:underline inline-flex items-center gap-1">
              Explore all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {topMatches.map((opp) => (
              <OpportunityCard key={opp.id} opportunity={opp} />
            ))}
          </div>
        </section>

        {/* 3 & 4. Deadline Awareness + Application Progress */}
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[var(--color-text-primary)]">Deadline awareness</h2>
              <Link to="/discover?sort=deadline" className="text-xs font-semibold text-[var(--color-accent)] hover:underline">
                View by deadline
              </Link>
            </div>
            <div className="divide-y divide-[var(--color-border)]">
              {upcomingDeadlines.map((opp) => (
                <Link
                  key={opp.id}
                  to={`/opportunities/${opp.id}`}
                  className="py-3 flex items-center justify-between gap-3 hover:bg-[var(--color-surface-hover)] -mx-2 px-2 rounded-lg transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--color-text-primary)] truncate">{opp.title}</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">{opp.organization} • {opp.category}</p>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded bg-[var(--color-warning-bg)] border border-[var(--color-warning)]/35 text-xs font-semibold text-[var(--color-warning)]">
                    {opp.deadline}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[var(--color-text-primary)]">Application progress</h2>
              <Link to="/tracker" className="text-xs font-semibold text-[var(--color-accent)] hover:underline">
                Open tracker
              </Link>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trackerChartData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(59, 130, 246, 0.12)' }}
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-surface-elevated)',
                      color: 'var(--color-text-primary)',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {trackerChartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* 5 & 6. Skill Gap Roadmap Preview & AI Assistance */}
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-secondary-text)]">
                <Route className="w-4 h-4" /> Gap-to-Opportunity Roadmap Preview
              </div>
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)] hover:underline"
              >
                Full roadmap <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            {topRoadmap && (
              <>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Target: <strong className="text-[var(--color-text-primary)]">{topRoadmap.targetTitle}</strong>
                </p>
                <ol className="space-y-2">
                  {topRoadmap.steps.slice(0, 3).map((step, idx) => {
                    const done = topCompleted.includes(step.id);
                    const isCurrent = !done && idx === firstIncompleteIdx;
                    return (
                      <li key={step.id} className="flex items-center gap-2.5 text-xs">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            done ? 'bg-[var(--color-success)]' : isCurrent ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-border)]'
                          }`}
                        />
                        <span className={`flex-1 truncate ${done ? 'line-through text-[var(--color-text-muted)]' : 'text-[var(--color-text-primary)] font-medium'}`}>
                          {step.title}
                        </span>
                        <span
                          className={`text-[10px] font-semibold ${
                            done ? 'text-[var(--color-success)]' : isCurrent ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
                          }`}
                        >
                          {done ? 'Done' : isCurrent ? 'Current' : 'Upcoming'}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </>
            )}
          </div>

          <div className="rounded-xl border border-[var(--color-ai)]/35 bg-[var(--color-secondary-bg)] p-5 flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-ai)]">
                <Sparkles className="w-4 h-4" /> AI Application Assistant (Demo)
              </div>
              <h3 className="text-base font-bold text-[var(--color-text-primary)]">Simplify requirements &amp; draft resumes</h3>
              <p className="text-xs text-[var(--color-secondary-text)] leading-relaxed">
                Ask for plain-English explanations, resume checklists, or cover letter drafts tailored to any opportunity.
              </p>
              <Link
                to="/assistant"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-ai)] hover:underline pt-1"
              >
                Launch AI Assistant <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
