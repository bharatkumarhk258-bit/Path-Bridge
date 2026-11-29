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
        <div className="rounded-xl border border-[#343434] bg-[#242424] p-10 text-center space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#1D2951] border border-[#56648C] flex items-center justify-center mx-auto text-[#C4CDE7]">
            <Bookmark className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-[#F5F5F5]">No saved opportunities yet</h2>
          <p className="text-sm text-[#A3A3A3] max-w-md mx-auto">
            Bookmark scholarships, internships, or hackathons while browsing so you can track their deadlines and build preparation roadmaps.
          </p>
          <Link
            to="/discover"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-xs font-semibold transition-colors"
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
