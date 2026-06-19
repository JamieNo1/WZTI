import type { Choice, Question } from '../types/wzti';
import { trackEvent } from '../utils/analytics';
import OptionButton from './OptionButton';
import ProgressBar from './ProgressBar';

type QuestionPageProps = {
  answeredCount: number;
  currentIndex: number;
  onPrevious: () => void;
  onSelect: (choice: Choice) => void;
  question: Question;
  selectedChoice?: Choice;
  total: number;
};

export default function QuestionPage({
  answeredCount,
  currentIndex,
  onPrevious,
  onSelect,
  question,
  selectedChoice,
  total,
}: QuestionPageProps) {
  const currentNumber = currentIndex + 1;
  const isFirstQuestion = currentIndex === 0;

  const handleSelect = (choice: Choice) => {
    const isFirstAnswerForQuestion = !selectedChoice;
    const nextAnsweredCount = isFirstAnswerForQuestion ? Math.min(total, answeredCount + 1) : answeredCount;

    if (isFirstAnswerForQuestion) {
      trackEvent('answer_question', {
        answeredCount: nextAnsweredCount,
        choice,
        page: 'question',
        questionId: question.id,
        questionOrder: question.order,
      });
    }

    onSelect(choice);
  };

  return (
    <section className="page-enter flex flex-1 flex-col gap-5 py-5">
      <ProgressBar current={currentNumber} total={total} />

      <div className="energy-border glass-panel relative overflow-hidden rounded-[1.75rem] p-5">
        <div className="absolute -right-10 -top-12 h-28 w-28 rounded-full bg-canyon-cyan/20 blur-3xl" />
        <div className="relative space-y-3">
          <p className="text-xs font-black tracking-[0.2em] text-canyon-cyan">QUESTION {currentNumber}</p>
          <h1 className="break-words text-[1.35rem] font-black leading-8 text-white">
            {question.text}
          </h1>
        </div>
      </div>

      <div className="space-y-3">
        <OptionButton
          label="A"
          onClick={() => handleSelect('A')}
          selected={selectedChoice === 'A'}
          text={question.optionA}
        />
        <OptionButton
          label="B"
          onClick={() => handleSelect('B')}
          selected={selectedChoice === 'B'}
          text={question.optionB}
        />
      </div>

      <div className="mt-auto pt-2">
        <button
          className="min-h-11 rounded-2xl border border-canyon-line bg-white/[0.06] px-5 text-sm font-bold text-slate-300 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35"
          disabled={isFirstQuestion}
          onClick={onPrevious}
          type="button"
        >
          上一题
        </button>
      </div>
    </section>
  );
}
