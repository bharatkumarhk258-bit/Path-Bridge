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
                      ? 'bg-[#173B73] text-white border-[#173B73]'
                      : 'bg-white text-[#64748B] border-[#E2E8F0] hover:text-[#172B4D]'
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
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#173B73] text-white text-xs font-semibold hover:bg-[#14243A] shrink-0"
          >
            <Plus className="w-4 h-4" /> Add Opportunity
          </button>
        </div>

        {/* Entries List */}
        {visibleEntries.length === 0 ? (
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-10 text-center space-y-3">
            <p className="text-base font-semibold text-[#14243A]">
              No applications in &ldquo;{activeTab}&rdquo;
            </p>
            <p className="text-sm text-[#64748B]">
              Add an opportunity to start tracking deadlines, statuses, and personal notes.
            </p>
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
            >
              Add to Tracker
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleEntries.map(({ opportunity, opportunityId, status, notes, updatedAt }) => (
              <div
                key={opportunityId}
                className="rounded-xl border border-[#E2E8F0] bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-semibold text-[#173B73]">
                      {opportunity.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                      <Calendar className="w-3.5 h-3.5" /> Deadline: {opportunity.deadline}
                    </span>
                    <span className="text-[11px] text-[#64748B]">• Updated {updatedAt}</span>
                  </div>
                  <h2 className="text-base font-bold text-[#14243A]">
                    <Link to={`/opportunities/${opportunity.id}`} className="hover:text-[#2563EB]">
                      {opportunity.title}
                    </Link>
                  </h2>
                  <p className="text-xs text-[#64748B]">{opportunity.organization}</p>
                  {notes && (
                    <p className="text-xs text-[#172B4D] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-3 py-2 mt-2">
                      {notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    aria-label={`Update status for ${opportunity.title}`}
                    value={status}
                    onChange={(e) => upsertTrackedApplication(opportunityId, e.target.value, notes)}
                    className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-semibold bg-white text-[#14243A]"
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
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-[#172B4D] hover:bg-[#F8FAFC]"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Notes
                  </button>

                  <button
                    type="button"
                    onClick={() => removeTrackedApplication(opportunityId)}
                    aria-label={`Remove ${opportunity.title} from tracker`}
                    className="p-1.5 rounded-lg border border-[#E2E8F0] text-[#64748B] hover:text-red-600 hover:bg-red-50"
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
            <label htmlFor="track-opp" className="block text-xs font-semibold text-[#14243A] mb-1.5">
              Opportunity
            </label>
            <select
              id="track-opp"
              value={newOppId}
              onChange={(e) => setNewOppId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm bg-white"
            >
              {opportunities.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.title} ({o.organization})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="track-status" className="block text-xs font-semibold text-[#14243A] mb-1.5">
              Initial Status
            </label>
            <select
              id="track-status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm bg-white"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="track-notes" className="block text-xs font-semibold text-[#14243A] mb-1.5">
              Notes (optional)
            </label>
            <textarea
              id="track-notes"
              rows={3}
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
              placeholder="e.g., Need bonafide certificate or GitHub README update..."
              className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#173B73] text-white text-xs font-semibold"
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
            className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] text-sm"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditEntry(null)}
              className="px-4 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#173B73] text-white text-xs font-semibold"
            >
              Save Notes
            </button>
          </div>
        </form>
      </ModalDialog>
    </AppShell>
  );
}

