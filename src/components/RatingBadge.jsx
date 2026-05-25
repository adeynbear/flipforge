import React from 'react';

export default function RatingBadge({ rating }) {
  return (
    <span
      className={`inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] ${rating.color} ${rating.glow}`}
    >
      {rating.label}
    </span>
  );
}
