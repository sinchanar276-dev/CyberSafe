import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { getQuizQuestions } from '../data/safetyContent';
import type { TranslationCopy } from '../data/translations';
import type { Language, QuizProgress } from '../types/cybersafe';
import { CyberPanel } from './CyberPanel';

interface SafetyQuizProps {
  language: Language;
  copy: TranslationCopy;
  progress: QuizProgress;
  onUpdateProgress: (next: QuizProgress) => void;
  onResetProgress: () => void;
  embedded?: boolean;
}

export function SafetyQuiz({
  language,
  copy,
  progress,
  onUpdateProgress,
  onResetProgress,
  embedded = false,
}: SafetyQuizProps) {
  const quizQuestions = getQuizQuestions(language);
  const totalQuestions = quizQuestions.length;
  const currentQuestion = quizQuestions[progress.currentIndex] ?? quizQuestions[0];
  const selectedOption = progress.answers[currentQuestion.id];
  const hasAnsweredCurrent = typeof selectedOption === 'number';

  const correctCount = quizQuestions.reduce((count, q) => {
    return progress.answers[q.id] === q.correctIndex ? count + 1 : count;
  }, 0);

  const answeredCount = Object.keys(progress.answers).length;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    const nextAnswers = {
      ...progress.answers,
      [currentQuestion.id]: optionIndex,
    };
    onUpdateProgress({
      ...progress,
      answers: nextAnswers,
      lastUpdated: new Date().toISOString(),
    });
  };

  const handleNext = () => {
    if (progress.currentIndex < totalQuestions - 1) {
      onUpdateProgress({
        ...progress,
        currentIndex: progress.currentIndex + 1,
        lastUpdated: new Date().toISOString(),
      });
    } else {
      const finalScore = quizQuestions.reduce((count, q) => {
        return progress.answers[q.id] === q.correctIndex ? count + 1 : count;
      }, 0);
      onUpdateProgress({
        ...progress,
        completed: true,
        bestScore: Math.max(progress.bestScore, finalScore),
        totalAttempts: progress.totalAttempts + 1,
        lastUpdated: new Date().toISOString(),
      });
    }
  };

  const handlePrev = () => {
    if (progress.currentIndex > 0) {
      onUpdateProgress({
        ...progress,
        currentIndex: progress.currentIndex - 1,
        lastUpdated: new Date().toISOString(),
      });
    }
  };

  const readinessTier =
    correctCount >= 8
      ? copy.quiz.tierStrong
      : correctCount >= 5
      ? copy.quiz.tierModerate
      : copy.quiz.tierPractice;

  return (
    <div
      className={
        embedded
          ? 'space-y-6 sm:space-y-8'
          : 'max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-8'
      }
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl min-w-0">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wide text-cyan-700 dark:text-[#00F0FF]">
            <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.quiz.kicker}</span>
          </div>
          {embedded ? (
            <h2 className="text-xl sm:text-3xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white break-words">
              {copy.quiz.heading}
            </h2>
          ) : (
            <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white break-words">
              {copy.quiz.heading}
            </h1>
          )}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">{copy.quiz.intro}</p>
        </div>

        <button
          type="button"
          onClick={onResetProgress}
          className="cyber-clip-sm inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 border border-slate-300 dark:border-[#00F0FF]/40 bg-white dark:bg-[#0A0A12] text-xs font-mono text-slate-700 dark:text-[#00F0FF] hover:border-cyan-600 dark:hover:border-[#FCEE0A] dark:hover:text-[#FCEE0A] whitespace-normal sm:whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.quiz.resetBtn}</span>
        </button>
      </div>

      {/* Progress Strip */}
      <CyberPanel tag="Quiz Progress" coord={`${answeredCount}/${totalQuestions}`} innerClassName="p-4 sm:p-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
            <span>
              {copy.quiz.scenarioWord} {progress.currentIndex + 1} {copy.quiz.ofWord} {totalQuestions}
            </span>
            <span>
              {copy.quiz.scoreWord}: {correctCount}/{totalQuestions}
              {progress.totalAttempts > 0
                ? ` · ${copy.quiz.bestWord}: ${progress.bestScore}/${totalQuestions}`
                : ''}
            </span>
          </div>
          <div className="h-2 w-full bg-slate-200 dark:bg-[#0A0A12] border border-slate-300 dark:border-[#00F0FF]/30 overflow-hidden">
            <div
              className="h-full bg-cyan-600 dark:bg-[#FCEE0A] transition-all duration-300"
              style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
      </CyberPanel>

      {/* Completion Summary or Active Question */}
      {progress.completed ? (
        <CyberPanel
          variant="yellow"
          tag="Assessment Complete"
          coord={`${correctCount}/${totalQuestions}`}
        >
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#FCEE0A]/25">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono tracking-wide text-amber-700 dark:text-[#FCEE0A]">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.quiz.completeBadge}</span>
                </div>
                <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                  {readinessTier}
                </h2>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-3xl font-display font-extrabold font-mono tabular-nums text-slate-900 dark:text-[#FCEE0A]">
                  {correctCount} / {totalQuestions}
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {copy.quiz.savedNote}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-display font-bold tracking-wide text-slate-900 dark:text-[#00F0FF]">
                {copy.quiz.reviewTitle}
              </h3>
              <div className="space-y-3">
                {quizQuestions.map((q, idx) => {
                  const userAnswer = progress.answers[q.id];
                  const isCorrect = userAnswer === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/25 bg-slate-50/70 dark:bg-[#0A0A12]/80 p-3.5 sm:p-4 space-y-1.5"
                    >
                      <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2 sm:gap-3">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white min-w-0 break-words">
                          {idx + 1}. {q.question}
                        </span>
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 whitespace-normal sm:whitespace-nowrap shrink-0">
                            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{copy.quiz.correctLabel}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-rose-700 dark:text-[#FF003C] whitespace-normal sm:whitespace-nowrap shrink-0">
                            <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{copy.quiz.reviewLabel}</span>
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        <strong className="text-slate-900 dark:text-[#FCEE0A]">
                          {copy.quiz.takeawayLabel}
                        </strong>{' '}
                        {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onResetProgress}
                className="cyber-cta-clip inline-flex items-center gap-2 px-5 py-3 bg-[#FCEE0A] hover:bg-[#ffe938] text-[#0A0A12] font-display font-bold tracking-wide text-xs sm:text-sm transition-transform active:translate-y-px"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{copy.quiz.retakeBtn}</span>
              </button>
            </div>
          </div>
        </CyberPanel>
      ) : (
        <CyberPanel
          tag={`${copy.quiz.scenarioWord} · ${currentQuestion.category}`}
          coord={`Q-${progress.currentIndex + 1}`}
        >
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#0A0A12] p-3.5 sm:p-4 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                <span className="font-mono text-xs font-semibold text-cyan-700 dark:text-[#00F0FF] mr-2">
                  {copy.quiz.scenarioPrefix}
                </span>
                {currentQuestion.scenario}
              </div>
              <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white pt-1 break-words">
                {currentQuestion.question}
              </h2>
            </div>

            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOption = idx === currentQuestion.correctIndex;

                let buttonClass =
                  'border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50/70 dark:bg-[#0A0A12]/80 text-slate-800 dark:text-slate-200 hover:border-cyan-600 dark:hover:border-[#FCEE0A]';

                if (hasAnsweredCurrent) {
                  if (isCorrectOption) {
                    buttonClass =
                      'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-300';
                  } else if (isSelected && !isCorrectOption) {
                    buttonClass =
                      'border-rose-500 bg-rose-50 text-rose-900 dark:border-[#FF003C] dark:bg-[#FF003C]/18 dark:text-white';
                  } else {
                    buttonClass =
                      'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-[#0A0A12]/40 text-slate-500 dark:text-slate-500';
                  }
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={hasAnsweredCurrent}
                    onClick={() => handleSelectOption(idx)}
                    className={`cyber-clip-sm w-full text-left border px-3.5 sm:px-4 py-3 sm:py-3.5 text-sm font-medium flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${buttonClass}`}
                  >
                    <span className="min-w-0 break-words">{option}</span>
                    {hasAnsweredCurrent && isCorrectOption && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                      <XCircle
                        className="w-4 h-4 text-rose-700 dark:text-[#FF003C] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnsweredCurrent && (
              <div className="cyber-clip-sm border border-amber-400/50 dark:border-[#FCEE0A]/45 bg-amber-50/70 dark:bg-[#FCEE0A]/10 p-4 text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                <strong className="font-mono text-xs text-amber-800 dark:text-[#FCEE0A] mr-2">
                  {copy.quiz.explanationPrefix}
                </strong>
                {currentQuestion.explanation}
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <button
                type="button"
                disabled={progress.currentIndex === 0}
                onClick={handlePrev}
                className="cyber-clip-sm px-3.5 sm:px-4 py-2.5 border border-slate-300 dark:border-[#00F0FF]/40 text-xs font-mono text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-[#00F0FF]/10 whitespace-normal sm:whitespace-nowrap text-center transition-colors"
              >
                {copy.quiz.prevBtn}
              </button>
              <button
                type="button"
                disabled={!hasAnsweredCurrent}
                onClick={handleNext}
                className="cyber-cta-clip inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#FCEE0A] hover:bg-[#ffe938] disabled:opacity-40 disabled:cursor-not-allowed text-[#0A0A12] font-display font-bold tracking-wide text-xs sm:text-sm whitespace-normal sm:whitespace-nowrap text-center transition-transform active:translate-y-px"
              >
                <span>
                  {progress.currentIndex === totalQuestions - 1
                    ? copy.quiz.finishBtn
                    : copy.quiz.nextBtn}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </CyberPanel>
      )}
    </div>
  );
}
