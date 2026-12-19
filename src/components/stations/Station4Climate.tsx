import React, { useState, useEffect } from 'react';
import { S4_CLIMATE_TYPES, S4_QUESTIONS } from '../../data/gameData';
import { CLIMATE_ZONES } from '../../data/africaGeo';
import { SavedProgress } from '../../types/game';
import { AfricaMapSvg } from '../AfricaMapSvg';
import { MascotBanner } from '../MascotBanner';
import { QuizPanel } from '../QuizPanel';
import { CheckCircle2, Thermometer, CloudRain } from 'lucide-react';

interface StationProps {
  progress: SavedProgress;
  onAwardTask: (taskId: string, maxPoints: number, wrongAttempts: number) => void;
  onWrongSound: () => void;
  onCompleteStation: () => void;
}

export const Station4Climate: React.FC<StationProps> = ({
  progress,
  onAwardTask,
  onWrongSound,
  onCompleteStation,
}) => {
  const [stepTab, setStepTab] = useState<'match' | 'map' | 'quiz'>('match');
  const [selectedDescId, setSelectedDescId] = useState<string | null>(null);
  const [activeZoneId, setActiveZoneId] = useState<string | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState<Record<string, number>>({});
  const [mascotMsg, setMascotMsg] = useState(
    'Chạm chọn một thẻ mô tả khí hậu (nhiệt độ, lượng mưa), sau đó ghép vào đúng kiểu khí hậu và bức ảnh môi trường tự nhiên tương ứng!'
  );
  const [mascotMood, setMascotMood] = useState<'neutral' | 'happy' | 'encourage' | 'hint'>('neutral');
  const [finishedBannerShown, setFinishedBannerShown] = useState(false);

  // Shuffled display order for descriptions so it's a real puzzle
  const shuffledOrder = ['tropical', 'subtropical', 'equatorial', 'subequatorial'];
  const descCards = shuffledOrder.map((id) => S4_CLIMATE_TYPES.find((c) => c.id === id)!);

  const matchedMap: Record<string, boolean> = {};
  const exploredMap: Record<string, boolean> = {};
  for (const c of S4_CLIMATE_TYPES) {
    if (progress.awardedTasks[`s4-match-${c.id}`] !== undefined) matchedMap[c.id] = true;
    if (progress.awardedTasks[`s4-map-${c.id}`] !== undefined) exploredMap[c.id] = true;
  }
  const answeredQuiz: Record<string, boolean> = {};
  for (const q of S4_QUESTIONS) {
    if (progress.awardedTasks[`s4-q-${q.id}`] !== undefined) answeredQuiz[q.id] = true;
  }

  const matchedCount = Object.keys(matchedMap).length;
  const exploredCount = Object.keys(exploredMap).length;
  const quizDoneCount = Object.keys(answeredQuiz).length;
  const isAllDone =
    matchedCount === S4_CLIMATE_TYPES.length &&
    exploredCount === S4_CLIMATE_TYPES.length &&
    quizDoneCount === S4_QUESTIONS.length;

  useEffect(() => {
    if (isAllDone && !finishedBannerShown && !progress.completedStations.includes(4)) {
      setFinishedBannerShown(true);
      onCompleteStation();
    }
  }, [isAllDone, finishedBannerShown, progress.completedStations, onCompleteStation]);

  const tryMatch = (descId: string, climateId: string) => {
    if (matchedMap[climateId]) return;
    const climate = S4_CLIMATE_TYPES.find((c) => c.id === climateId);
    if (!climate) return;

    if (descId === climateId) {
      const wrongs = wrongAttempts[climateId] || 0;
      onAwardTask(`s4-match-${climateId}`, 10, wrongs);
      setSelectedDescId(null);
      setMascotMood('happy');
      setMascotMsg(`Chuẩn xác! ${climate.name}: ${climate.description}`);
    } else {
      setWrongAttempts((prev) => ({ ...prev, [climateId]: (prev[climateId] || 0) + 1 }));
      onWrongSound();
      setMascotMood('encourage');
      setMascotMsg('Mô tả này chưa khớp với ảnh môi trường trên! Hãy xem kĩ nhiệt độ và lượng mưa nhé.');
    }
  };

  const handleExploreZone = (zoneId: string) => {
    setActiveZoneId(zoneId);
    const info = S4_CLIMATE_TYPES.find((c) => c.id === zoneId);
    if (info) {
      if (!exploredMap[zoneId]) {
        onAwardTask(`s4-map-${zoneId}`, 5, 0);
      }
      setMascotMood('happy');
      setMascotMsg(`${info.name} — ${info.distribution} ${info.description}`);
    }
  };

  return (
    <div className="space-y-4">
      <MascotBanner message={mascotMsg} mood={mascotMood} compact />

      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#e5eef6] rounded-xl">
        <button
          type="button"
          onClick={() => setStepTab('match')}
          className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            stepTab === 'match' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
          }`}
        >
          1. Ghép khí hậu ({matchedCount}/4)
        </button>
        <button
          type="button"
          onClick={() => setStepTab('map')}
          className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            stepTab === 'map' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
          }`}
        >
          2. Khám phá bản đồ ({exploredCount}/4)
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

      {stepTab === 'match' && (
        <div className="space-y-5">
          {/* Draggable / Clickable description cards */}
          <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4">
            <h3 className="font-display font-bold text-base sm:text-lg text-[#16324f] mb-1">
              Chọn thẻ thông tin khí hậu (kéo thả hoặc chạm chọn)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
              {descCards.map((card) => {
                const used = !!matchedMap[card.id];
                const active = selectedDescId === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    draggable={!used}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', card.id);
                      setSelectedDescId(card.id);
                    }}
                    onClick={() => !used && setSelectedDescId(active ? null : card.id)}
                    disabled={used}
                    className={`drag-card text-left p-3.5 rounded-xl border-2 transition-all flex flex-col gap-1.5 ${
                      used
                        ? 'bg-[#edf9f1] border-[#86d49f] text-[#14532d] opacity-70 cursor-default'
                        : active
                        ? 'bg-[#fff7ed] border-[#d97706] text-[#7c2d12] scale-[1.02] cursor-pointer'
                        : 'bg-[#f8fbfe] border-[#cbdce9] text-[#16324f] hover:border-[#d97706] cursor-grab active:cursor-grabbing'
                    }`}
                  >
                    <p className="text-xs font-bold inline-flex items-center gap-1.5">
                      <Thermometer className="w-3.5 h-3.5 text-[#dc2626] shrink-0" />
                      {card.temp}
                    </p>
                    <p className="text-xs font-bold inline-flex items-center gap-1.5">
                      <CloudRain className="w-3.5 h-3.5 text-[#0284c7] shrink-0" />
                      {card.rain}
                    </p>
                    <p className="text-xs leading-snug opacity-90 mt-0.5">
                      {used ? `✓ Đã ghép với ${card.name}` : card.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Biome image slots */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {S4_CLIMATE_TYPES.map((climate) => {
              const matched = !!matchedMap[climate.id];
              const ready = !!selectedDescId && !matched;
              return (
                <div
                  key={climate.id}
                  onClick={() => {
                    if (selectedDescId && !matched) {
                      tryMatch(selectedDescId, climate.id);
                    }
                  }}
                  onDragOver={(e) => {
                    if (!matched) e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const dragged = e.dataTransfer.getData('text/plain');
                    if (dragged) tryMatch(dragged, climate.id);
                  }}
                  className={`rounded-2xl overflow-hidden border-2 bg-white transition-all flex flex-col ${
                    matched
                      ? 'border-[#15803d]'
                      : ready
                      ? 'border-[#d97706] bg-[#fffaf0] cursor-pointer'
                      : 'border-[#d6e2ec]'
                  }`}
                >
                  <div className="aspect-[4/3] relative overflow-hidden bg-[#e5eef6]">
                    <img
                      src={climate.image}
                      alt={climate.environmentName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    {matched && (
                      <div className="absolute top-2 right-2 bg-[#15803d] text-white rounded-full p-1">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <h4 className="font-display font-bold text-base text-[#16324f] leading-tight">
                        {climate.name}
                      </h4>
                      <p className="text-xs text-[#476078] mt-0.5">{climate.environmentName}</p>
                    </div>
                    <div
                      className={`text-xs font-bold py-2 px-3 rounded-xl text-center border ${
                        matched
                          ? 'bg-[#edf9f1] border-[#86d49f] text-[#14532d]'
                          : ready
                          ? 'bg-[#fff7ed] border-[#d97706] border-dashed text-[#b45309]'
                          : 'bg-[#f8fbfe] border-[#cbdce9] border-dashed text-[#476078]'
                      }`}
                    >
                      {matched ? '✓ Đã ghép đúng!' : ready ? 'Chạm / thả thẻ vào đây' : 'Chưa ghép mô tả'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {matchedCount === 4 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStepTab('map')}
                className="px-6 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm cursor-pointer"
              >
                Khám phá bản đồ khí hậu →
              </button>
            </div>
          )}
        </div>
      )}

      {stepTab === 'map' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#d6e2ec] p-3">
            <AfricaMapSvg
              mode="climate"
              showLatitudes={true}
              showNeighbors={true}
              highlightClimate={activeZoneId}
            />
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#d6e2ec] p-4 sm:p-5 space-y-3">
            <h3 className="font-display font-bold text-lg text-[#16324f]">
              Bấm vào từng đới khí hậu để khám phá
            </h3>
            <p className="text-sm text-[#476078]">
              Quan sát sự phân bố <strong>gần như đối xứng qua Xích đạo</strong> từ Xích đạo về hai cực!
            </p>

            <div className="space-y-2.5 pt-1">
              {CLIMATE_ZONES.map((z) => {
                const detail = S4_CLIMATE_TYPES.find((c) => c.id === z.id)!;
                const explored = !!exploredMap[z.id];
                const active = activeZoneId === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => handleExploreZone(z.id)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-start gap-3 cursor-pointer ${
                      active
                        ? 'bg-[#f8fbfe] border-[#16324f]'
                        : explored
                        ? 'bg-[#f4fbf6] border-[#9fd9b2]'
                        : 'bg-white border-[#dce6ee] hover:border-[#d97706]'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-md shrink-0 mt-0.5 border border-black/15"
                      style={{ backgroundColor: z.color }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-[#16324f]">{detail.name}</span>
                        {explored && <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />}
                      </div>
                      <p className="text-xs text-[#476078] mt-0.5">{detail.distribution}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {exploredCount === 4 && (
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStepTab('quiz')}
                  className="px-5 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm cursor-pointer"
                >
                  Sang câu hỏi khí hậu →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {stepTab === 'quiz' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6 bg-white rounded-3xl border border-[#d6e2ec] p-3">
            <AfricaMapSvg mode="climate" showLatitudes={true} showNeighbors={true} />
          </div>
          <div className="lg:col-span-6">
            <QuizPanel
              questions={S4_QUESTIONS}
              taskPoints={10}
              answeredIds={answeredQuiz}
              onAnswerCorrect={(qId, wrongs, maxPts, explanation) => {
                onAwardTask(`s4-q-${qId}`, maxPts, wrongs);
                setMascotMood('happy');
                setMascotMsg(explanation);
              }}
              onAnswerWrong={() => {
                onWrongSound();
                setMascotMood('encourage');
                setMascotMsg('Quan sát dải màu đối xứng qua đường Xích đạo trên bản đồ để tìm ra đáp án đúng!');
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
