import { useState } from 'react';
import { ChevronLeft, ChevronDown } from 'lucide-react';
import { BusinessCampaign } from '../data/sharksipzData';

interface CreateCampaignScreenProps {
  onBack: () => void;
  onSaveDraft: () => void;
  onLaunchCampaign: (campaign: BusinessCampaign) => void;
}

const AUDIENCE_OPTIONS = [
  'Verified Long Beach students',
  'CSULB students only',
  'Returning study regulars',
];

export function CreateCampaignScreen({
  onBack,
  onSaveDraft,
  onLaunchCampaign,
}: CreateCampaignScreenProps) {
  const [name, setName] = useState('Finals fuel');
  const [dealType, setDealType] = useState<'percent' | 'fixed'>('percent');
  const [discount, setDiscount] = useState('15%');
  const [limit, setLimit] = useState('100 students');
  const [startDate, setStartDate] = useState('Jun 24, 2025');
  const [endDate, setEndDate] = useState('Jun 30, 2025');
  const [audience, setAudience] = useState(AUDIENCE_OPTIONS[0]);

  const handleDealTypeSwitch = (nextType: 'percent' | 'fixed') => {
    setDealType(nextType);
    if (nextType === 'fixed' && discount.includes('%')) {
      setDiscount('$2');
    } else if (nextType === 'percent' && discount.includes('$')) {
      setDiscount('15%');
    }
  };

  const compactRange = (() => {
    const startPart = startDate.split(',')[0]?.trim() || startDate;
    const endDay = endDate.split(',')[0]?.trim().split(' ').pop() || endDate;
    return `${startPart}–${endDay}`;
  })();

  const limitNumber = limit.match(/\d+/)?.[0] || '100';
  const cleanDiscount = discount.trim() || (dealType === 'percent' ? '15%' : '$2');
  const cleanName = name.trim() || 'Student perk';

  const handleLaunch = () => {
    const newCampaign: BusinessCampaign = {
      id: `camp-${Date.now()}`,
      name: cleanName,
      headline: cleanName,
      subtitle: `${cleanDiscount} off · ${compactRange}`,
      dealType,
      discountValue: cleanDiscount,
      redemptionLimit: limit,
      startDate,
      endDate,
      audience,
      uses: 1,
    };
    onLaunchCampaign(newCampaign);
  };

  return (
    <div className="h-full bg-[#FCF5E8] flex flex-col px-5 pt-3 sm:pt-1.5 pb-5 overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
          CAMPAIGNS
        </p>
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to overview"
          className="min-w-[40px] min-h-[40px] -mr-2 flex items-center justify-center rounded-full text-[#16467A] hover:bg-[#16467A]/6 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-[24px] h-[24px]" strokeWidth={2.2} />
        </button>
      </div>

      <h1 className="text-[28px] font-extrabold text-[#16467A] leading-[1.12] tracking-[-0.02em] mt-0.5">
        Make their day.
      </h1>
      <p className="text-[13px] text-[#5B6470] mt-1">sharksipz / business</p>

      {/* Subheader Row */}
      <div className="flex items-center justify-between mt-3.5">
        <span className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
          NEW CAMPAIGN
        </span>
        <button
          type="button"
          onClick={onSaveDraft}
          className="text-[13px] font-bold text-[#16467A] hover:opacity-75 cursor-pointer"
        >
          Save draft
        </button>
      </div>

      {/* Form Fields */}
      <div className="mt-3.5 space-y-3.5">
        <div>
          <label
            htmlFor="campaign-name"
            className="block text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] uppercase mb-1.5"
          >
            CAMPAIGN NAME
          </label>
          <input
            id="campaign-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-[46px] px-4 rounded-[16px] bg-white text-[14.5px] font-medium text-[#16467A] shadow-[0_2px_8px_rgba(22,70,122,0.03)] border border-[#16467A]/8 focus:outline-none focus:border-[#16467A]/40"
          />
        </div>

        <div>
          <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] uppercase mb-1.5">
            DEAL TYPE
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleDealTypeSwitch('percent')}
              className={`h-[46px] rounded-[16px] text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                dealType === 'percent'
                  ? 'bg-[#16467A] text-white shadow-[0_4px_12px_rgba(22,70,122,0.2)]'
                  : 'bg-white text-[#16467A] border border-[#16467A]/8'
              }`}
            >
              <span>%</span>
              <span>Percentage off</span>
            </button>

            <button
              type="button"
              onClick={() => handleDealTypeSwitch('fixed')}
              className={`h-[46px] rounded-[16px] text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                dealType === 'fixed'
                  ? 'bg-[#16467A] text-white shadow-[0_4px_12px_rgba(22,70,122,0.2)]'
                  : 'bg-white text-[#16467A] border border-[#16467A]/8'
              }`}
            >
              <span>$</span>
              <span>Fixed amount</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor="campaign-discount"
              className="block text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] uppercase mb-1.5"
            >
              DISCOUNT
            </label>
            <input
              id="campaign-discount"
              type="text"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className="w-full h-[46px] px-4 rounded-[16px] bg-white text-[14.5px] font-medium text-[#16467A] tabular-nums border border-[#16467A]/8 focus:outline-none focus:border-[#16467A]/40"
            />
          </div>

          <div>
            <label
              htmlFor="campaign-limit"
              className="block text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] uppercase mb-1.5"
            >
              REDEMPTION LIMIT
            </label>
            <input
              id="campaign-limit"
              type="text"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              className="w-full h-[46px] px-4 rounded-[16px] bg-white text-[14.5px] font-medium text-[#16467A] tabular-nums border border-[#16467A]/8 focus:outline-none focus:border-[#16467A]/40"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor="campaign-start"
              className="block text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] uppercase mb-1.5"
            >
              START DATE
            </label>
            <input
              id="campaign-start"
              type="text"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full h-[46px] px-4 rounded-[16px] bg-white text-[14px] font-medium text-[#16467A] tabular-nums border border-[#16467A]/8 focus:outline-none focus:border-[#16467A]/40"
            />
          </div>

          <div>
            <label
              htmlFor="campaign-end"
              className="block text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] uppercase mb-1.5"
            >
              END DATE
            </label>
            <input
              id="campaign-end"
              type="text"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full h-[46px] px-4 rounded-[16px] bg-white text-[14px] font-medium text-[#16467A] tabular-nums border border-[#16467A]/8 focus:outline-none focus:border-[#16467A]/40"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="campaign-audience"
            className="block text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] uppercase mb-1.5"
          >
            AUDIENCE
          </label>
          <div className="relative">
            <select
              id="campaign-audience"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full h-[46px] pl-4 pr-10 rounded-[16px] bg-white text-[14px] font-medium text-[#16467A] border border-[#16467A]/8 appearance-none focus:outline-none focus:border-[#16467A]/40 cursor-pointer"
            >
              {AUDIENCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#16467A] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Live Student Preview */}
        <div className="pt-1">
          <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] uppercase mb-1.5">
            STUDENT PREVIEW
          </p>
          <div className="bg-[#D4EBF4] rounded-[22px] p-4">
            <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
              THE DAILY GRIND
            </p>
            <p className="text-[21px] font-extrabold text-[#16467A] leading-tight mt-1">
              {cleanDiscount} off. You’ve earned it.
            </p>
            <p className="text-[13.5px] font-semibold text-[#16467A] mt-1">
              {cleanName} · {compactRange}
            </p>
            <p className="text-[12px] text-[#5B6470] mt-1 tabular-nums">
              {limitNumber} available · One per student
            </p>
          </div>
        </div>
      </div>

      {/* Primary Launch Button */}
      <div className="mt-auto pt-4">
        <button
          type="button"
          onClick={handleLaunch}
          className="w-full h-[52px] rounded-[18px] bg-[#16467A] hover:bg-[#10355F] text-white text-[15px] font-bold transition-all active:scale-[0.98] cursor-pointer shadow-[0_6px_18px_rgba(22,70,122,0.18)]"
        >
          Launch campaign
        </button>
      </div>
    </div>
  );
}
