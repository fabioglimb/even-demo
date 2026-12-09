import { useState, useRef, useEffect, useCallback } from 'react';
import {
  ScreenHeader, SectionHeader, Divider, Button, Card, Badge,
  SegmentedControl, ListItem, SettingsGroup, Toggle,
} from 'even-toolkit/web';
import type { DisplayLine, DisplayData } from 'even-toolkit/types';
import { line, separator } from 'even-toolkit/types';

/* ── G2 Display Constants ── */
const DISPLAY_W = 576;
const DISPLAY_H = 288;
const FONT_SIZE = 22;
const LINE_HEIGHT = 28;
const PAD_LEFT = 12;
const PAD_TOP = 8;
const FONT = `${FONT_SIZE}px "Courier New", monospace`;

/* ── Canvas Renderer ── */
function renderDisplay(canvas: HTMLCanvasElement, data: DisplayData): void {
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, DISPLAY_W, DISPLAY_H);
  let y = PAD_TOP;
  for (const ln of data.lines) {
    if (ln.style === 'separator') {
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(PAD_LEFT, y + LINE_HEIGHT / 2);
      ctx.lineTo(DISPLAY_W - PAD_LEFT, y + LINE_HEIGHT / 2);
      ctx.stroke();
    } else if (ln.inverted) {
      ctx.fillStyle = '#606060';
      ctx.fillRect(0, y, DISPLAY_W, LINE_HEIGHT);
      ctx.fillStyle = '#000000';
      ctx.font = FONT;
      ctx.fillText(ln.text, PAD_LEFT, y + FONT_SIZE);
    } else {
      ctx.font = FONT;
      ctx.fillStyle = ln.style === 'meta' ? '#808080' : '#e0e0e0';
      ctx.fillText(ln.text, PAD_LEFT, y + FONT_SIZE);
    }
    y += LINE_HEIGHT;
  }
}

/* ── Simulated App Screens ── */

interface AppScreen {
  id: string;
  label: string;
  app: string;
  mode: string;
  items: string[];
  build: (hl: number) => DisplayData;
}

const pad = (s: string, n: number) => s.padEnd(n).slice(0, n);

