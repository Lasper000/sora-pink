import React from 'react';
import type { Category, FilterState, SkinType, SkinConcern } from '../../types';
import {
  RotateCcw,
  Check,
  Droplet,
  Sparkles,
  Star,
  ArrowUpDown,
  ArrowUpNarrowWide,
  ArrowDownWideNarrow,
} from 'lucide-react';
import { GlassSelect, type GlassSelectOption } from '../common/GlassSelect';

interface ProductFilterProps {
  categories: Category[];
  filters: FilterState;
  onFilterChange: (updated: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalResults: number;
  maxPrice?: number;
}

const ALL_SKIN_TYPES: SkinType[] = ['ผิวมัน', 'ผิวแห้ง', 'ผิวผสม', 'ผิวแพ้ง่าย', 'ทุกสภาพผิว'];
const ALL_SKIN_CONCERNS: SkinConcern[] = ['สิว', 'ความกระจ่างใส', 'ริ้วรอย', 'ความชุ่มชื้น', 'กระชับรูขุมขน'];

const RATING_OPTIONS: GlassSelectOption[] = [
  {
    value: '0',
    label: 'คะแนนทั้งหมด',
    description: 'แสดงสินค้าทุกระดับคะแนน',
    icon: <Sparkles size={13} />,
  },
  {
    value: '4.5',
    label: '4.5 ดาวขึ้นไป',
    description: 'รีวิวดีเยี่ยมจากผู้ซื้อจริง',
    icon: <Star size={13} />,
  },
  {
    value: '4.8',
    label: '4.8 ดาวขึ้นไป',
    description: 'ระดับ Top Rated ยอดนิยม',
    icon: <Star size={13} fill="currentColor" />,
  },
];

const SORT_OPTIONS: GlassSelectOption[] = [
  {
    value: 'featured',
    label: 'คัดสรรยอดนิยม',
    description: 'แนะนำโดย Sora Pink Atelier',
    icon: <Sparkles size={13} />,
  },
  {
    value: 'price_asc',
    label: 'ราคา: ต่ำ → สูง',
    description: 'เรียงจากราคาเริ่มต้นคุ้มค่า',
    icon: <ArrowUpNarrowWide size={13} />,
  },
  {
    value: 'price_desc',
    label: 'ราคา: สูง → ต่ำ',
    description: 'เรียงจากพรีเมียมและเซ็ตใหญ่',
    icon: <ArrowDownWideNarrow size={13} />,
  },
  {
    value: 'rating',
    label: 'คะแนนรีวิวสูงสุด',
    description: 'สินค้าที่ลูกค้าประทับใจมากที่สุด',
    icon: <Star size={13} />,
  },
];

export const ProductFilter: React.FC<ProductFilterProps> = ({
  categories,
  filters,
  onFilterChange,
  onResetFilters,
  totalResults,
  maxPrice = 1500,
}) => {
  const effectiveMaxPrice = Math.max(1500, maxPrice);
  const toggleSkinType = (st: string) => {
    const exists = filters.skinTypes.includes(st);
    const updated = exists
      ? filters.skinTypes.filter((t) => t !== st)
      : [...filters.skinTypes, st];
    onFilterChange({ skinTypes: updated });
  };

  const toggleSkinConcern = (sc: string) => {
    const exists = filters.skinConcerns.includes(sc);
    const updated = exists
      ? filters.skinConcerns.filter((c) => c !== sc)
      : [...filters.skinConcerns, sc];
    onFilterChange({ skinConcerns: updated });
  };

  const hasActiveFilters =
    filters.categoryId ||
    filters.skinTypes.length > 0 ||
    filters.skinConcerns.length > 0 ||
    filters.minRating > 0 ||
    filters.priceRange[1] < effectiveMaxPrice ||
    filters.searchQuery !== '';

  return (
    <div
      className="glass-card product-filter-card"
      style={{
        padding: '1.65rem',
        borderRadius: '28px',
        marginBottom: '2.25rem',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* Category Tabs */}
      <div className="category-filter-bar">
        <button
          onClick={() => onFilterChange({ categoryId: '' })}
          className={`filter-pill category-tab-btn ${filters.categoryId === '' ? 'active' : ''}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            flexShrink: 0,
            whiteSpace: 'nowrap',
          }}
        >
          <Sparkles size={13} color={filters.categoryId === '' ? '#FFFFFF' : 'var(--ios-accent)'} /> ทั้งหมด (All)
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onFilterChange({ categoryId: cat.id })}
            className={`filter-pill category-tab-btn ${filters.categoryId === cat.id ? 'active' : ''}`}
            style={{
              flexShrink: 0,
              whiteSpace: 'nowrap',
            }}
          >
            {cat.name.split(' (')[0]}
          </button>
        ))}
      </div>

      {/* Beauty Specific Filters: Skin Type & Skin Concern */}
      <div className="skin-filter-row">
        {/* Skin Types */}
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.65rem' }}>
            <Droplet size={14} color="var(--ios-accent)" /> เหมาะสำหรับสภาพผิว:
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {ALL_SKIN_TYPES.map((type) => {
              const active = filters.skinTypes.includes(type);
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => toggleSkinType(type)}
                  className={`ios-skin-chip ${active ? 'is-active' : ''}`}
                >
                  {type}
                  {active && <Check size={12} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skin Concerns */}
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.65rem' }}>
            <Sparkles size={14} color="var(--ios-accent)" /> ปัญหาผิวเป้าหมาย:
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {ALL_SKIN_CONCERNS.map((concern) => {
              const active = filters.skinConcerns.includes(concern);
              return (
                <button
                  key={concern}
                  type="button"
                  onClick={() => toggleSkinConcern(concern)}
                  className={`ios-skin-chip ${active ? 'is-active' : ''}`}
                >
                  {concern}
                  {active && <Check size={11} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Bar: Price, Sort & Reset */}
      <div className="filter-bottom-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem', flexWrap: 'wrap' }}>
          {/* Price Range Slider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>ช่วงราคา:</span>
            <input
              type="range"
              min="200"
              max={effectiveMaxPrice}
              step="50"
              value={Math.min(filters.priceRange[1], effectiveMaxPrice)}
              onChange={(e) => onFilterChange({ priceRange: [0, Number(e.target.value)] })}
              style={{ accentColor: 'var(--ios-accent)', width: '120px' }}
            />
            <span style={{ fontWeight: 700, color: 'var(--ios-accent-deep)' }}>
              สูงสุด ฿{Math.min(filters.priceRange[1], effectiveMaxPrice).toLocaleString()}
            </span>
          </div>

          {/* Rating GlassSelect Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>คะแนน:</span>
            <GlassSelect
              value={String(filters.minRating)}
              onChange={(val) => onFilterChange({ minRating: Number(val) })}
              options={RATING_OPTIONS}
              leadingIcon={<Star size={13} />}
              variant="pill"
              size="sm"
              minMenuWidth={230}
              ariaLabel="กรองตามคะแนนรีวิว"
            />
          </div>
        </div>

        {/* Sort & Results Count */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            ค้นพบ <strong style={{ color: 'var(--ios-accent-deep)' }}>{totalResults}</strong> รายการ
          </span>

          <GlassSelect
            value={filters.sortBy}
            onChange={(val) => onFilterChange({ sortBy: val as FilterState['sortBy'] })}
            options={SORT_OPTIONS}
            leadingIcon={<ArrowUpDown size={13} />}
            variant="pill"
            size="sm"
            align="right"
            minMenuWidth={250}
            ariaLabel="เรียงลำดับสินค้า"
          />

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="btn btn-ghost btn-sm"
              style={{ color: 'var(--ios-accent-deep)', gap: '4px', fontSize: '0.8rem', fontWeight: 600 }}
            >
              <RotateCcw size={12} /> รีเซ็ตตัวกรอง
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
