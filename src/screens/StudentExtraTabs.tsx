import { ArrowRight, Check, Heart, Star, Store, Sparkles } from 'lucide-react';
import { Cafe } from '../data/sharksipzData';
import { CafeImage } from '../components/CafeImage';

interface DealsTabScreenProps {
  cafes: Cafe[];
  onRedeemCafe: (cafeId: string) => void;
  onOpenCafe: (cafeId: string) => void;
}

export function DealsTabScreen({
  cafes,
  onRedeemCafe,
  onOpenCafe,
}: DealsTabScreenProps) {
  return (
    <div className="h-full bg-[#FCF5E8] overflow-y-auto no-scrollbar px-5 pt-3 sm:pt-1.5 pb-6">
      <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
        STUDENT PERKS
      </p>
      <h1 className="text-[28px] font-extrabold text-[#16467A] leading-[1.12] tracking-[-0.02em] mt-1">
        Today’s coffee deals.
      </h1>
      <p className="text-[13px] text-[#5B6470] mt-1">sharksipz / student</p>

      <div className="mt-4 space-y-3">
        {cafes.map((cafe, idx) => (
          <div
            key={cafe.id}
            className={`rounded-[24px] p-4 ${
              idx === 0
                ? 'bg-[#D4EBF4]'
                : 'bg-white shadow-[0_4px_16px_rgba(22,70,122,0.06)]'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
                  {cafe.neighborhood} · {cafe.distance}
                </p>
                <h2 className="text-[18px] font-extrabold text-[#16467A] leading-tight mt-1">
                  {cafe.dealTitle}
                </h2>
                <p className="text-[12.5px] text-[#5B6470] mt-0.5">
                  {cafe.fullLocationName}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#16467A] text-white text-[12px] font-bold whitespace-nowrap shrink-0 tabular-nums">
                {cafe.dealPercentLabel}
              </span>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onOpenCafe(cafe.id)}
                className="text-[12.5px] font-semibold text-[#5B6470] hover:text-[#16467A] cursor-pointer"
              >
                Cafe details
              </button>
              <button
                type="button"
                onClick={() => onRedeemCafe(cafe.id)}
                className="inline-flex items-center gap-1.5 px-4 h-[38px] rounded-full bg-[#16467A] text-white text-[12.5px] font-bold active:scale-[0.97] transition-transform cursor-pointer whitespace-nowrap"
              >
                Show code
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface SavedTabScreenProps {
  cafes: Cafe[];
  onToggleSave: (cafeId: string) => void;
  onOpenCafe: (cafeId: string) => void;
  onGoExplore: () => void;
}

export function SavedTabScreen({
  cafes,
  onToggleSave,
  onOpenCafe,
  onGoExplore,
}: SavedTabScreenProps) {
  const savedCafes = cafes.filter((c) => c.saved);

  return (
    <div className="h-full bg-[#FCF5E8] overflow-y-auto no-scrollbar px-5 pt-3 sm:pt-1.5 pb-6">
      <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
        YOUR STUDY LIST
      </p>
      <h1 className="text-[28px] font-extrabold text-[#16467A] leading-[1.12] tracking-[-0.02em] mt-1">
        Saved spots.
      </h1>
      <p className="text-[13px] text-[#5B6470] mt-1">sharksipz / student</p>

      {savedCafes.length === 0 ? (
        <div className="mt-6 bg-white rounded-[24px] p-6 text-center shadow-[0_4px_16px_rgba(22,70,122,0.06)]">
          <Heart className="w-7 h-7 text-[#16467A]/40 mx-auto" />
          <h2 className="text-[17px] font-bold text-[#16467A] mt-3">
            No saved cafes yet
          </h2>
          <p className="text-[13px] text-[#5B6470] mt-1">
            Tap the heart on any cafe detail page to bookmark your favorite study tables.
          </p>
          <button
            type="button"
            onClick={onGoExplore}
            className="mt-4 px-5 h-[42px] rounded-full bg-[#16467A] text-white text-[13px] font-bold cursor-pointer"
          >
            Explore Long Beach
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {savedCafes.map((cafe) => (
            <div
              key={cafe.id}
              onClick={() => onOpenCafe(cafe.id)}
              className="bg-white rounded-[22px] p-3.5 shadow-[0_4px_16px_rgba(22,70,122,0.06)] flex items-center gap-3.5 cursor-pointer active:scale-[0.99] transition-transform"
            >
              <div className="w-[76px] h-[76px] rounded-[16px] overflow-hidden shrink-0">
                <CafeImage src={cafe.photo} alt={cafe.name} className="w-full h-full" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-[16px] font-extrabold text-[#16467A] truncate">
                    {cafe.name}
                  </h2>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(cafe.id);
                    }}
                    aria-label={`Remove ${cafe.name} from saved`}
                    className="p-1.5 -mr-1.5 -mt-1 text-[#16467A] cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-[#16467A]" />
                  </button>
                </div>
                <p className="text-[12px] text-[#5B6470] flex items-center gap-1 tabular-nums">
                  <Star className="w-3 h-3 fill-[#5B6470] text-[#5B6470]" />
                  <span>{cafe.rating.toFixed(1)}</span>
                  <span>·</span>
                  <span>{cafe.outletsCount} outlets</span>
                  <span>·</span>
                  <span>{cafe.distance}</span>
                </p>
                <p className="text-[12.5px] font-bold text-[#16467A] mt-1.5 truncate">
                  {cafe.dealTitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface YouTabScreenProps {
  savedCount: number;
  checkInCount: number;
  onSwitchToBusiness: () => void;
  onOpenBusinessPlans: () => void;
}

export function YouTabScreen({
  savedCount,
  checkInCount,
  onSwitchToBusiness,
  onOpenBusinessPlans,
}: YouTabScreenProps) {
  return (
    <div className="h-full bg-[#FCF5E8] overflow-y-auto no-scrollbar px-5 pt-3 sm:pt-1.5 pb-6">
      <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
        STUDENT PROFILE
      </p>
      <h1 className="text-[28px] font-extrabold text-[#16467A] leading-[1.12] tracking-[-0.02em] mt-1">
        Allison Tan.
      </h1>
      <p className="text-[13px] text-[#5B6470] mt-1">sharksipz / student</p>

      {/* Verified CSULB Card */}
      <div className="mt-4 bg-[#16467A] rounded-[24px] p-5 text-white shadow-[0_8px_24px_rgba(22,70,122,0.16)]">
        <div className="flex items-center justify-between">
          <span className="text-[10.5px] font-bold tracking-[0.06em] text-[#A8CBE2] uppercase">
            CSULB VERIFIED PASS
          </span>
          <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#D4EBF4]">
            Active
            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
          </span>
        </div>
        <p className="text-[22px] font-extrabold mt-2">Allison Tan</p>
        <p className="text-[13px] text-white/80 mt-0.5">
          allison.tan01@student.csulb.edu
        </p>

        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/15">
          <div>
            <p className="text-[11px] text-[#A8CBE2]">Saved cafes</p>
            <p className="text-[20px] font-extrabold tabular-nums mt-0.5">
              {savedCount}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#A8CBE2]">Active check-ins</p>
            <p className="text-[20px] font-extrabold tabular-nums mt-0.5">
              {checkInCount}
            </p>
          </div>
        </div>
      </div>

      {/* In-App Persona Switcher for Cafe Owners */}
      <div className="mt-5 bg-white rounded-[24px] p-4 shadow-[0_4px_16px_rgba(22,70,122,0.06)]">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-[#D4EBF4] text-[#16467A] flex items-center justify-center shrink-0">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[15px] font-extrabold text-[#16467A]">
              Own a Long Beach cafe?
            </p>
            <p className="text-[12.5px] text-[#5B6470]">
              Switch to The Daily Grind business dashboard
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSwitchToBusiness}
          className="mt-3.5 w-full h-[46px] rounded-full bg-[#16467A] hover:bg-[#10355F] text-white text-[13.5px] font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
        >
          Switch to Cafe Owner mode
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onOpenBusinessPlans}
          className="mt-2.5 w-full h-[42px] rounded-full bg-[#E4EEF7] hover:bg-[#D7E5F2] text-[#16467A] text-[13px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Explore Sharksipz business plans
        </button>
      </div>
    </div>
  );
}
