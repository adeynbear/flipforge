import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const styles = {
    primary:
      'bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-emerald-300 text-slate-950 shadow-neon hover:scale-[1.02]',
    secondary:
      'border border-cyan-300/20 bg-white/5 text-cyan-50 hover:border-cyan-200/50 hover:bg-cyan-300/10',
    danger:
      'border border-rose-300/20 bg-rose-500/10 text-rose-100 hover:border-rose-200/50 hover:bg-rose-500/20',
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold transition duration-300 disabled:cursor-not-allowed disabled:opacity-45 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
