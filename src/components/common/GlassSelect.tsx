import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Check, MapPin, Search, X } from 'lucide-react';

export interface GlassSelectOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  dotColor?: string;
  disabled?: boolean;
}

interface GlassSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: GlassSelectOption[];
  placeholder?: string;
  leadingIcon?: React.ReactNode;
  variant?: 'pill' | 'field';
  size?: 'sm' | 'md';
  align?: 'left' | 'right';
  minMenuWidth?: number;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
}

interface MenuCoords {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  openUpward: boolean;
}

function computeMenuCoords(
  triggerEl: HTMLElement,
  minWidth: number,
  align: 'left' | 'right',
  preferredMaxHeight = 290
): MenuCoords {
  const rect = triggerEl.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const margin = 12;
  const gap = 8;

  const width = Math.min(Math.max(rect.width, minWidth), vw - margin * 2);
  let left = align === 'right' ? rect.right - width : rect.left;
  left = Math.max(margin, Math.min(left, vw - width - margin));

  const spaceBelow = vh - rect.bottom - margin - gap;
  const spaceAbove = rect.top - margin - gap;
  const openUpward = spaceBelow < 180 && spaceAbove > spaceBelow;

  const availableHeight = openUpward ? spaceAbove : spaceBelow;
  const maxHeight = Math.max(140, Math.min(preferredMaxHeight, availableHeight));
  const top = openUpward ? rect.top - gap : rect.bottom + gap;

  return { top, left, width, maxHeight, openUpward };
}

