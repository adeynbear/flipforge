import React from 'react';
import { DollarSign, FileText, Percent, Receipt, Rocket, Ship, Tag } from 'lucide-react';
import Button from './Button.jsx';
import InputField from './InputField.jsx';
import RatingBadge from './RatingBadge.jsx';
import { formatCurrency, formatPercent } from '../utils/calculations.js';

export default function CalculatorForm({ values, results, rating, selectedMarketplace, onChange, onSave }) {
  const hasSalePrice = Number(values?.salePrice) > 0;

  return (
    <section className="glass-panel rgb-border rounded-xl p-5 lg:p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-200">Profit Engine</p>
          <h2 className="font-display text-2xl font-bold text-white">Calculate Your Flip</h2>
        </div>
        <RatingBadge rating={rating} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <InputField label="Item Name" icon={Tag} placeholder="Vintage jacket, sneakers, camera..." value={values?.itemName || ''} onChange={(event) => onChange('itemName', event.target.value)} />
        <InputField label="Item Cost" icon={DollarSign} prefix="$" type="number" min="0" step="0.01" value={values?.itemCost || ''} onChange={(event) => onChange('itemCost', event.target.value)} />
        <InputField label="Sale Price" icon={Receipt} prefix="$" type="number" min="0" step="0.01" value={values?.salePrice || ''} onChange={(event) => onChange('salePrice', event.target.value)} />
        <InputField label="Shipping Cost" icon={Ship} prefix="$" type="number" min="0" step="0.01" value={values?.shippingCost || ''} onChange={(event) => onChange('shippingCost', event.target.value)} />
        <InputField label="Tax" icon={DollarSign} prefix="$" type="number" min="0" step="0.01" value={values?.tax || ''} onChange={(event) => onChange('tax', event.target.value)} />
        <InputField label="Marketplace Fee" icon={Percent} suffix="%" type="number" min="0" step="0.1" value={values?.marketplaceFeePercent || ''} onChange={(event) => onChange('marketplaceFeePercent', event.target.value)} />
        <InputField label="Promoted Listing Fee" icon={Rocket} suffix="%" type="number" min="0" step="0.1" value={values?.promotedFeePercent || ''} onChange={(event) => onChange('promotedFeePercent', event.target.value)} />
        <InputField label="Inventory Notes" icon={FileText} placeholder="Condition, SKU, source, buyer notes..." textarea value={values?.notes || ''} onChange={(event) => onChange('notes', event.target.value)} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <ResultTile label="Final Profit" value={formatCurrency(results.profit)} highlight={results.profit >= 0 ? 'text-emerald-200' : 'text-rose-200'} />
        <ResultTile label="Total Fees" value={formatCurrency(results.totalFees)} />
        <ResultTile label="Profit Margin" value={formatPercent(results.profitMargin)} />
        <ResultTile label="ROI" value={formatPercent(results.roi)} />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">
          Active preset: <span className="font-semibold text-cyan-200">{selectedMarketplace?.name || 'Custom'}</span>
        </p>
        <Button disabled={!hasSalePrice} onClick={onSave} className="w-full sm:w-auto">
          Save Flip
        </Button>
      </div>
    </section>
  );
}

function ResultTile({ label, value, highlight = 'text-white' }) {
  return (
    <div className="rounded-lg border border-white/10 bg-slate-950/48 p-4">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className={`mt-2 font-display text-xl font-bold ${highlight}`}>{value}</p>
    </div>
  );
}
