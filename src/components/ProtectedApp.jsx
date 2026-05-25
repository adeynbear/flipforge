import React, { useEffect, useMemo, useState } from 'react';
import { LogOut, Sparkles } from 'lucide-react';
import BackgroundEffects from './BackgroundEffects.jsx';
import Button from './Button.jsx';
import CalculatorForm from './CalculatorForm.jsx';
import Dashboard from './Dashboard.jsx';
import HistoryTable from './HistoryTable.jsx';
import PresetEditor from './PresetEditor.jsx';
import { marketplacePresets } from '../data/marketplaces.js';
import { exportHistoryToCsv } from '../utils/csv.js';
import {
  calculateFlip,
  emptyFlip,
  getDashboardStats,
  getFlipRating,
} from '../utils/calculations.js';
import {
  loadHistory,
  loadSavedPresets,
  saveHistory,
  savePresets,
} from '../utils/storage.js';

export default function ProtectedApp({ user, onSignOut, isSigningOut }) {
  const [values, setValues] = useState(emptyFlip);
  const [history, setHistory] = useState(() => loadHistory());
  const [presets, setPresets] = useState(() => loadSavedPresets(marketplacePresets));
  const [selectedPresetId, setSelectedPresetId] = useState('ebay');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortDirection, setSortDirection] = useState('desc');
  const [isBooting, setIsBooting] = useState(true);

  const safeHistory = Array.isArray(history) ? history : [];
  const safePresets = Array.isArray(presets) && presets.length ? presets : marketplacePresets;
  const selectedMarketplace = safePresets.find((preset) => preset.id === selectedPresetId) || safePresets[0];
  const results = useMemo(() => calculateFlip(values), [values]);
  const rating = useMemo(
    () => getFlipRating(results.profitMargin, results.roi),
    [results.profitMargin, results.roi],
  );
  const stats = useMemo(() => getDashboardStats(safeHistory), [safeHistory]);

  const filteredHistory = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return safeHistory
      .filter((flip) => {
        if (!query) return true;

        return [flip?.itemName, flip?.marketplaceName, flip?.notes, flip?.rating?.label]
          .join(' ')
          .toLowerCase()
          .includes(query);
      })
      .sort((a, b) => {
        const multiplier = sortDirection === 'desc' ? -1 : 1;
        return ((a?.results?.profit || 0) - (b?.results?.profit || 0)) * multiplier;
      });
  }, [safeHistory, searchTerm, sortDirection]);

  useEffect(() => {
    saveHistory(safeHistory);
  }, [safeHistory]);

  useEffect(() => {
    savePresets(safePresets);
  }, [safePresets]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsBooting(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  function updateValue(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function selectPreset(preset) {
    setSelectedPresetId(preset.id);
    updateValue('marketplaceFeePercent', String(preset.feePercent));
  }

  function updatePresetFee(presetId, feePercent) {
    setPresets((current) =>
      (Array.isArray(current) ? current : marketplacePresets).map((preset) =>
        preset.id === presetId ? { ...preset, feePercent } : preset,
      ),
    );

    if (presetId === selectedPresetId) {
      updateValue('marketplaceFeePercent', feePercent);
    }
  }

  function saveCurrentFlip() {
    const savedFlip = {
      ...values,
      id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
      createdAt: new Date().toISOString(),
      marketplaceName: selectedMarketplace.name,
      results,
      rating,
    };

    setHistory((current) => [savedFlip, ...(Array.isArray(current) ? current : [])]);
  }

  function deleteFlip(id) {
    setHistory((current) => (Array.isArray(current) ? current : []).filter((flip) => flip.id !== id));
  }

  function clearHistory() {
    setHistory([]);
  }

  return (
    <main className="relative min-h-screen px-4 py-5 sm:px-6 lg:px-8">
      <BackgroundEffects />

      {isBooting ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/88 backdrop-blur-xl">
          <div className="text-center">
            <div className="mx-auto mb-5 h-16 w-16 rounded-full border-2 border-cyan-300/30 border-t-cyan-200 animate-spin" />
            <p className="font-display text-xl font-bold text-white">Powering up FlipForge</p>
            <p className="mt-2 text-sm text-slate-400">Syncing presets, profit engine, and dashboard.</p>
          </div>
        </div>
      ) : null}

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="flex flex-col gap-5 py-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-100 shadow-neon">
              <Sparkles size={15} />
              Premium Reselling Analytics
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              FlipForge
              <span className="block bg-gradient-to-r from-cyan-200 via-fuchsia-200 to-emerald-200 bg-clip-text text-transparent">
                Profit Calculator
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Track fees, margin, ROI, ratings, notes, and lifetime performance in one fast cyber-styled dashboard.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:items-stretch">
            <div className="glass-panel rounded-xl p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Signed In</p>
              <p className="mt-2 max-w-[240px] truncate text-sm font-semibold text-cyan-100">{user?.email}</p>
            </div>
            <div className="glass-panel rounded-xl p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Live Result</p>
              <p className={results.profit >= 0 ? 'mt-2 font-display text-3xl font-bold text-emerald-200' : 'mt-2 font-display text-3xl font-bold text-rose-200'}>
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(results.profit)}
              </p>
            </div>
            <Button variant="secondary" onClick={onSignOut} disabled={isSigningOut} className="sm:self-stretch">
              <LogOut size={18} />
              {isSigningOut ? 'Signing out...' : 'Sign Out'}
            </Button>
          </div>
        </header>

        <Dashboard stats={stats} />

        <div className="grid gap-6 xl:grid-cols-[1.25fr_0.9fr]">
          <CalculatorForm
            values={values}
            results={results}
            rating={rating}
            selectedMarketplace={selectedMarketplace}
            onChange={updateValue}
            onSave={saveCurrentFlip}
          />
          <PresetEditor
            presets={safePresets}
            selectedPresetId={selectedPresetId}
            onSelect={selectPreset}
            onFeeChange={updatePresetFee}
          />
        </div>

        <HistoryTable
          history={filteredHistory}
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          sortDirection={sortDirection}
          onToggleSort={() => setSortDirection((current) => (current === 'desc' ? 'asc' : 'desc'))}
          onDelete={deleteFlip}
          onClear={clearHistory}
          onExport={() => exportHistoryToCsv(history)}
          totalHistoryCount={safeHistory.length}
        />
      </div>
    </main>
  );
}
