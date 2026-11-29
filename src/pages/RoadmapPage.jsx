import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Check, BookOpen, FolderGit2, FileText, ArrowRight } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { buildGapRoadmap } from '../utils/matchingEngine';

export function RoadmapPage() {
  const { profile, opportunities, roadmapCompletedSteps, toggleRoadmapStep } = useApp();
  const [searchParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState(searchParams.get('opp') || opportunities[0]?.id || 'opp-001');

  useEffect(() => {
    const oppParam = searchParams.get('opp');
    if (oppParam) setSelectedId(oppParam);
  }, [searchParams]);

  const opportunity = opportunities.find((o) => o.id === selectedId) || opportunities[0];
  const roadmap = buildGapRoadmap(profile, opportunity, opportunity.match);
  const completedIds = roadmapCompletedSteps[opportunity.id] || [];
  const completedCount = roadmap.steps.filter((s) => completedIds.includes(s.id)).length;
  const progressPct = roadmap.steps.length > 0 ? Math.round((completedCount / roadmap.steps.length) * 100) : 0;

  // Identify the first incomplete step as the Current Step
  const firstIncompleteIndex = roadmap.steps.findIndex((s) => !completedIds.includes(s.id));

  return (
    <AppShell
      title="Gap-to-Opportunity Roadmap"
      subtitle="Bridge skill and document gaps with a structured timeline. Official requirements and suggested preparation are clearly separated."
    >
      <div className="space-y-6">
        {/* Opportunity Selector */}
        <div className="rounded-xl border border-[#343434] bg-[#242424] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <label htmlFor="roadmap-opp" className="block text-xs font-semibold text-[#A3A3A3] mb-1.5">
              Target Opportunity
            </label>
            <select
              id="roadmap-opp"
              value={opportunity.id}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full sm:max-w-md px-3.5 py-2 rounded-lg bg-[#181818] border border-[#343434] text-sm font-medium text-[#F5F5F5] focus:outline-none focus:border-[#3B82F6]"
            >
              {opportunities.map((opp) => (
                <option key={opp.id} value={opp.id}>
                  {opp.title} — {opp.organization} ({opp.match.matchPercentage}% match)
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-[#A3A3A3]">Current Readiness</p>
              <p className="text-xl font-extrabold text-[#34D399]">{roadmap.currentReadiness}%</p>
            </div>
            <Link
              to={`/opportunities/${opportunity.id}`}
              className="px-3.5 py-2 rounded-lg border border-[#56648C] bg-[#1D2951] text-xs font-semibold text-[#F5F5F5] hover:bg-[#313D68] inline-flex items-center gap-1 transition-colors"
            >
              View Opportunity <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Skills & Documents Breakdown */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-2.5">
            <h2 className="text-sm font-bold text-[#F5F5F5]">Skills you already have</h2>
            {roadmap.studentHasSkills.length === 0 ? (
              <p className="text-xs text-[#A3A3A3]">No overlapping skills detected yet.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {roadmap.studentHasSkills.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded bg-[#34D399]/15 border border-[#34D399]/35 text-[#34D399] text-xs font-medium">
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-2.5">
            <h2 className="text-sm font-bold text-[#F5F5F5]">Skill gap indicators</h2>
            {roadmap.missingSkills.length === 0 ? (
              <p className="text-xs text-[#34D399] font-medium">You cover all listed skills for this role.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {roadmap.missingSkills.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded bg-[#FBBF24]/15 border border-[#FBBF24]/35 text-[#FBBF24] text-xs font-medium">
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-2.5">
            <h2 className="text-sm font-bold text-[#F5F5F5] flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#C4CDE7]" /> Document preparation
            </h2>
            {roadmap.missingDocuments.length === 0 ? (
              <p className="text-xs text-[#34D399] font-medium">Core documents marked ready in profile.</p>
            ) : (
              <ul className="space-y-1 text-xs text-[#A3A3A3]">
                {roadmap.missingDocuments.map((d) => (
                  <li key={d}>• {d}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Roadmap Timeline */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-xl border border-[#343434] bg-[#242424] p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#F5F5F5]">Preparation Timeline</h2>
                <p className="text-xs text-[#A3A3A3]">
                  {completedCount} of {roadmap.steps.length} steps completed ({progressPct}%)
                </p>
              </div>
              <div className="w-36 h-2 rounded-full bg-[#181818] border border-[#343434] overflow-hidden">
                <div className="h-full bg-[#34D399] transition-all" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <ol className="relative space-y-4">
              {roadmap.steps.map((step, index) => {
                const done = completedIds.includes(step.id);
                const isCurrent = !done && index === firstIncompleteIndex;
                const isOfficial = step.type === 'Official Requirement';

                return (
                  <li key={step.id} className="relative flex gap-4">
                    {/* Vertical timeline connector */}
                    {index < roadmap.steps.length - 1 && (
                      <span
                        className={`absolute left-[13px] top-8 bottom-[-16px] w-[2px] ${
                          done ? 'bg-[#34D399]/40' : 'bg-[#343434]'
                        }`}
                        aria-hidden="true"
                      />
                    )}

                    {/* Timeline Node */}
                    <button
                      type="button"
                      onClick={() => toggleRoadmapStep(opportunity.id, step.id)}
                      aria-label={`Mark Step ${index + 1} (${step.title}) as ${done ? 'incomplete' : 'completed'}`}
                      className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-1 border-2 transition-colors ${
                        done
                          ? 'bg-[#34D399] border-[#34D399] text-[#100F0F]'
                          : isCurrent
                            ? 'bg-[#1D2951] border-[#3B82F6] text-[#F5F5F5]'
                            : 'bg-[#2B2B2B] border-[#343434] text-[#A3A3A3]'
                      }`}
                    >
                      {done ? (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      ) : (
                        <span className="text-[11px] font-bold">{index + 1}</span>
                      )}
                    </button>

                    {/* Step Card */}
                    <button
                      type="button"
                      onClick={() => toggleRoadmapStep(opportunity.id, step.id)}
                      className={`flex-1 text-left rounded-lg border p-4 transition-colors ${
                        done
                          ? 'bg-[#34D399]/10 border-[#34D399]/35'
                          : isCurrent
                            ? 'bg-[#1D2951] border-[#56648C]'
                            : 'bg-[#2B2B2B] border-[#343434] hover:border-[#56648C]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wide ${
                            done
                              ? 'text-[#34D399]'
                              : isCurrent
                                ? 'text-[#3B82F6]'
                                : 'text-[#A3A3A3]'
                          }`}
                        >
                          {done ? 'Completed' : isCurrent ? 'Current step' : 'Upcoming'}
                        </span>
                        <span className="text-[#737373]">•</span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                            isOfficial
                              ? 'bg-[#313D68] text-[#C4CDE7] border-[#56648C]'
                              : 'bg-[#242424] text-[#A3A3A3] border-[#343434]'
                          }`}
                        >
                          {step.type}
                        </span>
                      </div>
                      <p className={`text-sm font-semibold ${done ? 'line-through text-[#737373]' : 'text-[#F5F5F5]'}`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-[#A3A3A3] mt-0.5">{step.description}</p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Project Suggestions & Resources */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#F5F5F5] flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-[#C4CDE7]" /> Project Suggestions
              </h3>
              {roadmap.suggestedProjects.length === 0 ? (
                <p className="text-xs text-[#A3A3A3]">
                  Build 1 focused portfolio project demonstrating the listed skills and upload it to GitHub.
                </p>
              ) : (
                <ul className="space-y-2 text-xs text-[#F5F5F5]">
                  {roadmap.suggestedProjects.map((proj) => (
                    <li key={proj} className="rounded-md bg-[#2B2B2B] border border-[#343434] p-3">
                      {proj}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-[#343434] bg-[#242424] p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#F5F5F5] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#3B82F6]" /> Suggested Learning Resources
              </h3>
              {roadmap.learningResources.length === 0 ? (
                <p className="text-xs text-[#A3A3A3]">
                  Start with official documentation and 1 guided hands-on project for any missing skill.
                </p>
              ) : (
                <ul className="space-y-2">
                  {roadmap.learningResources.map((res) => (
                    <li key={res.title} className="rounded-md bg-[#2B2B2B] border border-[#343434] p-3 text-xs">
                      <p className="font-semibold text-[#F5F5F5]">{res.title}</p>
                      <p className="text-[#A3A3A3] mt-0.5">
                        {res.type} • {res.duration}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