const SCREENS: AppScreen[] = [
  // Even Market — Watchlist (columns mode)
  {
    id: 'market-watchlist', label: 'Watchlist', app: 'EvenMarket', mode: 'columns',
    items: ['AAPL', 'GOOGL', 'MSFT', 'NVDA', 'TSLA', '[Settings]'],
    build: (hl) => ({
      lines: [
        line('  SYM      PRICE    CHG%', 'meta'),
        separator(),
        ...['AAPL   248.96  -0.39%', 'GOOGL  307.13  -0.18%', 'MSFT   389.02  -0.71%', 'NVDA   178.56  -1.02%', 'TSLA   380.30  -3.18%', '[Settings]'].map((t, i) =>
          line(`  ${t}`, 'normal', i === hl)),
      ],
    }),
  },
  // Even Market — Chart Detail (chart mode)
  {
    id: 'market-chart', label: 'Chart', app: 'EvenMarket', mode: 'chart',
    items: ['[TF]', '[NAV]', 'C1', 'C2', 'C3', 'C4', 'C5'],
    build: (hl) => ({
      lines: [
        line('  AAPL  D         $248.96', 'normal'),
        line(`  ${hl === 0 ? '>' : ' '}[TF]  ${hl === 1 ? '>' : ' '}[NAV]`, 'normal'),
        separator(),
        line('    ▄█▄ ▄██▄  █▄  ▄█▄ ▄▄█ ▄█', 'normal'),
        line('   █   █    ██  ██   █    █ ', 'normal'),
        line('   ▄    ▄    ▄   ▄    ▄   ▄', 'meta'),
        separator(),
        line(hl >= 2 ? `  O:248.50 H:249.37 L:247.30` : '', 'meta'),
        line(hl >= 2 ? `  C:248.96 V:12.3M` : '', 'meta'),
      ],
    }),
  },
  // Even Kitchen — Recipe List (main mode)
  {
    id: 'kitchen-list', label: 'Recipes', app: 'EvenKitchen', mode: 'main',
    items: ['Cacio e Pepe', 'French Omelette', 'Pan-Seared Salmon', 'Choco Lava Cake'],
    build: (hl) => ({
      lines: [
        ...['Cacio e Pepe', 'French Omelette', 'Pan-Seared Salmon', 'Choco Lava Cake'].map((r, i) =>
          line(`  ${i === hl ? '\u25B6' : ' '} ${r}`, 'normal', i === hl)),
        separator(),
        line('  4 recipes', 'meta'),
      ],
    }),
  },
  // Even Kitchen — Cooking Step (text mode)
  {
    id: 'kitchen-cooking', label: 'Cooking', app: 'EvenKitchen', mode: 'text',
    items: ['Step 1', 'Step 2', 'Step 3', 'Step 4'],
    build: (hl) => ({
      lines: [
        line('  Cacio e Pepe', 'normal'),
        line(`  Step ${hl + 1} of 4`, 'meta'),
        separator(),
        line(`  ${['Toast the pepper', 'Boil the pasta', 'Make the sauce', 'Combine & serve'][hl]}`, 'normal'),
        line(''),
        line(`  ${['Toast whole black peppercorns', 'Bring pot to boil, cook', 'Grate pecorino into bowl', 'Add drained pasta to'][hl]}`, 'meta'),
        line(`  ${['in a dry skillet over', 'spaghetti until 1 min', 'Add ladleful of hot', 'skillet with toasted'][hl]}`, 'meta'),
        line(`  ${['medium heat, ~2 min.', 'short of al dente.', 'pasta water and whisk.', 'pepper. Toss to coat.'][hl]}`, 'meta'),
        separator(),
        line('                           [NEXT]', 'normal'),
      ],
    }),
  },
  // Even Workout — Workout List (main mode)
  {
    id: 'workout-list', label: 'Workouts', app: 'EvenWorkout', mode: 'main',
    items: ['Full Body', 'Upper Body', 'Core Blast', 'Leg Day', '[History]'],
    build: (hl) => ({
      lines: [
        ...['Full Body       45m  Int.', 'Upper Body      30m  Beg.', 'Core Blast      20m  Adv.', 'Leg Day         40m  Int.', '[History]'].map((r, i) =>
          line(`  ${i === hl ? '\u25B6' : ' '} ${r}`, 'normal', i === hl)),
        separator(),
        line('  4 workouts', 'meta'),
      ],
    }),
  },
  // Even Workout — Active Exercise (text mode)
  {
    id: 'workout-active', label: 'Active', app: 'EvenWorkout', mode: 'text',
    items: ['Set 1', 'Set 2', 'Set 3', 'Rest'],
    build: (hl) => ({
      lines: [
        line('  Full Body  3/8', 'normal'),
        separator(),
        line('  Bench Press', 'normal'),
        line(`  Set ${Math.min(hl + 1, 3)} of 3`, 'meta'),
        line(''),
        line('  12 reps @ 135 lbs', 'normal'),
        line(''),
        line(hl === 3 ? '  REST  0:45' : '', hl === 3 ? 'normal' : 'meta'),
        separator(),
        line('  [DONE]              [SKIP]', 'normal'),
      ],
    }),
  },
  // Even Market — Settings (text mode)
  {
    id: 'market-settings', label: 'Settings', app: 'EvenMarket', mode: 'text',
    items: ['Refresh: 15s', 'Chart: Sparkline', 'Lang: English', '[Back]'],
    build: (hl) => ({
      lines: [
        line('  Settings', 'normal'),
        separator(),
        line('  Refresh Interval: 15s', 'normal', hl === 0),
        line('  Chart Type: Sparkline', 'normal', hl === 1),
        line('  Language: English', 'normal', hl === 2),
        separator(),
        line('  [Back]', 'meta', hl === 3),
      ],
    }),
  },
];

