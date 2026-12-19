import React from 'react';
import { ASSETS } from '../data/gameData';
import { CheckCircle2, AlertCircle, Lightbulb } from 'lucide-react';

interface MascotBannerProps {
  message: string;
  mood?: 'neutral' | 'happy' | 'encourage' | 'hint';
  compact?: boolean;
}

export const MascotBanner: React.FC<MascotBannerProps> = ({
  message,
  mood = 'neutral',
  compact = false,
}) => {
  const styles = {
    neutral: {
      bg: 'bg-white',
      border: 'border-[#cfe0ee]',
      icon: null,
      text: 'text-[#16324f]',
    },
    happy: {
      bg: 'bg-[#edf9f1]',
      border: 'border-[#86d49f]',
      icon: <CheckCircle2 className="w-5 h-5 text-[#15803d] shrink-0 mt-0.5" />,
      text: 'text-[#14532d]',
    },
    encourage: {
      bg: 'bg-[#fff5f2]',
      border: 'border-[#f4b6a8]',
      icon: <AlertCircle className="w-5 h-5 text-[#c83e2b] shrink-0 mt-0.5" />,
      text: 'text-[#7c2d12]',
    },
    hint: {
      bg: 'bg-[#fffbeb]',
      border: 'border-[#f6cf78]',
      icon: <Lightbulb className="w-5 h-5 text-[#d97706] shrink-0 mt-0.5" />,
      text: 'text-[#78350f]',
    },
  }[mood];

  return (
    <div
      className={`flex items-center gap-3 ${compact ? 'p-2.5' : 'p-3.5'} rounded-2xl border ${styles.bg} ${styles.border} transition-colors duration-200`}
      role="status"
      aria-live="polite"
    >
      <div
        className={`${compact ? 'w-12 h-12' : 'w-14 h-14'} rounded-full bg-white border-2 border-[#e2c792] overflow-hidden shrink-0 flex items-center justify-center`}
      >
        <img
          src={ASSETS.mascotElephant}
          alt="Voi con hướng dẫn"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain scale-110"
        />
      </div>
      <div className="flex-1 min-w-0 flex items-start gap-2">
        {styles.icon}
        <p className={`text-sm sm:text-[15px] leading-snug font-medium ${styles.text}`}>
          <span className="font-bold mr-1">Voi con:</span>
          {message}
        </p>
      </div>
    </div>
  );
};
