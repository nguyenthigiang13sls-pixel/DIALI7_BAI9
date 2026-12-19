import React, { useState, useEffect } from 'react';
import { S5_QUESTIONS, S5_TARGETS } from '../../data/gameData';
import { CONGO_TRACE_POINTS, NILE_TRACE_POINTS } from '../../data/africaGeo';
import { SavedProgress } from '../../types/game';
import { AfricaMapSvg } from '../AfricaMapSvg';
import { MascotBanner } from '../MascotBanner';
import { QuizPanel } from '../QuizPanel';
import { CheckCircle2, Waves, RotateCcw } from 'lucide-react';

interface StationProps {
  progress: SavedProgress;
  onAwardTask: (taskId: string, maxPoints: number, wrongAttempts: number) => void;
  onWrongSound: () => void;
  onCompleteStation: () => void;
}

export const Station5Rivers: React.FC<StationProps> = ({
  progress,
  onAwardTask,
  onWrongSound,
  onCompleteStation,
}) => {
  const [stepTab, setStepTab] = useState<'locate' | 'trace' | 'quiz'>('locate');
  const [activeFindId, setActiveFindId] = useState<'nile' | 'congo' | 'victoria'>('nile');
  const [traceRiver, setTraceRiver] = useState<'nile' | 'congo'>('nile');
  const [nileStep, setNileStep] = useState(0);
  const [congoStep, setCongoStep] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState<Record<string, number>>({});
  const [mascotMsg, setMascotMsg] = useState(
    'Chạm vào đúng vị trí trên bản đồ để tìm Sông Nin, Sông Công-gô và Hồ Victoria nhé!'
  );
  const [mascotMood, setMascotMood] = useState<'neutral' | 'happy' | 'encourage' | 'hint'>('neutral');
  const [finishedBannerShown, setFinishedBannerShown] = useState(false);

  const foundMap: Record<string, boolean> = {};
  for (const t of S5_TARGETS) {
    if (progress.awardedTasks[`s5-find-${t.id}`] !== undefined) foundMap[t.id] = true;
  }
  const nileTraced = progress.awardedTasks['s5-trace-nile'] !== undefined;
  const congoTraced = progress.awardedTasks['s5-trace-congo'] !== undefined;
  const answeredQuiz: Record<string, boolean> = {};
  for (const q of S5_QUESTIONS) {
    if (progress.awardedTasks[`s5-q-${q.id}`] !== undefined) answeredQuiz[q.id] = true;
  }

  const foundCount = Object.keys(foundMap).length;
  const traceCount = (nileTraced ? 1 : 0) + (congoTraced ? 1 : 0);
  const quizDoneCount = Object.keys(answeredQuiz).length;
  const isAllDone = foundCount === 3 && traceCount === 2 && quizDoneCount === S5_QUESTIONS.length;

  useEffect(() => {
    if (isAllDone && !finishedBannerShown && !progress.completedStations.includes(5)) {
      setFinishedBannerShown(true);
      onCompleteStation();
    }
  }, [isAllDone, finishedBannerShown, progress.completedStations, onCompleteStation]);

  const activeTarget = S5_TARGETS.find((t) => t.id === activeFindId)!;

  const handlePinClick = (pinId: 'nile' | 'congo' | 'victoria') => {
    const clicked = S5_TARGETS.find((t) => t.id === pinId)!;
    if (foundMap[pinId]) {
      setMascotMood('hint');
      setMascotMsg(`${clicked.name}: ${clicked.fact}`);
      return;
    }

    if (pinId === activeFindId) {
      onAwardTask(`s5-find-${pinId}`, 10, wrongAttempts[pinId] || 0);
      setMascotMood('happy');
      setMascotMsg(`Tìm thấy ${clicked.name}! ${clicked.fact}`);
      const next = S5_TARGETS.find((t) => t.id !== pinId && !foundMap[t.id]);
      if (next) setActiveFindId(next.id);
    } else {
      setWrongAttempts((prev) => ({ ...prev, [activeFindId]: (prev[activeFindId] || 0) + 1 }));
      onWrongSound();
      setMascotMood('encourage');
      setMascotMsg(`Đây chưa phải ${activeTarget.name}. Gợi ý: ${activeTarget.hint}`);
    }
  };

  const handleTraceClick = (idx: number) => {
    const points = traceRiver === 'nile' ? NILE_TRACE_POINTS : CONGO_TRACE_POINTS;
    const currentStep = traceRiver === 'nile' ? nileStep : congoStep;
    const isTraced = traceRiver === 'nile' ? nileTraced : congoTraced;
    if (isTraced) return;

    if (idx === currentStep) {
      const nextStep = currentStep + 1;
      if (traceRiver === 'nile') {
        setNileStep(nextStep);
        if (nextStep === points.length) {
          onAwardTask('s5-trace-nile', 15, 0);
          setMascotMood('happy');
          setMascotMsg('Tuyệt vời! Bạn đã lần đúng dòng chảy sông Nin từ hồ Victoria chảy ngược lên bắc đổ ra Địa Trung Hải!');
        } else {
          setMascotMood('neutral');
          setMascotMsg(`Tốt lắm! Tiếp theo hãy chạm vào điểm số ${nextStep + 1}: ${points[nextStep].label}.`);
        }
      } else {
        setCongoStep(nextStep);
        if (nextStep === points.length) {
          onAwardTask('s5-trace-congo', 15, 0);
          setMascotMood('happy');
          setMascotMsg('Xuất sắc! Bạn đã lần đúng vòng cung sông Công-gô vượt qua Xích đạo rồi đổ ra Đại Tây Dương!');
        } else {
          setMascotMood('neutral');
          setMascotMsg(`Chính xác! Tiếp theo hãy chạm vào điểm số ${nextStep + 1}: ${points[nextStep].label}.`);
        }
      }
    } else {
      onWrongSound();
      setMascotMood('encourage');
      setMascotMsg(`Hãy đi theo thứ tự từ nguồn đến cửa biển nhé! Điểm tiếp theo cần chạm là số ${currentStep + 1}.`);
    }
  };

  const currentTracePoints = traceRiver === 'nile' ? NILE_TRACE_POINTS : CONGO_TRACE_POINTS;
  const currentTraceProgress =
    traceRiver === 'nile'
      ? nileTraced
        ? NILE_TRACE_POINTS.length
        : nileStep
      : congoTraced
      ? CONGO_TRACE_POINTS.length
      : congoStep;

  return (
    <div className="space-y-4">
      <MascotBanner message={mascotMsg} mood={mascotMood} compact />

      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#e5eef6] rounded-xl">
        <button
          type="button"
          onClick={() => setStepTab('locate')}
          className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            stepTab === 'locate' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
          }`}
        >
          1. Tìm sông, hồ ({foundCount}/3)
        </button>
        <button
          type="button"
          onClick={() => setStepTab('trace')}
          className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            stepTab === 'trace' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
          }`}
        >
          2. Lần theo dòng chảy ({traceCount}/2)
        </button>
        <button
          type="button"
          onClick={() => setStepTab('quiz')}
          className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            stepTab === 'quiz' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
          }`}
        >
          3. Câu hỏi ({quizDoneCount}/4)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#d6e2ec] p-3">
          <AfricaMapSvg mode="rivers" showLatitudes={true} showNeighbors={true}>
            {stepTab === 'locate' &&
              S5_TARGETS.map((pin) => {
                const found = !!foundMap[pin.id];
                return (
                  <g
                    key={pin.id}
                    transform={`translate(${pin.x}, ${pin.y})`}
                    onClick={() => handlePinClick(pin.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <circle
                      r={found ? 21 : 23}
                      fill={found ? '#15803d' : '#0284c7'}
                      stroke="#ffffff"
                      strokeWidth="3.5"
                    />
                    <text
                      y="6"
                      textAnchor="middle"
                      fontSize="16"
                      fontWeight="800"
                      fill="#ffffff"
                    >
                      {found ? '✓' : '?'}
                    </text>
                    <g transform="translate(0, 34)">
                      <rect
                        x="-50"
                        y="-10"
                        width="100"
                        height="20"
                        rx="10"
                        fill={found ? '#15803d' : '#16324f'}
                      />
                      <text y="4" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                        {found ? pin.name : 'Chạm chọn'}
                      </text>
                    </g>
                  </g>
                );
              })}

            {stepTab === 'trace' && (
              <g>
                {/* Connecting completed trace segments */}
                {currentTracePoints.slice(0, currentTraceProgress).map((pt, i) => {
                  if (i === 0) return null;
                  const prev = currentTracePoints[i - 1];
                  return (
                    <line
                      key={`seg-${i}`}
                      x1={prev.pos[0]}
                      y1={prev.pos[1]}
                      x2={pt.pos[0]}
                      y2={pt.pos[1]}
                      stroke="#f59e0b"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  );
                })}
                {currentTracePoints.map((pt, idx) => {
                  const visited = idx < currentTraceProgress;
                  const isNext = idx === currentTraceProgress;
                  return (
                    <g
                      key={pt.id}
                      transform={`translate(${pt.pos[0]}, ${pt.pos[1]})`}
                      onClick={() => handleTraceClick(idx)}
                      style={{ cursor: visited ? 'default' : 'pointer' }}
                    >
                      {isNext && <circle r="26" fill="#d97706" opacity="0.26" />}
                      <circle
                        r="18"
                        fill={visited ? '#15803d' : isNext ? '#d97706' : '#0284c7'}
                        stroke="#ffffff"
                        strokeWidth="3"
                      />
                      <text y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">
                        {visited ? '✓' : idx + 1}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {stepTab === 'quiz' &&
              S5_TARGETS.map((pin) => (
                <g key={pin.id} transform={`translate(${pin.x}, ${pin.y})`}>
                  <rect x="-46" y="-11" width="92" height="22" rx="11" fill="#0369a1" opacity="0.92" />
                  <text y="4" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                    {pin.name}
                  </text>
                </g>
              ))}
          </AfricaMapSvg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          {stepTab === 'locate' && (
            <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4 sm:p-5 space-y-3">
              <h3 className="font-display font-bold text-lg text-[#16324f] flex items-center gap-2">
                <Waves className="w-5 h-5 text-[#0284c7]" />
                Chọn đối tượng cần tìm trên bản đồ
              </h3>
              {S5_TARGETS.map((t) => {
                const found = !!foundMap[t.id];
                const active = activeFindId === t.id && !found;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setActiveFindId(t.id);
                      setMascotMood(found ? 'happy' : 'hint');
                      setMascotMsg(found ? t.fact : `Hãy tìm ${t.name}: ${t.hint}`);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                      found
                        ? 'bg-[#edf9f1] border-[#86d49f] text-[#14532d]'
                        : active
                        ? 'bg-[#e0f2fe] border-[#0284c7] text-[#0c4a6e]'
                        : 'bg-[#f8fbfe] border-[#dce6ee] text-[#16324f] hover:border-[#0284c7]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-bold text-sm">
                      <span>{t.name}</span>
                      {found && <CheckCircle2 className="w-4 h-4 text-[#15803d]" />}
                      {active && <span className="text-xs font-semibold text-[#0284c7]">Đang tìm</span>}
                    </div>
                    <p className="text-xs opacity-85 mt-1">{found ? t.fact : t.hint}</p>
                  </button>
                );
              })}

              {foundCount === 3 && (
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStepTab('trace')}
                    className="px-5 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm cursor-pointer"
                  >
                    Lần theo dòng chảy →
                  </button>
                </div>
              )}
            </div>
          )}

          {stepTab === 'trace' && (
            <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4 sm:p-5 space-y-4">
              <h3 className="font-display font-bold text-lg text-[#16324f]">
                Trò chơi lần theo dòng chảy
              </h3>
              <p className="text-sm text-[#476078]">
                Chạm lần lượt các điểm từ <strong>thượng nguồn đến cửa biển</strong> để vẽ hành trình của từng con sông!
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setTraceRiver('nile')}
                  className={`px-3 py-2.5 rounded-xl border-2 text-sm font-bold cursor-pointer transition-colors ${
                    traceRiver === 'nile'
                      ? 'bg-[#e0f2fe] border-[#0284c7] text-[#0c4a6e]'
                      : 'bg-[#f8fbfe] border-[#dce6ee] text-[#476078]'
                  }`}
                >
                  {nileTraced ? '✓ ' : ''}Sông Nin
                </button>
                <button
                  type="button"
                  onClick={() => setTraceRiver('congo')}
                  className={`px-3 py-2.5 rounded-xl border-2 text-sm font-bold cursor-pointer transition-colors ${
                    traceRiver === 'congo'
                      ? 'bg-[#e0f2fe] border-[#0284c7] text-[#0c4a6e]'
                      : 'bg-[#f8fbfe] border-[#dce6ee] text-[#476078]'
                  }`}
                >
                  {congoTraced ? '✓ ' : ''}Sông Công-gô
                </button>
              </div>

              <ol className="space-y-2 text-sm">
                {currentTracePoints.map((pt, idx) => {
                  const visited = idx < currentTraceProgress;
                  const isNext = idx === currentTraceProgress;
                  return (
                    <li
                      key={pt.id}
                      className={`flex items-center gap-2.5 p-2.5 rounded-xl border ${
                        visited
                          ? 'bg-[#edf9f1] border-[#86d49f] text-[#14532d]'
                          : isNext
                          ? 'bg-[#fff7ed] border-[#d97706] text-[#9a3412] font-bold'
                          : 'bg-[#f8fbfe] border-[#e2ebf3] text-[#476078]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          visited
                            ? 'bg-[#15803d] text-white'
                            : isNext
                            ? 'bg-[#d97706] text-white'
                            : 'bg-[#cbd5e1] text-[#334155]'
                        }`}
                      >
                        {visited ? '✓' : idx + 1}
                      </span>
                      <span>{pt.label}</span>
                    </li>
                  );
                })}
              </ol>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                {!(traceRiver === 'nile' ? nileTraced : congoTraced) && (
                  <button
                    type="button"
                    onClick={() => (traceRiver === 'nile' ? setNileStep(0) : setCongoStep(0))}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#476078] hover:text-[#16324f] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Vẽ lại
                  </button>
                )}
                {traceCount === 2 && (
                  <button
                    type="button"
                    onClick={() => setStepTab('quiz')}
                    className="ml-auto px-5 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm cursor-pointer"
                  >
                    Sang câu hỏi →
                  </button>
                )}
              </div>
            </div>
          )}

          {stepTab === 'quiz' && (
            <QuizPanel
              questions={S5_QUESTIONS}
              taskPoints={10}
              answeredIds={answeredQuiz}
              onAnswerCorrect={(qId, wrongs, maxPts, explanation) => {
                onAwardTask(`s5-q-${qId}`, maxPts, wrongs);
                setMascotMood('happy');
                setMascotMsg(explanation);
              }}
              onAnswerWrong={() => {
                onWrongSound();
                setMascotMood('encourage');
                setMascotMsg('Hãy nghĩ đến sự phân bố lượng mưa và địa hình cao nguyên Đông Phi nhé!');
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
