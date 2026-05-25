import React from 'react';
import { SlidersHorizontal } from 'lucide-react';

export default function PresetEditor({ presets, selectedPresetId, onSelect, onFeeChange }) {
  const safePresets = Array.isArray(presets) ? presets : [];

  return (
    <section className="glass-panel rounded-xl p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">Marketplace</p>
          <h2 className="font-display text-xl font-bold text-white">Editable Fee Presets</h2>
        </div>
        <SlidersHorizontal className="text-fuchsia-300" size={22} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {safePresets.map((preset) => {
          const isSelected = preset.id === selectedPresetId;

          return (
            <button
              key={preset.id}
              onClick={() => onSelect(preset)}
              className={`rounded-lg border p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-neon ${
                isSelected
                  ? 'border-cyan-300/60 bg-cyan-300/10'
                  : 'border-white/10 bg-white/[0.04] hover:border-white/25'
              }`}
            >
              <div className={`mb-3 h-1.5 rounded-full bg-gradient-to-r ${preset.accent}`} />
              <div className="flex items-center justify-between gap-3">
                <span className="font-bold text-white">{preset.name}</span>
                <span className="rounded-full bg-slate-950/70 px-2.5 py-1 text-xs text-slate-300">{preset.feePercent}%</span>
              </div>
              <label className="mt-3 block text-xs font-semibold text-slate-400">
                Fee %
                <input
                  className="number-input mt-2 w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white outline-none transition focus:border-cyan-300/60"
                  type="number"
                  min="0"
                  step="0.1"
                  value={preset.feePercent}
                  onClick={(event) => event.stopPropagation()}
                  onChange={(event) => onFeeChange(preset.id, event.target.value)}
                />
              </label>
            </button>
          );
        })}
      </div>
    </section>
  );
}
