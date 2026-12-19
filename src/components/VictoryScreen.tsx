import React, { useMemo } from 'react';
import { ASSETS, STATIONS } from '../data/gameData';
import { getRankTier, getStationScore, getTotalScore, SavedProgress } from '../types/game';
import { AnimalBadge, BadgeIcon } from './StationIcons';
import { BookOpen, RotateCcw, Map, Star, Trophy } from 'lucide-react';

interface VictoryScreenProps {
  progress: SavedProgress;
  onReplay: () => void;
  onOpenKnowledge: () => void;
  onBackToMap: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({
  progress,
  onReplay,
  onOpenKnowledge,
  onBackToMap,
}) => {
  const totalScore = getTotalScore(progress);
  const rank = getRankTier(totalScore);

  const confettiPieces = useMemo(() => {
    const colors = ['#f59e0b', '#15803d', '#0284c7', '#dc2626', '#facc15', '#ec4899'];
    return Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      left: `${(i * 3.7 + 2) % 96}%`,
      delay: `${(i % 7) * 0.45}s`,
      duration: `${3.6 + (i % 4) * 0.8}s`,
      color: colors[i % colors.length],
      size: i % 3 === 0 ? 11 : 8,
    }));
  }, []);

  return (
    <div className="relative overflow-hidden py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
      {/* Gentle confetti backdrop (respects prefers-reduced-motion) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        {confettiPieces.map((c) => (
          <span
            key={c.id}
            style={{
              left: c.left,
              top: '-16px',
              width: c.size,
              height: c.size * 1.3,
              backgroundColor: c.color,
              animation: `confetti-fall ${c.duration} linear ${c.delay} infinite`,
            }}
            className="absolute rounded-sm opacity-80"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl border-2 border-[#f5c85b] p-6 sm:p-10 text-center animate-pop-in">
          {/* Mascot & cheering animals */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 mb-5 flex-wrap">
            <AnimalBadge id="giraffe" size={50} />
            <AnimalBadge id="lion" size={54} />
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-4 border-[#f5b942] overflow-hidden animate-float-gentle">
              <img
                src={ASSETS.mascotElephant}
                alt="Voi con chúc mừng"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain scale-110"
              />
            </div>
            <AnimalBadge id="zebra" size={54} />
            <AnimalBadge id="parrot" size={50} />
          </div>

          <div className="inline-flex items-center gap-1.5 text-[#d97706] mb-2">
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-6 h-6 fill-current" />
            <Star className="w-5 h-5 fill-current" />
          </div>

          <h1
            className="font-display font-extrabold text-[#16324f] leading-tight mb-3"
            style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.75rem)', textWrap: 'balance' }}
          >
            CHÚC MỪNG! BẠN ĐÃ CHINH PHỤC CHÂU PHI – NHÀ THÁM HIỂM TÀI BA!
          </h1>

          {/* Rank Tier Display */}
          <div className="inline-flex flex-col items-center my-4 px-7 py-4 rounded-2xl bg-[#fffbeb] border border-[#f5cf74]">
            <p className="text-xs font-semibold text-[#78350f] inline-flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-[#d97706]" />
              Danh hiệu đạt được
            </p>
            <p
              className="font-display font-extrabold text-2xl sm:text-3xl mt-0.5"
              style={{ color: rank.accent }}
            >
              {rank.title}
            </p>
            <p className="text-sm text-[#476078] mt-1 max-w-md">{rank.message}</p>
          </div>

          {/* Score Summary Row */}
          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto my-5">
            <div className="bg-[#f8fbfe] rounded-2xl border border-[#dce6ee] p-3.5">
              <p className="text-xs text-[#476078] font-medium">Tổng điểm</p>
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#d97706] tabular-nums">
                {totalScore}/600
              </p>
            </div>
            <div className="bg-[#f8fbfe] rounded-2xl border border-[#dce6ee] p-3.5">
              <p className="text-xs text-[#476078] font-medium">Số trạm</p>
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#15803d] tabular-nums">
                {progress.completedStations.length}/6
              </p>
            </div>
            <div className="bg-[#f8fbfe] rounded-2xl border border-[#dce6ee] p-3.5">
              <p className="text-xs text-[#476078] font-medium">Huy hiệu</p>
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#0284c7] tabular-nums">
                {progress.completedStations.length}/6
              </p>
            </div>
          </div>

          {/* 6 Earned Badges Showcase */}
          <div className="mt-7 pt-6 border-t border-[#e8eff5]">
            <h2 className="font-display font-bold text-lg text-[#16324f] mb-4">
              Bộ sưu tập 6 huy hiệu thám hiểm
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {STATIONS.map((station) => {
                const earned = progress.completedStations.includes(station.id);
                const score = getStationScore(progress, station.id);
                return (
                  <div
                    key={station.id}
                    className={`rounded-2xl border p-3 flex flex-col items-center text-center gap-1.5 ${
                      earned ? 'bg-[#f4fbf6] border-[#9fd9b2]' : 'bg-[#f1f5f9] border-[#dce4ec]'
                    }`}
                  >
                    <BadgeIcon id={station.id} size={54} unlocked={earned} />
                    <p className="font-bold text-xs text-[#16324f] leading-tight">
                      {station.badgeName}
                    </p>
                    <p className="text-xs font-semibold text-[#15803d] tabular-nums">
                      {score}/100 điểm
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rank Scale Reference */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-[#476078]">
            <span>500–600: Nhà thám hiểm xuất sắc</span>
            <span>·</span>
            <span>400–499: Nhà thám hiểm tài ba</span>
            <span>·</span>
            <span>300–399: Nhà thám hiểm triển vọng</span>
            <span>·</span>
            <span>Dưới 300: Tiếp tục hành trình khám phá</span>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-base transition-colors cursor-pointer min-h-[52px]"
            >
              <RotateCcw className="w-5 h-5" />
              Chơi lại từ đầu
            </button>
            <button
              type="button"
              onClick={onOpenKnowledge}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#16324f] hover:bg-[#0f253b] text-white font-bold text-base transition-colors cursor-pointer min-h-[52px]"
            >
              <BookOpen className="w-5 h-5" />
              Xem lại kiến thức
            </button>
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#f1f7fb] hover:bg-[#e1eef7] text-[#16324f] border border-[#c7d9e8] font-bold text-sm transition-colors cursor-pointer min-h-[52px]"
            >
              <Map className="w-4 h-4" />
              Quay lại bản đồ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
