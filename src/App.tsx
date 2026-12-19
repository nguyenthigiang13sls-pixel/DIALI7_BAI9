import React, { useState, useEffect, useCallback } from 'react';
import {
  calcAttemptPoints,
  getStationScore,
  getTotalScore,
  INITIAL_PROGRESS,
  SavedProgress,
  ScreenState,
  StationId,
} from './types/game';
import { STATIONS } from './data/gameData';
import { playBadgeUnlock, playClick, playCorrect, playVictoryFanfare, playWrong } from './utils/sound';
import { HomeScreen } from './components/HomeScreen';
import { JourneyMapScreen } from './components/JourneyMapScreen';
import { Station1Location } from './components/stations/Station1Location';
import { Station2Terrain } from './components/stations/Station2Terrain';
import { Station3Minerals } from './components/stations/Station3Minerals';
import { Station4Climate } from './components/stations/Station4Climate';
import { Station5Rivers } from './components/stations/Station5Rivers';
import { Station6Nature } from './components/stations/Station6Nature';
import { VictoryScreen } from './components/VictoryScreen';
import { KnowledgeModal } from './components/KnowledgeModal';
import { BadgeIcon } from './components/StationIcons';
import { ArrowLeft, Volume2, VolumeX, RotateCcw, Award, Map } from 'lucide-react';

const STORAGE_KEY = 'africa_explorer_game_v1';

