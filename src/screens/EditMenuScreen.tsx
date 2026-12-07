import { useState } from 'react';
import { ChevronLeft, Check, Plus, X } from 'lucide-react';
import { MenuCategory, OwnerMenuItem } from '../data/sharksipzData';

interface EditMenuScreenProps {
  items: OwnerMenuItem[];
  lastUpdatedLabel: string;
  onBack: () => void;
  onToggleItem: (itemId: string) => void;
  onAddItem: (item: Omit<OwnerMenuItem, 'id'>) => void;
}

const CATEGORIES: MenuCategory[] = ['Coffee', 'Pastries', 'Other'];

export function EditMenuScreen({
  items,
  lastUpdatedLabel,
  onBack,
  onToggleItem,
  onAddItem,
}: EditMenuScreenProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Coffee');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPrice, setNewPrice] = useState('5.00');

  const visibleItems = items.filter((item) => item.category === activeCategory);

  const handleSubmitNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newName.trim();
    if (!trimmedName) return;
    const parsedPrice = parseFloat(newPrice);
    onAddItem({
      category: activeCategory,
      name: trimmedName,
      description: newDesc.trim() || 'Freshly prepared to order',
      price: Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice : 5.0,
      available: true,
    });
    setNewName('');
    setNewDesc('');
    setNewPrice('5.00');
    setShowAddForm(false);
  };

  return (
    <div className="h-full bg-[#FCF5E8] overflow-y-auto no-scrollbar px-5 pt-3 sm:pt-1.5 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
          YOUR CAFE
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
        Menu, made simple.
      </h1>
      <p className="text-[13px] text-[#5B6470] mt-1">sharksipz / business</p>

      {/* Live Menu Status Banner */}
      <div className="mt-4 h-[44px] px-4 rounded-[16px] bg-[#E4EEF7] flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#16467A]">
          <Check className="w-4 h-4" strokeWidth={2.5} />
          Your menu is live
        </span>
        <span className="text-[12.5px] text-[#5B6470] font-medium">
          {lastUpdatedLabel}
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 mt-4 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => {
          const count = items.filter((i) => i.category === cat).length;
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setShowAddForm(false);
              }}
              className={`px-4 h-[38px] rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 tabular-nums transition-all cursor-pointer ${
                active
                  ? 'bg-[#16467A] text-white shadow-[0_3px_10px_rgba(22,70,122,0.2)]'
                  : 'bg-white text-[#16467A] border border-[#16467A]/8 hover:bg-[#E4EEF7]/60'
              }`}
            >
              {cat} · {count}
            </button>
          );
        })}
      </div>

      {/* Section Title + Add Item */}
      <div className="mt-5 flex items-center justify-between">
        <h2 className="text-[22px] font-extrabold text-[#16467A]">
          {activeCategory}
        </h2>
        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="inline-flex items-center gap-1 text-[13px] font-bold text-[#16467A] hover:opacity-75 cursor-pointer min-h-[36px] px-1"
        >
          {showAddForm ? (
            <>
              <X className="w-4 h-4" />
              Cancel
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" strokeWidth={2.4} />
              Add item
            </>
          )}
        </button>
      </div>

      {/* Inline Add Item Form */}
      {showAddForm && (
        <form
          onSubmit={handleSubmitNewItem}
          className="mt-3 bg-white rounded-[22px] p-4 shadow-[0_6px_20px_rgba(22,70,122,0.08)] border border-[#16467A]/12 space-y-2.5"
        >
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={`New ${activeCategory.toLowerCase()} item name`}
            required
            className="w-full h-[40px] px-3.5 rounded-[12px] bg-[#FCF5E8] text-[13.5px] font-medium text-[#16467A] placeholder:text-[#5B6470]/70 focus:outline-none"
          />
          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Short description"
              className="col-span-2 h-[40px] px-3.5 rounded-[12px] bg-[#FCF5E8] text-[13px] text-[#16467A] placeholder:text-[#5B6470]/70 focus:outline-none"
            />
            <input
              type="number"
              step="0.25"
              min="0.5"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="5.00"
              className="h-[40px] px-3 rounded-[12px] bg-[#FCF5E8] text-[13px] font-bold text-[#16467A] tabular-nums focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full h-[40px] rounded-[12px] bg-[#16467A] text-white text-[13px] font-bold cursor-pointer"
          >
            Add to {activeCategory}
          </button>
        </form>
      )}

      {/* Menu Item Cards */}
      <div className="mt-3 space-y-3">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-[22px] p-4 shadow-[0_3px_12px_rgba(22,70,122,0.04)] flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-[16px] font-extrabold text-[#16467A] truncate">
                {item.name}
              </p>
              <p className="text-[12.5px] text-[#5B6470] mt-0.5 truncate">
                {item.description}
              </p>
              <p className="text-[14px] font-bold text-[#16467A] mt-2 tabular-nums">
                ${item.price.toFixed(2)}
              </p>
            </div>

            <div className="flex flex-col items-end shrink-0">
              <button
                type="button"
                role="switch"
                aria-checked={item.available}
                aria-label={`Toggle ${item.name} availability`}
                onClick={() => onToggleItem(item.id)}
                className={`relative w-[50px] h-[28px] rounded-full transition-colors duration-150 cursor-pointer p-[3px] ${
                  item.available ? 'bg-[#4B7099]' : 'bg-[#A6A8AB]'
                }`}
              >
                <span
                  className={`block w-[22px] h-[22px] rounded-full bg-white shadow-xs transition-transform duration-150 ${
                    item.available ? 'translate-x-[22px]' : 'translate-x-0'
                  }`}
                />
              </button>
              <span
                className={`text-[11.5px] font-medium mt-2 ${
                  item.available ? 'text-[#16467A]' : 'text-[#5B6470]'
                }`}
              >
                {item.available ? 'Available' : 'Sold out'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Tip Footer Box */}
      <div className="mt-5 bg-[#D8D1C9] rounded-[20px] p-4">
        <p className="text-[13.5px] font-bold text-[#16467A]">
          A fresh menu brings them back.
        </p>
        <p className="text-[12.5px] text-[#5B6470] mt-0.5">
          Switch off an item when it sells out.
        </p>
      </div>
    </div>
  );
}
