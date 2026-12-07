import { ChevronLeft, Check } from 'lucide-react';
import { Cafe } from '../data/sharksipzData';

interface RedeemDealScreenProps {
  cafe: Cafe;
  onBack: () => void;
  onBackToExplore: () => void;
  onCopyCode: (code: string) => void;
}

export function RedeemDealScreen({
  cafe,
  onBack,
  onBackToExplore,
  onCopyCode,
}: RedeemDealScreenProps) {
  return (
    <div className="h-full bg-[#FCF5E8] flex flex-col px-5 pt-3 sm:pt-1.5 pb-5 overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
          STUDENT PERK
        </p>
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="min-w-[40px] min-h-[40px] -mr-2 flex items-center justify-center rounded-full text-[#16467A] hover:bg-[#16467A]/6 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-[24px] h-[24px]" strokeWidth={2.2} />
        </button>
      </div>

      <h1 className="text-[28px] font-extrabold text-[#16467A] leading-[1.12] tracking-[-0.02em] mt-0.5">
        A little pick-me-up.
      </h1>
      <p className="text-[13px] text-[#5B6470] mt-1">sharksipz / student</p>

      {/* Coupon Ticket Card */}
      <div className="mt-4 bg-white rounded-[26px] shadow-[0_8px_28px_rgba(22,70,122,0.08)] overflow-hidden">
        {/* Top Navy Header */}
        <div className="bg-[#16467A] px-6 py-6 rounded-b-[26px]">
          <p className="text-[11px] font-bold tracking-[0.06em] text-[#A8CBE2] uppercase">
            THE DAILY DIVE
          </p>
          <p className="text-[42px] font-extrabold text-white leading-none tracking-[-0.02em] mt-2">
            {cafe.dealPercentLabel}
          </p>
          <p className="text-[15px] font-medium text-white/90 mt-2">
            {cafe.fullLocationName}
          </p>
        </div>

        {/* Lower Code Body */}
        <div className="px-6 pt-6 pb-5 text-center">
          <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
            READY WHEN YOU ARE
          </p>

          <button
            type="button"
            onClick={() => onCopyCode(cafe.couponCode)}
            title="Tap to copy code"
            className="mt-2 inline-block text-[40px] font-extrabold tracking-[0.06em] text-[#16467A] tabular-nums hover:opacity-80 active:scale-[0.98] transition-all cursor-pointer"
          >
            {cafe.couponCode}
          </button>

          <p className="text-[13px] text-[#5B6470] mt-1">
            Show this code at the counter
          </p>

          {/* Dashed Voucher Divider */}
          <div className="border-t border-dashed border-[#16467A]/20 my-5" />

          <div className="flex items-center justify-between text-[12px]">
            <span className="font-bold tracking-[0.04em] text-[#5B6470] uppercase">
              ALLISON TAN
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-[#16467A]">
              Verified student
              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
          </div>
        </div>
      </div>

      {/* Barista Instructions */}
      <div className="mt-5">
        <h2 className="text-[21px] font-extrabold text-[#16467A] leading-tight">
          Make it a coffee break.
        </h2>
        <p className="text-[13.5px] text-[#5B6470] mt-1.5 leading-relaxed">
          Your barista will enter the code to apply your discount. No need to tap anything else.
        </p>
      </div>

      {/* Good to Know Box */}
      <div className="mt-4 bg-[#E4EEF7] rounded-[20px] p-4">
        <p className="text-[13px] font-bold text-[#16467A]">Good to know</p>
        <p className="text-[12.5px] text-[#5B6470] mt-1 leading-snug">
          {cafe.couponTerms}
          <br />
          One coffee per student. Cannot be combined.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="mt-auto pt-5">
        <button
          type="button"
          onClick={onBackToExplore}
          className="w-full h-[52px] rounded-[18px] bg-[#16467A] hover:bg-[#10355F] text-white text-[15px] font-bold transition-all active:scale-[0.98] cursor-pointer shadow-[0_6px_18px_rgba(22,70,122,0.18)]"
        >
          Back to explore
        </button>
      </div>
    </div>
  );
}
