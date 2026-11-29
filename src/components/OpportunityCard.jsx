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
      ? 'bg-[#34D399]/15 text-[#34D399] border-[#34D399]/35'
      : match.matchPercentage >= 55
        ? 'bg-[#1D2951] text-[#C4CDE7] border-[#56648C]'
        : 'bg-[#2B2B2B] text-[#A3A3A3] border-[#343434]';

  const eligStatus = match.eligibility.overallStatus;

  return (
    <article className="rounded-xl border border-[#343434] bg-[#242424] p-5 flex flex-col justify-between gap-4 hover:border-[#56648C] transition-colors">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Organization Monogram Placeholder */}
            <div
              className="w-9 h-9 rounded-md bg-[#1D2951] border border-[#56648C] text-[#C4CDE7] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
              aria-hidden="true"
            >
              {getOrgInitials(opportunity.organization)}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span className="px-2 py-0.5 rounded bg-[#1D2951] border border-[#56648C] text-[11px] font-semibold text-[#C4CDE7]">
                  {opportunity.category}
                </span>
                <span className="text-[11px] text-[#737373]">
                  {opportunity.verificationStatus}
                </span>
              </div>
              <h3 className="text-[15px] font-bold text-[#F5F5F5] leading-snug">
                <Link to={`/opportunities/${opportunity.id}`} className="hover:text-[#3B82F6] transition-colors">
                  {opportunity.title}
                </Link>
              </h3>
              <p className="text-xs text-[#A3A3A3] mt-0.5">{opportunity.organization}</p>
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
              className={`p-1.5 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                isSaved
                  ? 'bg-[#313D68] text-[#F5F5F5] border-[#56648C]'
                  : 'bg-[#2B2B2B] text-[#A3A3A3] border-[#343434] hover:text-[#F5F5F5] hover:border-[#56648C]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Opportunity DNA brief */}
        <p className="text-xs text-[#C4CDE7] bg-[#1D2951] border border-[#56648C]/70 rounded-md px-3 py-2 leading-relaxed">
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
                    ? 'bg-[#34D399]/15 text-[#34D399] border-[#34D399]/35'
                    : 'bg-[#2B2B2B] text-[#A3A3A3] border-[#343434]'
                }`}
              >
                {skill}
              </span>
            );
          })}
          {opportunity.skills.length > 4 && (
            <span className="px-1.5 py-0.5 text-[11px] text-[#737373]">
              +{opportunity.skills.length - 4} more
            </span>
          )}
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#A3A3A3]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {opportunity.location} ({opportunity.workMode})
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {opportunity.deadline}
          </span>
          <span className="font-medium text-[#F5F5F5]">{opportunity.paidStatus}</span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-3 border-t border-[#343434] flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-medium ${
            eligStatus === 'Meets requirement'
              ? 'text-[#34D399]'
              : eligStatus === 'Needs verification'
                ? 'text-[#FBBF24]'
                : 'text-[#F87171]'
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
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        >
          View details <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
