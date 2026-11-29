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
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <label htmlFor="roadmap-opp" className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1.5">
              Target Opportunity
            </label>
            <select
              id="roadmap-opp"
              value={opportunity.id}
              onChange={(e) => setSelectedId(e.target.value)}
              className="input w-full sm:max-w-md font-medium"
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
              <p className="text-xs text-[var(--color-text-secondary)]">Current Readiness</p>
              <p className="text-xl font-extrabold text-[var(--color-success)]">{roadmap.currentReadiness}%</p>
            </div>
            <Link
              to={`/opportunities/${opportunity.id}`}
              className="px-3.5 py-2 rounded-lg border border-[var(--color-secondary-border)] bg-[var(--color-secondary-bg)] text-xs font-semibold text-[var(--color-secondary-text)] hover:opacity-90 inline-flex items-center gap-1 transition-colors"
            >
              View Opportunity <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Skills & Documents Breakdown */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-2.5">
            <h2 className="text-sm font-bold text-[var(--color-text-primary)]">Skills you already have</h2>
            {roadmap.studentHasSkills.length === 0 ? (
              <p className="text-xs text-[var(--color-text-secondary)]">No overlapping skills detected yet.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {roadmap.studentHasSkills.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded bg-[var(--color-success-bg)] border border-[var(--color-success)]/35 text-[var(--color-success)] text-xs font-medium">
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-2.5">
            <h2 className="text-sm font-bold text-[var(--color-text-primary)]">Skill gap indicators</h2>
            {roadmap.missingSkills.length === 0 ? (
              <p className="text-xs text-[var(--color-success)] font-medium">You cover all listed skills for this role.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {roadmap.missingSkills.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded bg-[var(--color-warning-bg)] border border-[var(--color-warning)]/35 text-[var(--color-warning)] text-xs font-medium">
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-2.5">
            <h2 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[var(--color-secondary-text)]" /> Document preparation
            </h2>
            {roadmap.missingDocuments.length === 0 ? (
              <p className="text-xs text-[var(--color-success)] font-medium">Core documents marked ready in profile.</p>
            ) : (
              <ul className="space-y-1 text-xs text-[var(--color-text-secondary)]">
                {roadmap.missingDocuments.map((d) => (
                  <li key={d}>• {d}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Roadmap Timeline */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Preparation Timeline</h2>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {completedCount} of {roadmap.steps.length} steps completed ({progressPct}%)
                </p>
              </div>
              <div className="w-36 h-2 rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] overflow-hidden">
                <div className="h-full bg-[var(--color-success)] transition-all" style={{ width: `${progressPct}%` }} />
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
                          done ? 'bg-[var(--color-success)]/40' : 'bg-[var(--color-border)]'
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
                          ? 'bg-[var(--color-success)] border-[var(--color-success)] text-white'
                          : isCurrent
                            ? 'bg-[var(--color-secondary-bg)] border-[var(--color-accent)] text-[var(--color-text-primary)]'
                            : 'bg-[var(--color-surface-elevated)] border-[var(--color-border)] text-[var(--color-text-secondary)]'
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
                          ? 'bg-[var(--color-success-bg)] border-[var(--color-success)]/35'
                          : isCurrent
                            ? 'bg-[var(--color-secondary-bg)] border-[var(--color-secondary-border)]'
                            : 'bg-[var(--color-surface-elevated)] border-[var(--color-border)] hover:border-[var(--color-secondary-border)]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wide ${
                            done
                              ? 'text-[var(--color-success)]'
                              : isCurrent
                                ? 'text-[var(--color-accent)]'
                                : 'text-[var(--color-text-secondary)]'
                          }`}
                        >
                          {done ? 'Completed' : isCurrent ? 'Current step' : 'Upcoming'}
                        </span>
                        <span className="text-[var(--color-text-muted)]">•</span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                            isOfficial
                              ? 'bg-[var(--color-secondary-bg)] text-[var(--color-secondary-text)] border-[var(--color-secondary-border)]'
                              : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border-[var(--color-border)]'
                          }`}
                        >
                          {step.type}
                        </span>
                      </div>
                      <p className={`text-sm font-semibold ${done ? 'line-through text-[var(--color-text-muted)]' : 'text-[var(--color-text-primary)]'}`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{step.description}</p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Project Suggestions & Resources */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3">
              <h3 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-[var(--color-secondary-text)]" /> Project Suggestions
              </h3>
              {roadmap.suggestedProjects.length === 0 ? (
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Build 1 focused portfolio project demonstrating the listed skills and upload it to GitHub.
                </p>
              ) : (
                <ul className="space-y-2 text-xs text-[var(--color-text-primary)]">
                  {roadmap.suggestedProjects.map((proj) => (
                    <li key={proj} className="rounded-md bg-[var(--color-surface-elevated)] border border-[var(--color-border)] p-3">
                      {proj}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3">
              <h3 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[var(--color-accent)]" /> Suggested Learning Resources
              </h3>
              {roadmap.learningResources.length === 0 ? (
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Start with official documentation and 1 guided hands-on project for any missing skill.
                </p>
              ) : (
                <ul className="space-y-2">
                  {roadmap.learningResources.map((res) => (
                    <li key={res.title} className="rounded-md bg-[var(--color-surface-elevated)] border border-[var(--color-border)] p-3 text-xs">
                      <p className="font-semibold text-[var(--color-text-primary)]">{res.title}</p>
                      <p className="text-[var(--color-text-secondary)] mt-0.5">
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
