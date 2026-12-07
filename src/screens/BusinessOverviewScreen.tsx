import { useState } from 'react';
import { ChevronLeft, ChevronDown, ArrowRight, ArrowUp, Sparkles } from 'lucide-react';
import {
  ANALYTICS_RANGES,
  AnalyticsRange,
  BusinessCampaign,
} from '../data/sharksipzData';

interface BusinessOverviewScreenProps {
  campaigns: BusinessCampaign[];
  activePlanName: string;
  onSwitchToStudent: () => void;
  onOpenCampaigns: () => void;
  onOpenPlans: () => void;
}

export function BusinessOverviewScreen({
  campaigns,
  activePlanName,
  onSwitchToStudent,
  onOpenCampaigns,
  onOpenPlans,
}: BusinessOverviewScreenProps) {
  const [rangeId, setRangeId] = useState<AnalyticsRange['id']>('30d');
  const [showRangeMenu, setShowRangeMenu] = useState(false);
  const [selectedPointIdx, setSelectedPointIdx] = useState<number | null>(null);

  const range =
    ANALYTICS_RANGES.find((r) => r.id === rangeId) || ANALYTICS_RANGES[0];

  // Chart coordinate math (SVG 280 x 116)
  const chartW = 264;
  const chartH = 96;
  const padX = 12;
  const padTop = 10;
  const padBottom = 10;
  const usableW = chartW - padX * 2;
  const usableH = chartH - padTop - padBottom;

  const coords = range.chartPoints.map((val, idx) => {
    const x =
      padX +
      (idx / Math.max(1, range.chartPoints.length - 1)) * usableW;
    const clamped = Math.max(0, Math.min(50, val));
    const y = padTop + usableH - (clamped / 50) * usableH;
    return { x, y, val };
  });

  const polylinePoints = coords.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="h-full bg-[#FCF5E8] overflow-y-auto no-scrollbar px-5 pt-3 sm:pt-1.5 pb-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
          THE DAILY GRIND
        </p>
        <button
          type="button"
          onClick={onSwitchToStudent}
          aria-label="Return to student mode"
          title="Switch to Student mode"
          className="min-w-[40px] min-h-[40px] -mr-2 flex items-center justify-center rounded-full text-[#16467A] hover:bg-[#16467A]/6 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-[24px] h-[24px]" strokeWidth={2.2} />
        </button>
      </div>

      <h1 className="text-[28px] font-extrabold text-[#16467A] leading-[1.12] tracking-[-0.02em] mt-0.5">
        Your cafe, at a glance.
      </h1>
      <div className="flex items-center justify-between mt-1">
        <p className="text-[13px] text-[#5B6470]">sharksipz / business</p>
        <button
          type="button"
          onClick={onOpenPlans}
          className="inline-flex items-center gap-1 text-[12px] font-bold text-[#16467A] hover:opacity-75 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {activePlanName}
        </button>
      </div>

      {/* Date Range Selector */}
      <div className="relative mt-4">
        <button
          type="button"
          onClick={() => setShowRangeMenu((v) => !v)}
          className="w-full h-[44px] px-4 rounded-[16px] bg-[#E4EEF7] flex items-center justify-between text-[13.5px] cursor-pointer hover:bg-[#D9E7F4] transition-colors"
        >
          <span className="font-bold text-[#16467A]">{range.label}</span>
          <span className="inline-flex items-center gap-1 text-[#5B6470] font-medium tabular-nums">
            {range.dateWindow}
            <ChevronDown className="w-4 h-4 text-[#5B6470]" />
          </span>
        </button>

        {showRangeMenu && (
          <div className="absolute left-0 right-0 top-[50px] z-30 bg-white rounded-[18px] p-1.5 shadow-[0_12px_28px_rgba(22,70,122,0.16)] border border-[#16467A]/10">
            {ANALYTICS_RANGES.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setRangeId(opt.id);
                  setSelectedPointIdx(null);
                  setShowRangeMenu(false);
                }}
                className={`w-full px-3.5 py-2.5 rounded-[12px] flex items-center justify-between text-[13px] cursor-pointer transition-colors ${
                  opt.id === rangeId
                    ? 'bg-[#E4EEF7] font-bold text-[#16467A]'
                    : 'text-[#5B6470] hover:bg-[#FCF5E8]'
                }`}
              >
                <span>{opt.label}</span>
                <span className="text-[12px] tabular-nums">{opt.dateWindow}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Two KPI Cards */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="bg-white rounded-[22px] p-4 shadow-[0_4px_14px_rgba(22,70,122,0.04)]">
          <p className="text-[12.5px] font-medium text-[#5B6470]">Student visits</p>
          <p className="text-[36px] font-extrabold text-[#16467A] leading-none tracking-[-0.02em] mt-2 tabular-nums">
            {range.studentVisits}
          </p>
          <p className="text-[11.5px] font-bold text-[#16467A] mt-2.5 inline-flex items-center gap-0.5 tabular-nums">
            <ArrowUp className="w-3 h-3" strokeWidth={2.5} />
            {range.visitsDelta}
          </p>
        </div>

        <div className="bg-white rounded-[22px] p-4 shadow-[0_4px_14px_rgba(22,70,122,0.04)]">
          <p className="text-[12.5px] font-medium text-[#5B6470]">Return rate</p>
          <p className="text-[36px] font-extrabold text-[#16467A] leading-none tracking-[-0.02em] mt-2 tabular-nums">
            {range.returnRate}%
          </p>
          <p className="text-[11.5px] font-bold text-[#16467A] mt-2.5 inline-flex items-center gap-0.5 tabular-nums">
            <ArrowUp className="w-3 h-3" strokeWidth={2.5} />
            {range.returnDelta}
          </p>
        </div>
      </div>

      {/* Returning Students Line Chart Card */}
      <div className="mt-4 bg-white rounded-[24px] p-5 shadow-[0_4px_16px_rgba(22,70,122,0.05)]">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-[19px] font-extrabold text-[#16467A] leading-tight">
              They’re coming back.
            </h2>
            <p className="text-[12.5px] text-[#5B6470] mt-0.5">
              Weekly returning students
            </p>
          </div>
          {selectedPointIdx !== null && coords[selectedPointIdx] && (
            <span className="px-2.5 py-1 rounded-full bg-[#E4EEF7] text-[#16467A] text-[11.5px] font-bold tabular-nums">
              Week {selectedPointIdx + 1}: {coords[selectedPointIdx].val}%
            </span>
          )}
        </div>

        <div className="mt-4 flex items-stretch gap-2">
          {/* Y-axis labels */}
          <div className="flex flex-col justify-between text-[11px] font-medium text-[#5B6470] tabular-nums py-[4px] shrink-0">
            <span>50%</span>
            <span>25%</span>
            <span>0%</span>
          </div>

          {/* Interactive SVG Chart */}
          <div className="flex-1 min-w-0">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-[104px] overflow-visible"
              role="img"
              aria-label="Weekly returning students percentage trend"
            >
              {/* Horizontal Grid Lines */}
              {[padTop, padTop + usableH / 2, padTop + usableH].map((yPos, i) => (
                <line
                  key={i}
                  x1={0}
                  y1={yPos}
                  x2={chartW}
                  y2={yPos}
                  stroke="#E7ECF2"
                  strokeWidth="1.2"
                />
              ))}

              {/* Trend Polyline */}
              <polyline
                fill="none"
                stroke="#436C98"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
              />

              {/* Interactive Data Points */}
              {coords.map((pt, idx) => {
                const isSelected = selectedPointIdx === idx;
                return (
                  <g
                    key={idx}
                    onClick={() =>
                      setSelectedPointIdx(isSelected ? null : idx)
                    }
                    className="cursor-pointer"
                  >
                    <circle cx={pt.x} cy={pt.y} r="13" fill="transparent" />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? '6.5' : '4.5'}
                      fill={isSelected ? '#16467A' : '#436C98'}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}
            </svg>

            <div className="flex items-center justify-between text-[11px] font-medium text-[#5B6470] mt-1.5 px-1 tabular-nums">
              <span>{range.xLabels[0]}</span>
              <span>{range.xLabels[1]}</span>
              <span>{range.xLabels[2]}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Promotions */}
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] font-extrabold text-[#16467A]">
            Top promotions
          </h2>
          <button
            type="button"
            onClick={onOpenCampaigns}
            className="inline-flex items-center gap-1 text-[13px] font-bold text-[#16467A] hover:opacity-75 cursor-pointer"
          >
            View all
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </button>
        </div>

        <div className="mt-3 space-y-2.5">
          {campaigns.map((camp) => (
            <button
              key={camp.id}
              type="button"
              onClick={onOpenCampaigns}
              className="w-full text-left bg-white rounded-[22px] p-3.5 shadow-[0_3px_12px_rgba(22,70,122,0.04)] flex items-center justify-between gap-3 hover:bg-[#FFFFFF]/90 active:scale-[0.99] transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-[14px] bg-[#D4EBF4] text-[#16467A] flex items-center justify-center font-extrabold text-[18px] shrink-0">
                  {camp.dealType === 'percent' ? '%' : '$'}
                </div>
                <div className="min-w-0">
                  <p className="text-[14.5px] font-extrabold text-[#16467A] truncate">
                    {camp.headline}
                  </p>
                  <p className="text-[12.5px] text-[#5B6470] truncate mt-0.5">
                    {camp.subtitle}
                  </p>
                </div>
              </div>

              <span className="text-[13px] font-bold text-[#16467A] tabular-nums whitespace-nowrap shrink-0">
                {camp.uses} uses
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
