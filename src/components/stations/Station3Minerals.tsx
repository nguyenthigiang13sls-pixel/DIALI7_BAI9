import React, { useState, useEffect } from 'react';
import { S3_MINERALS, S3_QUESTIONS } from '../../data/gameData';
import { SavedProgress } from '../../types/game';
import { AfricaMapSvg } from '../AfricaMapSvg';
import { MineralSymbol } from '../StationIcons';
import { MascotBanner } from '../MascotBanner';
import { QuizPanel } from '../QuizPanel';
import { CheckCircle2, MapPin } from 'lucide-react';

interface StationProps {
  progress: SavedProgress;
  onAwardTask: (taskId: string, maxPoints: number, wrongAttempts: number) => void;
  onWrongSound: () => void;
  onCompleteStation: () => void;
}

export const Station3Minerals: React.FC<StationProps> = ({
  progress,
  onAwardTask,
  onWrongSound,
  onCompleteStation,
}) => {
  const [activeMineralId, setActiveMineralId] = useState<string>(S3_MINERALS[0].id);
  const [wrongAttempts, setWrongAttempts] = useState<Record<string, number>>({});
  const [stepTab, setStepTab] = useState<'map' | 'quiz'>('map');
  const [mascotMsg, setMascotMsg] = useState(
    'Chạm vào từng kí hiệu kho báu trên bản đồ, sau đó chọn đúng tên khoáng sản tương ứng! (Vị trí minh họa theo vùng phân bố chính trong SGK Địa lí 7).'
  );
  const [mascotMood, setMascotMood] = useState<'neutral' | 'happy' | 'encourage' | 'hint'>('neutral');
  const [finishedBannerShown, setFinishedBannerShown] = useState(false);

  const solvedMap: Record<string, boolean> = {};
  for (const m of S3_MINERALS) {
    if (progress.awardedTasks[`s3-min-${m.id}`] !== undefined) {
      solvedMap[m.id] = true;
    }
  }
  const answeredQuiz: Record<string, boolean> = {};
  for (const q of S3_QUESTIONS) {
    if (progress.awardedTasks[`s3-q-${q.id}`] !== undefined) {
      answeredQuiz[q.id] = true;
    }
  }

  const solvedCount = Object.keys(solvedMap).length;
  const quizDoneCount = Object.keys(answeredQuiz).length;
  const isAllDone = solvedCount === S3_MINERALS.length && quizDoneCount === S3_QUESTIONS.length;

  useEffect(() => {
    if (isAllDone && !finishedBannerShown && !progress.completedStations.includes(3)) {
      setFinishedBannerShown(true);
      onCompleteStation();
    }
  }, [isAllDone, finishedBannerShown, progress.completedStations, onCompleteStation]);

  const currentMineral = S3_MINERALS.find((m) => m.id === activeMineralId) || S3_MINERALS[0];

  const handleGuessName = (guessId: string) => {
    if (solvedMap[currentMineral.id]) return;
    if (guessId === currentMineral.id) {
      const wrongs = wrongAttempts[currentMineral.id] || 0;
      onAwardTask(`s3-min-${currentMineral.id}`, 12, wrongs);
      setMascotMood('happy');
      setMascotMsg(`Tìm thấy ${currentMineral.name}! ${currentMineral.fact}`);

      // Move focus to next unsolved mineral
      const next = S3_MINERALS.find((m) => m.id !== currentMineral.id && !solvedMap[m.id]);
      if (next) {
        window.setTimeout(() => setActiveMineralId(next.id), 900);
      }
    } else {
      setWrongAttempts((prev) => ({
        ...prev,
        [currentMineral.id]: (prev[currentMineral.id] || 0) + 1,
      }));
      onWrongSound();
      setMascotMood('encourage');
      setMascotMsg(`Chưa đúng! Gợi ý vùng phân bố: ${currentMineral.regionNote}. Hãy quan sát kĩ kí hiệu bên trên nhé.`);
    }
  };

  return (
    <div className="space-y-4">
      <MascotBanner message={mascotMsg} mood={mascotMood} compact />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-[#e5eef6] rounded-xl">
          <button
            type="button"
            onClick={() => setStepTab('map')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stepTab === 'map' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
            }`}
          >
            1. Săn kho báu khoáng sản ({solvedCount}/5)
          </button>
          <button
            type="button"
            onClick={() => setStepTab('quiz')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stepTab === 'quiz' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
            }`}
          >
            2. Câu hỏi tài nguyên ({quizDoneCount}/4)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Mineral Map */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#d6e2ec] p-3">
          <AfricaMapSvg mode="minerals" showLatitudes={true} showNeighbors={true}>
            {S3_MINERALS.map((m) => {
              const solved = !!solvedMap[m.id];
              const isSelected = activeMineralId === m.id;
              return (
                <g
                  key={m.id}
                  transform={`translate(${m.x}, ${m.y})`}
                  onClick={() => {
                    setActiveMineralId(m.id);
                    setStepTab('map');
                    if (solved) {
                      setMascotMood('hint');
                      setMascotMsg(`${m.name}: ${m.fact}`);
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  {isSelected && (
                    <circle r="33" fill="#eab308" opacity="0.28" />
                  )}
                  <circle
                    r="24"
                    fill={solved ? '#edf9f1' : '#ffffff'}
                    stroke={solved ? '#15803d' : isSelected ? '#d97706' : '#64748b'}
                    strokeWidth={isSelected ? 4 : 2.5}
                  />
                  <foreignObject x="-15" y="-15" width="30" height="30">
                    <div className="w-full h-full flex items-center justify-center">
                      <MineralSymbol type={m.id} size={28} />
                    </div>
                  </foreignObject>
                  <g transform="translate(0, 34)">
                    <rect
                      x="-48"
                      y="-10"
                      width="96"
                      height="20"
                      rx="10"
                      fill={solved ? '#15803d' : isSelected ? '#d97706' : '#16324f'}
                    />
                    <text
                      y="4"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      {solved ? `✓ ${m.name}` : 'Kho báu ?'}
                    </text>
                  </g>
                </g>
              );
            })}
          </AfricaMapSvg>

          <p className="text-xs text-[#476078] px-2 pt-2.5">
            Chú ý: Các biểu tượng chỉ thể hiện khái quát những vùng phân bố khoáng sản tiêu biểu theo SGK Địa lí 7 (châu Phi còn nhiều mỏ rải rác ở các quốc gia khác).
          </p>
        </div>

        {/* Right Side Panel */}
        <div className="lg:col-span-5 space-y-4">
          {stepTab === 'map' ? (
            <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4 sm:p-5">
              <div className="flex items-center gap-3.5 pb-4 mb-4 border-b border-[#e8eff5]">
                <div className="w-16 h-16 rounded-2xl bg-[#fffbeb] border-2 border-[#f5c85b] flex items-center justify-center shrink-0">
                  <MineralSymbol type={currentMineral.id} size={42} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#b45309] inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Vùng phân bố tiêu biểu
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#16324f] leading-snug">
                    {solvedMap[currentMineral.id] ? currentMineral.name : 'Đây là khoáng sản nào?'}
                  </h3>
                  <p className="text-xs text-[#476078] mt-0.5">{currentMineral.regionNote}</p>
                </div>
              </div>

              {solvedMap[currentMineral.id] ? (
                <div className="bg-[#edf9f1] border border-[#86d49f] rounded-2xl p-4 text-sm text-[#14532d] space-y-2">
                  <p className="font-bold inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Đã khám phá thành công!
                  </p>
                  <p>{currentMineral.fact}</p>
                  <p>
                    <strong>Công dụng:</strong> {currentMineral.uses}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2">
                  {S3_MINERALS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleGuessName(opt.id)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#dce6ee] bg-[#f8fbfe] hover:border-[#d97706] hover:bg-[#fffaf0] text-left font-bold text-sm text-[#16324f] flex items-center gap-3 transition-colors min-h-[48px] cursor-pointer"
                    >
                      <MineralSymbol type={opt.id} size={24} />
                      <span>{opt.name}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Quick selector pills for all 5 mineral pins */}
              <div className="mt-4 pt-4 border-t border-[#e8eff5] flex flex-wrap gap-2">
                {S3_MINERALS.map((m, idx) => {
                  const solved = !!solvedMap[m.id];
                  const active = m.id === activeMineralId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMineralId(m.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#16324f] text-white border-[#16324f]'
                          : solved
                          ? 'bg-[#dcfce7] text-[#14532d] border-[#86d49f]'
                          : 'bg-[#f1f5f9] text-[#476078] border-[#cbd5e1]'
                      }`}
                    >
                      {solved ? `✓ ${m.name}` : `Mỏ ${idx + 1}`}
                    </button>
                  );
                })}
              </div>

              {solvedCount === S3_MINERALS.length && (
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStepTab('quiz')}
                    className="px-5 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm cursor-pointer"
                  >
                    Sang câu hỏi tài nguyên →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <QuizPanel
              questions={S3_QUESTIONS}
              taskPoints={10}
              answeredIds={answeredQuiz}
              onAnswerCorrect={(qId, wrongs, maxPts, explanation) => {
                onAwardTask(`s3-q-${qId}`, maxPts, wrongs);
                setMascotMood('happy');
                setMascotMsg(explanation);
              }}
              onAnswerWrong={() => {
                onWrongSound();
                setMascotMood('encourage');
                setMascotMsg('Hãy suy nghĩ về sự phong phú khoáng sản và việc khai thác bền vững ở châu Phi nhé!');
              }}
              onAllComplete={() => {
                if (solvedCount < S3_MINERALS.length) {
                  setStepTab('map');
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
