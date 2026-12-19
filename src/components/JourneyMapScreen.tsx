import React from 'react';
import { STATIONS } from '../data/gameData';
import { getStationScore, SavedProgress, StationId } from '../types/game';
import { AfricaMapSvg } from './AfricaMapSvg';
import { BadgeIcon } from './StationIcons';
import { MascotBanner } from './MascotBanner';
import { Lock, CheckCircle2, Play, Trophy } from 'lucide-react';

interface JourneyMapScreenProps {
  progress: SavedProgress;
  onSelectStation: (id: StationId) => void;
  onOpenVictory: () => void;
}

export const JourneyMapScreen: React.FC<JourneyMapScreenProps> = ({
  progress,
  onSelectStation,
  onOpenVictory,
}) => {
  const completedCount = progress.completedStations.length;
  const allCompleted = completedCount === 6;

  // Smooth winding expedition route connecting Stations 1..6 on the Africa SVG map
  const routeD = STATIONS.map((s, idx) => `${idx === 0 ? 'M' : 'L'} ${s.mapX} ${s.mapY}`).join(' ');

  const nextStation = STATIONS.find((s) => !progress.completedStations.includes(s.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
      {/* Mascot greeting */}
      <div className="mb-5">
        <MascotBanner
          mood={allCompleted ? 'happy' : 'neutral'}
          message={
            allCompleted
              ? 'Xuất sắc! Bạn đã hoàn thành cả 6 trạm thử thách! Hãy mở màn hình vinh danh để nhận danh hiệu hoặc chơi lại các trạm nhé.'
              : nextStation
              ? `Trạm tiếp theo đang chờ bạn là Trạm ${nextStation.id}: ${nextStation.title}. Chạm vào trạm sáng trên bản đồ hoặc danh sách bên cạnh để tham gia!`
              : 'Chọn một trạm đã mở khóa để bắt đầu thử thách!'
          }
        />
      </div>

      {/* Main Layout: Large centered Africa map + Station cards panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Left/Center: Interactive Africa Journey Map */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#d6e2ec] p-3 sm:p-4">
          <div className="flex items-center justify-between px-1 pb-3">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#16324f]">
              Bản đồ hành trình châu Phi
            </h2>
            <span className="text-xs sm:text-sm font-semibold text-[#476078] tabular-nums">
              {completedCount}/6 trạm hoàn thành
            </span>
          </div>

          <AfricaMapSvg mode="journey" showLatitudes={false} showNeighbors={true}>
            {/* Dashed expedition path */}
            <path
              d={routeD}
              fill="none"
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
            />
            <path
              d={routeD}
              fill="none"
              stroke="#d97706"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="10 8"
              className="animate-dash-march"
            />

            {/* 6 Station Nodes on the map */}
            {STATIONS.map((station) => {
              const isUnlocked = station.id <= progress.unlockedUpTo;
              const isDone = progress.completedStations.includes(station.id);
              const score = getStationScore(progress, station.id);

              return (
                <g
                  key={station.id}
                  transform={`translate(${station.mapX}, ${station.mapY})`}
                  onClick={() => isUnlocked && onSelectStation(station.id)}
                  onKeyDown={(e) => {
                    if (isUnlocked && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      onSelectStation(station.id);
                    }
                  }}
                  role="button"
                  tabIndex={isUnlocked ? 0 : -1}
                  aria-label={`Trạm ${station.id}: ${station.title} ${isDone ? 'đã hoàn thành' : isUnlocked ? 'đã mở khóa' : 'đang khóa'}`}
                  style={{ cursor: isUnlocked ? 'pointer' : 'not-allowed' }}
                >
                  {/* Soft halo ring for current active target */}
                  {isUnlocked && !isDone && (
                    <circle r="34" fill={station.color} opacity="0.22" />
                  )}
                  <circle
                    r="27"
                    fill={isDone ? '#15803d' : isUnlocked ? '#ffffff' : '#cbd5e1'}
                    stroke={isDone ? '#ffffff' : isUnlocked ? station.color : '#64748b'}
                    strokeWidth="4"
                  />
                  <text
                    y={isDone ? -2 : 7}
                    textAnchor="middle"
                    fontSize={isDone ? '17' : '21'}
                    fontWeight="800"
                    fill={isDone ? '#ffffff' : isUnlocked ? station.color : '#475569'}
                    fontFamily="Baloo 2, sans-serif"
                  >
                    {isDone ? '✓' : isUnlocked ? station.id : '🔒'}
                  </text>
                  {isDone && (
                    <text
                      y="15"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill="#dcfce7"
                    >
                      {score}đ
                    </text>
                  )}

                  {/* Label pill beneath marker */}
                  <g transform="translate(0, 38)">
                    <rect
                      x="-58"
                      y="-11"
                      width="116"
                      height="22"
                      rx="11"
                      fill={isUnlocked ? '#16324f' : '#64748b'}
                      opacity="0.93"
                    />
                    <text
                      y="4"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      {station.id}. {station.shortTitle}
                    </text>
                  </g>
                </g>
              );
            })}
          </AfricaMapSvg>
        </div>

        {/* Right: 6 Station Cards & Badges Collection */}
        <div className="lg:col-span-5 space-y-3">
          {STATIONS.map((station) => {
            const isUnlocked = station.id <= progress.unlockedUpTo;
            const isDone = progress.completedStations.includes(station.id);
            const score = getStationScore(progress, station.id);

            return (
              <div
                key={station.id}
                className={`rounded-2xl border p-3.5 sm:p-4 flex items-center gap-3.5 transition-all duration-150 ${
                  isDone
                    ? 'bg-[#f4fbf6] border-[#9fd9b2]'
                    : isUnlocked
                    ? 'bg-white border-[#cfdce8] hover:border-[#d97706]'
                    : 'bg-[#f1f5f9] border-[#dce4ec] opacity-75'
                }`}
              >
                <BadgeIcon id={station.id} size={52} unlocked={isDone} />

                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#476078] tabular-nums">
                    Trạm {station.id} · {score}/100 điểm
                  </p>
                  <h3 className="font-display font-bold text-[17px] text-[#16324f] leading-tight truncate">
                    {station.title}
                  </h3>
                  <p className="text-xs text-[#476078] mt-0.5 truncate">
                    {isDone ? `Huy hiệu: ${station.badgeName}` : station.subtitle}
                  </p>
                </div>

                {isUnlocked ? (
                  <button
                    type="button"
                    onClick={() => onSelectStation(station.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] ${
                      isDone
                        ? 'bg-[#e1f5e7] hover:bg-[#cdeed7] text-[#14532d]'
                        : 'bg-[#d97706] hover:bg-[#b45309] text-white'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Ôn lại
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        Tham gia
                      </>
                    )}
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#e2e8f0] text-[#475569] text-xs font-semibold whitespace-nowrap shrink-0">
                    <Lock className="w-3.5 h-3.5" />
                    Chưa mở
                  </div>
                )}
              </div>
            );
          })}

          {allCompleted && (
            <button
              type="button"
              onClick={onOpenVictory}
              className="w-full py-3.5 rounded-2xl bg-[#15803d] hover:bg-[#166534] text-white font-display font-bold text-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Trophy className="w-5 h-5" />
              Mở màn hình vinh danh
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
