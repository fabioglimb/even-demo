import { ScreenHeader, Card, Badge } from 'even-toolkit/web';

const sections = [
  { id: 'primitives', label: 'Primitives', count: 21, description: 'Buttons, inputs, checkboxes, sliders, toggles, skeletons, and more' },
  { id: 'layout', label: 'Layout', count: 16, description: 'Navigation, pages, settings, timelines, stat grids, step indicators' },
  { id: 'feedback', label: 'Feedback', count: 8, description: 'Timers, dialogs, toasts, bottom sheets, confirm dialogs' },
  { id: 'charts', label: 'Charts', count: 5, description: 'Line, bar, pie, sparkline charts and stat cards' },
  { id: 'media', label: 'Media', count: 6, description: 'Chat, calendar, file upload, voice, images, audio' },
  { id: 'icons', label: 'Icons', count: 163, description: '137 official SVG + 26 inline pixel-art icons' },
];

interface OverviewScreenProps {
  onNavigate: (section: string) => void;
}

export function OverviewScreen({ onNavigate }: OverviewScreenProps) {
  return (
    <>
      <ScreenHeader
        title="Even Realities Design System"
        subtitle="55+ components, 163 icons, light/dark themes"
      />
      <div className="flex flex-col gap-3">
        {sections.map((s) => (
          <Card key={s.id} variant="interactive" onClick={() => onNavigate(s.id)}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[17px] tracking-[-0.17px]">{s.label}</span>
              <Badge variant="accent">{s.count}</Badge>
            </div>
            <p className="text-[13px] tracking-[-0.13px] text-text-dim">{s.description}</p>
          </Card>
        ))}
      </div>
    </>
  );
}
