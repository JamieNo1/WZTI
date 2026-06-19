import PrimaryButton from './PrimaryButton';

type IntroPageProps = {
  onBack: () => void;
  onStartQuestions: () => void;
};

export default function IntroPage({ onBack, onStartQuestions }: IntroPageProps) {
  return (
    <section className="page-enter flex flex-1 flex-col justify-between gap-7 py-5">
      <div className="space-y-6">
        <button
          className="inline-flex min-h-10 items-center rounded-full border border-canyon-line bg-white/5 px-4 text-sm font-semibold text-slate-300 transition active:border-canyon-cyan active:text-white"
          onClick={onBack}
          type="button"
        >
          返回首页
        </button>

        <div className="glass-panel rounded-[2rem] p-5">
          <p className="text-xs font-black tracking-[0.22em] text-canyon-cyan">READY CHECK</p>
          <h1 className="mt-3 text-3xl font-black leading-tight text-white">
            别想太久，
            <span className="block text-canyon-gold">按峡谷第一反应选</span>
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            这不是考试，也不是严肃 MBTI。你只需要在每个小剧场里选一个更像你的反应。
          </p>
        </div>

        <div className="space-y-3">
          {[
            ['01', '没有标准答案', '选你最像的反应，不需要证明自己会玩。'],
            ['02', '预计 3-5 分钟', '20 道题，节奏尽量轻，不做职业复盘。'],
            ['03', '生成一个结果', '做完后得到 MBTI - 王者英雄结果卡。'],
            ['04', '不读取账号', '不读取游戏账号，不采集个人隐私。'],
          ].map(([index, title, description]) => (
            <div className="glass-panel flex gap-4 rounded-2xl p-4" key={title}>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-canyon-gold text-xs font-black text-slate-950">
                {index}
              </span>
              <span>
                <span className="block text-sm font-bold text-white">{title}</span>
                <span className="mt-1 block text-xs leading-5 text-slate-400">{description}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <PrimaryButton className="w-full" onClick={onStartQuestions}>
        开始答题
      </PrimaryButton>
    </section>
  );
}
