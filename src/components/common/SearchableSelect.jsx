import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, ChevronDown, Check, X } from 'lucide-react';

/**
 * Dropdown Combobox dengan Live Search ramah HP & Desktop
 * agar peserta tidak lelah scroll saat memilih dari 184 Kampus (125 PTN + 59 PTKIN) atau ribuan Jurusan.
 */
export const SearchableSelect = ({
  label = '',
  icon: Icon = null,
  options = [],
  value = '',
  onChange,
  placeholder = 'Pilih...',
  searchPlaceholder = 'Ketik untuk mencari...',
  allowCustom = false
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, []);

  const normalized = useMemo(
    () =>
      options.map((opt) =>
        typeof opt === 'string' ? { value: opt, label: opt, sub: '' } : opt
      ),
    [options]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalized.slice(0, 120);
    return normalized
      .filter(
        (o) =>
          o.label.toLowerCase().includes(q) ||
          (o.sub && o.sub.toLowerCase().includes(q))
      )
      .slice(0, 120);
  }, [normalized, query]);

  const selectedObj = normalized.find((o) => o.value === value);

  return (
    <div ref={wrapperRef} className="relative">
      {label && (
        <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
          <span className="inline-flex items-center gap-1.5">
            {Icon && <Icon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
            <span>{label}</span>
          </span>
        </label>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-400 text-xs sm:text-xs font-semibold text-left flex items-center justify-between gap-2 focus:outline-none focus:border-emerald-500 cursor-pointer min-h-[42px]"
      >
        <span className={`truncate ${value ? 'text-slate-800' : 'text-slate-400'}`}>
          {selectedObj ? selectedObj.label : value || placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-2xl border border-emerald-200 z-50 overflow-hidden">
          <div className="p-2.5 border-b border-slate-100 bg-emerald-50/50 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-emerald-600 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-emerald-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-56 overflow-y-auto py-1 divide-y divide-slate-50">
            {filtered.length === 0 ? (
              <div className="px-4 py-3 text-xs text-slate-500 space-y-2">
                <p>Tidak ditemukan hasil untuk “{query}”.</p>
                {allowCustom && query.trim() && (
                  <button
                    type="button"
                    onClick={() => {
                      onChange(query.trim());
                      setOpen(false);
                      setQuery('');
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-emerald-700 text-white font-extrabold text-xs cursor-pointer"
                  >
                    Gunakan “{query.trim()}”
                  </button>
                )}
              </div>
            ) : (
              filtered.map((item, idx) => {
                const isSelected = item.value === value;
                return (
                  <button
                    key={`${item.value}-${idx}`}
                    type="button"
                    onClick={() => {
                      onChange(item.value);
                      setOpen(false);
                      setQuery('');
                    }}
                    className={`w-full px-3.5 py-2.5 text-left text-xs flex items-center justify-between gap-2 hover:bg-emerald-50 active:bg-emerald-100 transition-colors cursor-pointer ${
                      isSelected ? 'bg-emerald-50 font-extrabold text-emerald-900' : 'text-slate-700'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug break-words">{item.label}</p>
                      {item.sub && (
                        <p className="text-[10px] text-slate-400 truncate mt-0.5">{item.sub}</p>
                      )}
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
