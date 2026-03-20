import { useState } from 'react';
import {
  ScreenHeader, SectionHeader, Divider,
  Page, NavBar, NavHeader, SettingsGroup, CategoryFilter,
  ListItem, SearchBar, Badge, StatusDot, Toggle, Button,
  Tag, TagCarousel, TagCard,
  SliderIndicator, PageIndicator,
  StepIndicator, Timeline, StatGrid, StatusProgress,
} from 'even-toolkit/web';

export function LayoutScreen() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [demoNav, setDemoNav] = useState('home');
  const [selectedTag, setSelectedTag] = useState('Translate');
  const [activeSlide, setActiveSlide] = useState(0);
  const [activePage, setActivePage] = useState(0);
  const [step, setStep] = useState(2);
  const [swipeItems, setSwipeItems] = useState(['Meeting notes', 'Shopping list', 'Draft email']);
  const [tableRows, setTableRows] = useState([
    { id: '1', name: 'AAPL', price: '248.96', change: '-0.98' },
    { id: '2', name: 'GOOGL', price: '307.13', change: '-0.56' },
    { id: '3', name: 'MSFT', price: '389.02', change: '+2.77' },
  ]);

  return (
    <>
      <ScreenHeader title="Layout" subtitle="16 structural + data components" />

      {/* StepIndicator (NEW) */}
      <SectionHeader title="StepIndicator" />
      <StepIndicator
        currentStep={step}
        totalSteps={4}
        onPrev={() => setStep((s) => Math.max(1, s - 1))}
        onNext={() => setStep((s) => Math.min(4, s + 1))}
      />

      <Divider variant="spaced" />

      {/* StatusProgress (NEW) */}
      <SectionHeader title="StatusProgress" />
      <StatusProgress
        steps={[
          { label: 'Submitted', status: 'complete' },
          { label: 'Processing', status: 'in-progress' },
          { label: 'Shipped', status: 'waiting' },
          { label: 'Delivered', status: 'waiting' },
        ]}
      />

      <Divider variant="spaced" />

      {/* Timeline (NEW) */}
      <SectionHeader title="Timeline" />
      <Timeline
        events={[
          { id: '1', title: 'Watered', subtitle: 'Added 200ml', timestamp: '2 hours ago', color: 'var(--color-positive)' },
          { id: '2', title: 'Fertilized', subtitle: 'NPK mix', timestamp: 'Yesterday' },
          { id: '3', title: 'Repotted', subtitle: 'Moved to larger pot', timestamp: '3 days ago', color: 'var(--color-accent-warning)' },
          { id: '4', title: 'Pruned', subtitle: 'Removed dead leaves', timestamp: '1 week ago', color: 'var(--color-negative)' },
        ]}
      />

      <Divider variant="spaced" />

      {/* StatGrid (NEW) */}
      <SectionHeader title="StatGrid" />
      <StatGrid
        stats={[
          { label: 'Days since', value: 2, detail: 'watered' },
          { label: 'Days until', value: 5, detail: 'next watering' },
          { label: 'Frequency', value: '7d', detail: 'weekly' },
        ]}
      />

      <Divider variant="spaced" />

      {/* NavHeader */}
      <SectionHeader title="NavHeader" />
      <NavHeader
        title="Dashboard"
        left={
          <svg className="w-6 h-6 text-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        }
      />

      <Divider variant="spaced" />

      {/* NavBar */}
      <SectionHeader title="NavBar" />
      <NavBar items={[{ id: 'home', label: 'Home' }, { id: 'explore', label: 'Explore' }, { id: 'settings', label: 'Settings' }]} activeId={demoNav} onNavigate={setDemoNav} />

      <Divider variant="spaced" />

      {/* Page */}
      <SectionHeader title="Page" />
      <div className="border border-border rounded-[6px] overflow-hidden">
        <Page className="min-h-[80px] p-4">
          <p className="text-[13px] tracking-[-0.13px] text-text-dim">Content inside a Page component.</p>
        </Page>
      </div>

      <Divider variant="spaced" />

      {/* SettingsGroup + ListItem */}
      <SectionHeader title="SettingsGroup + ListItem" />
      <SettingsGroup label="Connectivity">
        <ListItem title="Wi-Fi" subtitle="Connected to EvenNet" trailing={<Toggle checked={wifi} onChange={setWifi} />} />
        <ListItem title="Bluetooth" subtitle="2 devices paired" trailing={<Toggle checked={bluetooth} onChange={setBluetooth} />} />
        <ListItem title="Notifications" trailing={<Toggle checked={notifications} onChange={setNotifications} />} />
      </SettingsGroup>
      <SettingsGroup label="Device Info">
        <ListItem title="Firmware" trailing={<Badge variant="positive">v2.1.0</Badge>} />
        <ListItem title="Connection" trailing={<StatusDot connected={wifi} />} />
      </SettingsGroup>

      <Divider variant="spaced" />

      {/* ListItem swipe-to-delete */}
      <SectionHeader title="ListItem — Swipe to Delete" />
      <div className="rounded-[6px] overflow-hidden">
        {swipeItems.map((item) => (
          <ListItem
            key={item}
            title={item}
            subtitle="Swipe left to delete"
            onDelete={() => setSwipeItems((prev) => prev.filter((i) => i !== item))}
          />
        ))}
        {swipeItems.length === 0 && (
          <p className="text-[13px] tracking-[-0.13px] text-text-dim py-4 text-center">All items deleted.
            <button className="text-accent ml-2 cursor-pointer" onClick={() => setSwipeItems(['Meeting notes', 'Shopping list', 'Draft email'])}>Reset</button>
          </p>
        )}
      </div>

      <Divider variant="spaced" />

      {/* List with deletable rows (table-like) */}
      <SectionHeader title="Deletable List — Swipe to Remove" />
      <div className="rounded-[6px] overflow-hidden bg-surface">
        {/* Header */}
        <div className="flex items-center px-4 py-3 bg-surface-light/50 text-[13px] tracking-[-0.13px] text-text-dim">
          <span className="flex-1">Symbol</span>
          <span className="w-20 text-right">Price</span>
          <span className="w-20 text-right">Change</span>
        </div>
        {/* Rows */}
        {tableRows.map((row) => (
          <ListItem
            key={row.id}
            title={row.name}
            onDelete={() => setTableRows((prev) => prev.filter((r) => r.id !== row.id))}
            trailing={
              <div className="flex items-center">
                <span className="w-20 text-right font-mono tabular-nums text-[13px] tracking-[-0.13px]">{row.price}</span>
                <span className={`w-20 text-right font-mono tabular-nums text-[13px] tracking-[-0.13px] ${row.change.startsWith('+') ? 'text-positive' : 'text-negative'}`}>{row.change}</span>
              </div>
            }
          />
        ))}
      </div>
      {tableRows.length === 0 && (
        <p className="text-[13px] tracking-[-0.13px] text-text-dim py-4 text-center">
          All rows deleted.
          <button className="text-accent ml-2 cursor-pointer" onClick={() => setTableRows([
            { id: '1', name: 'AAPL', price: '248.96', change: '-0.98' },
            { id: '2', name: 'GOOGL', price: '307.13', change: '-0.56' },
            { id: '3', name: 'MSFT', price: '389.02', change: '+2.77' },
          ])}>Reset</button>
        </p>
      )}

      <Divider variant="spaced" />

      {/* CategoryFilter */}
      <SectionHeader title="CategoryFilter" />
      <CategoryFilter categories={['All', 'Primitives', 'Layout', 'Feedback', 'Icons']} selected={category} onSelect={setCategory} />

      <Divider variant="spaced" />

      {/* SearchBar */}
      <SectionHeader title="SearchBar" />
      <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search destination" />

      <Divider variant="spaced" />

      {/* Tags */}
      <SectionHeader title="Tag / TagCarousel" />
      <TagCarousel>
        {['Translate', 'Email', 'Maps', 'Weather', 'Music'].map((t) => (
          <Tag key={t} label={t} selected={selectedTag === t} onPress={() => setSelectedTag(t)} />
        ))}
      </TagCarousel>
      <div className="flex gap-3 mt-3 overflow-x-auto scrollbar-hide pb-2">
        <TagCard title="Translate" subtitle="Real-time" />
        <TagCard title="Weather" subtitle="Today" />
      </div>

      <Divider variant="spaced" />

      {/* Indicators */}
      <SectionHeader title="Indicators" />
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-[13px] tracking-[-0.13px] text-text-dim mb-2">Slider:</p>
          <SliderIndicator count={4} active={activeSlide} />
          <div className="flex gap-2 mt-2">
            {[0, 1, 2, 3].map((i) => (
              <button key={i} onClick={() => setActiveSlide(i)} className="text-[13px] px-2 py-1 rounded-[6px] bg-surface-light cursor-pointer">{i + 1}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[13px] tracking-[-0.13px] text-text-dim mb-2">Page:</p>
          <PageIndicator count={3} active={activePage} />
          <div className="flex gap-2 mt-2">
            {[0, 1, 2].map((i) => (
              <button key={i} onClick={() => setActivePage(i)} className="text-[13px] px-2 py-1 rounded-[6px] bg-surface-light cursor-pointer">{i + 1}</button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
