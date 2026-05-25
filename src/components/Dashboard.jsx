import React from 'react';
import { BarChart3, Crown, DollarSign, Sigma } from 'lucide-react';
import StatCard from './StatCard.jsx';
import { formatCurrency } from '../utils/calculations.js';

export default function Dashboard({ stats }) {
  const safeStats = stats || {};

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Lifetime Profit" value={formatCurrency(safeStats.totalProfit)} detail="All saved flips" icon={DollarSign} accent="from-emerald-300 to-cyan-300" />
      <StatCard title="Total Sales" value={formatCurrency(safeStats.totalSales)} detail="Gross sale volume" icon={BarChart3} accent="from-cyan-300 to-blue-400" />
      <StatCard title="Best Flip" value={safeStats.bestFlip ? formatCurrency(safeStats.bestFlip?.results?.profit) : '$0.00'} detail={safeStats.bestFlip?.itemName || 'No flips saved yet'} icon={Crown} accent="from-amber-300 to-fuchsia-400" />
      <StatCard title="Average Profit" value={formatCurrency(safeStats.averageProfit)} detail="Profit per saved flip" icon={Sigma} accent="from-fuchsia-300 to-violet-400" />
    </div>
  );
}
