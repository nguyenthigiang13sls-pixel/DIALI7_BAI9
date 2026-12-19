import React from 'react';
import { KNOWLEDGE_SUMMARY } from '../data/gameData';
import { X, BookOpen } from 'lucide-react';

interface KnowledgeModalProps {
  onClose: () => void;
}

export const KnowledgeModal: React.FC<KnowledgeModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#16324f]/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Tổng hợp kiến thức Bài 9"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl border border-[#d6e2ec] max-w-3xl w-full max-h-[86vh] flex flex-col animate-pop-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#e8eff5] bg-[#f8fbfe]">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#0284c7]" />
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#16324f]">
              Tổng hợp kiến thức · Bài 9: Châu Phi
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-[#e8eff5] hover:bg-[#d6e2ec] flex items-center justify-center text-[#16324f] cursor-pointer"
            aria-label="Đóng bảng kiến thức"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto scrollbar-thin space-y-5">
          <p className="text-sm text-[#476078]">
            Nội dung bám sát sách giáo khoa <strong className="text-[#16324f]">Lịch sử và Địa lí 7</strong>, bộ sách <strong className="text-[#16324f]">Kết nối tri thức với cuộc sống</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {KNOWLEDGE_SUMMARY.map((sec) => (
              <div
                key={sec.station}
                className="rounded-2xl border border-[#dce6ee] bg-[#fbfdff] p-4"
              >
                <h3 className="font-display font-bold text-base text-[#16324f] mb-2">
                  {sec.station}
                </h3>
                <ul className="space-y-1.5 text-sm text-[#334e68] leading-relaxed list-disc pl-5">
                  {sec.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-[#e8eff5] flex justify-end bg-[#f8fbfe]">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#16324f] hover:bg-[#0f253b] text-white font-bold text-sm cursor-pointer"
          >
            Đã hiểu, đóng lại
          </button>
        </div>
      </div>
    </div>
  );
};
