import React from 'react';

export default function InputField({ label, icon: Icon, prefix, suffix, textarea = false, ...props }) {
  const inputClass =
    'w-full rounded-lg border border-white/10 bg-slate-950/55 px-4 py-3 text-sm text-slate-50 outline-none transition duration-300 placeholder:text-slate-500 focus:border-cyan-300/60 focus:bg-slate-950/80 focus:shadow-[0_0_0_4px_rgba(34,211,238,0.08)]';

  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
        {Icon ? <Icon size={14} className="text-cyan-300" /> : null}
        {label}
      </span>
      <span className="relative block">
        {prefix ? <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">{prefix}</span> : null}
        {textarea ? (
          <textarea className={`${inputClass} min-h-24 resize-none`} {...props} />
        ) : (
          <input
            className={`${inputClass} number-input ${prefix ? 'pl-8' : ''} ${suffix ? 'pr-10' : ''}`}
            {...props}
          />
        )}
        {suffix ? <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">{suffix}</span> : null}
      </span>
    </label>
  );
}
