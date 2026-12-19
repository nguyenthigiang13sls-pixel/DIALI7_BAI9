import React, { useState, useEffect } from 'react';
import { S1_NEIGHBORS, S1_QUESTIONS } from '../../data/gameData';
import { SavedProgress } from '../../types/game';
import { AfricaMapSvg } from '../AfricaMapSvg';
import { MascotBanner } from '../MascotBanner';
import { QuizPanel } from '../QuizPanel';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';

interface StationProps {
  progress: SavedProgress;
  onAwardTask: (taskId: string, maxPoints: number, wrongAttempts: number) => void;
  onWrongSound: () => void;
  onCompleteStation: () => void;
}

export const Station1Location: React.FC<StationProps> = ({
  progress,
  onAwardTask,
  onWrongSound,
  onCompleteStation,
}) => {
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [showLatitudes, setShowLatitudes] = useState(true);
  const [wrongAttempts, setWrongAttempts] = useState<Record<string, number>>({});
  const [mascotMsg, setMascotMsg] = useState(
    'Hãy kéo thẻ tên (hoặc chạm chọn thẻ rồi chạm vào ô chấm trên bản đồ) để định vị 6 khu vực tiếp giáp với châu Phi nhé!'
  );
  const [mascotMood, setMascotMood] = useState<'neutral' | 'happy' | 'encourage' | 'hint'>('neutral');
  const [stepTab, setStepTab] = useState<'map' | 'quiz'>('map');
  const [finishedBannerShown, setFinishedBannerShown] = useState(false);

  const placedMap: Record<string, boolean> = {};
  for (const n of S1_NEIGHBORS) {
    if (progress.awardedTasks[`s1-drop-${n.id}`] !== undefined) {
      placedMap[n.id] = true;
    }
  }
  const answeredQuiz: Record<string, boolean> = {};
  for (const q of S1_QUESTIONS) {
    if (progress.awardedTasks[`s1-q-${q.id}`] !== undefined) {
      answeredQuiz[q.id] = true;
    }
  }

  const placedCount = Object.keys(placedMap).length;
  const quizDoneCount = Object.keys(answeredQuiz).length;
  const isAllDone = placedCount === S1_NEIGHBORS.length && quizDoneCount === S1_QUESTIONS.length;

  useEffect(() => {
    if (isAllDone && !finishedBannerShown && !progress.completedStations.includes(1)) {
      setFinishedBannerShown(true);
      onCompleteStation();
    }
  }, [isAllDone, finishedBannerShown, progress.completedStations, onCompleteStation]);

  const tryPlace = (chipId: string, zoneId: string) => {
    if (placedMap[zoneId]) return;
    const zone = S1_NEIGHBORS.find((n) => n.id === zoneId);
    if (!zone) return;

    if (chipId === zoneId) {
      const wrongs = wrongAttempts[zoneId] || 0;
      onAwardTask(`s1-drop-${zoneId}`, 10, wrongs);
      setSelectedChip(null);
      setMascotMood('happy');
      setMascotMsg(`Tuyệt vời! ${zone.fact}`);
    } else {
      setWrongAttempts((prev) => ({ ...prev, [zoneId]: (prev[zoneId] || 0) + 1 }));
      onWrongSound();
      setMascotMood('encourage');
      setMascotMsg(`Chưa đúng vị trí rồi! Gợi ý: ${zone.kind === 'continent' ? 'Hãy tìm phần đất liền lân cận.' : zone.kind === 'sea' ? 'Đây là biển nằm sát phía bắc hoặc đông bắc.' : 'Đây là đại dương rộng lớn ở bờ tây hoặc bờ đông nam.'}`);
    }
  };

  return (
    <div className="space-y-4">
      <MascotBanner message={mascotMsg} mood={mascotMood} compact />

      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-[#e5eef6] rounded-xl">
          <button
            type="button"
            onClick={() => setStepTab('map')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stepTab === 'map' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
            }`}
          >
            1. Kéo thả tiếp giáp ({placedCount}/6)
          </button>
          <button
            type="button"
            onClick={() => setStepTab('quiz')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stepTab === 'quiz' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
            }`}
          >
            2. Câu hỏi vị trí ({quizDoneCount}/4)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowLatitudes((v) => !v)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#cfe0ee] text-sm font-semibold text-[#16324f] hover:bg-[#f8fbfe] cursor-pointer whitespace-nowrap shrink-0"
        >
          {showLatitudes ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {showLatitudes ? 'Ẩn đường Xích đạo & Chí tuyến' : 'Hiện đường Xích đạo & Chí tuyến'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Map stage */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#d6e2ec] p-3">
          <AfricaMapSvg mode="location" showLatitudes={showLatitudes} showNeighbors={true}>
            {S1_NEIGHBORS.map((zone) => {
              const placed = !!placedMap[zone.id];
              const isTargetReady = !!selectedChip && !placed;
              const width = 128;
              const height = 38;
              return (
                <g
                  key={zone.id}
                  transform={`translate(${zone.x}, ${zone.y})`}
                  onClick={() => {
                    if (selectedChip) {
                      tryPlace(selectedChip, zone.id);
                    } else if (!placed) {
                      setMascotMood('hint');
                      setMascotMsg('Trước tiên hãy chạm chọn một thẻ tên bên phải (hoặc kéo thả trực tiếp vào ô này).');
                    }
                  }}
                  onDragOver={(e) => {
                    if (!placed) e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const draggedId = e.dataTransfer.getData('text/plain');
                    if (draggedId) tryPlace(draggedId, zone.id);
                  }}
                  style={{ cursor: placed ? 'default' : 'pointer' }}
                >
                  <rect
                    x={-width / 2}
                    y={-height / 2}
                    width={width}
                    height={height}
                    rx="11"
                    fill={placed ? '#15803d' : isTargetReady ? '#fff7ed' : '#ffffff'}
                    stroke={placed ? '#ffffff' : isTargetReady ? '#d97706' : '#0284c7'}
                    strokeWidth={placed ? 2.5 : isTargetReady ? 3 : 2.2}
                    strokeDasharray={placed ? 'none' : '6 4'}
                  />
                  <text
                    y="5"
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="700"
                    fill={placed ? '#ffffff' : isTargetReady ? '#b45309' : '#0369a1'}
                  >
                    {placed ? `✓ ${zone.label}` : 'Thả tên vào đây'}
                  </text>
                </g>
              );
            })}
          </AfricaMapSvg>
        </div>

        {/* Right Interactive Deck */}
        <div className="lg:col-span-5 space-y-4">
          {stepTab === 'map' ? (
            <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4 sm:p-5">
              <h3 className="font-display font-bold text-lg text-[#16324f] mb-1">
                Thẻ tên biển, đại dương & châu lục
              </h3>
              <p className="text-xs sm:text-sm text-[#476078] mb-4">
                Kéo thẻ thả vào bản đồ hoặc chạm chọn thẻ rồi chạm vào ô đích.
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                {S1_NEIGHBORS.map((item) => {
                  const placed = !!placedMap[item.id];
                  const active = selectedChip === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      draggable={!placed}
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', item.id);
                        setSelectedChip(item.id);
                      }}
                      onClick={() => !placed && setSelectedChip(active ? null : item.id)}
                      disabled={placed}
                      className={`drag-card px-3.5 py-3 rounded-xl border-2 text-sm font-bold flex items-center justify-center gap-1.5 transition-all min-h-[48px] ${
                        placed
                          ? 'bg-[#edf9f1] border-[#86d49f] text-[#14532d] opacity-80 cursor-default'
                          : active
                          ? 'bg-[#fff7ed] border-[#d97706] text-[#9a3412] scale-[1.03] shadow-xs cursor-pointer'
                          : 'bg-[#f8fbfe] border-[#cbdce9] text-[#16324f] hover:border-[#0284c7] cursor-grab active:cursor-grabbing'
                      }`}
                    >
                      {placed && <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />}
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {placedCount === S1_NEIGHBORS.length && (
                <div className="mt-4 pt-4 border-t border-[#e8eff5] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-bold text-[#15803d]">
                    Đã gắn đúng cả 6 khu vực!
                  </span>
                  <button
                    type="button"
                    onClick={() => setStepTab('quiz')}
                    className="px-5 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm cursor-pointer"
                  >
                    Sang phần câu hỏi →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <QuizPanel
              questions={S1_QUESTIONS}
              taskPoints={10}
              answeredIds={answeredQuiz}
              onAnswerCorrect={(qId, wrongs, maxPts, explanation) => {
                onAwardTask(`s1-q-${qId}`, maxPts, wrongs);
                setMascotMood('happy');
                setMascotMsg(explanation);
              }}
              onAnswerWrong={() => {
                onWrongSound();
                setMascotMood('encourage');
                setMascotMsg('Hãy quan sát kĩ đường Xích đạo và hai chí tuyến trên bản đồ để chọn đáp án đúng nhé!');
              }}
              onAllComplete={() => {
                if (placedCount < S1_NEIGHBORS.length) {
                  setStepTab('map');
                  setMascotMood('hint');
                  setMascotMsg('Bạn đã hoàn thành phần câu hỏi! Hãy quay lại gắn nốt các thẻ tên tiếp giáp trên bản đồ nhé.');
                }
              }}
            />
          )}

          {/* Quick reference tip card */}
          <div className="bg-[#f8fbfe] rounded-2xl border border-[#dce6ee] p-4 text-xs sm:text-sm text-[#334e68] leading-relaxed">
            <strong className="text-[#16324f]">Ghi nhớ nhanh:</strong> Châu Phi rộng khoảng <strong>30,3 triệu km²</strong> (lớn thứ 3 thế giới), có dạng hình khối rõ rệt, nằm giữa hai chí tuyến và gần như cân đối qua đường Xích đạo.
          </div>
        </div>
      </div>
    </div>
  );
};
