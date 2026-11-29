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
        <div className="rounded-lg border border-[#E2E8F0] bg-white p-10 text-center space-y-3 shadow-[0_1px_2px_rgba(20,36,58,0.04)]">
          <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center mx-auto text-[#173B73]">
            <Bookmark className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-[#14243A]">No saved opportunities yet</h2>
          <p className="text-sm text-[#64748B] max-w-md mx-auto">
            Bookmark scholarships, internships, or hackathons while browsing so you can track their deadlines and build preparation roadmaps.
          </p>
          <Link
            to="/discover"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#173B73] text-white text-xs font-semibold hover:bg-[#14243A]"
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

