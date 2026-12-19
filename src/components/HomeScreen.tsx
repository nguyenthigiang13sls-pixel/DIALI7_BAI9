import React, { useState } from 'react';
import { ASSETS } from '../data/gameData';
import { Compass, BookOpen, Play, X, Award, MapPin, ShieldCheck } from 'lucide-react';
import { AnimalBadge } from './StationIcons';

interface HomeScreenProps {
  hasSavedProgress: boolean;
  totalScore: number;
  completedCount: number;
  onStart: () => void;
  onOpenKnowledge: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  hasSavedProgress,
  totalScore,
  completedCount,
  onStart,
  onOpenKnowledge,
}) => {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="min-h-[calc(100vh-64px)] w-full flex flex-col justify-center">
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Story & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center bg-white rounded-3xl border border-[#d6e2ec] p-6 sm:p-8 lg:p-10">
            <p className="text-sm font-semibold text-[#15803d] mb-3">
              Lịch sử và Địa lí lớp 7 · Bài 9 · Kết nối tri thức
            </p>

            <h1
              className="font-display font-extrabold text-[#16324f] leading-[1.08] tracking-tight mb-3"
              style={{ fontSize: 'clamp(2.1rem, 4.1vw, 3.35rem)', textWrap: 'balance' }}
            >
              Cuộc Đua Khám Phá Châu Phi
            </h1>

            <p className="text-base sm:text-lg font-semibold text-[#b45309] mb-4">
              Chinh phục Lục địa đen
            </p>

            <p className="text-[#476078] text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
              Cùng chú voi con đáng yêu bước vào hành trình qua 6 trạm thử thách bí ẩn: định vị châu Phi, giải mã địa hình, săn kho báu khoáng sản, khám phá khí hậu, lần theo sông Nin và bảo vệ thiên nhiên.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#d97706] hover:bg-[#b45309] active:scale-[0.98] text-white font-bold text-base shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[52px]"
              >
                <Play className="w-5 h-5 fill-current" />
                {hasSavedProgress ? 'Tiếp tục cuộc đua' : 'Bắt đầu cuộc đua'}
              </button>

              <button
                type="button"
                onClick={() => setShowGuide(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#f1f7fb] hover:bg-[#e1eef7] text-[#16324f] border border-[#c7d9e8] font-bold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[52px]"
              >
                <BookOpen className="w-4 h-4" />
                Hướng dẫn cách chơi
              </button>
            </div>

            {hasSavedProgress && (
              <div className="flex items-center gap-3 text-sm text-[#476078] pt-4 border-t border-[#e8eff5] tabular-nums">
                <span>Tiến trình đã lưu:</span>
                <span className="font-bold text-[#15803d]">{completedCount}/6 trạm</span>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-[#d97706]">{totalScore}/600 điểm</span>
              </div>
            )}

            {/* Characteristic animals showcase */}
            <div className="mt-auto pt-5 border-t border-[#e8eff5] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AnimalBadge id="lion" size={40} />
                <AnimalBadge id="giraffe" size={40} />
                <AnimalBadge id="zebra" size={40} />
                <AnimalBadge id="camel" size={40} />
                <AnimalBadge id="gorilla" size={40} />
              </div>
              <button
                type="button"
                onClick={onOpenKnowledge}
                className="text-sm font-semibold text-[#0284c7] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Xem tóm tắt kiến thức
              </button>
            </div>
          </div>

          {/* Right Panorama & Elephant Mascot */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-[#cfe0ee] bg-[#dff1fa] min-h-[320px] sm:min-h-[400px]">
            <img
              src={ASSETS.heroPanorama}
              alt="Cảnh quan châu Phi đa dạng từ hoang mạc Xa-ha-ra, sông Nin, rừng rậm xích đạo đến thảo nguyên xa-van"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16324f]/70 via-transparent to-transparent" />

            {/* Floating Elephant Guide Mascot */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end gap-3">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white border-4 border-[#f5b942] overflow-hidden shrink-0 animate-float-gentle">
                <img
                  src={ASSETS.mascotElephant}
                  alt="Chú voi châu Phi hướng dẫn"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain scale-110"
                />
              </div>
              <div className="bg-white/95 rounded-2xl border border-[#e5d2a7] px-4 py-3 flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-bold text-[#b45309] mb-0.5">
                  Voi con hướng dẫn
                </p>
                <p className="text-xs sm:text-sm text-[#16324f] leading-snug">
                  “Chào nhà thám hiểm trẻ tuổi! Hãy chinh phục đủ 6 trạm để nhận trọn bộ 6 huy hiệu châu Phi nhé!”
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-column Highlights Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6">
          <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4 flex items-center gap-3">
            <Compass className="w-7 h-7 text-[#0284c7] shrink-0" />
            <div>
              <p className="font-display font-bold text-lg text-[#16324f] leading-tight tabular-nums">6 trạm</p>
              <p className="text-xs text-[#476078]">Thử thách bản đồ</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4 flex items-center gap-3">
            <Award className="w-7 h-7 text-[#d97706] shrink-0" />
            <div>
              <p className="font-display font-bold text-lg text-[#16324f] leading-tight tabular-nums">6 huy hiệu</p>
              <p className="text-xs text-[#476078]">Mở khóa theo chặng</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4 flex items-center gap-3">
            <MapPin className="w-7 h-7 text-[#15803d] shrink-0" />
            <div>
              <p className="font-display font-bold text-lg text-[#16324f] leading-tight tabular-nums">600 điểm</p>
              <p className="text-xs text-[#476078]">Tối đa 100 điểm/trạm</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-[#d6e2ec] p-4 flex items-center gap-3">
            <ShieldCheck className="w-7 h-7 text-[#0d9488] shrink-0" />
            <div>
              <p className="font-display font-bold text-lg text-[#16324f] leading-tight">Chuẩn SGK</p>
              <p className="text-xs text-[#476078]">Địa lí lớp 7 – Bài 9</p>
            </div>
          </div>
        </div>
      </section>

      {/* Instructions Modal */}
      {showGuide && (
        <div
          className="fixed inset-0 z-50 bg-[#16324f]/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Hướng dẫn cách chơi"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="bg-white rounded-3xl border border-[#d6e2ec] max-w-xl w-full p-6 sm:p-7 animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-[#e8eff5]">
              <h2 className="font-display text-2xl font-extrabold text-[#16324f]">
                Hướng dẫn cách chơi
              </h2>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-10 h-10 rounded-xl bg-[#f1f5f9] hover:bg-[#e2e8f0] flex items-center justify-center text-[#16324f] cursor-pointer"
                aria-label="Đóng hướng dẫn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="space-y-3 text-sm sm:text-[15px] text-[#334e68] leading-relaxed mb-6">
              <li>
                <span className="font-bold text-[#16324f]">1. Mở khóa tuần tự:</span> Bạn bắt đầu từ Trạm 1. Hoàn thành mỗi trạm sẽ nhận một huy hiệu và tự động mở khóa trạm kế tiếp.
              </li>
              <li>
                <span className="font-bold text-[#16324f]">2. Kéo thả hoặc chạm chọn:</span> Trên máy tính bạn có thể kéo thẻ thả vào bản đồ. Trên điện thoại hoặc máy chiếu, chỉ cần chạm chọn thẻ rồi chạm vào vị trí cần đặt.
              </li>
              <li>
                <span className="font-bold text-[#16324f]">3. Cách tính điểm (tối đa 600 điểm):</span> Mỗi trạm có 100 điểm. Trả lời đúng ngay lần đầu được trọn điểm; mỗi nhiệm vụ chỉ cộng điểm một lần để đảm bảo công bằng.
              </li>
              <li>
                <span className="font-bold text-[#16324f]">4. Tự động lưu tiến trình:</span> Điểm và huy hiệu được lưu ngay trên trình duyệt để bạn có thể quay lại chơi tiếp hoặc bấm chơi lại từ đầu.
              </li>
            </ol>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-5 py-2.5 rounded-xl bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#16324f] font-bold text-sm cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowGuide(false);
                  onStart();
                }}
                className="px-6 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm cursor-pointer"
              >
                Bắt đầu ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
