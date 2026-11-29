import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  ClipboardCheck,
  ExternalLink,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Route,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { calculateApplicationReadiness } from '../utils/matchingEngine';

const CHECKLIST_ITEMS = [
  { key: 'reviewEligibility', label: 'Review eligibility criteria' },
  { key: 'prepareResume', label: 'Prepare & tailor resume' },
  { key: 'prepareDocuments', label: 'Prepare required documents' },
  { key: 'writeApplication', label: 'Write application / essays' },
  { key: 'reviewDeadline', label: 'Review submission deadline' },
  { key: 'visitOfficialPage', label: 'Visit official application page' },
];

export function OpportunityDetailPage() {
  const { id } = useParams();
  const {
    profile,
    opportunities,
    savedIds,
    toggleSaveOpportunity,
    trackedApplications,
    upsertTrackedApplication,
    checklists,
    toggleChecklistItem,
    defaultChecklist,
  } = useApp();

  const opportunity = opportunities.find((o) => o.id === id);

  if (!opportunity) {
    return (
      <AppShell title="Opportunity not found">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center space-y-3">
          <p className="text-sm text-[var(--color-text-secondary)]">We could not find that opportunity listing.</p>
          <Link to="/discover" className="btn-primary text-xs">
            Back to Discover
          </Link>
        </div>
      </AppShell>
    );
  }

  const isSaved = savedIds.includes(opportunity.id);
  const tracked = trackedApplications.find((a) => a.opportunityId === opportunity.id);
  const checklist = checklists[opportunity.id] || defaultChecklist;
  const readiness = calculateApplicationReadiness(profile, opportunity, checklist);
  const { match } = opportunity;

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Back link */}
        <Link to="/discover" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Discover Opportunities
        </Link>

        {/* Header Card */}
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[var(--color-secondary-bg)] border border-[var(--color-secondary-border)] text-[var(--color-secondary-text)] text-xs font-semibold">
                  {opportunity.category}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-[var(--color-surface-elevated)] border border-[var(--color-border)] text-[var(--color-text-secondary)] text-xs font-medium">
                  {opportunity.verificationStatus} • Verified {opportunity.lastVerified}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">{opportunity.title}</h1>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {opportunity.organization} • {opportunity.location} ({opportunity.workMode}) •{' '}
                <strong className="text-[var(--color-text-primary)]">{opportunity.paidStatus}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => toggleSaveOpportunity(opportunity.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                  isSaved
                    ? 'bg-[var(--color-secondary-bg)] text-[var(--color-secondary-text)] border-[var(--color-secondary-border)]'
                    : 'bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)] border-[var(--color-border)] hover:border-[var(--color-secondary-border)]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                {isSaved ? 'Saved' : 'Save'}
              </button>

              <button
                type="button"
                onClick={() => upsertTrackedApplication(opportunity.id, tracked ? tracked.status : 'Preparing')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-xs font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-secondary-border)] transition-colors"
              >
                <ClipboardCheck className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                {tracked ? `Tracked: ${tracked.status}` : 'Track Application'}
              </button>

              <a
                href={opportunity.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Demo URL — this is a placeholder link, not the real application page. Always verify on the organization's official website."
                className="btn-primary text-xs"
              >
                Official Link (Demo) <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <p className="text-sm text-[var(--color-text-primary)] leading-relaxed">{opportunity.description}</p>

          <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-[var(--color-border)] text-xs">
            <div>
              <p className="text-[var(--color-text-muted)]">Deadline</p>
              <p className="font-semibold text-[var(--color-text-primary)] mt-0.5">{opportunity.deadline}</p>
            </div>
            <div>
              <p className="text-[var(--color-text-muted)]">Source</p>
              <p className="font-semibold text-[var(--color-text-primary)] mt-0.5">{opportunity.source}</p>
            </div>
            <div>
              <p className="text-[var(--color-text-muted)]">Benefits</p>
              <p className="font-semibold text-[var(--color-text-primary)] mt-0.5">{opportunity.benefits.join(' • ')}</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Column: Opportunity DNA + Eligibility Checker */}
          <div className="lg:col-span-7 space-y-6">
            {/* Opportunity DNA */}
            <section className="rounded-xl border border-[var(--color-secondary-border)] bg-[var(--color-secondary-bg)] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Opportunity DNA</h2>
                  <p className="text-xs text-[var(--color-secondary-text)]">Transparent rule-based match breakdown</p>
                </div>
                <span className="px-3 py-1 rounded-lg bg-[var(--color-success-bg)] border border-[var(--color-success)]/35 text-sm font-extrabold text-[var(--color-success)]">
                  {match.matchPercentage}% Match
                </span>
              </div>

              <div className="rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] p-3.5 text-sm text-[var(--color-text-primary)]">
                {match.explanation}
              </div>

              <div className="space-y-3">
                {match.weightedComponents.map((comp) => (
                  <div key={comp.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[var(--color-text-primary)]">
                        {comp.label} <span className="text-[var(--color-secondary-text)] font-normal">({comp.weight}% weight)</span>
                      </span>
                      <span className="font-bold text-[var(--color-success)]">{comp.score}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[var(--color-surface-elevated)] overflow-hidden">
                      <div className="h-full bg-[var(--color-success)] rounded-full" style={{ width: `${comp.score}%` }} />
                    </div>
                    <p className="text-[11px] text-[var(--color-secondary-text)]">{comp.detail}</p>
                  </div>
                ))}
              </div>

              {match.unknownCriteria.length > 0 && (
                <p className="text-xs text-[var(--color-warning)] bg-[var(--color-warning-bg)] border border-[var(--color-warning)]/35 rounded-lg p-3">
                  Normalized score: Some profile fields were not provided ({match.unknownCriteria.join('; ')}).
                </p>
              )}
            </section>

            {/* Transparent Eligibility Checker */}
            <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Eligibility Checker</h2>
                  <p className="text-xs text-[var(--color-text-secondary)]">Hard criteria evaluated separately from match score</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[var(--color-secondary-bg)] border border-[var(--color-secondary-border)] text-xs font-semibold text-[var(--color-secondary-text)]">
                  {match.eligibility.overallStatus}
                </span>
              </div>

              <div className="space-y-2.5">
                {match.eligibility.checks.map((chk) => (
                  <div
                    key={chk.criterion}
                    className="flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-3"
                  >
                    {chk.status === 'Meets requirement' ? (
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-success)] shrink-0 mt-0.5" />
                    ) : chk.status === 'Does not meet requirement' ? (
                      <XCircle className="w-4 h-4 text-[var(--color-error)] shrink-0 mt-0.5" />
                    ) : (
                      <HelpCircle className="w-4 h-4 text-[var(--color-warning)] shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs">
                      <p className="font-semibold text-[var(--color-text-primary)]">
                        {chk.criterion} — <span className="font-medium text-[var(--color-secondary-text)]">{chk.status}</span>
                      </p>
                      <p className="text-[var(--color-text-secondary)] mt-0.5">{chk.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 text-[11px] text-[var(--color-text-secondary)] bg-[var(--color-surface-elevated)] rounded-lg p-3 border border-[var(--color-border)]">
                <ShieldAlert className="w-4 h-4 text-[var(--color-text-secondary)] shrink-0" />
                <span>{match.eligibility.disclaimer}</span>
              </div>
            </section>
          </div>

          {/* Right Column: Readiness + Checklist + Roadmap CTA */}
          <div className="lg:col-span-5 space-y-6">
            {/* Application Readiness */}
            <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[var(--color-text-primary)]">Application Readiness</h2>
                <span className="text-xl font-extrabold text-[var(--color-success)]">{readiness.overall}%</span>
              </div>
              <div className="space-y-2">
                {readiness.breakdown.map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-xs">
                    <span className="text-[var(--color-text-secondary)]">{item.label}</span>
                    <span className="font-semibold text-[var(--color-text-primary)]">{item.score}%</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-[var(--color-text-muted)] pt-2 border-t border-[var(--color-border)]">
                {readiness.disclaimer}
              </p>
            </section>

            {/* Application Assistant Checklist */}
            <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3">
              <h2 className="text-base font-bold text-[var(--color-text-primary)]">Application Checklist</h2>
              <div className="space-y-2">
                {CHECKLIST_ITEMS.map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[var(--color-surface-hover)] cursor-pointer text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[item.key])}
                      onChange={() => toggleChecklistItem(opportunity.id, item.key)}
                      className="rounded border-[var(--color-border)] bg-[var(--color-surface-elevated)] accent-[var(--color-success)]"
                    />
                    <span className={checklist[item.key] ? 'line-through text-[var(--color-text-muted)]' : 'text-[var(--color-text-primary)]'}>
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </section>

            {/* Quick Links to Roadmap & AI Assistant */}
            <div className="grid grid-cols-1 gap-3">
              <Link
                to={`/roadmap?opp=${opportunity.id}`}
                className="flex items-center justify-between p-4 rounded-xl border border-[var(--color-secondary-border)] bg-[var(--color-secondary-bg)] hover:opacity-90 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Route className="w-5 h-5 text-[var(--color-secondary-text)]" />
                  <div>
                    <p className="text-sm font-bold text-[var(--color-text-primary)]">Gap-to-Opportunity Roadmap</p>
                    <p className="text-xs text-[var(--color-secondary-text)]">Build missing skills step by step</p>
                  </div>
                </div>
              </Link>

              <Link
                to={`/assistant?opp=${opportunity.id}`}
                className="flex items-center justify-between p-4 rounded-xl border border-[var(--color-ai)]/35 bg-[var(--color-secondary-bg)] hover:border-[var(--color-ai)]/70 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[var(--color-ai)]" />
                  <div>
                    <p className="text-sm font-bold text-[var(--color-text-primary)]">Ask AI Assistant (Demo)</p>
                    <p className="text-xs text-[var(--color-secondary-text)]">Explain eligibility or draft cover letter</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
