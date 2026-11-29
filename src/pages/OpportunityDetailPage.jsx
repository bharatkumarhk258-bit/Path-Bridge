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
        <div className="rounded-xl border border-[#343434] bg-[#242424] p-8 text-center space-y-3">
          <p className="text-sm text-[#A3A3A3]">We could not find that opportunity listing.</p>
          <Link to="/discover" className="inline-block px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-xs font-semibold transition-colors">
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
        <Link to="/discover" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Discover Opportunities
        </Link>

        {/* Header Card */}
        <div className="rounded-xl border border-[#343434] bg-[#242424] p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#1D2951] border border-[#56648C] text-[#C4CDE7] text-xs font-semibold">
                  {opportunity.category}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-[#2B2B2B] border border-[#343434] text-[#A3A3A3] text-xs font-medium">
                  {opportunity.verificationStatus} • Verified {opportunity.lastVerified}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-[#F5F5F5]">{opportunity.title}</h1>
              <p className="text-sm text-[#A3A3A3]">
                {opportunity.organization} • {opportunity.location} ({opportunity.workMode}) •{' '}
                <strong className="text-[#F5F5F5]">{opportunity.paidStatus}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => toggleSaveOpportunity(opportunity.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                  isSaved
                    ? 'bg-[#313D68] text-[#F5F5F5] border-[#56648C]'
                    : 'bg-[#2B2B2B] text-[#F5F5F5] border-[#343434] hover:border-[#56648C]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                {isSaved ? 'Saved' : 'Save'}
              </button>

              <button
                type="button"
                onClick={() => upsertTrackedApplication(opportunity.id, tracked ? tracked.status : 'Preparing')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#343434] bg-[#2B2B2B] text-xs font-semibold text-[#F5F5F5] hover:border-[#56648C] transition-colors"
              >
                <ClipboardCheck className="w-3.5 h-3.5 text-[#3B82F6]" />
                {tracked ? `Tracked: ${tracked.status}` : 'Track Application'}
              </button>

              <a
                href={opportunity.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Demo URL — this is a placeholder link, not the real application page. Always verify on the organization's official website."
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-xs font-semibold transition-colors"
              >
                Official Link (Demo) <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <p className="text-sm text-[#F5F5F5]/90 leading-relaxed">{opportunity.description}</p>

          <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-[#343434] text-xs">
            <div>
              <p className="text-[#737373]">Deadline</p>
              <p className="font-semibold text-[#F5F5F5] mt-0.5">{opportunity.deadline}</p>
            </div>
            <div>
              <p className="text-[#737373]">Source</p>
              <p className="font-semibold text-[#F5F5F5] mt-0.5">{opportunity.source}</p>
            </div>
            <div>
              <p className="text-[#737373]">Benefits</p>
              <p className="font-semibold text-[#F5F5F5] mt-0.5">{opportunity.benefits.join(' • ')}</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Column: Opportunity DNA + Eligibility Checker */}
          <div className="lg:col-span-7 space-y-6">
            {/* Opportunity DNA */}
            <section className="rounded-xl border border-[#56648C] bg-[#1D2951] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#F5F5F5]">Opportunity DNA</h2>
                  <p className="text-xs text-[#C4CDE7]">Transparent rule-based match breakdown</p>
                </div>
                <span className="px-3 py-1 rounded-lg bg-[#34D399]/15 border border-[#34D399]/35 text-sm font-extrabold text-[#34D399]">
                  {match.matchPercentage}% Match
                </span>
              </div>

              <div className="rounded-lg bg-[#313D68] border border-[#56648C] p-3.5 text-sm text-[#F5F5F5]">
                {match.explanation}
              </div>

              <div className="space-y-3">
                {match.weightedComponents.map((comp) => (
                  <div key={comp.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#F5F5F5]">
                        {comp.label} <span className="text-[#C4CDE7] font-normal">({comp.weight}% weight)</span>
                      </span>
                      <span className="font-bold text-[#34D399]">{comp.score}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#313D68] overflow-hidden">
                      <div className="h-full bg-[#34D399] rounded-full" style={{ width: `${comp.score}%` }} />
                    </div>
                    <p className="text-[11px] text-[#C4CDE7]">{comp.detail}</p>
                  </div>
                ))}
              </div>

              {match.unknownCriteria.length > 0 && (
                <p className="text-xs text-[#FBBF24] bg-[#FBBF24]/15 border border-[#FBBF24]/35 rounded-lg p-3">
                  Normalized score: Some profile fields were not provided ({match.unknownCriteria.join('; ')}).
                </p>
              )}
            </section>

            {/* Transparent Eligibility Checker */}
            <section className="rounded-xl border border-[#343434] bg-[#242424] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#F5F5F5]">Eligibility Checker</h2>
                  <p className="text-xs text-[#A3A3A3]">Hard criteria evaluated separately from match score</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#1D2951] border border-[#56648C] text-xs font-semibold text-[#C4CDE7]">
                  {match.eligibility.overallStatus}
                </span>
              </div>

              <div className="space-y-2.5">
                {match.eligibility.checks.map((chk) => (
                  <div
                    key={chk.criterion}
                    className="flex items-start gap-3 rounded-lg border border-[#343434] bg-[#2B2B2B] p-3"
                  >
                    {chk.status === 'Meets requirement' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    ) : chk.status === 'Does not meet requirement' ? (
                      <XCircle className="w-4 h-4 text-[#F87171] shrink-0 mt-0.5" />
                    ) : (
                      <HelpCircle className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs">
                      <p className="font-semibold text-[#F5F5F5]">
                        {chk.criterion} — <span className="font-medium text-[#C4CDE7]">{chk.status}</span>
                      </p>
                      <p className="text-[#A3A3A3] mt-0.5">{chk.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 text-[11px] text-[#A3A3A3] bg-[#181818] rounded-lg p-3 border border-[#343434]">
                <ShieldAlert className="w-4 h-4 text-[#A3A3A3] shrink-0" />
                <span>{match.eligibility.disclaimer}</span>
              </div>
            </section>
          </div>

          {/* Right Column: Readiness + Checklist + Roadmap CTA */}
          <div className="lg:col-span-5 space-y-6">
            {/* Application Readiness */}
            <section className="rounded-xl border border-[#343434] bg-[#242424] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#F5F5F5]">Application Readiness</h2>
                <span className="text-xl font-extrabold text-[#34D399]">{readiness.overall}%</span>
              </div>
              <div className="space-y-2">
                {readiness.breakdown.map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-xs">
                    <span className="text-[#A3A3A3]">{item.label}</span>
                    <span className="font-semibold text-[#F5F5F5]">{item.score}%</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-[#737373] pt-2 border-t border-[#343434]">
                {readiness.disclaimer}
              </p>
            </section>

            {/* Application Assistant Checklist */}
            <section className="rounded-xl border border-[#343434] bg-[#242424] p-6 space-y-3">
              <h2 className="text-base font-bold text-[#F5F5F5]">Application Checklist</h2>
              <div className="space-y-2">
                {CHECKLIST_ITEMS.map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#2B2B2B] cursor-pointer text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[item.key])}
                      onChange={() => toggleChecklistItem(opportunity.id, item.key)}
                      className="rounded border-[#343434] bg-[#181818] accent-[#34D399]"
                    />
                    <span className={checklist[item.key] ? 'line-through text-[#737373]' : 'text-[#F5F5F5]'}>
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
                className="flex items-center justify-between p-4 rounded-xl border border-[#56648C] bg-[#1D2951] hover:bg-[#313D68] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Route className="w-5 h-5 text-[#C4CDE7]" />
                  <div>
                    <p className="text-sm font-bold text-[#F5F5F5]">Gap-to-Opportunity Roadmap</p>
                    <p className="text-xs text-[#C4CDE7]">Build missing skills step by step</p>
                  </div>
                </div>
              </Link>

              <Link
                to={`/assistant?opp=${opportunity.id}`}
                className="flex items-center justify-between p-4 rounded-xl border border-[#A78BFA]/35 bg-[#1D2951] hover:border-[#A78BFA]/70 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#A78BFA]" />
                  <div>
                    <p className="text-sm font-bold text-[#F5F5F5]">Ask AI Assistant (Demo)</p>
                    <p className="text-xs text-[#C4CDE7]">Explain eligibility or draft cover letter</p>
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
