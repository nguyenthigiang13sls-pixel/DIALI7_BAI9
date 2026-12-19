import React, { useState } from 'react';
import { QuizQuestion } from '../types/game';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';

interface QuizPanelProps {
  questions: QuizQuestion[];
  taskPoints: number;
  answeredIds: Record<string, boolean>;
  onAnswerCorrect: (questionId: string, wrongAttempts: number, maxPoints: number, explanation: string) => void;
  onAnswerWrong: (questionId: string, wrongAttempts: number) => void;
  onAllComplete?: () => void;
}

export const QuizPanel: React.FC<QuizPanelProps> = ({
  questions,
  taskPoints,
  answeredIds,
  onAnswerCorrect,
  onAnswerWrong,
  onAllComplete,
}) => {
  const firstUnanswered = questions.findIndex((q) => !answeredIds[q.id]);
  const [currentIdx, setCurrentIdx] = useState(firstUnanswered >= 0 ? firstUnanswered : 0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [wrongMap, setWrongMap] = useState<Record<string, number>>({});
  const [wrongFlashIdx, setWrongFlashIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const q = questions[currentIdx];
  const isDone = !!answeredIds[q.id];
  const totalDone = questions.filter((item) => answeredIds[item.id]).length;

  const handleChoose = (optIdx: number) => {
    if (isDone) return;
    setSelectedIdx(optIdx);
    if (optIdx === q.correctIndex) {
      const wrongs = wrongMap[q.id] || 0;
      setFeedback({ ok: true, text: q.explanation });
      onAnswerCorrect(q.id, wrongs, taskPoints, q.explanation);
    } else {
      const nextWrongs = (wrongMap[q.id] || 0) + 1;
      setWrongMap((prev) => ({ ...prev, [q.id]: nextWrongs }));
      setWrongFlashIdx(optIdx);
      setFeedback({ ok: false, text: 'Chưa chính xác rồi! Hãy quan sát bản đồ và chọn lại đáp án đúng hơn nhé.' });
      onAnswerWrong(q.id, nextWrongs);
      window.setTimeout(() => setWrongFlashIdx(null), 420);
    }
  };

  const handleNext = () => {
    const nextUnanswered = questions.findIndex((item, idx) => idx > currentIdx && !answeredIds[item.id]);
    const fallbackUnanswered = questions.findIndex((item) => !answeredIds[item.id]);
    if (nextUnanswered >= 0) {
      setCurrentIdx(nextUnanswered);
    } else if (fallbackUnanswered >= 0) {
      setCurrentIdx(fallbackUnanswered);
    } else if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else if (onAllComplete) {
      onAllComplete();
    }
    setSelectedIdx(null);
    setFeedback(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4 sm:p-5">
      {/* Progress index tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#e8eff5]">
        <p className="text-sm font-semibold text-[#476078] tabular-nums">
          Câu hỏi {currentIdx + 1} / {questions.length} · Đã hoàn thành {totalDone}/{questions.length}
        </p>
        <div className="flex items-center gap-1.5">
          {questions.map((item, idx) => {
            const done = !!answeredIds[item.id];
            const active = idx === currentIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCurrentIdx(idx);
                  setSelectedIdx(null);
                  setFeedback(null);
                }}
                className={`w-8 h-8 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#16324f] text-white'
                    : done
                    ? 'bg-[#dcfce7] text-[#14532d] border border-[#86d49f]'
                    : 'bg-[#f1f5f9] text-[#476078] hover:bg-[#e2e8f0]'
                }`}
                aria-label={`Chuyển đến câu ${idx + 1}`}
              >
                {done ? '✓' : idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      <h3 className="text-base sm:text-lg font-bold text-[#16324f] leading-snug mb-4">
        {q.question}
      </h3>

      <div className="grid grid-cols-1 gap-2.5">
        {q.options.map((opt, idx) => {
          const isCorrectChoice = isDone && idx === q.correctIndex;
          const isWrongFlash = wrongFlashIdx === idx;
          const isPickedWrong = !isDone && selectedIdx === idx && idx !== q.correctIndex;
          const letter = String.fromCharCode(65 + idx);

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleChoose(idx)}
              disabled={isDone && idx !== q.correctIndex}
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-sm sm:text-[15px] font-medium transition-all duration-150 min-h-[48px] cursor-pointer ${
                isCorrectChoice
                  ? 'bg-[#edf9f1] border-[#15803d] text-[#14532d]'
                  : isPickedWrong
                  ? 'bg-[#fff5f2] border-[#c83e2b] text-[#7c2d12]'
                  : 'bg-[#f8fbfe] border-[#dce6ee] text-[#16324f] hover:border-[#d97706] hover:bg-[#fffaf0]'
              } ${isWrongFlash ? 'animate-shake-soft' : ''}`}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                  isCorrectChoice
                    ? 'bg-[#15803d] text-white'
                    : isPickedWrong
                    ? 'bg-[#c83e2b] text-white'
                    : 'bg-white border border-[#c7d7e6] text-[#16324f]'
                }`}
              >
                {letter}
              </span>
              <span className="flex-1 leading-snug">{opt}</span>
              {isCorrectChoice && <CheckCircle2 className="w-5 h-5 text-[#15803d] shrink-0" />}
              {isPickedWrong && <XCircle className="w-5 h-5 text-[#c83e2b] shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Immediate feedback */}
      {(feedback || isDone) && (
        <div
          className={`mt-4 p-3.5 rounded-xl border text-sm leading-relaxed flex items-start gap-2.5 animate-pop-in ${
            isDone || feedback?.ok
              ? 'bg-[#edf9f1] border-[#86d49f] text-[#14532d]'
              : 'bg-[#fff5f2] border-[#f4b6a8] text-[#7c2d12]'
          }`}
        >
          {isDone || feedback?.ok ? (
            <CheckCircle2 className="w-5 h-5 text-[#15803d] shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-[#c83e2b] shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <p className="font-semibold mb-0.5">
              {isDone || feedback?.ok ? 'Chính xác!' : 'Thử lại nhé!'}
            </p>
            <p>{isDone ? q.explanation : feedback?.text}</p>
          </div>
        </div>
      )}

      {isDone && (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {totalDone < questions.length ? 'Câu tiếp theo' : 'Xem kết quả'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
