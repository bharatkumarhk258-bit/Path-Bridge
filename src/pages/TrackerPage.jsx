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

  const inputCls =
    'w-full px-3 py-2 rounded-lg bg-[#181818] border border-[#343434] text-sm text-[#F5F5F5] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:border-[#3B82F6]';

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
                      ? 'bg-[#313D68] text-[#F5F5F5] border-[#56648C]'
                      : 'bg-[#242424] text-[#A3A3A3] border-[#343434] hover:text-[#F5F5F5] hover:border-[#56648C]'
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
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-xs font-semibold shrink-0 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Opportunity
          </button>
        </div>

        {/* Entries List */}
        {visibleEntries.length === 0 ? (
          <div className="rounded-xl border border-[#343434] bg-[#242424] p-10 text-center space-y-3">
            <p className="text-base font-semibold text-[#F5F5F5]">
              No applications in &ldquo;{activeTab}&rdquo;
            </p>
            <p className="text-sm text-[#A3A3A3]">
              Add an opportunity to start tracking deadlines, statuses, and personal notes.
            </p>
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-xs font-semibold transition-colors"
            >
              Add to Tracker
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleEntries.map(({ opportunity, opportunityId, status, notes, updatedAt }) => (
              <div
                key={opportunityId}
                className="rounded-xl border border-[#343434] bg-[#242424] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#56648C] transition-colors"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#1D2951] border border-[#56648C] text-[11px] font-semibold text-[#C4CDE7]">
                      {opportunity.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#A3A3A3]">
                      <Calendar className="w-3.5 h-3.5" /> Deadline: {opportunity.deadline}
                    </span>
                    <span className="text-[11px] text-[#737373]">• Updated {updatedAt}</span>
                  </div>
                  <h2 className="text-base font-bold text-[#F5F5F5]">
                    <Link to={`/opportunities/${opportunity.id}`} className="hover:text-[#3B82F6] transition-colors">
                      {opportunity.title}
                    </Link>
                  </h2>
                  <p className="text-xs text-[#A3A3A3]">{opportunity.organization}</p>
                  {notes && (
                    <p className="text-xs text-[#C4CDE7] bg-[#1D2951] border border-[#56648C]/70 rounded-lg px-3 py-2 mt-2">
                      {notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    aria-label={`Update status for ${opportunity.title}`}
                    value={status}
                    onChange={(e) => upsertTrackedApplication(opportunityId, e.target.value, notes)}
                    className="px-3 py-1.5 rounded-lg border border-[#343434] text-xs font-semibold bg-[#181818] text-[#F5F5F5] focus:outline-none focus:border-[#3B82F6]"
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
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#343434] bg-[#2B2B2B] text-xs font-medium text-[#F5F5F5] hover:border-[#56648C] transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Notes
                  </button>

                  <button
                    type="button"
                    onClick={() => removeTrackedApplication(opportunityId)}
                    aria-label={`Remove ${opportunity.title} from tracker`}
                    className="p-1.5 rounded-lg border border-[#343434] bg-[#2B2B2B] text-[#A3A3A3] hover:text-[#F87171] hover:border-[#F87171]/40 transition-colors"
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
            <label htmlFor="track-opp" className="block text-xs font-semibold text-[#F5F5F5] mb-1.5">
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
            <label htmlFor="track-status" className="block text-xs font-semibold text-[#F5F5F5] mb-1.5">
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
            <label htmlFor="track-notes" className="block text-xs font-semibold text-[#F5F5F5] mb-1.5">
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
              className="px-4 py-2 rounded-lg border border-[#343434] bg-[#2B2B2B] text-[#A3A3A3] text-xs font-semibold hover:text-[#F5F5F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-xs font-semibold transition-colors"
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
              className="px-4 py-2 rounded-lg border border-[#343434] bg-[#2B2B2B] text-[#A3A3A3] text-xs font-semibold hover:text-[#F5F5F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-xs font-semibold transition-colors"
            >
              Save Notes
            </button>
          </div>
        </form>
      </ModalDialog>
    </AppShell>
  );
}
