import { ScreenHeader, SectionHeader, Divider, Sparkline, LineChart, BarChart, PieChart, StatCard } from 'even-toolkit/web';

const lineData = [
  { x: 0, y: 10 }, { x: 1, y: 25 }, { x: 2, y: 18 }, { x: 3, y: 35 },
  { x: 4, y: 28 }, { x: 5, y: 42 }, { x: 6, y: 38 }, { x: 7, y: 55 },
  { x: 8, y: 48 }, { x: 9, y: 62 }, { x: 10, y: 58 }, { x: 11, y: 70 },
];

const barData = [
  { label: 'Mon', value: 12 },
  { label: 'Tue', value: 28 },
  { label: 'Wed', value: 22 },
  { label: 'Thu', value: 35 },
  { label: 'Fri', value: 40 },
  { label: 'Sat', value: 18 },
  { label: 'Sun', value: 8 },
];

const pieData = [
  { label: 'Translate', value: 45 },
  { label: 'Navigation', value: 25 },
  { label: 'Calendar', value: 15 },
  { label: 'Other', value: 15 },
];

const sparkA = [10, 25, 18, 35, 28, 42, 38, 55, 48, 62];
const sparkB = [50, 48, 45, 40, 38, 35, 30, 28, 25, 20];
const sparkC = [20, 22, 25, 23, 28, 30, 28, 32, 35, 33];

export function ChartsScreen() {
  return (
    <>
      <ScreenHeader title="Charts" subtitle="5 data visualization components" />

      {/* StatCard */}
      <SectionHeader title="StatCard" />
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Sessions" value="1,284" change="+12.5%" trend="up" sparklineData={sparkA} />
        <StatCard label="Avg Duration" value="4m 32s" change="-3.2%" trend="down" sparklineData={sparkB} />
        <StatCard label="Active Users" value="847" change="+0.8%" trend="neutral" sparklineData={sparkC} />
        <StatCard label="Battery" value="76%" />
      </div>

      <Divider variant="spaced" />

      {/* Sparkline */}
      <SectionHeader title="Sparkline" />
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Sparkline data={sparkA} width={70} height={24} />
          <span className="text-[13px] tracking-[-0.13px] text-positive">+12%</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkline data={sparkB} width={70} height={24} color="var(--color-negative)" />
          <span className="text-[13px] tracking-[-0.13px] text-negative">-3%</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkline data={sparkC} width={70} height={24} color="var(--color-text-dim)" />
          <span className="text-[13px] tracking-[-0.13px] text-text-dim">0%</span>
        </div>
      </div>

      <Divider variant="spaced" />

      {/* LineChart */}
      <SectionHeader title="LineChart" />
      <div className="bg-surface rounded-[6px] p-3">
        <LineChart data={lineData} height={200} showGrid showLabels showArea animated />
      </div>

      <Divider variant="spaced" />

      {/* BarChart */}
      <SectionHeader title="BarChart" />
      <div className="bg-surface rounded-[6px] p-3">
        <BarChart data={barData} height={180} showLabels />
      </div>

      <Divider variant="spaced" />

      {/* PieChart */}
      <SectionHeader title="PieChart" />
      <div className="flex flex-col gap-4">
        <PieChart data={pieData} size={140} />
        <PieChart data={pieData} size={140} donut centerLabel="100%" />
      </div>
    </>
  );
}
