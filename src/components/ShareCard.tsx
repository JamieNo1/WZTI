import type { ResultCard } from '../types/wzti';

type ShareCardProps = {
  hero: string;
  mbti: string;
  resultCard: ResultCard;
};

export default function ShareCard({ hero, mbti, resultCard }: ShareCardProps) {
  return (
    <article className="energy-border relative isolate overflow-hidden rounded-[2rem] bg-slate-950 p-5 shadow-glow">
      <div className="grid-glow absolute inset-0 opacity-35" />
      <div className="absolute -right-12 -top-14 h-36 w-36 rounded-full bg-canyon-cyan/25 blur-3xl" />
      <div className="absolute -bottom-14 -left-14 h-36 w-36 rounded-full bg-canyon-pink/18 blur-3xl" />
      <div className="absolute right-8 top-20 h-24 w-24 rounded-full bg-canyon-gold/10 blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-canyon-cyan via-canyon-gold to-canyon-pink" />

      <div className="relative space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black tracking-[0.22em] text-canyon-cyan">WZTI</p>
            <p className="mt-1 text-xs text-slate-400">王者玩家人格测试</p>
          </div>
          <div className="rounded-full border border-canyon-line bg-white/10 px-3 py-1 text-[11px] font-semibold text-slate-200">
            娱乐测试 / 非官方
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="break-words text-5xl font-black leading-none text-white">
            {mbti}
            <span className="text-energy mt-2 block text-3xl leading-tight">- {hero}</span>
          </h1>
          <p className="inline-flex rounded-full bg-canyon-gold px-4 py-1.5 text-sm font-black text-slate-950 shadow-[0_12px_28px_rgba(248,201,106,0.2)]">
            {resultCard.title}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-400">核心关键词</p>
          <div className="flex flex-wrap gap-2">
            {resultCard.keywords.map((keyword) => (
              <span
                className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs text-slate-100"
                key={keyword}
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-canyon-line bg-white/[0.07] p-4">
          <p className="text-sm font-semibold leading-7 text-slate-100">
            {resultCard.description}
          </p>
        </div>

        <div className="rounded-3xl border border-canyon-cyan/20 bg-canyon-cyan/10 p-4">
          <p className="text-xs font-bold text-canyon-cyan">分享文案</p>
          <p className="mt-2 break-words text-sm font-semibold leading-6 text-white">
            {resultCard.shareText}
          </p>
        </div>

        <p className="border-t border-white/10 pt-4 text-center text-[11px] leading-5 text-slate-500">
          粉丝向娱乐测试，不代表官方；未使用官方 Logo、英雄原画、技能图标或游戏截图。
        </p>
      </div>
    </article>
  );
}
