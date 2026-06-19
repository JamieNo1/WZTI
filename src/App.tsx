import { useEffect, useRef, useState } from 'react';

import MobileContainer from './components/MobileContainer';
import CalculatingPage from './components/CalculatingPage';
import IntroPage from './components/IntroPage';
import QuestionPage from './components/QuestionPage';
import ResultPage from './components/ResultPage';
import StartPage from './components/StartPage';
import { questions } from './data/questions';
import type { AnswerRecord, Choice } from './types/wzti';
import { trackEvent } from './utils/analytics';
import { getResultByAnswers } from './utils/calculateResult';

type PageState = 'start' | 'intro' | 'question' | 'calculating' | 'result';

export default function App() {
  const [page, setPage] = useState<PageState>('start');
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const hasTrackedCompletionRef = useRef(false);

  useEffect(() => {
    trackEvent('page_view', { page });
  }, [page]);

  const resetTest = () => {
    hasTrackedCompletionRef.current = false;
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setPage('start');
  };

  const handleStart = () => {
    setPage('intro');
  };

  const handleStartQuestions = () => {
    hasTrackedCompletionRef.current = false;
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setPage('question');
  };

  const handleSelectAnswer = (choice: Choice) => {
    const currentQuestion = questions[currentQuestionIndex];

    if (!currentQuestion) {
      return;
    }

    const nextAnswers = [
      ...answers.filter((answer) => answer.questionId !== currentQuestion.id),
      {
        questionId: currentQuestion.id,
        choice,
      },
    ];

    setAnswers(nextAnswers);

    if (currentQuestionIndex >= questions.length - 1) {
      if (!hasTrackedCompletionRef.current) {
        try {
          const result = getResultByAnswers(nextAnswers);

          trackEvent('complete_test', {
            answeredCount: nextAnswers.length,
            hero: result.hero,
            mbti: result.mbti,
            page: 'calculating',
          });

          hasTrackedCompletionRef.current = true;
        } catch (error) {
          console.error(error);
        }
      }

      setPage('calculating');
      return;
    }

    setCurrentQuestionIndex((index) => index + 1);
  };

  const handlePreviousQuestion = () => {
    setCurrentQuestionIndex((index) => Math.max(0, index - 1));
  };

  const handleCalculatingDone = () => {
    setPage('result');
  };

  const handleRestart = () => {
    resetTest();
  };

  const currentQuestion = questions[currentQuestionIndex];
  const selectedChoice =
    currentQuestion &&
    answers.find((answer) => answer.questionId === currentQuestion.id)?.choice;

  return (
    <MobileContainer>
      {page === 'start' ? <StartPage onStart={handleStart} /> : null}

      {page === 'intro' ? (
        <IntroPage onBack={() => setPage('start')} onStartQuestions={handleStartQuestions} />
      ) : null}

      {page === 'question' && currentQuestion ? (
        <QuestionPage
          currentIndex={currentQuestionIndex}
          answeredCount={answers.length}
          onPrevious={handlePreviousQuestion}
          onSelect={handleSelectAnswer}
          question={currentQuestion}
          selectedChoice={selectedChoice}
          total={questions.length}
        />
      ) : null}

      {page === 'calculating' ? <CalculatingPage onDone={handleCalculatingDone} /> : null}

      {page === 'result' ? <ResultPage answers={answers} onRestart={handleRestart} /> : null}
    </MobileContainer>
  );
}
