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
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-8 text-center space-y-3">
          <p className="text-sm text-[#64748B]">We could not find that opportunity listing.</p>
          <Link to="/discover" className="inline-block px-4 py-2 rounded-lg bg-[#173B73] text-white text-xs font-semibold">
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
        <Link to="/discover" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#173B73]">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Discover Opportunities
        </Link>

        {/* Header Card */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#173B73]/10 text-[#173B73] text-xs font-semibold">
                  {opportunity.category}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-slate-100 border border-[#E2E8F0] text-[#64748B] text-xs font-medium">
                  {opportunity.verificationStatus} • Verified {opportunity.lastVerified}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-[#14243A]">{opportunity.title}</h1>
              <p className="text-sm text-[#64748B]">
                {opportunity.organization} • {opportunity.location} ({opportunity.workMode}) •{' '}
                <strong className="text-[#14243A]">{opportunity.paidStatus}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => toggleSaveOpportunity(opportunity.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold ${
                  isSaved
                    ? 'bg-[#173B73] text-white border-[#173B73]'
                    : 'bg-white text-[#172B4D] border-[#E2E8F0] hover:bg-[#F8FAFC]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                {isSaved ? 'Saved' : 'Save'}
              </button>

              <button
                type="button"
                onClick={() => upsertTrackedApplication(opportunity.id, tracked ? tracked.status : 'Preparing')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-semibold text-[#14243A] hover:bg-[#F8FAFC]"
              >
                <ClipboardCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                {tracked ? `Tracked: ${tracked.status}` : 'Track Application'}
              </button>

              <a
                href={opportunity.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Demo URL — this is a placeholder link, not the real application page. Always verify on the organization's official website."
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold hover:bg-blue-700"
              >
                Official Link (Demo) <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <p className="text-sm text-[#172B4D] leading-relaxed">{opportunity.description}</p>

          <div className="grid sm:grid-cols-3 gap-4 pt-2 border-t border-[#E2E8F0] text-xs">
            <div>
              <p className="text-[#64748B]">Deadline</p>
              <p className="font-semibold text-[#14243A] mt-0.5">{opportunity.deadline}</p>
            </div>
            <div>
              <p className="text-[#64748B]">Source</p>
              <p className="font-semibold text-[#14243A] mt-0.5">{opportunity.source}</p>
            </div>
            <div>
              <p className="text-[#64748B]">Benefits</p>
              <p className="font-semibold text-[#14243A] mt-0.5">{opportunity.benefits.join(' • ')}</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Column: Opportunity DNA + Eligibility Checker */}
          <div className="lg:col-span-7 space-y-6">
            {/* Opportunity DNA */}
            <section className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#14243A]">Opportunity DNA</h2>
                  <p className="text-xs text-[#64748B]">Transparent rule-based match breakdown</p>
                </div>
                <span className="px-3 py-1 rounded-lg bg-green-50 border border-green-200 text-sm font-extrabold text-green-700">
                  {match.matchPercentage}% Match
                </span>
              </div>

              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 text-sm text-[#172B4D]">
                {match.explanation}
              </div>

              <div className="space-y-3">
                {match.weightedComponents.map((comp) => (
                  <div key={comp.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#14243A]">
                        {comp.label} <span className="text-[#64748B] font-normal">({comp.weight}% weight)</span>
                      </span>
                      <span className="font-bold text-[#173B73]">{comp.score}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                      <div className="h-full bg-[#2563EB] rounded-full" style={{ width: `${comp.score}%` }} />
                    </div>
                    <p className="text-[11px] text-[#64748B]">{comp.detail}</p>
                  </div>
                ))}
              </div>

              {match.unknownCriteria.length > 0 && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
                  Normalized score: Some profile fields were not provided ({match.unknownCriteria.join('; ')}).
                </p>
              )}
            </section>

            {/* Transparent Eligibility Checker */}
            <section className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#14243A]">Eligibility Checker</h2>
                  <p className="text-xs text-[#64748B]">Hard criteria evaluated separately from match score</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#14243A]">
                  {match.eligibility.overallStatus}
                </span>
              </div>

              <div className="space-y-2.5">
                {match.eligibility.checks.map((chk) => (
                  <div
                    key={chk.criterion}
                    className="flex items-start gap-3 rounded-lg border border-[#E2E8F0] p-3"
                  >
                    {chk.status === 'Meets requirement' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                    ) : chk.status === 'Does not meet requirement' ? (
                      <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    ) : (
                      <HelpCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs">
                      <p className="font-semibold text-[#14243A]">
                        {chk.criterion} — <span className="font-medium">{chk.status}</span>
                      </p>
                      <p className="text-[#64748B] mt-0.5">{chk.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 text-[11px] text-[#64748B] bg-[#F8FAFC] rounded-lg p-3 border border-[#E2E8F0]">
                <ShieldAlert className="w-4 h-4 text-[#64748B] shrink-0" />
                <span>{match.eligibility.disclaimer}</span>
              </div>
            </section>
          </div>

          {/* Right Column: Readiness + Checklist + Roadmap CTA */}
          <div className="lg:col-span-5 space-y-6">
            {/* Application Readiness */}
            <section className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#14243A]">Application Readiness</h2>
                <span className="text-xl font-extrabold text-[#173B73]">{readiness.overall}%</span>
              </div>
              <div className="space-y-2">
                {readiness.breakdown.map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-xs">
                    <span className="text-[#64748B]">{item.label}</span>
                    <span className="font-semibold text-[#14243A]">{item.score}%</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-[#64748B] pt-2 border-t border-[#E2E8F0]">
                {readiness.disclaimer}
              </p>
            </section>

            {/* Application Assistant Checklist */}
            <section className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-3">
              <h2 className="text-base font-bold text-[#14243A]">Application Checklist</h2>
              <div className="space-y-2">
                {CHECKLIST_ITEMS.map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#F8FAFC] cursor-pointer text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[item.key])}
                      onChange={() => toggleChecklistItem(opportunity.id, item.key)}
                      className="rounded border-[#CBD5E1] text-[#173B73]"
                    />
                    <span className={checklist[item.key] ? 'line-through text-[#64748B]' : 'text-[#172B4D]'}>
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
                className="flex items-center justify-between p-4 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#2563EB]/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Route className="w-5 h-5 text-[#173B73]" />
                  <div>
                    <p className="text-sm font-bold text-[#14243A]">Gap-to-Opportunity Roadmap</p>
                    <p className="text-xs text-[#64748B]">Build missing skills step by step</p>
                  </div>
                </div>
              </Link>

              <Link
                to={`/assistant?opp=${opportunity.id}`}
                className="flex items-center justify-between p-4 rounded-xl border border-violet-200 bg-violet-50/40 hover:border-violet-400 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-violet-600" />
                  <div>
                    <p className="text-sm font-bold text-[#14243A]">Ask AI Assistant (Demo)</p>
                    <p className="text-xs text-[#64748B]">Explain eligibility or draft cover letter</p>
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

