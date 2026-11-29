import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { OpportunityCard } from '../components/OpportunityCard';
import { useApp } from '../context/AppContext';

export function SavedPage() {
  const { opportunities, savedIds } = useApp();
  const savedOpportunities = opportunities.filter((o) => savedIds.includes(o.id));

  return (
    <AppShell
      title="Saved Opportunities"
      subtitle="Opportunities you bookmarked for review, preparation, or upcoming deadlines."
    >
      {savedOpportunities.length === 0 ? (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[var(--color-secondary-bg)] border border-[var(--color-secondary-border)] flex items-center justify-center mx-auto text-[var(--color-secondary-text)]">
            <Bookmark className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-[var(--color-text-primary)]">No saved opportunities yet</h2>
          <p className="text-sm text-[var(--color-text-secondary)] max-w-md mx-auto">
            Bookmark scholarships, internships, or hackathons while browsing so you can track their deadlines and build preparation roadmaps.
          </p>
          <Link
            to="/discover"
            className="btn-primary text-xs"
          >
            Discover Opportunities <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {savedOpportunities.map((opp) => (
            <OpportunityCard key={opp.id} opportunity={opp} />
          ))}
        </div>
      )}
    </AppShell>
  );
}
