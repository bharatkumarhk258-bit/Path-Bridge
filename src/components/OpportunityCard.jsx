import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, MapPin, Calendar, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

function getOrgInitials(orgName) {
  return String(orgName || 'PB')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export function OpportunityCard({ opportunity }) {
  const { savedIds, toggleSaveOpportunity } = useApp();
  const isSaved = savedIds.includes(opportunity.id);
  const { match } = opportunity;

  const matchBadgeColor =
    match.matchPercentage >= 75
      ? 'bg-green-50 text-green-700 border-green-200'
      : match.matchPercentage >= 55
        ? 'bg-blue-50 text-[#173B73] border-blue-200'
        : 'bg-slate-50 text-[#64748B] border-[#E2E8F0]';

  const eligStatus = match.eligibility.overallStatus;

  return (
    <article className="rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(20,36,58,0.04)] flex flex-col justify-between gap-4 hover:border-[#2563EB]/40 hover:shadow-sm transition-all">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Organization Monogram Placeholder */}
            <div
              className="w-9 h-9 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#173B73] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
              aria-hidden="true"
            >
              {getOrgInitials(opportunity.organization)}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span className="px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-semibold text-[#173B73]">
                  {opportunity.category}
                </span>
                <span className="text-[11px] text-[#64748B]">
                  {opportunity.verificationStatus}
                </span>
              </div>
              <h3 className="text-[15px] font-bold text-[#14243A] leading-snug">
                <Link to={`/opportunities/${opportunity.id}`} className="hover:text-[#2563EB]">
                  {opportunity.title}
                </Link>
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">{opportunity.organization}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className={`px-2 py-1 rounded-md border text-xs font-bold ${matchBadgeColor}`}>
              {match.matchPercentage}% Match
            </span>
            <button
              type="button"
              onClick={() => toggleSaveOpportunity(opportunity.id)}
              aria-label={isSaved ? `Unsave ${opportunity.title}` : `Save ${opportunity.title}`}
              title={isSaved ? 'Saved' : 'Save opportunity'}
              className={`p-1.5 rounded-md border transition-colors ${
                isSaved
                  ? 'bg-[#173B73] text-white border-[#173B73]'
                  : 'bg-white text-[#64748B] border-[#E2E8F0] hover:text-[#14243A] hover:bg-[#F8FAFC]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Opportunity DNA brief */}
        <p className="text-xs text-[#172B4D] bg-[#F8FAFC] border border-[#E2E8F0] rounded-md px-3 py-2 leading-relaxed">
          {match.explanation}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {opportunity.skills.slice(0, 4).map((skill) => {
            const hasSkill = match.matchedSkills.includes(skill);
            return (
              <span
                key={skill}
                className={`px-2 py-0.5 rounded text-[11px] font-medium border ${
                  hasSkill
                    ? 'bg-green-50 text-green-700 border-green-200'
                    : 'bg-white text-[#64748B] border-[#E2E8F0]'
                }`}
              >
                {skill}
              </span>
            );
          })}
          {opportunity.skills.length > 4 && (
            <span className="px-1.5 py-0.5 text-[11px] text-[#64748B]">
              +{opportunity.skills.length - 4} more
            </span>
          )}
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#64748B]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {opportunity.location} ({opportunity.workMode})
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {opportunity.deadline}
          </span>
          <span className="font-medium text-[#14243A]">{opportunity.paidStatus}</span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-medium ${
            eligStatus === 'Meets requirement'
              ? 'text-green-700'
              : eligStatus === 'Needs verification'
                ? 'text-amber-700'
                : 'text-red-600'
          }`}
        >
          {eligStatus === 'Meets requirement' ? (
            <CheckCircle2 className="w-3.5 h-3.5" />
          ) : (
            <AlertCircle className="w-3.5 h-3.5" />
          )}
          {eligStatus}
        </span>

        <Link
          to={`/opportunities/${opportunity.id}`}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#173B73] text-white text-xs font-semibold hover:bg-[#14243A] transition-colors"
        >
          View details <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
