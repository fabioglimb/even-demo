import { useState, useMemo } from 'react';
import {
  ScreenHeader, SectionHeader, Divider,
  Loading, SearchBar,
  svgCatalog, svgIconCount,
} from 'even-toolkit/web';

// Group icons by category
function groupByCategory(catalog: typeof svgCatalog) {
  const groups: Record<string, { name: string; svg: string }[]> = {};
  for (const [name, entry] of Object.entries(catalog)) {
    const cat = entry.category;
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push({ name, svg: entry.svg });
  }
  return groups;
}

function SvgIcon({ svg, size }: { svg: string; size: number }) {
  // Replace width/height in the SVG to match desired size
  const scaled = svg
    .replace(/width="32"/, `width="${size}"`)
    .replace(/height="32"/, `height="${size}"`);
  return <div dangerouslySetInnerHTML={{ __html: scaled }} className="inline-flex" />;
}

export function IconsScreen() {
  const [selectedSize, setSelectedSize] = useState(24);
  const [search, setSearch] = useState('');

  const groups = useMemo(() => groupByCategory(svgCatalog), []);

  const filteredGroups = useMemo(() => {
    if (!search.trim()) return groups;
    const q = search.toLowerCase();
    const result: Record<string, { name: string; svg: string }[]> = {};
    for (const [cat, icons] of Object.entries(groups)) {
      const filtered = icons.filter((ic) => ic.name.includes(q));
      if (filtered.length > 0) result[cat] = filtered;
    }
    return result;
  }, [groups, search]);

  const totalFiltered = Object.values(filteredGroups).reduce((s, g) => s + g.length, 0);

  return (
    <>
      <ScreenHeader
        title="Iconography"
        subtitle={`${svgIconCount} official pixel-art icons`}
      />

      {/* Loading Spinner */}
      <SectionHeader title="Loading Spinner" />
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <Loading size={24} />
          <span className="text-[13px] tracking-[-0.13px] text-text-dim">24px</span>
        </div>
        <div className="flex items-center gap-3">
          <Loading size={32} />
          <span className="text-[13px] tracking-[-0.13px] text-text-dim">32px</span>
        </div>
        <div className="flex items-center gap-3">
          <Loading size={48} />
          <span className="text-[13px] tracking-[-0.13px] text-text-dim">48px</span>
        </div>
      </div>

      <Divider variant="spaced" />

      {/* Size Selector */}
      <SectionHeader title="Icon Size" />
      <div className="flex gap-2 mb-4">
        {[16, 24, 32, 48].map((s) => (
          <button
            key={s}
            onClick={() => setSelectedSize(s)}
            className={`px-3 py-1.5 rounded-[6px] text-[13px] tracking-[-0.13px] cursor-pointer transition-colors ${
              selectedSize === s ? 'bg-accent text-text-highlight' : 'bg-surface-light text-text-dim'
            }`}
          >
            {s}px
          </button>
        ))}
      </div>

      {/* Search */}
      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={`Search ${svgIconCount} icons...`}
      />
      {search && (
        <p className="text-[13px] tracking-[-0.13px] text-text-dim mt-2">
          {totalFiltered} result{totalFiltered !== 1 ? 's' : ''}
        </p>
      )}

      <Divider variant="spaced" />

      {/* Icon Categories */}
      {Object.entries(filteredGroups).map(([category, icons]) => (
        <div key={category}>
          <SectionHeader title={`${category} (${icons.length})`} />
          <div className="grid grid-cols-5 gap-2">
            {icons.map((ic) => (
              <div
                key={ic.name}
                className="flex flex-col items-center gap-1.5 p-2 rounded-[6px] bg-surface text-text"
              >
                <SvgIcon svg={ic.svg} size={selectedSize} />
                <span className="text-[9px] tracking-[-0.09px] text-text-dim text-center truncate w-full leading-tight">
                  {ic.name.replace(/^(guide|edit|status|nav|menu)-/, '')}
                </span>
              </div>
            ))}
          </div>
          <Divider variant="spaced" />
        </div>
      ))}
    </>
  );
}
