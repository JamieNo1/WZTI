import { trackEvent } from '../utils/analytics';
import PrimaryButton from './PrimaryButton';

type StartPageProps = {
  onStart: () => void;
};

export default function StartPage({ onStart }: StartPageProps) {
  const handleStartClick = () => {
    trackEvent('start_test', { page: 'start' });
    onStart();
  };

  return (
    <section className="page-enter flex flex-1 flex-col justify-between gap-7 py-5">
      <div className="space-y-7">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex rounded-full border border-canyon-cyan/30 bg-canyon-cyan/10 px-3 py-1 text-xs font-bold text-canyon-cyan">
            粉丝向娱乐测试 / 非官方
          </div>
          <div className="rounded-full border border-canyon-line bg-white/5 px-3 py-1 text-[11px] text-slate-400">
            3-5 分钟
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-canyon-line bg-slate-950/70 p-6 shadow-glow">
          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-canyon-cyan/20 blur-3xl" />
          <div className="absolute -bottom-20 left-4 h-48 w-48 rounded-full bg-canyon-pink/10 blur-3xl" />
          <div className="grid-glow absolute inset-0 opacity-40" />

          <div className="relative space-y-5">
            <p className="text-xs font-black tracking-[0.28em] text-canyon-cyan">WZTI</p>
            <h1 className="text-5xl font-black leading-none tracking-normal text-white">
              王者玩家
              <span className="text-energy mt-2 block text-4xl leading-tight">人格测试</span>
            </h1>
            <p className="max-w-sm text-base font-semibold leading-7 text-slate-200">
              20 道峡谷小剧场，测出你的 MBTI - 王者英雄。
            </p>
          </div>
        </div>

        <div className="glass-panel energy-border rounded-3xl p-5">
          <p className="text-sm font-bold text-canyon-gold">不是考试，是峡谷精神状态匹配</p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            这里不是严肃心理测评，也不是职业复盘。按第一反应选，看看你到底是哪种峡谷人格。
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {['有梗', '可截图', '发队友'].map((item) => (
            <div
              className="rounded-2xl border border-canyon-line bg-white/5 px-3 py-3 text-center text-xs font-bold text-slate-200"
              key={item}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <PrimaryButton className="w-full" onClick={handleStartClick}>
          开始匹配我的峡谷人格
        </PrimaryButton>
        <p className="text-center text-xs leading-5 text-slate-500">
          本项目不代表官方，不使用官方 Logo、英雄原画、技能图标或游戏截图。
        </p>
      </div>
    </section>
  );
}