function loadSavedProgress(): SavedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      awardedTasks: parsed.awardedTasks && typeof parsed.awardedTasks === 'object' ? parsed.awardedTasks : {},
      completedStations: Array.isArray(parsed.completedStations)
        ? parsed.completedStations.filter((id): id is StationId => [1, 2, 3, 4, 5, 6].includes(id))
        : [],
      unlockedUpTo:
        parsed.unlockedUpTo && [1, 2, 3, 4, 5, 6].includes(parsed.unlockedUpTo)
          ? parsed.unlockedUpTo
          : 1,
      muted: Boolean(parsed.muted),
      lastUpdated: parsed.lastUpdated || new Date().toISOString(),
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(() => loadSavedProgress());
  const [screen, setScreen] = useState<ScreenState>({ view: 'home' });
  const [showKnowledge, setShowKnowledge] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [celebrateStation, setCelebrateStation] = useState<StationId | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const totalScore = getTotalScore(progress);
  const completedCount = progress.completedStations.length;
  const hasSavedProgress = completedCount > 0 || Object.keys(progress.awardedTasks).length > 0;
  const progressPercent = Math.round((completedCount / 6) * 100);

  // Strictly anti-duplicate scoring function
  const awardTask = useCallback(
    (taskId: string, maxPoints: number, wrongAttempts: number) => {
      setProgress((prev) => {
        if (prev.awardedTasks[taskId] !== undefined) {
          return prev; // Already awarded — never double-count!
        }
        const earned = calcAttemptPoints(maxPoints, wrongAttempts);
        playCorrect(prev.muted);
        return {
          ...prev,
          awardedTasks: { ...prev.awardedTasks, [taskId]: earned },
          lastUpdated: new Date().toISOString(),
        };
      });
    },
    []
  );

  const handleWrongSound = useCallback(() => {
    playWrong(progress.muted);
  }, [progress.muted]);

  const handleCompleteStation = useCallback((stationId: StationId) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedStations.includes(stationId);
      const nextCompleted = alreadyDone
        ? prev.completedStations
        : ([...prev.completedStations, stationId].sort((a, b) => a - b) as StationId[]);
      const nextUnlock = Math.min(6, Math.max(prev.unlockedUpTo, stationId + 1)) as StationId;
      if (stationId === 6) {
        playVictoryFanfare(prev.muted);
      } else {
        playBadgeUnlock(prev.muted);
      }
      return {
        ...prev,
        completedStations: nextCompleted,
        unlockedUpTo: nextUnlock,
        lastUpdated: new Date().toISOString(),
      };
    });
    setCelebrateStation(stationId);
  }, []);

  const handleResetGame = () => {
    playClick(progress.muted);
    setProgress({ ...INITIAL_PROGRESS, muted: progress.muted, lastUpdated: new Date().toISOString() });
    setCelebrateStation(null);
    setConfirmReset(false);
    setScreen({ view: 'map' });
  };

  const toggleMute = () => {
    setProgress((prev) => ({ ...prev, muted: !prev.muted }));
  };

  const activeStationMeta =
    screen.view === 'station' ? STATIONS.find((s) => s.id === screen.stationId) : null;
  const celebrateMeta = celebrateStation ? STATIONS.find((s) => s.id === celebrateStation) : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#f1f7fb] text-[#16324f]">
      {/* Persistent compact top bar (safe on mobile & projector!) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-[#d6e2ec]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              playClick(progress.muted);
              setScreen({ view: 'home' });
            }}
            className="font-display font-extrabold text-base sm:text-xl text-[#16324f] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#d97706] transition-colors"
          >
            Khám phá Châu Phi
          </button>

          {/* Compact HUD Metrics (visible on map / stations) */}
          {screen.view !== 'home' && (
            <div className="hidden md:flex items-center gap-4 text-sm font-semibold text-[#334e68] tabular-nums">
              <span>
                Điểm: <strong className="text-[#d97706]">{totalScore}/600</strong>
              </span>
              <span aria-hidden="true" className="text-[#cbd5e1]">|</span>
              <span>
                Trạm: <strong className="text-[#15803d]">{completedCount}/6</strong>
              </span>
              <span aria-hidden="true" className="text-[#cbd5e1]">|</span>
              <span className="inline-flex items-center gap-1">
                <Award className="w-4 h-4 text-[#0284c7]" />
                <strong className="text-[#0284c7]">{completedCount} huy hiệu</strong>
              </span>
              <div className="w-24 h-2.5 rounded-full bg-[#e2ebf3] overflow-hidden" aria-label={`Tiến độ ${progressPercent}%`}>
                <div
                  className="h-full bg-[#15803d] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Utility actions */}
          <div className="flex items-center gap-2 shrink-0">
            {screen.view !== 'home' && (
              <button
                type="button"
                onClick={() => {
                  playClick(progress.muted);
                  setScreen({ view: 'map' });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#f1f7fb] hover:bg-[#e1eef7] text-[#16324f] text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Map className="w-4 h-4" />
                <span className="hidden sm:inline">Bản đồ</span>
              </button>
            )}
            <button
              type="button"
              onClick={toggleMute}
              className="w-9 h-9 rounded-xl bg-[#f1f7fb] hover:bg-[#e1eef7] text-[#16324f] flex items-center justify-center cursor-pointer"
              aria-label={progress.muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              title={progress.muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            >
              {progress.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            {hasSavedProgress && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="w-9 h-9 rounded-xl bg-[#f1f7fb] hover:bg-[#fee2e2] text-[#476078] hover:text-[#b91c1c] flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Chơi lại từ đầu"
                title="Chơi lại từ đầu"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile compact progress strip */}
        {screen.view !== 'home' && (
          <div className="md:hidden px-3 pb-2 flex items-center justify-between gap-2 text-xs font-semibold text-[#476078] tabular-nums">
            <span>Điểm: <strong className="text-[#d97706]">{totalScore}/600</strong></span>
            <span>Trạm: <strong className="text-[#15803d]">{completedCount}/6</strong></span>
            <span>Huy hiệu: <strong className="text-[#0284c7]">{completedCount}</strong></span>
          </div>
        )}
      </header>

      {/* Main Content View */}
      <main className="flex-1">
        {screen.view === 'home' && (
          <HomeScreen
            hasSavedProgress={hasSavedProgress}
            totalScore={totalScore}
            completedCount={completedCount}
            onStart={() => {
              playClick(progress.muted);
              setScreen({ view: 'map' });
            }}
            onOpenKnowledge={() => setShowKnowledge(true)}
          />
        )}

        {screen.view === 'map' && (
          <JourneyMapScreen
            progress={progress}
            onSelectStation={(id) => {
              playClick(progress.muted);
              setScreen({ view: 'station', stationId: id });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenVictory={() => {
              playVictoryFanfare(progress.muted);
              setScreen({ view: 'victory' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {screen.view === 'station' && activeStationMeta && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            {/* Station Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#d6e2ec]">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    playClick(progress.muted);
                    setScreen({ view: 'map' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#cfe0ee] hover:bg-[#f8fbfe] text-sm font-bold text-[#16324f] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Bản đồ
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#476078] tabular-nums">
                    Trạm {activeStationMeta.id}/6 · Huy hiệu: {activeStationMeta.badgeName}
                  </p>
                  <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#16324f] leading-tight truncate">
                    {activeStationMeta.title}
                  </h1>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right tabular-nums">
                  <p className="text-[11px] font-medium text-[#476078]">Điểm trạm này</p>
                  <p className="font-display font-extrabold text-xl text-[#d97706] leading-none">
                    {getStationScore(progress, activeStationMeta.id)}/100
                  </p>
                </div>
                <BadgeIcon
                  id={activeStationMeta.id}
                  size={44}
                  unlocked={progress.completedStations.includes(activeStationMeta.id)}
                />
              </div>
            </div>

            {/* Active Station Game */}
            {screen.stationId === 1 && (
              <Station1Location
                progress={progress}
                onAwardTask={awardTask}
                onWrongSound={handleWrongSound}
                onCompleteStation={() => handleCompleteStation(1)}
              />
            )}
            {screen.stationId === 2 && (
              <Station2Terrain
                progress={progress}
                onAwardTask={awardTask}
                onWrongSound={handleWrongSound}
                onCompleteStation={() => handleCompleteStation(2)}
              />
            )}
            {screen.stationId === 3 && (
              <Station3Minerals
                progress={progress}
                onAwardTask={awardTask}
                onWrongSound={handleWrongSound}
                onCompleteStation={() => handleCompleteStation(3)}
              />
            )}
            {screen.stationId === 4 && (
              <Station4Climate
                progress={progress}
                onAwardTask={awardTask}
                onWrongSound={handleWrongSound}
                onCompleteStation={() => handleCompleteStation(4)}
              />
            )}
            {screen.stationId === 5 && (
              <Station5Rivers
                progress={progress}
                onAwardTask={awardTask}
                onWrongSound={handleWrongSound}
                onCompleteStation={() => handleCompleteStation(5)}
              />
            )}
            {screen.stationId === 6 && (
              <Station6Nature
                progress={progress}
                onAwardTask={awardTask}
                onWrongSound={handleWrongSound}
                onCompleteStation={() => handleCompleteStation(6)}
              />
            )}
          </div>
        )}

        {screen.view === 'victory' && (
          <VictoryScreen
            progress={progress}
            onReplay={handleResetGame}
            onOpenKnowledge={() => setShowKnowledge(true)}
            onBackToMap={() => setScreen({ view: 'map' })}
          />
        )}
      </main>

      {/* Station Completion Badge Celebration Modal */}
      {celebrateMeta && (
        <div
          className="fixed inset-0 z-50 bg-[#16324f]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Chúc mừng hoàn thành trạm"
        >
          <div className="bg-white rounded-3xl border-2 border-[#f5c85b] max-w-md w-full p-7 text-center animate-pop-in">
            <div className="flex justify-center mb-4 animate-badge-bounce">
              <BadgeIcon id={celebrateMeta.id} size={96} unlocked={true} />
            </div>
            <p className="text-sm font-bold text-[#15803d] mb-1">
              Hoàn thành Trạm {celebrateMeta.id}: {celebrateMeta.title}!
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#16324f] leading-tight mb-2">
              Nhận huy hiệu “{celebrateMeta.badgeName}”
            </h2>
            <p className="text-sm text-[#476078] mb-5 tabular-nums">
              Điểm trạm này: <strong className="text-[#d97706]">{getStationScore(progress, celebrateMeta.id)}/100 điểm</strong> · Tổng điểm hiện tại: <strong className="text-[#16324f]">{totalScore}/600 điểm</strong>
            </p>

            {celebrateMeta.id < 6 ? (
              <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setCelebrateStation(null);
                    setScreen({ view: 'map' });
                  }}
                  className="px-5 py-3 rounded-xl bg-[#f1f7fb] hover:bg-[#e1eef7] text-[#16324f] font-bold text-sm cursor-pointer"
                >
                  Về bản đồ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextId = (celebrateMeta.id + 1) as StationId;
                    setCelebrateStation(null);
                    setScreen({ view: 'station', stationId: nextId });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm cursor-pointer"
                >
                  Mở Trạm {celebrateMeta.id + 1} ngay →
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setCelebrateStation(null);
                  playVictoryFanfare(progress.muted);
                  setScreen({ view: 'victory' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3.5 rounded-2xl bg-[#15803d] hover:bg-[#166534] text-white font-display font-bold text-lg cursor-pointer"
              >
                Vào màn hình vinh danh!
              </button>
            )}
          </div>
        </div>
      )}

      {/* Confirm Reset Modal (never window.confirm) */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 bg-[#16324f]/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận chơi lại"
          onClick={() => setConfirmReset(false)}
        >
          <div
            className="bg-white rounded-3xl border border-[#d6e2ec] max-w-sm w-full p-6 animate-pop-in text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-display font-bold text-xl text-[#16324f] mb-2">
              Chơi lại từ đầu?
            </h2>
            <p className="text-sm text-[#476078] mb-5">
              Điểm số và huy hiệu hiện tại sẽ được đặt lại về 0 để bạn bắt đầu hành trình mới từ Trạm 1.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-5 py-2.5 rounded-xl bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#16324f] font-bold text-sm cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleResetGame}
                className="px-5 py-2.5 rounded-xl bg-[#c83e2b] hover:bg-[#9f2c1c] text-white font-bold text-sm cursor-pointer"
              >
                Chơi lại
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Knowledge Review Modal */}
      {showKnowledge && <KnowledgeModal onClose={() => setShowKnowledge(false)} />}

      {/* Quiet educational footer */}
      <footer className="py-4 px-4 text-center text-xs text-[#64748b] border-t border-[#e2ebf3] bg-white/60">
        Cuộc Đua Khám Phá Châu Phi · Lịch sử và Địa lí lớp 7 · Bài 9 (Kết nối tri thức với cuộc sống)
      </footer>
    </div>
  );
}
