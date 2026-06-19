import { useEffect, useMemo, useRef, useState } from 'react';

import type { AnswerRecord } from '../types/wzti';
import { getResultByAnswers } from '../utils/calculateResult';
import { trackEvent } from '../utils/analytics';
import PrimaryButton from './PrimaryButton';
import ShareCard from './ShareCard';

type ResultPageProps = {
  answers: AnswerRecord[];
  onRestart: () => void;
};

export default function ResultPage({ answers, onRestart }: ResultPageProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const hasTrackedViewResultRef = useRef(false);

  const resultState = useMemo(() => {
    try {
      return {
        error: null,
        result: getResultByAnswers(answers),
      };
    } catch (error) {
      console.error(error);

      return {
        error: error instanceof Error ? error.message : '结果计算失败，请重新测试。',
        result: null,
      };
    }
  }, [answers]);

  useEffect(() => {
    if (!resultState.result || hasTrackedViewResultRef.current) {
      return;
    }

    trackEvent('view_result', {
      hero: resultState.result.hero,
      mbti: resultState.result.mbti,
      page: 'result',
    });

    hasTrackedViewResultRef.current = true;
  }, [resultState.result]);

  if (resultState.error || !resultState.result) {
    return (
      <section className="flex flex-1 flex-col justify-center gap-6 py-6">
        <div className="rounded-2xl border border-canyon-line bg-canyon-panel/85 p-5 shadow-glow">
          <p className="text-sm font-semibold text-canyon-pink">结果生成遇到问题</p>
          <h1 className="mt-3 text-2xl font-black text-white">这局先重开一下</h1>
          <p className="mt-3 break-words text-sm leading-6 text-slate-300">{resultState.error}</p>
        </div>

        <PrimaryButton className="w-full" onClick={onRestart}>
          重新测试
        </PrimaryButton>
      </section>
    );
  }

  const { hero, mbti, resultCard } = resultState.result;
  const handleRestartClick = () => {
    trackEvent('restart_test', {
      hero,
      mbti,
      page: 'result',
    });

    onRestart();
  };
  const copyStatusText =
    copyStatus === 'success'
      ? '已复制，可以发给队友了'
      : copyStatus === 'error'
        ? '复制失败，可以手动长按复制'
        : '发给你的五排车队，看看谁最像谁';

  const copyWithLegacyFallback = () => {
    const textarea = document.createElement('textarea');
    textarea.value = resultCard.shareText;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);

    if (!copied) {
      throw new Error('document.execCommand copy failed');
    }
  };

  const copyShareTextWithFallback = async () => {
    trackEvent('copy_share_text', {
      hero,
      mbti,
      page: 'result',
    });

    try {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(resultCard.shareText);
        } catch {
          copyWithLegacyFallback();
        }
      } else {
        copyWithLegacyFallback();
      }

      setCopyStatus('success');
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <section className="page-enter flex flex-1 flex-col gap-5 pb-9 pt-5">
      <div className="glass-panel rounded-[2rem] p-5">
        <p className="text-xs font-black tracking-[0.22em] text-canyon-cyan">RESULT READY</p>
        <h1 className="mt-3 break-words text-5xl font-black leading-none text-white">
          {mbti}
          <span className="text-energy mt-2 block text-3xl leading-tight">- {hero}</span>
        </h1>
        <p className="mt-3 inline-flex rounded-full bg-canyon-gold px-4 py-1.5 text-sm font-black text-slate-950">
          {resultCard.title}
        </p>
      </div>

      <ShareCard hero={hero} mbti={mbti} resultCard={resultCard} />

      <div className="glass-panel rounded-3xl p-4">
        <p className="text-sm font-bold text-canyon-gold">拉队友一起看</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          别一个人破防。复制文案发给朋友，看看你们车队到底都是哪种峡谷人格。
        </p>
      </div>

      <div className="space-y-3">
        <ResultSection accent="cyan" title="你在峡谷里的样子" value={resultCard.description} />
        <ResultSection accent="gold" title="高光时刻" value={resultCard.highlightMoment} />
        <ResultSection accent="pink" title="隐藏短板" value={resultCard.weakness} />
        <ResultSection accent="cyan" title="适合队友" value={resultCard.bestTeammates} />
        <ResultSection accent="gold" title="最怕队友" value={resultCard.worstTeammates} />
      </div>

      <section className="glass-panel rounded-3xl p-4">
        <h2 className="text-sm font-bold text-canyon-cyan">分享文案</h2>
        <p className="mt-2 break-words text-sm leading-6 text-slate-100">{resultCard.shareText}</p>
        <p
          aria-live="polite"
          className={[
            'mt-3 text-xs leading-5',
            copyStatus === 'success'
              ? 'text-canyon-cyan'
              : copyStatus === 'error'
                ? 'text-canyon-pink'
                : 'text-slate-400',
          ].join(' ')}
        >
          {copyStatusText}
        </p>
      </section>

      <div className="mt-auto space-y-3 pt-2">
        <PrimaryButton className="w-full" onClick={copyShareTextWithFallback}>
          复制分享文案
        </PrimaryButton>
        <PrimaryButton
          className="w-full !bg-white/10 !text-slate-100 !shadow-none ring-1 ring-canyon-line"
          onClick={handleRestartClick}
        >
          再测一次
        </PrimaryButton>
      </div>
    </section>
  );
}

type ResultSectionProps = {
  accent: 'cyan' | 'gold' | 'pink';
  title: string;
  value: string;
};

function ResultSection({ accent, title, value }: ResultSectionProps) {
  const accentClass = {
    cyan: 'text-canyon-cyan',
    gold: 'text-canyon-gold',
    pink: 'text-canyon-pink',
  }[accent];

  return (
    <section className="rounded-3xl border border-canyon-line bg-white/[0.06] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <h2 className={['text-sm font-bold', accentClass].join(' ')}>{title}</h2>
      <p className="mt-2 break-words text-sm leading-6 text-slate-200">{value}</p>
    </section>
  );
}
