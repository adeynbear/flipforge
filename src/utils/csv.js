const csvSafe = (value) => {
  const text = String(value ?? '');
  return `"${text.replaceAll('"', '""')}"`;
};

export function exportHistoryToCsv(history) {
  const headers = [
    'Date',
    'Item',
    'Marketplace',
    'Item Cost',
    'Sale Price',
    'Shipping',
    'Tax',
    'Marketplace Fee %',
    'Promoted Fee %',
    'Total Fees',
    'Profit',
    'Margin %',
    'ROI %',
    'Rating',
    'Notes',
  ];

  const rows = history.map((flip) => [
    new Date(flip.createdAt).toLocaleString(),
    flip.itemName || 'Untitled Flip',
    flip.marketplaceName,
    flip.itemCost,
    flip.salePrice,
    flip.shippingCost,
    flip.tax,
    flip.marketplaceFeePercent,
    flip.promotedFeePercent,
    flip.results.totalFees.toFixed(2),
    flip.results.profit.toFixed(2),
    flip.results.profitMargin.toFixed(2),
    flip.results.roi.toFixed(2),
    flip.rating.label,
    flip.notes,
  ]);

  const csv = [headers, ...rows].map((row) => row.map(csvSafe).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = `flipforge-history-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