/* ── Gesture Log ── */
interface LogEntry { id: number; action: string; time: string; }
let logSeq = 0;
function timestamp(): string {
  const d = new Date();
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}.${d.getMilliseconds().toString().padStart(3, '0')}`;
}

/* ── Component ── */
export function GlassSimScreen() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [screenIdx, setScreenIdx] = useState(0);
  const [highlighted, setHighlighted] = useState(0);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [showSpecs, setShowSpecs] = useState(false);

  const screen = SCREENS[screenIdx];
  const maxIdx = screen.items.length - 1;

  const addLog = useCallback((action: string) => {
    setLog((prev) => [{ id: logSeq++, action, time: timestamp() }, ...prev].slice(0, 30));
  }, []);

  // Render canvas on state change
  useEffect(() => {
    if (!canvasRef.current) return;
    renderDisplay(canvasRef.current, screen.build(highlighted));
  }, [screen, highlighted]);

  // Keyboard — same bindings as real useGlasses keyboard.ts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          setHighlighted((h) => Math.max(0, h - 1));
          addLog('SCROLL_TOP → Highlight Up');
          break;
        case 'ArrowDown':
          e.preventDefault();
          setHighlighted((h) => Math.min(maxIdx, h + 1));
          addLog('SCROLL_BOTTOM → Highlight Down');
          break;
        case 'Enter':
          e.preventDefault();
          addLog(`CLICK → Select "${screen.items[highlighted]}"`);
          break;
        case 'Escape':
        case 'Backspace':
          e.preventDefault();
          addLog('DOUBLE_CLICK → Go Back');
          break;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [maxIdx, highlighted, screen, addLog]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (e.deltaY > 0) {
      setHighlighted((h) => Math.min(maxIdx, h + 1));
      addLog('SCROLL_BOTTOM → Highlight Down');
    } else {
      setHighlighted((h) => Math.max(0, h - 1));
      addLog('SCROLL_TOP → Highlight Up');
    }
  }, [maxIdx, addLog]);

  const switchScreen = (idx: number) => { setScreenIdx(idx); setHighlighted(0); };

  return (
    <>
      <ScreenHeader title="Glass Simulator" subtitle="Test G2 display rendering and interactions" />

      {/* App + Screen selector */}
      <SegmentedControl
        options={SCREENS.map((s, i) => ({ value: String(i), label: s.label }))}
        value={String(screenIdx)}
        onValueChange={(v) => switchScreen(Number(v))}
        size="small"
      />

      {/* G2 Display Canvas */}
      <Card padding="none" className="overflow-hidden mt-3">
        <canvas
          ref={canvasRef}
          width={DISPLAY_W}
          height={DISPLAY_H}
          className="w-full cursor-pointer block"
          style={{ imageRendering: 'pixelated', height: 'auto' }}
          onWheel={handleWheel}
          onClick={() => addLog(`CLICK → Select "${screen.items[highlighted]}"`)}
          onDoubleClick={() => addLog('DOUBLE_CLICK → Go Back')}
        />
      </Card>
      <p className="text-[11px] tracking-[-0.11px] text-text-dim mt-1 text-center">
        576 x 288 — Scroll to navigate, click to tap, double-click for back
      </p>

      <Divider variant="spaced" />

      {/* Gesture Buttons (mirrors real G2 gestures) */}
      <SectionHeader title="Gestures" />
      <div className="grid grid-cols-4 gap-2">
        <Button variant="default" size="sm" onClick={() => { setHighlighted((h) => Math.max(0, h - 1)); addLog('SCROLL_TOP'); }}>
          Scroll Up
        </Button>
        <Button variant="highlight" size="sm" onClick={() => addLog(`CLICK → "${screen.items[highlighted]}"`)}>
          Tap
        </Button>
        <Button variant="secondary" size="sm" onClick={() => addLog('DOUBLE_CLICK → Back')}>
          2x Tap
        </Button>
        <Button variant="default" size="sm" onClick={() => { setHighlighted((h) => Math.min(maxIdx, h + 1)); addLog('SCROLL_BOTTOM'); }}>
          Scroll Down
        </Button>
      </div>

      <Divider variant="spaced" />

      {/* Event Log */}
      <SectionHeader title="Event Log" />
      <Card className="max-h-[160px] overflow-y-auto">
        {log.length === 0 ? (
          <p className="text-[13px] tracking-[-0.13px] text-text-dim">Interact with the display above.</p>
        ) : (
          <div className="flex flex-col gap-0.5">
            {log.map((e) => (
              <div key={e.id} className="flex items-center gap-3 text-[11px] tracking-[-0.11px]">
                <span className="text-text-dim font-mono tabular-nums shrink-0">{e.time}</span>
                <span>{e.action}</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Divider variant="spaced" />

      {/* Specs toggle */}
      <SettingsGroup label="Display Specs">
        <ListItem title="Show G2 hardware specs" trailing={<Toggle checked={showSpecs} onChange={setShowSpecs} />} />
      </SettingsGroup>
      {showSpecs && (
        <Card className="mt-2">
          <div className="grid grid-cols-2 gap-1 text-[13px] tracking-[-0.13px]">
            <span className="text-text-dim">Resolution</span><span>576 x 288 px</span>
            <span className="text-text-dim">Font</span><span>Courier New 22px</span>
            <span className="text-text-dim">Lines</span><span>~10 visible</span>
            <span className="text-text-dim">Image Tiles</span><span>200x100, 4-bit grey</span>
            <span className="text-text-dim">Gestures</span><span>Tap, 2x Tap, Scroll</span>
            <span className="text-text-dim">Layouts</span><span>text, columns, chart, home</span>
            <span className="text-text-dim">Keyboard</span><span>Arrow/Enter/Esc</span>
          </div>
        </Card>
      )}
    </>
  );
}
