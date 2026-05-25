import React from 'react';

export default function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute left-1/2 top-0 h-px w-[80vw] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
      <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl animate-float" />
      <div className="absolute right-0 top-12 h-80 w-80 rounded-full bg-fuchsia-500/16 blur-3xl animate-float [animation-delay:1.4s]" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-emerald-400/12 blur-3xl animate-float [animation-delay:2.2s]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.045)_1px,transparent_1px)] bg-[size:58px_58px]" />
    </div>
  );
}
