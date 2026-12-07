import { useState, useMemo } from 'react';
import { Bell, Search, ArrowRight, Star, X } from 'lucide-react';
import { Cafe } from '../data/sharksipzData';
import { CafeImage } from '../components/CafeImage';

type ExploreFilter = 'near' | 'outlets' | 'deals';

interface ExploreScreenProps {
  cafes: Cafe[];
  selectedCafeId: string;
  onSelectCafe: (cafeId: string) => void;
  onOpenCafeDetail: (cafeId: string) => void;
  onSwitchToBusiness: () => void;
}

export function ExploreScreen({
  cafes,
  selectedCafeId,
  onSelectCafe,
  onOpenCafeDetail,
  onSwitchToBusiness,
}: ExploreScreenProps) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<ExploreFilter>('near');
  const [showNotifications, setShowNotifications] = useState(false);

  const filteredCafes = useMemo(() => {
    return cafes.filter((cafe) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        cafe.name.toLowerCase().includes(q) ||
        cafe.neighborhood.toLowerCase().includes(q) ||
        cafe.dealTitle.toLowerCase().includes(q) ||
        cafe.menu.some((m) => m.name.toLowerCase().includes(q));

      if (!matchesQuery) return false;
      if (activeFilter === 'outlets') return cafe.outletsCount >= 10;
      if (activeFilter === 'deals') return cafe.hasStudentDeal;
      return true;
    });
  }, [cafes, query, activeFilter]);

  const featuredCafe =
    filteredCafes.find((c) => c.id === selectedCafeId) ||
    filteredCafes[0] ||
    cafes[0];

  return (
    <div className="flex flex-col h-full bg-[#FCF5E8] relative">
      {/* Top Header + Search + Filters */}
      <div className="px-5 pt-3 sm:pt-1.5 pb-3.5 shrink-0 z-20 bg-[#FCF5E8]">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
              GOOD MORNING, ALLISON
            </p>
            <h1 className="text-[28px] font-extrabold text-[#16467A] leading-[1.12] tracking-[-0.02em] mt-1">
              Chart your study spot.
            </h1>
            <button
              type="button"
              onClick={onSwitchToBusiness}
              title="Tap to preview Cafe Owner mode"
              className="text-[13px] text-[#5B6470] hover:text-[#16467A] transition-colors mt-1 cursor-pointer"
            >
              sharksipz / student
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowNotifications((v) => !v)}
            aria-label="Notifications"
            className="relative min-w-[42px] min-h-[42px] -mr-2 flex items-center justify-center rounded-full text-[#16467A] hover:bg-[#16467A]/6 transition-colors cursor-pointer"
          >
            <Bell className="w-[22px] h-[22px]" strokeWidth={1.9} />
            <span className="sr-only">Toggle notifications</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="mt-3.5 relative">
          <div className="flex items-center gap-3 bg-white rounded-[16px] h-[46px] px-4 shadow-[0_2px_10px_rgba(22,70,122,0.04)] border border-[#16467A]/6 focus-within:border-[#16467A]/35 transition-colors">
            <Search className="w-[18px] h-[18px] text-[#16467A] shrink-0" strokeWidth={2.1} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cafes, neighborhoods, good coffee"
              aria-label="Search cafes, neighborhoods, or coffee"
              className="w-full bg-transparent text-[14px] text-[#16467A] placeholder:text-[#6B737E] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="p-1 text-[#5B6470] hover:text-[#16467A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 mt-3 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'near', label: 'Near CSULB' },
              { id: 'outlets', label: 'Outlets' },
              { id: 'deals', label: 'Student deals' },
            ] as const
          ).map((f) => {
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer min-h-[38px] ${
                  active
                    ? 'bg-[#16467A] text-white shadow-[0_3px_10px_rgba(22,70,122,0.2)]'
                    : 'bg-white text-[#16467A] border border-[#16467A]/8 hover:bg-[#E4EEF7]/60'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightweight Notification Popover */}
      {showNotifications && (
        <div className="absolute top-[56px] right-4 left-4 z-40 bg-white rounded-[22px] p-4 shadow-[0_14px_36px_rgba(22,70,122,0.18)] border border-[#16467A]/10">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[12px] font-bold tracking-wide text-[#16467A] uppercase">
              Nearby alerts
            </span>
            <button
              type="button"
              onClick={() => setShowNotifications(false)}
              className="text-xs font-semibold text-[#5B6470] hover:text-[#16467A] cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="space-y-2.5 text-[13px]">
            <button
              type="button"
              onClick={() => {
                setShowNotifications(false);
                onOpenCafeDetail('good-time');
              }}
              className="w-full text-left p-2.5 rounded-xl bg-[#FCF5E8] hover:bg-[#F3E9D6] transition-colors cursor-pointer"
            >
              <p className="font-bold text-[#16467A]">Good Time · 20% off first coffee</p>
              <p className="text-[#5B6470] text-[12px] mt-0.5">
                Quiet now with 12 open outlets near Belmont Heights.
              </p>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowNotifications(false);
                onOpenCafeDetail('philz-2nd');
              }}
              className="w-full text-left p-2.5 rounded-xl bg-[#E4EEF7]/60 hover:bg-[#E4EEF7] transition-colors cursor-pointer"
            >
              <p className="font-bold text-[#16467A]">8 CSULB students at Philz on 2nd</p>
              <p className="text-[#5B6470] text-[12px] mt-0.5">
                Open until 8 pm · Fast & free Wi-Fi.
              </p>
            </button>
          </div>
        </div>
      )}

      {/* Stylized Long Beach Map Area */}
      <div className="relative flex-1 min-h-[210px] w-full overflow-hidden bg-[#E9EFF5]">
        {/* Crisp Vector Long Beach Neighborhood Map */}
        <svg
          viewBox="0 0 393 340"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <rect width="393" height="340" fill="#E9EFF5" />

          {/* Recreation Park warm beige block */}
          <rect x="252" y="16" width="124" height="114" rx="28" fill="#D5CBC2" />

          {/* Long Beach Coastline Ocean Band */}
          <path d="M0 295 L393 295 L393 340 L0 340 Z" fill="#4799AC" />

          {/* Street Grid - Diagonal & Coastal Long Beach avenues */}
          <g stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round">
            {/* Horizontal-ish diagonal boulevards */}
            <line x1="-15" y1="8" x2="410" y2="112" />
            <line x1="-15" y1="68" x2="410" y2="176" />
            <line x1="-15" y1="132" x2="410" y2="238" />
            <line x1="-15" y1="204" x2="410" y2="306" />
            <line x1="-15" y1="264" x2="410" y2="345" />

            {/* Cross streets */}
            <line x1="36" y1="-10" x2="128" y2="340" />
            <line x1="126" y1="-10" x2="226" y2="340" />
            <line x1="214" y1="-10" x2="318" y2="340" />
            <line x1="308" y1="-10" x2="405" y2="310" />
          </g>

          {/* Subtle thinner secondary road lines */}
          <g stroke="#FFFFFF" strokeWidth="4" opacity="0.85">
            <line x1="172" y1="30" x2="255" y2="310" />
            <line x1="-10" y1="170" x2="395" y2="274" />
          </g>
        </svg>

        {/* Map Typography Labels */}
        <span className="absolute top-[10%] left-[28%] text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] pointer-events-none">
          BELMONT HEIGHTS
        </span>
        <span className="absolute top-[16%] left-[72%] text-[11px] font-medium leading-tight text-[#4D555F] pointer-events-none">
          Recreation
          <br />
          Park
        </span>
        <span className="absolute top-[52%] left-[7%] text-[11px] font-medium text-[#5B6470] pointer-events-none">
          E 4th St
        </span>
        <span className="absolute top-[74%] left-[60%] text-[12px] font-extrabold tracking-[0.05em] text-[#16467A] pointer-events-none">
          LONG BEACH
        </span>

        {/* Student Current Location Dot */}
        <div
          className="absolute left-[48%] top-[71%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        >
          <div className="w-8 h-8 rounded-full bg-[#4B96C2]/30 flex items-center justify-center">
            <div className="w-3.5 h-3.5 rounded-full bg-[#3A6A9B] border-2 border-white shadow-xs" />
          </div>
        </div>

        {/* Interactive Cafe Deal Map Pins */}
        {filteredCafes.map((cafe) => {
          const isSelected = cafe.id === featuredCafe.id;
          return (
            <button
              key={cafe.id}
              type="button"
              onClick={() => onSelectCafe(cafe.id)}
              style={{ left: `${cafe.mapX}%`, top: `${cafe.mapY}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full font-bold transition-all duration-150 cursor-pointer tabular-nums whitespace-nowrap flex items-center justify-center ${
                isSelected
                  ? 'z-20 bg-[#16467A] text-white px-4 h-[36px] text-[13px] shadow-[0_6px_16px_rgba(22,70,122,0.34)] scale-105'
                  : 'z-10 bg-white text-[#16467A] px-3.5 h-[34px] text-[12.5px] shadow-[0_4px_12px_rgba(22,70,122,0.14)] hover:scale-105'
              }`}
              aria-label={`Select ${cafe.name} (${cafe.mapBadge})`}
            >
              {cafe.mapBadge}
            </button>
          );
        })}

        {filteredCafes.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#E9EFF5]/80 backdrop-blur-[2px] z-20 px-6">
            <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
              <p className="text-sm font-bold text-[#16467A]">No matching study spots</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveFilter('near');
                }}
                className="mt-2 px-3.5 py-1.5 rounded-full bg-[#16467A] text-white text-xs font-semibold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Featured Study Spot Card (Floating slightly into map coastline just like Figma) */}
      <div className="px-4 -mt-5 pb-3 pt-0 shrink-0 z-20 bg-[#FCF5E8]">
        <div
          role="button"
          tabIndex={0}
          onClick={() => onOpenCafeDetail(featuredCafe.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenCafeDetail(featuredCafe.id);
            }
          }}
          className="bg-white rounded-[26px] p-4 shadow-[0_8px_28px_rgba(22,70,122,0.08)] border border-[#16467A]/5 cursor-pointer active:scale-[0.99] transition-transform"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
                YOUR NEXT STUDY SPOT
              </p>
              <h2 className="text-[22px] font-extrabold text-[#16467A] leading-[1.15] mt-1 truncate">
                {featuredCafe.name}
              </h2>
              <p className="text-[12px] text-[#5B6470] mt-1 flex items-center gap-1 tabular-nums truncate">
                <Star className="w-3 h-3 fill-[#5B6470] text-[#5B6470] shrink-0" />
                <span>{featuredCafe.rating.toFixed(1)}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredCafe.distance}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{featuredCafe.hoursShort}</span>
              </p>

              <div className="flex items-center gap-2 mt-3">
                <span className="px-3 py-1.5 rounded-full bg-[#E4EEF7] text-[#16467A] text-[11.5px] font-semibold whitespace-nowrap tabular-nums">
                  {featuredCafe.outletsCount} outlets
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#E4EEF7] text-[#16467A] text-[11.5px] font-semibold whitespace-nowrap">
                  {featuredCafe.noiseTag}
                </span>
              </div>
            </div>

            <div className="w-[104px] h-[104px] rounded-[18px] overflow-hidden shrink-0 bg-[#E4EEF7]">
              <CafeImage
                src={featuredCafe.photo}
                alt={featuredCafe.name}
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="mt-3.5 pt-1 flex items-center justify-between gap-2">
            <span className="text-[13px] font-bold text-[#16467A] truncate">
              {featuredCafe.dealTitle}
            </span>
            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#16467A] whitespace-nowrap shrink-0">
              View cafe
              <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
