const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export const emptyFlip = {
  itemName: '',
  itemCost: '',
  salePrice: '',
  shippingCost: '',
  tax: '',
  marketplaceFeePercent: '13.25',
  promotedFeePercent: '',
  notes: '',
};

export function calculateFlip(values) {
  const safeValues = values || {};
  const itemCost = toNumber(safeValues.itemCost);
  const salePrice = toNumber(safeValues.salePrice);
  const shippingCost = toNumber(safeValues.shippingCost);
  const tax = toNumber(safeValues.tax);
  const marketplaceFeePercent = toNumber(safeValues.marketplaceFeePercent);
  const promotedFeePercent = toNumber(safeValues.promotedFeePercent);

  // Marketplace and promoted fees are charged against the sale price.
  const marketplaceFee = salePrice * (marketplaceFeePercent / 100);
  const promotedFee = salePrice * (promotedFeePercent / 100);
  const totalFees = marketplaceFee + promotedFee + shippingCost + tax;
  const totalCost = itemCost + totalFees;
  const profit = salePrice - totalCost;
  const profitMargin = salePrice > 0 ? (profit / salePrice) * 100 : 0;
  const roi = itemCost > 0 ? (profit / itemCost) * 100 : 0;

  return {
    profit,
    totalFees,
    profitMargin,
    roi,
    marketplaceFee,
    promotedFee,
    totalCost,
  };
}

export function getFlipRating(profitMargin, roi) {
  if (profitMargin >= 45 && roi >= 120) {
    return { label: 'Elite Flip', color: 'text-emerald-200', glow: 'shadow-[0_0_30px_rgba(52,211,153,0.28)]' };
  }

  if (profitMargin >= 30 && roi >= 70) {
    return { label: 'Great Flip', color: 'text-cyan-200', glow: 'shadow-[0_0_30px_rgba(34,211,238,0.25)]' };
  }

  if (profitMargin >= 15 && roi >= 30) {
    return { label: 'Decent Flip', color: 'text-amber-200', glow: 'shadow-[0_0_30px_rgba(251,191,36,0.2)]' };
  }

  return { label: 'Bad Flip', color: 'text-rose-200', glow: 'shadow-[0_0_30px_rgba(244,63,94,0.22)]' };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatPercent(value) {
  return `${(Number.isFinite(value) ? value : 0).toFixed(1)}%`;
}

export function getDashboardStats(history) {
  const safeHistory = Array.isArray(history) ? history : [];
  const totalProfit = safeHistory.reduce((sum, flip) => sum + toNumber(flip?.results?.profit), 0);
  const totalSales = safeHistory.reduce((sum, flip) => sum + toNumber(flip?.salePrice), 0);
  const bestFlip = safeHistory.reduce((best, flip) => {
    if (!best) {
      return flip;
    }

    return toNumber(flip?.results?.profit) > toNumber(best?.results?.profit) ? flip : best;
  }, null);

  return {
    totalProfit,
    totalSales,
    bestFlip,
    averageProfit: safeHistory.length ? totalProfit / safeHistory.length : 0,
  };
}
