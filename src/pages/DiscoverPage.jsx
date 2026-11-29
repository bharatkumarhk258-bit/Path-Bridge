import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Bookmark, RotateCcw } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { OpportunityCard } from '../components/OpportunityCard';
import { useApp } from '../context/AppContext';

const CATEGORIES = [
  'All', 'Internships', 'Scholarships', 'Hackathons',
  'Fellowships', 'Research', 'Courses', 'Competitions',
];

export function DiscoverPage() {
  const { opportunities, savedIds } = useApp();
  const [searchParams] = useSearchParams();

  const [query, setQuery]                   = useState(searchParams.get('q') || '');
  const [category, setCategory]             = useState(searchParams.get('category') || 'All');
  const [workMode, setWorkMode]             = useState('All');
  const [skillFilter, setSkillFilter]       = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [educationFilter, setEducationFilter] = useState('All');
  const [onlySaved, setOnlySaved]           = useState(false);
  const [sortBy, setSortBy]                 = useState(searchParams.get('sort') || 'match');

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    setCategory(searchParams.get('category') ?? 'All');
    setSortBy(searchParams.get('sort') ?? 'match');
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
        if (locationFilter !== 'All' && !opp.location.toLowerCase().includes(locationFilter.toLowerCase())) return false;
        if (
          educationFilter !== 'All' &&
          !opp.degreeRequirements.includes('Any') &&
          !opp.degreeRequirements.includes(educationFilter)
        ) return false;
        if (query.trim()) {
          const q = query.toLowerCase();
          const hay = `${opp.title} ${opp.organization} ${opp.description} ${opp.skills.join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) =>
        sortBy === 'deadline'
          ? new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
          : b.match.matchPercentage - a.match.matchPercentage
      );
  }, [opportunities, onlySaved, savedIds, category, workMode, skillFilter, locationFilter, educationFilter, query, sortBy]);

  const resetFilters = () => {
    setQuery(''); setCategory('All'); setWorkMode('All');
    setSkillFilter('All'); setLocationFilter('All');
    setEducationFilter('All'); setOnlySaved(false); setSortBy('match');
  };

  return (
    <AppShell
      title="Discover Opportunities"
      subtitle="Explore 26 structured demo opportunities with transparent match scores and eligibility checks."
    >
      <div className="space-y-5">

        {/* ── Search & Filter Bar ─────────────────────────── */}
        <div
          className="rounded-xl border p-4 space-y-4"
          style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
        >
          <div className="flex flex-col md:flex-row gap-3">
            {/* Keyword search */}
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--color-text-muted)' }}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, organization, or skill..."
                aria-label="Filter opportunities by keyword"
                className="input pl-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Saved toggle */}
              <button
                type="button"
                onClick={() => setOnlySaved((v) => !v)}
                style={onlySaved
                  ? { backgroundColor: 'var(--color-secondary-bg)', color: 'var(--color-secondary-text)', borderColor: 'var(--color-secondary-border)' }
                  : { backgroundColor: 'var(--color-surface-elevated)', color: 'var(--color-text-secondary)', borderColor: 'var(--color-border)' }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors hover:border-[var(--color-secondary-border)] hover:text-[var(--color-text-primary)]"
              >
                <Bookmark className="w-3.5 h-3.5" />
                Saved ({savedIds.length})
              </button>

              {/* Sort */}
              <select
                aria-label="Sort opportunities"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input w-auto px-3 py-2 text-xs font-medium"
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
                style={category === cat
                  ? { backgroundColor: 'var(--color-secondary-bg)', color: 'var(--color-secondary-text)', borderColor: 'var(--color-secondary-border)' }
                  : { backgroundColor: 'var(--color-surface-elevated)', color: 'var(--color-text-secondary)', borderColor: 'var(--color-border)' }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors hover:border-[var(--color-secondary-border)] hover:text-[var(--color-text-primary)]"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Secondary Filters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            {[
              { id: 'filter-skill', label: 'Skill', value: skillFilter, onChange: setSkillFilter,
                options: allSkills.map((s) => ({ value: s, label: s })) },
              { id: 'filter-mode', label: 'Work Mode', value: workMode, onChange: setWorkMode,
                options: [
                  { value: 'All', label: 'All Modes' }, { value: 'Remote', label: 'Remote' },
                  { value: 'Hybrid', label: 'Hybrid' }, { value: 'Onsite', label: 'Onsite' },
                ]},
              { id: 'filter-loc', label: 'Location', value: locationFilter, onChange: setLocationFilter,
                options: [
                  { value: 'All', label: 'All Locations' }, { value: 'India', label: 'India' },
                  { value: 'Bengaluru', label: 'Bengaluru' }, { value: 'Pune', label: 'Pune' },
                  { value: 'Hyderabad', label: 'Hyderabad' }, { value: 'Remote', label: 'Remote' },
                ]},
              { id: 'filter-edu', label: 'Degree', value: educationFilter, onChange: setEducationFilter,
                options: [
                  { value: 'All', label: 'All Degrees' }, { value: 'BTech', label: 'BTech' },
                  { value: 'BE', label: 'BE' }, { value: 'BSc', label: 'BSc' },
                  { value: 'BCA', label: 'BCA' }, { value: 'MCA', label: 'MCA' },
                ]},
            ].map(({ id, label, value, onChange, options }) => (
              <div key={id}>
                <label htmlFor={id} className="block text-[11px] font-medium mb-1"
                  style={{ color: 'var(--color-text-secondary)' }}>
                  {label}
                </label>
                <select
                  id={id}
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  className="input w-full px-2.5 py-1.5 text-xs"
                >
                  {options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* ── Results Count ─────────────────────────────── */}
        <div className="flex items-center justify-between text-xs"
          style={{ color: 'var(--color-text-secondary)' }}>
          <span className="inline-flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Showing{' '}
            <strong style={{ color: 'var(--color-text-primary)' }}>{filtered.length}</strong>
            {' '}of {opportunities.length} demo listings
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 font-medium hover:underline"
            style={{ color: 'var(--color-accent)' }}
          >
            <RotateCcw className="w-3 h-3" /> Reset filters
          </button>
        </div>

        {/* ── Opportunity Grid / Empty State ───────────── */}
        {filtered.length === 0 ? (
          <div
            className="rounded-xl border p-10 text-center space-y-3"
            style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
          >
            <p className="text-base font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              No matching opportunities found
            </p>
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Try clearing one or more filters to view all available demo opportunities.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-primary text-xs"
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
