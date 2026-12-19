import React, { useState, useEffect } from 'react';
import { S2_QUESTIONS, S2_TERRAIN_ITEMS } from '../../data/gameData';
import { SavedProgress } from '../../types/game';
import { AfricaMapSvg } from '../AfricaMapSvg';
import { MascotBanner } from '../MascotBanner';
import { QuizPanel } from '../QuizPanel';
import { CheckCircle2, ZoomOut } from 'lucide-react';

interface StationProps {
  progress: SavedProgress;
  onAwardTask: (taskId: string, maxPoints: number, wrongAttempts: number) => void;
  onWrongSound: () => void;
  onCompleteStation: () => void;
}

export const Station2Terrain: React.FC<StationProps> = ({
  progress,
  onAwardTask,
  onWrongSound,
  onCompleteStation,
}) => {
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [zoomTarget, setZoomTarget] = useState<{ x: number; y: number; scale: number } | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState<Record<string, number>>({});
  const [stepTab, setStepTab] = useState<'map' | 'quiz'>('map');
  const [mascotMsg, setMascotMsg] = useState(
    'Hãy kéo thả 5 dạng địa hình nổi tiếng vào đúng vị trí trên bản đồ châu Phi. Khi chọn đúng, bản đồ sẽ phóng to khu vực đó!'
  );
  const [mascotMood, setMascotMood] = useState<'neutral' | 'happy' | 'encourage' | 'hint'>('neutral');
  const [finishedBannerShown, setFinishedBannerShown] = useState(false);

  const placedMap: Record<string, boolean> = {};
  for (const item of S2_TERRAIN_ITEMS) {
    if (progress.awardedTasks[`s2-drop-${item.id}`] !== undefined) {
      placedMap[item.id] = true;
    }
  }
  const answeredQuiz: Record<string, boolean> = {};
  for (const q of S2_QUESTIONS) {
    if (progress.awardedTasks[`s2-q-${q.id}`] !== undefined) {
      answeredQuiz[q.id] = true;
    }
  }

  const placedCount = Object.keys(placedMap).length;
  const quizDoneCount = Object.keys(answeredQuiz).length;
  const isAllDone = placedCount === S2_TERRAIN_ITEMS.length && quizDoneCount === S2_QUESTIONS.length;

  useEffect(() => {
    if (isAllDone && !finishedBannerShown && !progress.completedStations.includes(2)) {
      setFinishedBannerShown(true);
      onCompleteStation();
    }
  }, [isAllDone, finishedBannerShown, progress.completedStations, onCompleteStation]);

  const tryPlace = (chipId: string, zoneId: string) => {
    const zone = S2_TERRAIN_ITEMS.find((t) => t.id === zoneId);
    if (!zone) return;
    if (placedMap[zoneId]) {
      setZoomTarget({ x: zone.x, y: zone.y, scale: zone.zoomScale });
      setMascotMood('hint');
      setMascotMsg(zone.fact);
      return;
    }

    if (chipId === zoneId) {
      const wrongs = wrongAttempts[zoneId] || 0;
      onAwardTask(`s2-drop-${zoneId}`, 10, wrongs);
      setSelectedChip(null);
      setZoomTarget({ x: zone.x, y: zone.y, scale: zone.zoomScale });
      setMascotMood('happy');
      setMascotMsg(`Chính xác! ${zone.fact}`);
    } else {
      setWrongAttempts((prev) => ({ ...prev, [zoneId]: (prev[zoneId] || 0) + 1 }));
      onWrongSound();
      setMascotMood('encourage');
      setMascotMsg('Vị trí đó chưa khớp rồi! Mẹo nhỏ: Dãy At-lát ở tây bắc, Xa-ha-ra ở Bắc Phi, Công-gô ở Xích đạo, Đông Phi ở phía đông.');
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
            1. Định vị địa hình ({placedCount}/5)
          </button>
          <button
            type="button"
            onClick={() => setStepTab('quiz')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stepTab === 'quiz' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
            }`}
          >
            2. Câu hỏi địa hình ({quizDoneCount}/5)
          </button>
        </div>

        {zoomTarget && (
          <button
            type="button"
            onClick={() => setZoomTarget(null)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#cfe0ee] text-sm font-semibold text-[#16324f] hover:bg-[#f8fbfe] cursor-pointer whitespace-nowrap shrink-0"
          >
            <ZoomOut className="w-4 h-4" />
            Thu nhỏ toàn bản đồ
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#d6e2ec] p-3">
          <AfricaMapSvg mode="terrain" showLatitudes={true} showNeighbors={true} zoomTarget={zoomTarget}>
            {S2_TERRAIN_ITEMS.map((zone) => {
              const placed = !!placedMap[zone.id];
              const isTargetReady = !!selectedChip && !placed;
              const width = 138;
              const height = 34;

              return (
                <g
                  key={zone.id}
                  transform={`translate(${zone.x}, ${zone.y})`}
                  onClick={() => {
                    if (placed) {
                      setZoomTarget(
                        zoomTarget && zoomTarget.x === zone.x
                          ? null
                          : { x: zone.x, y: zone.y, scale: zone.zoomScale }
                      );
                      setMascotMood('hint');
                      setMascotMsg(zone.fact);
                    } else if (selectedChip) {
                      tryPlace(selectedChip, zone.id);
                    } else {
                      setZoomTarget({ x: zone.x, y: zone.y, scale: zone.zoomScale });
                      setMascotMood('hint');
                      setMascotMsg('Hãy chọn một thẻ tên địa hình bên phải rồi chạm lại vào vùng này để đặt tên nhé!');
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
                  style={{ cursor: 'pointer' }}
                >
                  <circle
                    r={placed ? 12 : 16}
                    cy={-22}
                    fill={placed ? '#15803d' : isTargetReady ? '#d97706' : '#7c4d1f'}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  <text
                    y={-17}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    {placed ? '✓' : '?'}
                  </text>
                  <rect
                    x={-width / 2}
                    y={-4}
                    width={width}
                    height={height}
                    rx="10"
                    fill={placed ? '#15803d' : isTargetReady ? '#fff7ed' : '#ffffff'}
                    stroke={placed ? '#ffffff' : isTargetReady ? '#d97706' : '#7c4d1f'}
                    strokeWidth="2"
                  />
                  <text
                    y={17}
                    textAnchor="middle"
                    fontSize="12.5"
                    fontWeight="700"
                    fill={placed ? '#ffffff' : isTargetReady ? '#9a3412' : '#593212'}
                  >
                    {placed ? zone.label : 'Chọn / thả tại đây'}
                  </text>
                </g>
              );
            })}
          </AfricaMapSvg>

          {/* Compact terrain legend */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-2 pt-3 text-xs text-[#476078]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#8d5524] inline-block" /> Núi cao (At-lát, Ki-li-man-gia-rô)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#c98e4e] inline-block" /> Sơn nguyên
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#7ac16b] inline-block" /> Bồn địa
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#f6cf7c] inline-block" /> Hoang mạc cát
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          {stepTab === 'map' ? (
            <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4 sm:p-5">
              <h3 className="font-display font-bold text-lg text-[#16324f] mb-1">
                Thẻ tên dạng địa hình
              </h3>
              <p className="text-xs sm:text-sm text-[#476078] mb-4">
                Kéo thẻ hoặc chạm chọn thẻ rồi chạm vào vị trí tương ứng. Bạn có thể bấm vào địa hình đã đặt để phóng to xem lại.
              </p>

              <div className="grid grid-cols-1 gap-2.5">
                {S2_TERRAIN_ITEMS.map((item) => {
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
                      onClick={() => {
                        if (placed) {
                          setZoomTarget({ x: item.x, y: item.y, scale: item.zoomScale });
                          setMascotMood('hint');
                          setMascotMsg(item.fact);
                        } else {
                          setSelectedChip(active ? null : item.id);
                        }
                      }}
                      className={`drag-card px-4 py-3 rounded-xl border-2 text-sm font-bold flex items-center justify-between transition-all min-h-[48px] cursor-pointer ${
                        placed
                          ? 'bg-[#edf9f1] border-[#86d49f] text-[#14532d]'
                          : active
                          ? 'bg-[#fff7ed] border-[#d97706] text-[#9a3412] shadow-xs'
                          : 'bg-[#f8fbfe] border-[#cbdce9] text-[#16324f] hover:border-[#b45309]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {placed && <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />}
                        {item.label}
                      </span>
                      <span className="text-xs font-medium opacity-75">
                        {placed ? 'Xem phóng to' : active ? 'Đang chọn' : 'Chạm / kéo'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {placedCount === S2_TERRAIN_ITEMS.length && (
                <div className="mt-4 pt-4 border-t border-[#e8eff5] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-bold text-[#15803d]">
                    Đã giải mã xong bản đồ địa hình!
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomTarget(null);
                      setStepTab('quiz');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm cursor-pointer"
                  >
                    Sang câu hỏi →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <QuizPanel
              questions={S2_QUESTIONS}
              taskPoints={10}
              answeredIds={answeredQuiz}
              onAnswerCorrect={(qId, wrongs, maxPts, explanation) => {
                onAwardTask(`s2-q-${qId}`, maxPts, wrongs);
                setMascotMood('happy');
                setMascotMsg(explanation);
              }}
              onAnswerWrong={() => {
                onWrongSound();
                setMascotMood('encourage');
                setMascotMsg('Hãy nhớ đặc điểm khối cao nguyên cao ở đông nam, thấp dần về tây bắc của châu Phi nhé!');
              }}
              onAllComplete={() => {
                if (placedCount < S2_TERRAIN_ITEMS.length) {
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
