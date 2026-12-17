import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Search, Check, X } from 'lucide-react';
import { Currency } from '../types';

interface CurrencySelectorProps {
  currencies: Currency[];
  selectedCode: string;
  onSelect: (code: string) => void;
  searchPlaceholder: string;
  emptyText: string;
}

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  currencies,
  selectedCode,
  onSelect,
  searchPlaceholder,
  emptyText,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedCurrency = useMemo(
    () => currencies.find((c) => c.code === selectedCode) || currencies[0],
    [currencies, selectedCode]
  );

  const filteredCurrencies = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return currencies;
    return currencies.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q)
    );
  }, [currencies, query]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 10);

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleChoose = (code: string) => {
    onSelect(code);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div ref={containerRef} className="relative" dir="ltr">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="min-w-[220px] sm:min-w-[260px] max-w-[300px] bg-white dark:bg-[#10090C] text-slate-900 dark:text-white text-xs sm:text-sm font-semibold rounded-lg px-3 py-2 border border-emerald-300 dark:border-[#5E1D31] hover:border-emerald-500 dark:hover:border-[#8C2245] focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-amber-400 flex items-center justify-between gap-2 cursor-pointer transition-colors"
      >
        <span className="truncate">
          {selectedCurrency.name} · {selectedCurrency.symbol}
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-emerald-700 dark:text-amber-300 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-1.5 w-72 sm:w-80 rounded-xl bg-white dark:bg-[#151013] border border-emerald-300 dark:border-[#6E1A33] shadow-xl z-40 overflow-hidden">
          {/* Search Input */}
          <div className="p-2 border-b border-emerald-100 dark:border-[#3D1623] bg-emerald-50/60 dark:bg-[#1E0C13]">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-emerald-700 dark:text-amber-300 absolute left-2.5 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filteredCurrencies.length > 0) {
                    e.preventDefault();
                    handleChoose(filteredCurrencies[0].code);
                  }
                }}
                placeholder={searchPlaceholder}
                className="w-full pl-8 pr-7 py-1.5 text-xs bg-white dark:bg-[#10090C] text-slate-900 dark:text-white rounded-lg border border-emerald-200 dark:border-[#4E1B2B] focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-amber-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Alphabetical Currency List */}
          <ul
            role="listbox"
            className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-[#2A1019]"
          >
            {filteredCurrencies.length === 0 ? (
              <li className="px-3.5 py-4 text-xs text-center text-slate-500 dark:text-stone-400">
                {emptyText}
              </li>
            ) : (
              filteredCurrencies.map((c) => {
                const isSelected = c.code === selectedCode;
                return (
                  <li key={c.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleChoose(c.code)}
                      className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-100/80 dark:bg-[#3A1020] text-emerald-950 dark:text-amber-200 font-bold'
                          : 'text-slate-800 dark:text-stone-200 hover:bg-emerald-50 dark:hover:bg-[#240B15]'
                      }`}
                    >
                      <span className="truncate">{c.name}</span>
                      <span className="inline-flex items-center gap-1.5 shrink-0 text-slate-500 dark:text-stone-400 font-semibold">
                        <span>{c.symbol}</span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-amber-300" />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
