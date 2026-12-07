import { useState } from 'react';
import { Heart, Check } from 'lucide-react';

interface ChoosePlanScreenProps {
  onClose: () => void;
  onStartTrial: (billing: 'monthly' | 'annual') => void;
}

export function ChoosePlanScreen({
  onClose,
  onStartTrial,
}: ChoosePlanScreenProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  const plusPrice = billing === 'monthly' ? '$99.99' : '$79.99';
  const renewalText =
    billing === 'monthly'
      ? '14 days free, then $99.99/month. Cancel anytime.'
      : '14 days free, then $79.99/month billed annually. Cancel anytime.';

  return (
    <div className="h-full bg-[#FCF5E8] flex flex-col px-5 pt-3 sm:pt-1.5 pb-5 overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
          GROW WITH SHARKSIPZ
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Return to business overview"
          title="Back to Business Overview"
          className="min-w-[40px] min-h-[40px] -mr-2 flex items-center justify-center rounded-full text-[#16467A] hover:bg-[#16467A]/6 transition-colors cursor-pointer"
        >
          <Heart className="w-[22px] h-[22px]" strokeWidth={2} />
        </button>
      </div>

      <h1 className="text-[28px] font-extrabold text-[#16467A] leading-[1.12] tracking-[-0.02em] mt-0.5">
        Local love. More often.
      </h1>
      <p className="text-[13px] text-[#5B6470] mt-1">sharksipz / business</p>
      <p className="text-[15px] text-[#5B6470] mt-2">
        Turn first visits into favorite rituals.
      </p>

      {/* Billing Segmented Toggle */}
      <div className="mt-4 p-1 rounded-[16px] bg-[#E4EEF7] grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => setBilling('monthly')}
          className={`h-[40px] rounded-[12px] text-[13.5px] font-bold transition-all cursor-pointer whitespace-nowrap ${
            billing === 'monthly'
              ? 'bg-white text-[#16467A] shadow-xs'
              : 'text-[#5B6470] hover:text-[#16467A]'
          }`}
        >
          Monthly
        </button>
        <button
          type="button"
          onClick={() => setBilling('annual')}
          className={`h-[40px] rounded-[12px] text-[13.5px] font-bold transition-all cursor-pointer whitespace-nowrap ${
            billing === 'annual'
              ? 'bg-white text-[#16467A] shadow-xs'
              : 'text-[#5B6470] hover:text-[#16467A]'
          }`}
        >
          Annual · save 20%
        </button>
      </div>

      {/* Starter Card */}
      <div className="mt-4 bg-white rounded-[24px] p-5 shadow-[0_4px_16px_rgba(22,70,122,0.04)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[21px] font-extrabold text-[#16467A] leading-tight">
              Starter
            </h2>
            <p className="text-[13.5px] text-[#5B6470] mt-1">
              Your place on the map.
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-[32px] font-extrabold text-[#16467A] leading-none tabular-nums">
              $0
            </p>
            <p className="text-[12px] text-[#5B6470] mt-1">/ month</p>
          </div>
        </div>
        <p className="text-[13px] font-semibold text-[#16467A] mt-3.5">
          Cafe listing · Menu · 1 active deal
        </p>
      </div>

      {/* Neighborhood Plus Card */}
      <div className="mt-4 bg-[#16467A] rounded-[26px] p-5 text-white shadow-[0_12px_30px_rgba(22,70,122,0.22)]">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-[23px] font-extrabold leading-[1.12]">
            Neighborhood
            <br />
            Plus
          </h2>
          <span className="px-3 py-1.5 rounded-full bg-[#D4EBF4] text-[#16467A] text-[10px] font-extrabold tracking-[0.04em] uppercase whitespace-nowrap shrink-0">
            FOR GROWING CAFES
          </span>
        </div>

        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="text-[44px] font-extrabold leading-none tracking-[-0.02em] tabular-nums">
            {plusPrice}
          </span>
          <span className="text-[14.5px] text-white/75 font-medium">/ month</span>
        </div>

        <p className="text-[14.5px] text-white/90 font-medium mt-3">
          More regulars. Less guesswork.
        </p>

        <ul className="mt-4 space-y-2.5 text-[14px] text-white/95">
          {[
            'Unlimited campaigns & deals',
            'Retention insights & reporting',
            'Direct student messaging',
            'Featured in nearby discovery',
          ].map((perk) => (
            <li key={perk} className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#D4EBF4] shrink-0" strokeWidth={2.5} />
              <span>{perk}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Trial Note */}
      <div className="mt-4 bg-[#E4EEF7] rounded-[20px] p-4">
        <p className="text-[13.5px] font-bold text-[#16467A]">
          Your next regular is around the corner.
        </p>
        <p className="text-[12.5px] text-[#5B6470] mt-1 leading-snug">
          {renewalText}
          <br />
          No charge today. We’ll remind you before it ends.
        </p>
      </div>

      {/* CTA */}
      <div className="mt-auto pt-4">
        <button
          type="button"
          onClick={() => onStartTrial(billing)}
          className="w-full h-[52px] rounded-[18px] bg-[#16467A] hover:bg-[#10355F] text-white text-[15px] font-bold transition-all active:scale-[0.98] cursor-pointer shadow-[0_6px_18px_rgba(22,70,122,0.18)]"
        >
          Start 14-day free trial
        </button>
      </div>
    </div>
  );
}
