import { useEffect } from 'react';

type CalculatingPageProps = {
  onDone: () => void;
};

export default function CalculatingPage({ onDone }: CalculatingPageProps) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 1000);

    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <section className="page-enter flex flex-1 flex-col items-center justify-center gap-7 py-10 text-center">
      <div className="glass-panel relative h-36 w-36 rounded-[2rem]">
        <div className="grid-glow absolute inset-0 rounded-[2rem] opacity-40" />
        <div className="absolute inset-5 rounded-full border border-canyon-cyan/30" />
        <div className="float-soft absolute inset-8 rounded-full bg-canyon-cyan/15 shadow-glow" />
        <div className="absolute inset-[3.2rem] rounded-full bg-canyon-gold shadow-[0_0_32px_rgba(248,201,106,0.5)]" />
      </div>

      <div className="space-y-3">
        <p className="text-xs font-black tracking-[0.22em] text-canyon-cyan">MATCHING</p>
        <h1 className="text-3xl font-black leading-tight text-white">正在匹配你的峡谷人格</h1>
        <p className="text-sm leading-6 text-slate-300">正在读取你的峡谷精神状态...</p>
      </div>
    </section>
  );
}
