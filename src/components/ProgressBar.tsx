type ProgressBarProps = {
  current: number;
  total: number;
};

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percent = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;

  return (
    <div className="glass-panel rounded-2xl p-3">
      <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-300">
        <span className="text-canyon-cyan">
          Q{current}
          <span className="text-slate-500"> / {total}</span>
        </span>
        <span>{Math.round(percent)}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-950/70 ring-1 ring-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-canyon-cyan via-canyon-gold to-canyon-pink shadow-[0_0_22px_rgba(67,227,255,0.45)] transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
