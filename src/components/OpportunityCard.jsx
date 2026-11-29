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

  // Match badge — semantic color tokens
  const matchBadgeStyle =
    match.matchPercentage >= 75
      ? { background: 'var(--color-success-bg)', color: 'var(--color-success)', border: '1px solid rgba(52,211,153,0.35)' }
      : match.matchPercentage >= 55
        ? { background: 'var(--color-secondary-bg)', color: 'var(--color-secondary-text)', border: '1px solid var(--color-secondary-border)' }
        : { background: 'var(--color-surface-elevated)', color: 'var(--color-text-muted)', border: '1px solid var(--color-border)' };

  const eligStatus = match.eligibility.overallStatus;

  const eligColor =
    eligStatus === 'Meets requirement' ? 'var(--color-success)'
    : eligStatus === 'Needs verification' ? 'var(--color-warning)'
    : 'var(--color-error)';

  return (
    <article
      className="rounded-xl border p-5 flex flex-col justify-between gap-4 transition-all duration-200 card card-hover"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Organisation monogram */}
            <div
              className="w-9 h-9 rounded-md text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border"
              style={{
                backgroundColor: 'var(--color-secondary-bg)',
                borderColor: 'var(--color-secondary-border)',
                color: 'var(--color-secondary-text)',
              }}
              aria-hidden="true"
            >
              {getOrgInitials(opportunity.organization)}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span
                  className="px-2 py-0.5 rounded text-[11px] font-semibold border"
                  style={{
                    backgroundColor: 'var(--color-secondary-bg)',
                    borderColor: 'var(--color-secondary-border)',
                    color: 'var(--color-secondary-text)',
                  }}
                >
                  {opportunity.category}
                </span>
                <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                  {opportunity.verificationStatus}
                </span>
              </div>
              <h3 className="text-[15px] font-bold leading-snug" style={{ color: 'var(--color-text-primary)' }}>
                <Link
                  to={`/opportunities/${opportunity.id}`}
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  {opportunity.title}
                </Link>
              </h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
                {opportunity.organization}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Match % badge */}
            <span
              className="px-2 py-1 rounded-md text-xs font-bold"
              style={matchBadgeStyle}
            >
              {match.matchPercentage}% Match
            </span>

            {/* Save button */}
            <button
              type="button"
              onClick={() => toggleSaveOpportunity(opportunity.id)}
              aria-label={isSaved ? `Unsave ${opportunity.title}` : `Save ${opportunity.title}`}
              title={isSaved ? 'Saved' : 'Save opportunity'}
              className="p-1.5 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]"
              style={isSaved
                ? { backgroundColor: 'var(--color-secondary-bg)', color: 'var(--color-secondary-text)', borderColor: 'var(--color-secondary-border)' }
                : { backgroundColor: 'var(--color-surface-elevated)', color: 'var(--color-text-secondary)', borderColor: 'var(--color-border)' }}
            >
              <Bookmark className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Match explanation callout */}
        <p
          className="text-xs rounded-md px-3 py-2 leading-relaxed border"
          style={{
            backgroundColor: 'var(--color-secondary-bg)',
            borderColor: 'var(--color-secondary-border)',
            color: 'var(--color-secondary-text)',
          }}
        >
          {match.explanation}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {opportunity.skills.slice(0, 4).map((skill) => {
            const hasSkill = match.matchedSkills.includes(skill);
            return (
              <span
                key={skill}
                className="px-2 py-0.5 rounded text-[11px] font-medium border"
                style={hasSkill
                  ? { backgroundColor: 'var(--color-success-bg)', color: 'var(--color-success)', borderColor: 'rgba(52,211,153,0.35)' }
                  : { backgroundColor: 'var(--color-surface-elevated)', color: 'var(--color-text-secondary)', borderColor: 'var(--color-border)' }}
              >
                {skill}
              </span>
            );
          })}
          {opportunity.skills.length > 4 && (
            <span className="px-1.5 py-0.5 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              +{opportunity.skills.length - 4} more
            </span>
          )}
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs"
          style={{ color: 'var(--color-text-secondary)' }}>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {opportunity.location} ({opportunity.workMode})
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {opportunity.deadline}
          </span>
          <span className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
            {opportunity.paidStatus}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div
        className="pt-3 border-t flex items-center justify-between gap-2"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <span
          className="inline-flex items-center gap-1 text-[11px] font-medium"
          style={{ color: eligColor }}
        >
          {eligStatus === 'Meets requirement'
            ? <CheckCircle2 className="w-3.5 h-3.5" />
            : <AlertCircle className="w-3.5 h-3.5" />}
          {eligStatus}
        </span>

        <Link
          to={`/opportunities/${opportunity.id}`}
          className="btn-primary text-xs py-1.5 px-3"
        >
          View details <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