export const GlassSelect: React.FC<GlassSelectProps> = ({
  value,
  onChange,
  options,
  placeholder = 'เลือกตัวเลือก',
  leadingIcon,
  variant = 'pill',
  size = 'md',
  align = 'left',
  minMenuWidth = 210,
  ariaLabel,
  className = '',
  style,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState<MenuCoords | null>(null);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selectedOption = options.find((o) => o.value === value);

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    setCoords(computeMenuCoords(triggerRef.current, minMenuWidth, align));
  }, [minMenuWidth, align]);

  const openMenu = useCallback(() => {
    if (disabled) return;
    updatePosition();
    const currentIdx = options.findIndex((o) => o.value === value && !o.disabled);
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : options.findIndex((o) => !o.disabled));
    setIsOpen(true);
  }, [disabled, options, updatePosition, value]);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    updatePosition();

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      closeMenu();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        triggerRef.current?.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightedIndex((prev) => {
          let next = prev + 1;
          while (next < options.length && options[next].disabled) next++;
          return next < options.length ? next : prev;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightedIndex((prev) => {
          let next = prev - 1;
          while (next >= 0 && options[next].disabled) next--;
          return next >= 0 ? next : prev;
        });
      } else if (e.key === 'Enter' || e.key === ' ') {
        if (highlightedIndex >= 0 && options[highlightedIndex] && !options[highlightedIndex].disabled) {
          e.preventDefault();
          onChange(options[highlightedIndex].value);
          closeMenu();
          triggerRef.current?.focus();
        }
      }
    };

    const handleScrollOrResize = (e: Event) => {
      if (menuRef.current && e.target instanceof Node && menuRef.current.contains(e.target)) {
        return;
      }
      updatePosition();
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [isOpen, closeMenu, highlightedIndex, onChange, options, updatePosition]);

  const handleSelect = (opt: GlassSelectOption) => {
    if (opt.disabled) return;
    onChange(opt.value);
    closeMenu();
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={isOpen ? listboxId : undefined}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => (isOpen ? closeMenu() : openMenu())}
        onKeyDown={(e) => {
          if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            openMenu();
          }
        }}
        className={`ios-glass-select-trigger is-${variant} is-${size} ${isOpen ? 'is-open' : ''} ${className}`}
        style={style}
      >
        <span className="ios-glass-select-value">
          {selectedOption?.dotColor ? (
            <span
              className="ios-glass-select-dot"
              style={{ background: selectedOption.dotColor }}
            />
          ) : selectedOption?.icon ? (
            <span className="ios-glass-select-icon">{selectedOption.icon}</span>
          ) : leadingIcon ? (
            <span className="ios-glass-select-icon">{leadingIcon}</span>
          ) : null}
          <span className="ios-glass-select-label">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          size={size === 'sm' ? 14 : 15}
          className={`ios-glass-select-chevron ${isOpen ? 'is-rotated' : ''}`}
        />
      </button>

      {isOpen && coords &&
        createPortal(
          <div
            ref={menuRef}
            id={listboxId}
            role="listbox"
            className={`ios-glass-menu ${coords.openUpward ? 'is-upward' : ''}`}
            style={{
              position: 'fixed',
              top: coords.openUpward ? undefined : `${coords.top}px`,
              bottom: coords.openUpward ? `${window.innerHeight - coords.top}px` : undefined,
              left: `${coords.left}px`,
              width: `${coords.width}px`,
              maxHeight: `${coords.maxHeight}px`,
            }}
          >
            <div className="ios-glass-menu-scroll">
              {options.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isHighlighted = idx === highlightedIndex;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={opt.disabled}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    onClick={() => handleSelect(opt)}
                    className={`ios-glass-menu-item ${isSelected ? 'is-selected' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
                  >
                    <span className="ios-glass-menu-item-main">
                      {opt.dotColor ? (
                        <span
                          className="ios-glass-select-dot"
                          style={{ background: opt.dotColor }}
                        />
                      ) : opt.icon ? (
                        <span className="ios-glass-menu-item-icon">{opt.icon}</span>
                      ) : null}
                      <span className="ios-glass-menu-item-text">
                        <span className="ios-glass-menu-item-label">{opt.label}</span>
                        {opt.description && (
                          <span className="ios-glass-menu-item-desc">{opt.description}</span>
                        )}
                      </span>
                    </span>
                    <span className={`ios-glass-menu-check ${isSelected ? 'is-visible' : ''}`}>
                      <Check size={13} strokeWidth={2.75} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

/* ============================================================================
   iOS 27 Liquid Glass Searchable Combobox (Replaces native <datalist> inputs)
   ============================================================================ */

interface GlassComboboxProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  required?: boolean;
  emptyText?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const GlassCombobox: React.FC<GlassComboboxProps> = ({
  value,
  onChange,
  options,
  placeholder = 'พิมพ์เพื่อค้นหา...',
  required = false,
  emptyText = 'ไม่พบรายการที่ค้นหา',
  className = '',
  style,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState<MenuCoords | null>(null);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const clean = value.trim().toLowerCase();
  const filtered = clean
    ? options.filter((o) => o.toLowerCase().includes(clean))
    : options;

  const updatePosition = useCallback(() => {
    if (!wrapperRef.current) return;
    setCoords(computeMenuCoords(wrapperRef.current, wrapperRef.current.offsetWidth || 220, 'left', 250));
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    updatePosition();

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (wrapperRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setIsOpen(false);
    };

    const handleScrollOrResize = (e: Event) => {
      if (menuRef.current && e.target instanceof Node && menuRef.current.contains(e.target)) {
        return;
      }
      updatePosition();
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [isOpen, updatePosition]);

  const selectOption = (opt: string) => {
    onChange(opt);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className={`ios-glass-combobox ${className}`} style={{ position: 'relative', ...style }}>
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-autocomplete="list"
        required={required}
        placeholder={placeholder}
        value={value}
        onFocus={() => {
          updatePosition();
          setHighlightedIndex(0);
          setIsOpen(true);
        }}
        onChange={(e) => {
          onChange(e.target.value);
          setHighlightedIndex(0);
          if (!isOpen) {
            updatePosition();
            setIsOpen(true);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setIsOpen(false);
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (!isOpen) {
              updatePosition();
              setIsOpen(true);
            } else {
              setHighlightedIndex((prev) => Math.min(prev + 1, Math.max(filtered.length - 1, 0)));
            }
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightedIndex((prev) => Math.max(prev - 1, 0));
          } else if (e.key === 'Enter' && isOpen && filtered[highlightedIndex]) {
            e.preventDefault();
            selectOption(filtered[highlightedIndex]);
          }
        }}
        className="form-input ios-glass-combobox-input"
      />
      {value ? (
        <button
          type="button"
          tabIndex={-1}
          aria-label="ล้างค่า"
          onClick={() => {
            onChange('');
            inputRef.current?.focus();
            updatePosition();
            setIsOpen(true);
          }}
          className="ios-glass-combobox-btn"
        >
          <X size={14} />
        </button>
      ) : (
        <button
          type="button"
          tabIndex={-1}
          aria-label="เปิดรายการ"
          onClick={() => {
            if (isOpen) {
              setIsOpen(false);
            } else {
              updatePosition();
              setIsOpen(true);
              inputRef.current?.focus();
            }
          }}
          className="ios-glass-combobox-btn"
        >
          <ChevronDown size={15} className={`ios-glass-select-chevron ${isOpen ? 'is-rotated' : ''}`} />
        </button>
      )}

      {isOpen && coords &&
        createPortal(
          <div
            ref={menuRef}
            id={listboxId}
            role="listbox"
            className={`ios-glass-menu ${coords.openUpward ? 'is-upward' : ''}`}
            style={{
              position: 'fixed',
              top: coords.openUpward ? undefined : `${coords.top}px`,
              bottom: coords.openUpward ? `${window.innerHeight - coords.top}px` : undefined,
              left: `${coords.left}px`,
              width: `${coords.width}px`,
              maxHeight: `${coords.maxHeight}px`,
            }}
          >
            <div className="ios-glass-menu-header">
              <Search size={12} />
              <span>เลือกจังหวัด ({filtered.length})</span>
            </div>
            <div className="ios-glass-menu-scroll">
              {filtered.length > 0 ? (
                filtered.map((opt, idx) => {
                  const isSelected = opt === value;
                  const isHighlighted = idx === highlightedIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        selectOption(opt);
                      }}
                      className={`ios-glass-menu-item ${isSelected ? 'is-selected' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
                    >
                      <span className="ios-glass-menu-item-main">
                        <span className="ios-glass-menu-item-icon">
                          <MapPin size={13} />
                        </span>
                        <span className="ios-glass-menu-item-label">{opt}</span>
                      </span>
                      <span className={`ios-glass-menu-check ${isSelected ? 'is-visible' : ''}`}>
                        <Check size={13} strokeWidth={2.75} />
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="ios-glass-menu-empty">{emptyText}</div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
