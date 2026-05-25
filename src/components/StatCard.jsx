import React from 'react';

export default function StatCard({ title, value, detail, icon: Icon, accent = 'from-cyan-300 to-fuchsia-400' }) {
  return (
    <section className="glass-panel rgb-border animated-shine rounded-xl p-5 transition duration-300 hover:-translate-y-1 hover:shadow-neon">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{title}</p>
          <p className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">{value}</p>
          {detail ? <p className="mt-2 text-sm text-slate-400">{detail}</p> : null}
        </div>
        {Icon ? (
          <div className={`rounded-lg bg-gradient-to-br ${accent} p-3 text-slate-950 shadow-neon`}>
            <Icon size={20} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
