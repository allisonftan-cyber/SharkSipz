import { useState } from 'react';
import { ChevronLeft, Star, ArrowRight, Heart, Check, X } from 'lucide-react';
import { Cafe } from '../data/sharksipzData';
import { CafeImage } from '../components/CafeImage';

interface CafeDetailScreenProps {
  cafe: Cafe;
  onBack: () => void;
  onToggleCheckIn: (cafeId: string) => void;
  onToggleSave: (cafeId: string) => void;
  onClaimCoupon: (cafeId: string) => void;
}

export function CafeDetailScreen({
  cafe,
  onBack,
  onToggleCheckIn,
  onToggleSave,
  onClaimCoupon,
}: CafeDetailScreenProps) {
  const [showFullMenu, setShowFullMenu] = useState(false);

  const popularMenu = cafe.menu.filter((item) => item.popular).slice(0, 2);
  const displayedPopular = popularMenu.length > 0 ? popularMenu : cafe.menu.slice(0, 2);

  return (
    <div className="relative h-full bg-[#FCF5E8] flex flex-col">
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-3 sm:pt-1.5 pb-6">
        {/* Top Kicker & Back Action */}
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
            CAFE / LONG BEACH
          </p>
          <div className="flex items-center gap-0.5 -mr-2">
            <button
              type="button"
              onClick={() => onToggleSave(cafe.id)}
              aria-label={cafe.saved ? 'Remove from saved cafes' : 'Save cafe'}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-[#16467A] hover:bg-[#16467A]/6 transition-colors cursor-pointer"
            >
              <Heart
                className={`w-[20px] h-[20px] transition-colors ${
                  cafe.saved ? 'fill-[#16467A] text-[#16467A]' : 'text-[#16467A]'
                }`}
                strokeWidth={2}
              />
            </button>
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to explore"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-[#16467A] hover:bg-[#16467A]/6 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-[24px] h-[24px]" strokeWidth={2.2} />
            </button>
          </div>
        </div>

        <h1 className="text-[28px] font-extrabold text-[#16467A] leading-[1.12] tracking-[-0.02em] mt-0.5">
          {cafe.detailSubtitle}
        </h1>
        <p className="text-[13px] text-[#5B6470] mt-1">sharksipz / student</p>

        {/* Split Hero Card */}
        <div className="mt-4 rounded-[24px] overflow-hidden grid grid-cols-12 min-h-[154px] shadow-[0_8px_24px_rgba(22,70,122,0.1)]">
          <div className="col-span-6 bg-[#16467A] p-4 flex flex-col justify-between">
            <p className="text-[9.5px] font-bold tracking-[0.06em] text-[#A8CBE2] uppercase leading-snug">
              YOUR NEIGHBORHOOD, BREWED.
            </p>
            <h2 className="text-[21px] font-extrabold text-white leading-[1.16] whitespace-pre-line mt-2">
              {cafe.detailHeadline}
            </h2>
          </div>

          <div className="col-span-6 relative bg-[#D4EBF4]">
            <CafeImage
              src={cafe.photo}
              alt={cafe.name}
              className="w-full h-full min-h-[154px]"
            />
            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex justify-end">
              <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#7BB9DF]/95 backdrop-blur-xs text-[#16467A] text-[12px] font-bold shadow-xs tabular-nums whitespace-nowrap">
                <Star className="w-3.5 h-3.5 fill-[#16467A] text-[#16467A]" />
                <span>
                  {cafe.rating.toFixed(1)} ({cafe.reviewCount})
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Address & Hours */}
        <div className="mt-4">
          <p className="text-[14.5px] font-semibold text-[#16467A]">{cafe.address}</p>
          <p className="text-[12.5px] text-[#5B6470] mt-0.5 tabular-nums">
            {cafe.hoursFull} <span className="mx-1.5">•</span> {cafe.distance} away
          </p>
        </div>

        {/* 3 Stat Tiles */}
        <div className="grid grid-cols-3 gap-2.5 mt-4">
          <div className="bg-white rounded-[18px] p-3.5 shadow-[0_2px_10px_rgba(22,70,122,0.04)]">
            <p className="text-[10px] font-bold tracking-[0.06em] text-[#5B6470] uppercase">
              OUTLETS
            </p>
            <p className="text-[13.5px] font-bold text-[#16467A] mt-1.5 tabular-nums">
              {cafe.outletsCount} spots
            </p>
          </div>
          <div className="bg-white rounded-[18px] p-3.5 shadow-[0_2px_10px_rgba(22,70,122,0.04)]">
            <p className="text-[10px] font-bold tracking-[0.06em] text-[#5B6470] uppercase">
              WI-FI
            </p>
            <p className="text-[13.5px] font-bold text-[#16467A] mt-1.5">
              {cafe.wifi}
            </p>
          </div>
          <div className="bg-white rounded-[18px] p-3.5 shadow-[0_2px_10px_rgba(22,70,122,0.04)]">
            <p className="text-[10px] font-bold tracking-[0.06em] text-[#5B6470] uppercase">
              VIBE
            </p>
            <p className="text-[13.5px] font-bold text-[#16467A] mt-1.5">
              {cafe.vibe}
            </p>
          </div>
        </div>

        {/* Find Your People / Check In */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-[18px] font-extrabold text-[#16467A] leading-tight">
              Find your people
            </h3>
            <p className="text-[12.5px] text-[#5B6470] mt-0.5 tabular-nums">
              {cafe.checkedInCount} students checked in
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleCheckIn(cafe.id)}
            className={`px-4 h-[40px] rounded-full text-[13px] font-bold inline-flex items-center gap-1.5 transition-all active:scale-[0.97] cursor-pointer whitespace-nowrap shrink-0 ${
              cafe.userCheckedIn
                ? 'bg-[#16467A] text-white'
                : 'bg-[#D4EBF4] text-[#16467A] hover:bg-[#C4E3F0]'
            }`}
          >
            {cafe.userCheckedIn ? (
              <>
                <Check className="w-4 h-4" strokeWidth={2.5} />
                Checked in
              </>
            ) : (
              'Check in +'
            )}
          </button>
        </div>

        {/* Popular on the Menu */}
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] font-extrabold text-[#16467A]">
              Popular on the menu
            </h3>
            <button
              type="button"
              onClick={() => setShowFullMenu(true)}
              className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#16467A] hover:opacity-75 cursor-pointer whitespace-nowrap"
            >
              Full menu
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
            </button>
          </div>

          <div className="mt-2.5 divide-y divide-[#16467A]/12">
            {displayedPopular.map((item) => (
              <div
                key={item.id}
                className="py-3 flex items-center justify-between text-[14.5px]"
              >
                <span className="font-medium text-[#16467A]">{item.name}</span>
                <span className="font-bold text-[#16467A] tabular-nums">
                  ${item.price.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Student Perk Card */}
        <div className="mt-4 bg-[#D4EBF4] rounded-[24px] p-4">
          <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
            A LITTLE STUDENT PERK
          </p>
          <h3 className="text-[20px] font-extrabold text-[#16467A] leading-tight mt-1">
            {cafe.dealTitle}
          </h3>
          <p className="text-[12.5px] text-[#16467A]/80 mt-1">
            {cafe.dealSubtitle}
          </p>

          <button
            type="button"
            onClick={() => onClaimCoupon(cafe.id)}
            className="mt-3.5 w-full h-[46px] rounded-full bg-[#16467A] hover:bg-[#10355F] text-white text-[14px] font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
          >
            Claim your coupon
            <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>
      </div>

      {/* Full Menu Bottom Sheet */}
      {showFullMenu && (
        <div
          className="absolute inset-0 z-40 bg-[#16467A]/35 backdrop-blur-[2px] flex items-end"
          onClick={() => setShowFullMenu(false)}
        >
          <div
            className="w-full bg-[#FCF5E8] rounded-t-[28px] p-5 max-h-[75%] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-[#16467A]/20 rounded-full mx-auto mb-3" />
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] uppercase">
                  {cafe.name}
                </p>
                <h3 className="text-[20px] font-extrabold text-[#16467A]">
                  Full cafe menu
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowFullMenu(false)}
                aria-label="Close full menu"
                className="min-w-[40px] min-h-[40px] rounded-full bg-white flex items-center justify-center text-[#16467A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto no-scrollbar space-y-2.5 pb-2">
              {cafe.menu.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-[18px] p-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-[14.5px] font-bold text-[#16467A]">
                      {item.name}
                    </p>
                    <p className="text-[12px] text-[#5B6470] mt-0.5">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-[14px] font-bold text-[#16467A] tabular-nums shrink-0">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
