import React from 'react';
import { StationId } from '../types/game';

export const BadgeIcon: React.FC<{ id: StationId; size?: number; unlocked?: boolean }> = ({
  id,
  size = 56,
  unlocked = true,
}) => {
  const opacity = unlocked ? 1 : 0.45;
  const ringColors: Record<StationId, string> = {
    1: '#0284c7',
    2: '#b45309',
    3: '#ca8a04',
    4: '#d97706',
    5: '#0d9488',
    6: '#15803d',
  };
  const bgColors: Record<StationId, string> = {
    1: '#e0f2fe',
    2: '#fef3c7',
    3: '#fef9c3',
    4: '#ffedd5',
    5: '#ccfbf1',
    6: '#dcfce7',
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      style={{ opacity }}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" fill={unlocked ? bgColors[id] : '#e2e8f0'} stroke={unlocked ? ringColors[id] : '#94a3b8'} strokeWidth="3.5" />
      <circle cx="32" cy="32" r="23" stroke={unlocked ? ringColors[id] : '#94a3b8'} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
      {id === 1 && (
        // Compass — Nhà định vị
        <g>
          <circle cx="32" cy="32" r="14" fill="#fff" stroke="#0369a1" strokeWidth="2.5" />
          <polygon points="32,20 36,32 32,29 28,32" fill="#dc2626" />
          <polygon points="32,44 36,32 32,35 28,32" fill="#0369a1" />
          <circle cx="32" cy="32" r="2.2" fill="#f59e0b" />
        </g>
      )}
      {id === 2 && (
        // Mountains — Nhà địa lí
        <g>
          <path d="M13 44 L26 20 L36 37 L42 27 L51 44 Z" fill="#b45309" stroke="#78350f" strokeWidth="2" strokeLinejoin="round" />
          <path d="M26 20 L30.5 28.5 L26 26 L21.5 28.5 Z" fill="#fef3c7" />
          <path d="M42 27 L45.5 33 L42 31.5 L39 33 Z" fill="#fde68a" />
        </g>
      )}
      {id === 3 && (
        // Diamond/Gem — Thợ săn kho báu
        <g>
          <polygon points="22,22 42,22 48,30 32,47 16,30" fill="#facc15" stroke="#854d0e" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="22,22 32,30 16,30" fill="#fef08a" />
          <polygon points="42,22 48,30 32,30" fill="#eab308" />
          <line x1="32" y1="30" x2="32" y2="47" stroke="#854d0e" strokeWidth="1.6" />
        </g>
      )}
      {id === 4 && (
        // Sun & Cloud — Nhà khoa học khí hậu
        <g>
          <circle cx="37" cy="24" r="9" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
          <path d="M37 11 V14 M47 14 L45 16 M50 24 H47 M27 14 L29 16" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
          <path d="M19 42 H42 C46 42 48 39 48 35.5 C48 32 45 29.5 41.5 29.5 C40.5 25.5 37 23 32.5 23 C27 23 23 27 23 31.5 C19 31.5 16 34 16 37 C16 40 17.5 42 19 42 Z" fill="#fff" stroke="#0284c7" strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      )}
      {id === 5 && (
        // Winding River — Nhà thám hiểm sông nước
        <g>
          <path d="M22 17 C38 22 16 32 34 38 C43 41 40 46 32 48" stroke="#0284c7" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M22 17 C38 22 16 32 34 38 C43 41 40 46 32 48" stroke="#7dd3fc" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 4" fill="none" />
          <circle cx="22" cy="17" r="3" fill="#0d9488" />
        </g>
      )}
      {id === 6 && (
        // Leaf Shield — Nhà bảo vệ thiên nhiên
        <g>
          <path d="M32 15 L46 21 V32 C46 41 39 47 32 50 C25 47 18 41 18 32 V21 Z" fill="#22c55e" stroke="#14532d" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 23 C38 24 39 32 32 40 C25 32 26 24 32 23 Z" fill="#dcfce7" />
          <line x1="32" y1="25" x2="32" y2="41" stroke="#15803d" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

export const MineralSymbol: React.FC<{
  type: 'gold' | 'diamond' | 'copper' | 'uranium' | 'oil';
  size?: number;
}> = ({ type, size = 28 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {type === 'gold' && (
        <g>
          <polygon points="7,24 11,13 21,13 25,24" fill="#fbbf24" stroke="#92400e" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="11,13 16,17 21,13" fill="#fef3c7" />
          <line x1="16" y1="7" x2="16" y2="10" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="9" x2="10" y2="11" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="9" x2="22" y2="11" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {type === 'diamond' && (
        <g>
          <polygon points="9,10 23,10 27,16 16,27 5,16" fill="#67e8f9" stroke="#0e7490" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="9,10 16,16 5,16" fill="#cffafe" />
          <polygon points="23,10 27,16 16,16" fill="#22d3ee" />
          <line x1="16" y1="16" x2="16" y2="27" stroke="#0e7490" strokeWidth="1.5" />
        </g>
      )}
      {type === 'copper' && (
        <g>
          <rect x="7" y="11" width="18" height="12" rx="3" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          <path d="M11 11 L13 7 H19 L21 11" fill="#fb923c" stroke="#7c2d12" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="11" y1="17" x2="21" y2="17" stroke="#fed7aa" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {type === 'uranium' && (
        <g>
          <circle cx="16" cy="16" r="11" fill="#bef264" stroke="#365314" strokeWidth="2" />
          <circle cx="16" cy="16" r="2.8" fill="#1a2e05" />
          <path d="M16 11 L13 7 A9 9 0 0 1 19 7 Z" fill="#1a2e05" />
          <path d="M19.8 18.2 L24.5 19 A9 9 0 0 1 21 23.8 Z" fill="#1a2e05" />
          <path d="M12.2 18.2 L11 23.8 A9 9 0 0 1 7.5 19 Z" fill="#1a2e05" />
        </g>
      )}
      {type === 'oil' && (
        <g>
          <path d="M16 5 C16 5 7 15 7 20.5 C7 25 11 28 16 28 C21 28 25 25 25 20.5 C25 15 16 5 16 5 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
          <path d="M12 19.5 C12 22 13.5 23.5 15.5 23.8" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

export const AnimalBadge: React.FC<{ id: string; size?: number }> = ({ id, size = 48 }) => {
  const palette: Record<string, { bg: string; border: string; emoji: string }> = {
    gorilla: { bg: '#dcfce7', border: '#166534', emoji: '🦍' },
    chimp: { bg: '#d1fae5', border: '#065f46', emoji: '🐵' },
    parrot: { bg: '#fef3c7', border: '#15803d', emoji: '🦜' },
    lion: { bg: '#fef3c7', border: '#b45309', emoji: '🦁' },
    elephant: { bg: '#e2e8f0', border: '#475569', emoji: '🐘' },
    zebra: { bg: '#f1f5f9', border: '#334155', emoji: '🦓' },
    giraffe: { bg: '#fef9c3', border: '#a16207', emoji: '🦒' },
    cheetah: { bg: '#ffedd5', border: '#c2410c', emoji: '🐆' },
    camel: { bg: '#fde68a', border: '#92400e', emoji: '🐪' },
    fennec: { bg: '#fef3c7', border: '#b45309', emoji: '🦊' },
    scorpion: { bg: '#fee2e2', border: '#991b1b', emoji: '🦂' },
    hare: { bg: '#e0f2fe', border: '#0369a1', emoji: '🐇' },
  };
  const info = palette[id] || { bg: '#f1f5f9', border: '#475569', emoji: '🐾' };

  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: info.bg,
        borderColor: info.border,
      }}
      className="rounded-full border-2 flex items-center justify-center shrink-0 select-none"
      aria-hidden="true"
    >
      <span style={{ fontSize: Math.round(size * 0.56), lineHeight: 1 }}>{info.emoji}</span>
    </div>
  );
};
