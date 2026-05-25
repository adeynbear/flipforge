import React from 'react';
import { ArrowDownWideNarrow, Download, Search, Trash2 } from 'lucide-react';
import Button from './Button.jsx';
import RatingBadge from './RatingBadge.jsx';
import { formatCurrency, formatPercent } from '../utils/calculations.js';

export default function HistoryTable({
  history,
  searchTerm,
  onSearch,
  sortDirection,
  onToggleSort,
  onDelete,
  onClear,
  onExport,
  totalHistoryCount,
}) {
  const safeHistory = Array.isArray(history) ? history : [];

  return (
    <section className="glass-panel rounded-xl p-5 lg:p-6">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">Flip Archive</p>
          <h2 className="font-display text-2xl font-bold text-white">Recent Calculations</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              className="w-full rounded-lg border border-white/10 bg-slate-950/60 py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-cyan-300/60 sm:w-64"
              placeholder="Search flips or notes"
              value={searchTerm}
              onChange={(event) => onSearch(event.target.value)}
            />
          </label>
          <Button variant="secondary" onClick={onToggleSort}>
            <ArrowDownWideNarrow size={18} />
            Profit {sortDirection === 'desc' ? 'High' : 'Low'}
          </Button>
          <Button variant="secondary" onClick={onExport} disabled={!totalHistoryCount}>
            <Download size={18} />
            CSV
          </Button>
          <Button variant="danger" onClick={onClear} disabled={!totalHistoryCount}>
            <Trash2 size={18} />
            Clear
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-white/10">
        <div className="overflow-x-auto">
          <table className="min-w-[900px] w-full border-collapse text-left text-sm">
            <thead className="bg-white/[0.05] text-xs uppercase tracking-[0.16em] text-slate-400">
              <tr>
                <th className="px-4 py-4">Item</th>
                <th className="px-4 py-4">Marketplace</th>
                <th className="px-4 py-4">Profit</th>
                <th className="px-4 py-4">Fees</th>
                <th className="px-4 py-4">Margin</th>
                <th className="px-4 py-4">ROI</th>
                <th className="px-4 py-4">Rating</th>
                <th className="px-4 py-4">Notes</th>
                <th className="px-4 py-4 text-right">Delete</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {safeHistory.length ? (
                safeHistory.map((flip) => (
                  <tr key={flip.id} className="bg-slate-950/20 transition hover:bg-cyan-300/5">
                    <td className="px-4 py-4">
                      <p className="font-semibold text-white">{flip?.itemName || 'Untitled Flip'}</p>
                      <p className="text-xs text-slate-500">{flip?.createdAt ? new Date(flip.createdAt).toLocaleDateString() : 'Saved flip'}</p>
                    </td>
                    <td className="px-4 py-4 text-slate-300">{flip?.marketplaceName || 'Custom'}</td>
                    <td className={(flip?.results?.profit || 0) >= 0 ? 'px-4 py-4 font-bold text-emerald-200' : 'px-4 py-4 font-bold text-rose-200'}>
                      {formatCurrency(flip?.results?.profit)}
                    </td>
                    <td className="px-4 py-4 text-slate-300">{formatCurrency(flip?.results?.totalFees)}</td>
                    <td className="px-4 py-4 text-slate-300">{formatPercent(flip?.results?.profitMargin)}</td>
                    <td className="px-4 py-4 text-slate-300">{formatPercent(flip?.results?.roi)}</td>
                    <td className="px-4 py-4"><RatingBadge rating={flip?.rating || { label: 'Bad Flip', color: 'text-rose-200', glow: '' }} /></td>
                    <td className="max-w-[220px] truncate px-4 py-4 text-slate-400">{flip?.notes || '-'}</td>
                    <td className="px-4 py-4 text-right">
                      <button
                        className="rounded-lg border border-rose-300/20 p-2 text-rose-200 transition hover:border-rose-200/50 hover:bg-rose-500/15"
                        aria-label={`Delete ${flip?.itemName || 'flip'}`}
                        onClick={() => onDelete(flip?.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-10 text-center text-slate-400" colSpan="9">
                    No saved flips yet. Run a calculation and save it to start building your archive.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
