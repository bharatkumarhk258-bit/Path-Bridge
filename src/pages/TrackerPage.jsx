import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Calendar, Edit3 } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ModalDialog } from '../components/ModalDialog';
import { useApp } from '../context/AppContext';

const STATUSES = ['Saved', 'Preparing', 'Applied', 'Interview', 'Selected', 'Rejected', 'Withdrawn'];

export function TrackerPage() {
  const {
    opportunities,
    trackedApplications,
    upsertTrackedApplication,
    removeTrackedApplication,
  } = useApp();

  const [activeTab, setActiveTab] = useState('All');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newOppId, setNewOppId] = useState(opportunities[0]?.id || 'opp-001');
  const [newStatus, setNewStatus] = useState('Preparing');
  const [newNotes, setNewNotes] = useState('');

  const [editEntry, setEditEntry] = useState(null);
  const [editNotes, setEditNotes] = useState('');

  // Sync editNotes whenever editEntry changes so stale notes from a previous entry never show
  useEffect(() => {
    if (editEntry) setEditNotes(editEntry.notes || '');
  }, [editEntry]);

  const enriched = trackedApplications
    .map((entry) => ({
      ...entry,
      opportunity: opportunities.find((o) => o.id === entry.opportunityId),
    }))
    .filter((entry) => entry.opportunity);

  const visibleEntries =
    activeTab === 'All' ? enriched : enriched.filter((e) => e.status === activeTab);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    upsertTrackedApplication(newOppId, newStatus, newNotes);
    setNewNotes('');
    setAddModalOpen(false);
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!editEntry) return;
    upsertTrackedApplication(editEntry.opportunityId, editEntry.status, editNotes);
    setEditEntry(null);
  };

  const inputCls = 'input';

  return (
    <AppShell
      title="Application Tracker"
      subtitle="Track every scholarship, internship, and hackathon from saved to selected."
    >
      <div className="space-y-5">
        {/* Top Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {['All', ...STATUSES].map((status) => {
              const count =
                status === 'All'
                  ? enriched.length
                  : enriched.filter((e) => e.status === status).length;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setActiveTab(status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    activeTab === status
                      ? 'bg-[var(--color-secondary-bg)] text-[var(--color-secondary-text)] border-[var(--color-secondary-border)]'
                      : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-secondary-border)]'
                  }`}
                >
                  {status} ({count})
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setAddModalOpen(true)}
            className="btn-primary text-xs shrink-0"
          >
            <Plus className="w-4 h-4" /> Add Opportunity
          </button>
        </div>

        {/* Entries List */}
        {visibleEntries.length === 0 ? (
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center space-y-3">
            <p className="text-base font-semibold text-[var(--color-text-primary)]">
              No applications in &ldquo;{activeTab}&rdquo;
            </p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Add an opportunity to start tracking deadlines, statuses, and personal notes.
            </p>
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="btn-primary text-xs"
            >
              Add to Tracker
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleEntries.map(({ opportunity, opportunityId, status, notes, updatedAt }) => (
              <div
                key={opportunityId}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[var(--color-secondary-border)] transition-colors"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[var(--color-secondary-bg)] border border-[var(--color-secondary-border)] text-[11px] font-semibold text-[var(--color-secondary-text)]">
                      {opportunity.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--color-text-secondary)]">
                      <Calendar className="w-3.5 h-3.5" /> Deadline: {opportunity.deadline}
                    </span>
                    <span className="text-[11px] text-[var(--color-text-muted)]">• Updated {updatedAt}</span>
                  </div>
                  <h2 className="text-base font-bold text-[var(--color-text-primary)]">
                    <Link to={`/opportunities/${opportunity.id}`} className="hover:text-[var(--color-accent)] transition-colors">
                      {opportunity.title}
                    </Link>
                  </h2>
                  <p className="text-xs text-[var(--color-text-secondary)]">{opportunity.organization}</p>
                  {notes && (
                    <p className="text-xs text-[var(--color-secondary-text)] bg-[var(--color-secondary-bg)] border border-[var(--color-secondary-border)] rounded-lg px-3 py-2 mt-2">
                      {notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    aria-label={`Update status for ${opportunity.title}`}
                    value={status}
                    onChange={(e) => upsertTrackedApplication(opportunityId, e.target.value, notes)}
                    className="input w-auto px-3 py-1.5 text-xs font-semibold"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => {
                      setEditEntry({ opportunityId, status, title: opportunity.title, notes: notes || '' });
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-xs font-medium text-[var(--color-text-primary)] hover:border-[var(--color-secondary-border)] transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Notes
                  </button>

                  <button
                    type="button"
                    onClick={() => removeTrackedApplication(opportunityId)}
                    aria-label={`Remove ${opportunity.title} from tracker`}
                    className="p-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] hover:text-[var(--color-error)] hover:border-[var(--color-error)]/40 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Opportunity Modal */}
      <ModalDialog open={addModalOpen} onClose={() => setAddModalOpen(false)} title="Track an Opportunity">
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div>
            <label htmlFor="track-opp" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Opportunity
            </label>
            <select
              id="track-opp"
              value={newOppId}
              onChange={(e) => setNewOppId(e.target.value)}
              className={inputCls}
            >
              {opportunities.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.title} ({o.organization})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="track-status" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Initial Status
            </label>
            <select
              id="track-status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className={inputCls}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="track-notes" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
              Notes (optional)
            </label>
            <textarea
              id="track-notes"
              rows={3}
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
              placeholder="e.g., Need bonafide certificate or GitHub README update..."
              className={inputCls}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary text-xs"
            >
              Save to Tracker
            </button>
          </div>
        </form>
      </ModalDialog>

      {/* Edit Notes Modal */}
      <ModalDialog
        open={Boolean(editEntry)}
        onClose={() => setEditEntry(null)}
        title={`Notes: ${editEntry?.title || ''}`}
      >
        <form onSubmit={handleSaveNote} className="space-y-4">
          <textarea
            rows={4}
            value={editNotes}
            onChange={(e) => setEditNotes(e.target.value)}
            aria-label="Application notes"
            className={inputCls}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditEntry(null)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary text-xs"
            >
              Save Notes
            </button>
          </div>
        </form>
      </ModalDialog>
    </AppShell>
  );
}
