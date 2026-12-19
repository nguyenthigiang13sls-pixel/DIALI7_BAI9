import React, { useState, useEffect } from 'react';
import { HabitatId, S6_ANIMALS, S6_HABITATS, S6_SCENARIOS } from '../../data/gameData';
import { SavedProgress } from '../../types/game';
import { AnimalBadge } from '../StationIcons';
import { MascotBanner } from '../MascotBanner';
import { CheckCircle2, XCircle, Trees, PawPrint, Droplets, Sun, Info } from 'lucide-react';

interface StationProps {
  progress: SavedProgress;
  onAwardTask: (taskId: string, maxPoints: number, wrongAttempts: number) => void;
  onWrongSound: () => void;
  onCompleteStation: () => void;
}

export const Station6Nature: React.FC<StationProps> = ({
  progress,
  onAwardTask,
  onWrongSound,
  onCompleteStation,
}) => {
  const [missionTab, setMissionTab] = useState<'scenarios' | 'animals'>('scenarios');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [scenarioWrongMap, setScenarioWrongMap] = useState<Record<string, number>>({});
  const [scenarioFeedback, setScenarioFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const [selectedAnimalId, setSelectedAnimalId] = useState<string | null>(null);
  const [animalWrongMap, setAnimalWrongMap] = useState<Record<string, number>>({});
  const [shakeAnimalId, setShakeAnimalId] = useState<string | null>(null);
  const [lastPlacedFact, setLastPlacedFact] = useState<{ name: string; fact: string } | null>(null);

  const [mascotMsg, setMascotMsg] = useState(
    'Nhiệm vụ 1: Hãy giúp Voi con chọn phương án bảo vệ thiên nhiên phù hợp nhất cho 4 tình huống ở châu Phi nhé!'
  );
  const [mascotMood, setMascotMood] = useState<'neutral' | 'happy' | 'encourage' | 'hint'>('neutral');
  const [finishedBannerShown, setFinishedBannerShown] = useState(false);

  const solvedScenarios: Record<string, boolean> = {};
  for (const s of S6_SCENARIOS) {
    if (progress.awardedTasks[`s6-scn-${s.id}`] !== undefined) solvedScenarios[s.id] = true;
  }
  const placedAnimals: Record<string, boolean> = {};
  for (const a of S6_ANIMALS) {
    if (progress.awardedTasks[`s6-ani-${a.id}`] !== undefined) placedAnimals[a.id] = true;
  }

  const solvedScnCount = Object.keys(solvedScenarios).length;
  const placedAniCount = Object.keys(placedAnimals).length;
  const isAllDone = solvedScnCount === S6_SCENARIOS.length && placedAniCount === S6_ANIMALS.length;

  useEffect(() => {
    if (isAllDone && !finishedBannerShown && !progress.completedStations.includes(6)) {
      setFinishedBannerShown(true);
      onCompleteStation();
    }
  }, [isAllDone, finishedBannerShown, progress.completedStations, onCompleteStation]);

  const scn = S6_SCENARIOS[scenarioIdx];
  const scnDone = !!solvedScenarios[scn.id];

  const scenarioIcon = (icon: typeof scn.icon) => {
    if (icon === 'forest') return <Trees className="w-6 h-6 text-[#15803d]" />;
    if (icon === 'wildlife') return <PawPrint className="w-6 h-6 text-[#b45309]" />;
    if (icon === 'water') return <Droplets className="w-6 h-6 text-[#0284c7]" />;
    return <Sun className="w-6 h-6 text-[#c2410c]" />;
  };

  const handleChooseScenarioOption = (opt: { text: string; correct: boolean; feedback: string }) => {
    if (scnDone) return;
    if (opt.correct) {
      onAwardTask(`s6-scn-${scn.id}`, 10, scenarioWrongMap[scn.id] || 0);
      setScenarioFeedback({ ok: true, text: opt.feedback });
      setMascotMood('happy');
      setMascotMsg(opt.feedback);
    } else {
      setScenarioWrongMap((prev) => ({ ...prev, [scn.id]: (prev[scn.id] || 0) + 1 }));
      onWrongSound();
      setScenarioFeedback({ ok: false, text: opt.feedback });
      setMascotMood('encourage');
      setMascotMsg('Đừng nản chí! Hãy suy nghĩ xem cách nào bảo vệ thiên nhiên lâu dài và bền vững nhất nhé.');
    }
  };

  const tryPlaceAnimal = (animalId: string, habitatId: HabitatId) => {
    if (placedAnimals[animalId]) return;
    const animal = S6_ANIMALS.find((a) => a.id === animalId);
    const habitat = S6_HABITATS.find((h) => h.id === habitatId);
    if (!animal || !habitat) return;

    if (animal.habitat === habitatId) {
      onAwardTask(`s6-ani-${animalId}`, 5, animalWrongMap[animalId] || 0);
      setSelectedAnimalId(null);
      setLastPlacedFact({ name: animal.name, fact: animal.fact });
      setMascotMood('happy');
      setMascotMsg(`Tuyệt vời! ${animal.name} đã về nhà ${habitat.name}. ${animal.fact}`);
    } else {
      setAnimalWrongMap((prev) => ({ ...prev, [animalId]: (prev[animalId] || 0) + 1 }));
      setShakeAnimalId(animalId);
      onWrongSound();
      setMascotMood('encourage');
      setMascotMsg(`${animal.name} chưa quen sống ở ${habitat.name} đâu! Bạn thử đưa bạn ấy về sinh cảnh khác phù hợp hơn nhé.`);
      window.setTimeout(() => setShakeAnimalId(null), 420);
    }
  };

  const remainingAnimals = S6_ANIMALS.filter((a) => !placedAnimals[a.id]);

  return (
    <div className="space-y-4">
      <MascotBanner message={mascotMsg} mood={mascotMood} compact />

      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#e5eef6] rounded-xl">
        <button
          type="button"
          onClick={() => {
            setMissionTab('scenarios');
            setMascotMood('neutral');
            setMascotMsg('Hãy đọc kĩ từng tình huống và chọn phương án bảo vệ thiên nhiên phù hợp nhất!');
          }}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            missionTab === 'scenarios' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
          }`}
        >
          Nhiệm vụ 1: Giải cứu thiên nhiên ({solvedScnCount}/4)
        </button>
        <button
          type="button"
          onClick={() => {
            setMissionTab('animals');
            setMascotMood('neutral');
            setMascotMsg('Kéo thả (hoặc chạm chọn) 12 loài động vật đưa về đúng ngôi nhà môi trường tự nhiên của chúng!');
          }}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            missionTab === 'animals' ? 'bg-white text-[#16324f] shadow-xs' : 'text-[#476078] hover:text-[#16324f]'
          }`}
        >
          Nhiệm vụ 2: Đưa động vật về nhà ({placedAniCount}/12)
        </button>
      </div>

      {/* MISSION 1: Scenarios */}
      {missionTab === 'scenarios' && (
        <div className="bg-white rounded-3xl border border-[#d6e2ec] p-5 sm:p-6 max-w-4xl">
          {/* Scenario selector tabs */}
          <div className="flex flex-wrap items-center gap-2 pb-4 mb-5 border-b border-[#e8eff5]">
            {S6_SCENARIOS.map((item, idx) => {
              const done = !!solvedScenarios[item.id];
              const active = idx === scenarioIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setScenarioIdx(idx);
                    setScenarioFeedback(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#16324f] text-white border-[#16324f]'
                      : done
                      ? 'bg-[#edf9f1] text-[#14532d] border-[#86d49f]'
                      : 'bg-[#f8fbfe] text-[#476078] border-[#dce6ee]'
                  }`}
                >
                  {done ? '✓ ' : `${idx + 1}. `}
                  {item.issue}
                </button>
              );
            })}
          </div>

          <div className="flex items-start gap-3.5 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-[#f1f7fb] border border-[#dce6ee] flex items-center justify-center shrink-0">
              {scenarioIcon(scn.icon)}
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-[#16324f]">{scn.issue}</h3>
              <p className="text-sm sm:text-[15px] text-[#334e68] leading-relaxed mt-1">
                {scn.description}
              </p>
            </div>
          </div>

          <div className="space-y-3 mt-5">
            {scn.options.map((opt, idx) => {
              const isCorrectDone = scnDone && opt.correct;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={scnDone && !opt.correct}
                  onClick={() => handleChooseScenarioOption(opt)}
                  className={`w-full text-left p-4 rounded-2xl border-2 text-sm sm:text-[15px] font-medium flex items-start gap-3 transition-all cursor-pointer ${
                    isCorrectDone
                      ? 'bg-[#edf9f1] border-[#15803d] text-[#14532d]'
                      : 'bg-[#f8fbfe] border-[#dce6ee] text-[#16324f] hover:border-[#15803d] hover:bg-[#f4fbf6]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      isCorrectDone
                        ? 'bg-[#15803d] text-white'
                        : 'bg-white border border-[#c7d7e6] text-[#16324f]'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 leading-snug">{opt.text}</span>
                  {isCorrectDone && <CheckCircle2 className="w-5 h-5 text-[#15803d] shrink-0 mt-0.5" />}
                </button>
              );
            })}
          </div>

          {(scenarioFeedback || scnDone) && (
            <div
              className={`mt-4 p-4 rounded-2xl border text-sm leading-relaxed flex items-start gap-2.5 animate-pop-in ${
                scnDone || scenarioFeedback?.ok
                  ? 'bg-[#edf9f1] border-[#86d49f] text-[#14532d]'
                  : 'bg-[#fff5f2] border-[#f4b6a8] text-[#7c2d12]'
              }`}
            >
              {scnDone || scenarioFeedback?.ok ? (
                <CheckCircle2 className="w-5 h-5 text-[#15803d] shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-[#c83e2b] shrink-0 mt-0.5" />
              )}
              <p>
                {scnDone
                  ? scn.options.find((o) => o.correct)?.feedback
                  : scenarioFeedback?.text}
              </p>
            </div>
          )}

          {scnDone && (
            <div className="mt-5 flex justify-end">
              {solvedScnCount < S6_SCENARIOS.length ? (
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = S6_SCENARIOS.findIndex((s) => !solvedScenarios[s.id]);
                    if (nextIdx >= 0) {
                      setScenarioIdx(nextIdx);
                      setScenarioFeedback(null);
                    }
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm cursor-pointer"
                >
                  Tình huống tiếp theo →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setMissionTab('animals')}
                  className="px-6 py-2.5 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white font-bold text-sm cursor-pointer"
                >
                  Sang Nhiệm vụ 2: Đưa động vật về nhà →
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* MISSION 2: 12 Animals into 4 Habitats */}
      {missionTab === 'animals' && (
        <div className="space-y-4">
          {/* Note about example habitats (required by prompt) */}
          <div className="bg-[#f8fbfe] rounded-2xl border border-[#dce6ee] px-4 py-2.5 text-xs sm:text-sm text-[#476078] flex items-start gap-2">
            <Info className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
            <span>
              <strong>Lưu ý:</strong> Danh sách 12 loài là các ví dụ minh họa cho sinh cảnh tự nhiên phù hợp; trong thực tế một số loài có thể sinh sống ở nhiều môi trường khác nhau.
            </span>
          </div>

          {/* Remaining animals tray */}
          <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="font-display font-bold text-base sm:text-lg text-[#16324f]">
                Các bạn động vật đang chờ về nhà ({remainingAnimals.length} bạn còn lại)
              </h3>
              {selectedAnimalId && (
                <span className="text-xs font-bold text-[#d97706]">
                  Đang chọn: {S6_ANIMALS.find((a) => a.id === selectedAnimalId)?.name} — Hãy chạm vào ngôi nhà bên dưới!
                </span>
              )}
            </div>

            {remainingAnimals.length === 0 ? (
              <div className="bg-[#edf9f1] border border-[#86d49f] rounded-2xl p-4 text-sm font-bold text-[#14532d] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#15803d]" />
                Tất cả 12 bạn động vật đều đã trở về ngôi nhà tự nhiên an toàn!
              </div>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                {remainingAnimals.map((animal) => {
                  const active = selectedAnimalId === animal.id;
                  const shaking = shakeAnimalId === animal.id;
                  return (
                    <button
                      key={animal.id}
                      type="button"
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', animal.id);
                        setSelectedAnimalId(animal.id);
                      }}
                      onClick={() => setSelectedAnimalId(active ? null : animal.id)}
                      className={`drag-card inline-flex items-center gap-2.5 pl-2 pr-3.5 py-2 rounded-2xl border-2 text-sm font-bold transition-all cursor-grab active:cursor-grabbing min-h-[52px] ${
                        active
                          ? 'bg-[#fff7ed] border-[#d97706] text-[#9a3412] scale-[1.04]'
                          : 'bg-[#f8fbfe] border-[#cbdce9] text-[#16324f] hover:border-[#15803d]'
                      } ${shaking ? 'animate-shake-soft border-[#c83e2b] bg-[#fff5f2]' : ''}`}
                    >
                      <AnimalBadge id={animal.id} size={36} />
                      <span>{animal.name}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {lastPlacedFact && (
              <p className="text-xs sm:text-sm text-[#14532d] bg-[#f4fbf6] border border-[#b7e4c7] rounded-xl px-3.5 py-2 mt-3">
                <strong>Kiến thức thú vị về {lastPlacedFact.name}:</strong> {lastPlacedFact.fact}
              </p>
            )}
          </div>

          {/* 4 Habitat Houses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {S6_HABITATS.map((habitat) => {
              const inhabitants = S6_ANIMALS.filter(
                (a) => a.habitat === habitat.id && placedAnimals[a.id]
              );
              const expectedTotal = S6_ANIMALS.filter((a) => a.habitat === habitat.id).length;
              const isDropReady = !!selectedAnimalId;

              return (
                <div
                  key={habitat.id}
                  onClick={() => {
                    if (selectedAnimalId) {
                      tryPlaceAnimal(selectedAnimalId, habitat.id);
                    }
                  }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const draggedAnimal = e.dataTransfer.getData('text/plain');
                    if (draggedAnimal) tryPlaceAnimal(draggedAnimal, habitat.id);
                  }}
                  className={`rounded-2xl overflow-hidden border-2 bg-white transition-all flex flex-col ${
                    isDropReady
                      ? 'border-[#d97706] cursor-pointer hover:scale-[1.01]'
                      : 'border-[#d6e2ec]'
                  }`}
                >
                  <div className="aspect-[4/3] relative overflow-hidden bg-[#e5eef6]">
                    <img
                      src={habitat.image}
                      alt={habitat.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16324f]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <h4 className="font-display font-bold text-base leading-tight">
                        {habitat.name}
                      </h4>
                      <p className="text-[11px] opacity-90 tabular-nums">
                        {inhabitants.length}/{expectedTotal} loài đã về nhà
                      </p>
                    </div>
                  </div>

                  <div className="p-3 flex-1 flex flex-col gap-2">
                    <p className="text-xs text-[#476078] leading-snug">{habitat.tip}</p>

                    <div
                      className={`mt-auto min-h-[68px] rounded-xl border border-dashed p-2 flex flex-wrap items-center gap-1.5 ${
                        isDropReady
                          ? 'bg-[#fffaf0] border-[#d97706]'
                          : 'bg-[#f8fbfe] border-[#cbdce9]'
                      }`}
                    >
                      {inhabitants.length === 0 ? (
                        <span className="text-xs text-[#64748b] w-full text-center">
                          {isDropReady ? 'Chạm / thả vào đây' : 'Kéo động vật vào đây'}
                        </span>
                      ) : (
                        inhabitants.map((ani) => (
                          <div
                            key={ani.id}
                            className="inline-flex items-center gap-1.5 bg-white border border-[#86d49f] rounded-full pl-1 pr-2.5 py-0.5 text-xs font-bold text-[#14532d] animate-pop-in"
                          >
                            <AnimalBadge id={ani.id} size={24} />
                            <span>{ani.name}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
