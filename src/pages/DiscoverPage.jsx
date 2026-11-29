import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Bookmark, RotateCcw } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { OpportunityCard } from '../components/OpportunityCard';
import { useApp } from '../context/AppContext';

const CATEGORIES = [
  'All',
  'Internships',
  'Scholarships',
  'Hackathons',
  'Fellowships',
  'Research',
  'Courses',
  'Competitions',
];

export function DiscoverPage() {
  const { opportunities, savedIds } = useApp();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [workMode, setWorkMode] = useState('All');
  const [skillFilter, setSkillFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [educationFilter, setEducationFilter] = useState('All');
  const [onlySaved, setOnlySaved] = useState(false);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'match');

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('category');
    const sort = searchParams.get('sort');
    setQuery(q ?? '');
    setCategory(cat ?? 'All');
    setSortBy(sort ?? 'match');
  }, [searchParams]);

  const allSkills = useMemo(() => {
    const set = new Set();
    opportunities.forEach((o) => o.skills.forEach((s) => set.add(s)));
    return ['All', ...Array.from(set).sort()];
  }, [opportunities]);

  const filtered = useMemo(() => {
    return opportunities
      .filter((opp) => {
        if (onlySaved && !savedIds.includes(opp.id)) return false;
        if (category !== 'All' && opp.category !== category) return false;
        if (workMode !== 'All' && opp.workMode !== workMode) return false;
        if (skillFilter !== 'All' && !opp.skills.includes(skillFilter)) return false;
        if (
          locationFilter !== 'All' &&
          !opp.location.toLowerCase().includes(locationFilter.toLowerCase())
        ) {
          return false;
        }
        if (
          educationFilter !== 'All' &&
          !opp.degreeRequirements.includes('Any') &&
          !opp.degreeRequirements.includes(educationFilter)
        ) {
          return false;
        }
        if (query.trim()) {
          const q = query.toLowerCase();
          const hay = `${opp.title} ${opp.organization} ${opp.description} ${opp.skills.join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'deadline') {
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        }
        return b.match.matchPercentage - a.match.matchPercentage;
      });
  }, [
    opportunities,
    onlySaved,
    savedIds,
    category,
    workMode,
    skillFilter,
    locationFilter,
    educationFilter,
    query,
    sortBy,
  ]);

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setWorkMode('All');
    setSkillFilter('All');
    setLocationFilter('All');
    setEducationFilter('All');
    setOnlySaved(false);
    setSortBy('match');
  };

  const selectCls =
    'w-full px-2.5 py-1.5 rounded-lg bg-[#181818] border border-[#343434] text-xs text-[#F5F5F5] focus:outline-none focus:border-[#3B82F6]';

  return (
    <AppShell
      title="Discover Opportunities"
      subtitle="Explore 26 structured demo opportunities with transparent match scores and eligibility checks."
    >
      <div className="space-y-5">
        {/* Search & Filter Bar */}
        <div className="rounded-xl border border-[#343434] bg-[#242424] p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, organization, or skill..."
                aria-label="Filter opportunities by keyword"
                className="w-full pl-10 pr-3.5 py-2 rounded-lg bg-[#181818] border border-[#343434] text-sm text-[#F5F5F5] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:border-[#3B82F6]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlySaved((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                  onlySaved
                    ? 'bg-[#313D68] text-[#F5F5F5] border-[#56648C]'
                    : 'bg-[#2B2B2B] text-[#A3A3A3] border-[#343434] hover:text-[#F5F5F5] hover:border-[#56648C]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                Saved ({savedIds.length})
              </button>

              <select
                aria-label="Sort opportunities"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-lg bg-[#181818] border border-[#343434] text-xs font-medium text-[#F5F5F5] focus:outline-none focus:border-[#3B82F6]"
              >
                <option value="match">Sort: Best Match</option>
                <option value="deadline">Sort: Earliest Deadline</option>
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  category === cat
                    ? 'bg-[#313D68] text-[#F5F5F5] border-[#56648C]'
                    : 'bg-[#2B2B2B] text-[#A3A3A3] border-[#343434] hover:text-[#F5F5F5] hover:border-[#56648C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Secondary Filters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div>
              <label htmlFor="filter-skill" className="block text-[11px] font-medium text-[#A3A3A3] mb-1">
                Skill
              </label>
              <select
                id="filter-skill"
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
                className={selectCls}
              >
                {allSkills.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-mode" className="block text-[11px] font-medium text-[#A3A3A3] mb-1">
                Work Mode
              </label>
              <select
                id="filter-mode"
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value)}
                className={selectCls}
              >
                <option value="All">All Modes</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Onsite">Onsite</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-loc" className="block text-[11px] font-medium text-[#A3A3A3] mb-1">
                Location
              </label>
              <select
                id="filter-loc"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className={selectCls}
              >
                <option value="All">All Locations</option>
                <option value="India">India</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Pune">Pune</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-edu" className="block text-[11px] font-medium text-[#A3A3A3] mb-1">
                Degree
              </label>
              <select
                id="filter-edu"
                value={educationFilter}
                onChange={(e) => setEducationFilter(e.target.value)}
                className={selectCls}
              >
                <option value="All">All Degrees</option>
                <option value="BTech">BTech</option>
                <option value="BE">BE</option>
                <option value="BSc">BSc</option>
                <option value="BCA">BCA</option>
                <option value="MCA">MCA</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
          <span className="inline-flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Showing <strong className="text-[#F5F5F5]">{filtered.length}</strong> of {opportunities.length} demo listings
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-[#3B82F6] font-medium hover:text-[#C4CDE7] hover:underline"
          >
            <RotateCcw className="w-3 h-3" /> Reset filters
          </button>
        </div>

        {/* Opportunity Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#343434] bg-[#242424] p-10 text-center space-y-3">
            <p className="text-base font-semibold text-[#F5F5F5]">No matching opportunities found</p>
            <p className="text-sm text-[#A3A3A3]">
              Try clearing one or more filters to view all available demo opportunities.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-xs font-semibold transition-colors"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((opp) => (
              <OpportunityCard key={opp.id} opportunity={opp} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
